import {
  INVITE_NAME_MAX_LENGTH,
  normalizeName,
  suggestUsername,
  usernameKey,
  usernameProblem,
  type AdminInvite,
  type AdminRenameUserRequest,
  type AdminUser,
  type BackupStatus,
  type CalendarSizes,
  type CinemaListResponse,
  type CinemaMovieResponse,
  type CinemaShowingsResponse,
  type CreateInviteRequest,
  type CreatedInvite,
  type CreatedPasswordReset,
  type DoorbellStatus,
} from "@lueckenfueller/shared";
import type { FastifyInstance } from "fastify";
import { createInvite, deleteUnusedInvite, isUsernameInvited, listOpenInvites, toAdminInvite } from "../accounts/invites.js";
import { createPasswordReset } from "../accounts/resets.js";
import { deleteUserAndForgetCalendars, findUserById, findUserByKey, listUsers, toAdminUser, updateUsername } from "../accounts/users.js";
import { authOf, createGuards } from "../auth/guards.js";
import { readBackupStatus } from "../backup-status.js";
import { countRingableDevices } from "../notifications/app-devices.js";
import { countBroken, countCalendars } from "../calendars/store.js";
import { readCalendarSizes } from "../calendars/size.js";
import { isUniqueViolation } from "../db.js";
import type { AppContext } from "../context.js";
import { ApiError, notFound, validation } from "../errors.js";
import { addDaysToDate, berlinDateOf, dayNumber, formatDateParts, parseDateParts } from "../time.js";
import { checkedUsername, idParam } from "./shared.js";

/** The showtimes test looks from yesterday up to this many days after today. */
const SHOWTIMES_DAYS_AHEAD = 60;

const renameBody = {
  type: "object",
  required: ["username"],
  properties: { username: { type: "string", maxLength: 1000 } },
} as const;

const createInviteBody = {
  type: "object",
  // `username` is the exact username (new); `name` is the legacy field of older frontends (suggestUsername).
  properties: { username: { type: "string", maxLength: 1000 }, name: { type: "string", maxLength: 1000 } },
} as const;

/** All routes below `/api/admin`: only for logged-in admins. */
export function registerAdminRoutes(app: FastifyInstance, ctx: AppContext): void {
  const { requireUser, requireAdmin } = createGuards(ctx);

  void app.register(async (admin) => {
    admin.addHook("onRequest", requireUser);
    admin.addHook("onRequest", requireAdmin);

    admin.get("/api/admin/users", async (): Promise<AdminUser[]> =>
      listUsers(ctx.db).map((user) => toAdminUser(user, countBroken(ctx.db, user.id), countCalendars(ctx.db, user.id))),
    );

    admin.get("/api/admin/backup-status", async (): Promise<BackupStatus> => readBackupStatus(ctx.config.dataDir));

    admin.get("/api/admin/doorbell-status", async (): Promise<DoorbellStatus> => ({
      state: ctx.ringDevice ? "ready" : ctx.config.fcmProblem?.includes("not valid") ? "invalid" : "not_configured",
      devicesWithToken: countRingableDevices(ctx.db, ctx.now()),
      lastRing: ctx.doorbell.lastRing,
    }));

    admin.get("/api/admin/calendar-sizes", async (): Promise<CalendarSizes> => readCalendarSizes(ctx.db));

    admin.get("/api/admin/cinemas", async (): Promise<CinemaListResponse> => ({
      // The address of a cinema's page stays on the server.
      cinemas: ctx.config.cinemas.map(({ id, name, room }) => ({ id, name, ...(room === undefined ? {} : { room }) })),
    }));

    admin.get<{ Params: { id: string }; Querystring: { date?: string } }>(
      "/api/admin/cinemas/:id/showings",
      async (request): Promise<CinemaShowingsResponse> => {
        // The id sent to cineamo is taken from the configured list, never from the request text.
        const cinema = ctx.config.cinemas.find((entry) => String(entry.id) === request.params.id);
        if (cinema === undefined) throw notFound();
        const date = typeof request.query.date === "string" ? parseDateParts(request.query.date) : null;
        if (date === null) throw validation("date");
        const today = berlinDateOf(ctx.now());
        const first = addDaysToDate(today, -1);
        const last = addDaysToDate(today, SHOWTIMES_DAYS_AHEAD);
        if (dayNumber(date) < dayNumber(first) || dayNumber(date) > dayNumber(last)) throw validation("date");
        const showings = await ctx.cinemas.showings(cinema, formatDateParts(date));
        if (showings === null) throw new ApiError(502, "cinema_unavailable");
        return { showings };
      },
    );

    admin.get<{ Params: { id: string } }>("/api/admin/movies/:id", async (request): Promise<CinemaMovieResponse> => {
      if (ctx.config.cinemas.length === 0) throw notFound();
      if (!/^[1-9][0-9]{0,9}$/.test(request.params.id)) throw validation("id");
      const movie = await ctx.cinemas.movie(Number(request.params.id));
      if (movie === null) throw new ApiError(502, "cinema_unavailable");
      return movie;
    });

    admin.patch<{ Body: AdminRenameUserRequest }>(
      "/api/admin/users/:id",
      { schema: { body: renameBody } },
      async (request): Promise<AdminUser> => {
        const id = idParam(request);
        if (!findUserById(ctx.db, id)) throw notFound();
        const name = checkedUsername(request.body.username);
        const owner = findUserByKey(ctx.db, name.key);
        if (owner && owner.id !== id) throw new ApiError(409, "username_taken");
        if (isUsernameInvited(ctx.db, name.key, ctx.now())) throw new ApiError(409, "username_taken");
        try {
          updateUsername(ctx.db, id, name.username, name.key);
        } catch (error) {
          if (isUniqueViolation(error)) throw new ApiError(409, "username_taken");
          throw error;
        }
        return toAdminUser(findUserById(ctx.db, id)!, countBroken(ctx.db, id), countCalendars(ctx.db, id));
      },
    );

    admin.delete("/api/admin/users/:id", async (request, reply) => {
      const id = idParam(request);
      if (id === authOf(request).user.id) throw new ApiError(400, "cannot_delete_self");
      if (!deleteUserAndForgetCalendars(ctx.db, ctx.calendarCache, id)) throw notFound();
      return reply.status(204).send();
    });

    admin.post("/api/admin/users/:id/password-reset", async (request, reply): Promise<CreatedPasswordReset> => {
      const id = idParam(request);
      if (!findUserById(ctx.db, id)) throw notFound();
      return reply.status(201).send(createPasswordReset(ctx.db, id, ctx.now()));
    });

    admin.get(
      "/api/admin/invites",
      async (): Promise<AdminInvite[]> => listOpenInvites(ctx.db, ctx.now()).map(toAdminInvite),
    );

    admin.post<{ Body: CreateInviteRequest }>(
      "/api/admin/invites",
      { schema: { body: createInviteBody } },
      async (request, reply): Promise<CreatedInvite> => {
        const { username, name: legacyName } = request.body;
        let suggestedUsername: string;
        if (username !== undefined) {
          suggestedUsername = checkedUsername(username).username;
        } else if (legacyName !== undefined) {
          // Older frontends send the person's full name and expect a suggestion made from it.
          const name = normalizeName(legacyName);
          if ([...name].length > INVITE_NAME_MAX_LENGTH) throw validation("name");
          suggestedUsername = suggestUsername(name);
          if (suggestedUsername === "" || usernameProblem(suggestedUsername) !== null) throw validation("name");
        } else {
          throw validation("username");
        }
        const key = usernameKey(suggestedUsername);
        if (findUserByKey(ctx.db, key) || isUsernameInvited(ctx.db, key, ctx.now())) {
          throw new ApiError(409, "username_taken");
        }
        // Invites made in the admin area are never admin invites: admins are created on the command line.
        const invite = createInvite(
          ctx.db,
          { suggestedUsername, isAdmin: false, createdBy: authOf(request).user.id },
          ctx.now(),
        );
        return reply.status(201).send(invite);
      },
    );

    admin.delete("/api/admin/invites/:id", async (request, reply) => {
      if (!deleteUnusedInvite(ctx.db, idParam(request))) throw notFound();
      return reply.status(204).send();
    });
  });
}
