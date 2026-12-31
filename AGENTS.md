# AGENTS.md

Instructions for every AI tool working on this repository.

<!-- owner-rules v19: general (AGENTS.md) - begin -->

## General rules

### People

- Unless "Project knowledge" says otherwise, assume that the people you work with **do not program**: they
  build their projects together with AI assistants and rely on you for the code, its quality and its
  explanation. "Project knowledge" lists who works on the project.
- Talk to them in **German**, in plain words, without jargon. Say what changes for them, not which file
  changed.
- When they ask for ideas or something is unclear, **offer choices and let them pick before building**, with
  a recommendation. Do not build a proposal nobody chose.
- **Report honestly**: a test that failed, a step that was skipped, a fix that turned out to be wrong. Say
  what was **really tested** and what was only built or compiled, and what it means for them.
- **Merge, release or publish only when the person asks for it.** Never merge or overwrite the work of
  someone else without their consent; propose it to them (pull request, comment) instead.

### Language

- **Everything in the repository is English**: files and documentation, code comments, commit messages,
  branch names, pull requests, issues and release notes. Only the conversation with the people is German.
- Text that the product itself shows to its users (an app's interface, a device's display, its store page)
  stays in the language or languages the product is made for. "Project knowledge" names them.
- **A product in several languages stays in all of them.** Every new or changed text goes into every
  language the product offers, in the same change; never leave one language behind, drop one, or fall back
  to another language silently. Write each language naturally (not word for word), with its proper
  characters (ä, ö, ü, ß in German). Check that no text is missing in any language before calling the change
  done.
- Where a project still has older content in another language, do not translate it on your own: offer it as
  a choice.

### Testing

- Where the project has automated tests, **every new behaviour that can be tested automatically gets a test,
  and a sabotage check**: break the behaviour on purpose (it must still compile, and it must break the
  behaviour, not just a selector or a text), run the test, see it fail, put the code back and confirm that
  the file is byte for byte what it was (`cmp`). A test that passes against broken code is worthless.
- **What cannot be tested automatically** (hardware, devices, displays, animations, things that need a real
  account or service) gets no test suite of its own. Check it as far as possible (build, compile, a preview),
  then on the real device or service, and say plainly which part is checked how.
- Where the project has no tests at all, do not set up a test suite on your own: when a change would be
  risky without one, offer it to the owner as a choice.
- Run the project's checks before pushing, as "Project knowledge" or the project's own instructions say.
  Where they say nothing: the checks that cover what changed, and the whole suite when the change could have
  effects elsewhere.

### Safety and data

- **Never put secrets into the repository**: passwords, API keys, tokens, private keys, keystores and `.env`
  files with values. Use the project's way of keeping them out (environment, settings, `.gitignore`); if there
  is none, ask.
- **Nor what tells others about the people or their machines**: addresses and host names in the home network,
  local paths with a user name (`C:\Users\<name>\…`, `/home/<name>/…`; use paths relative to the
  repository), and hidden metadata in files: images, PDFs and office documents can carry the path they were
  made from, an author's name or, in photos, the place (GPS). Remove it before committing such a file, and
  switch it off in the tool or script that makes the file, so it does not come back.
- **Never write a secret into a command**, not even for a quick test: tools remember commands word for word
  (Claude Code keeps every allowed one in `.claude/settings.local.json`), and the session's output is not
  private. Read secrets from the environment or a file that is not committed, or ask for them through the
  session's secure input where it has one. Never print one; show at most its first characters.
- **If a secret got out anyway** (pushed, or shown in a log, a pull request or an issue), tell the owner at
  once, without repeating the value. The secret counts as burnt: it must be **changed at the provider**, which
  makes the leaked copy worthless. Deleting it from the history alone is not enough (copies, caches, forks and
  logs keep it), and rewriting history happens only when the owner explicitly agrees.
- **Before a repository is made public**, check its whole history (all commits and branches) for secrets and
  for what tells others about the people or their machines (see above). Report what you find without showing
  the values, and change nothing in the history without the owner's consent. Anything found counts as burnt
  once the repository is public. If it is public already, do the check at once.
- **Personal data** (of the people or of the product's users) is not sent anywhere new, logged or published
  without asking.
- **What users have stays usable after an update**: their settings, saved data, accounts. When a change
  would break or reset them, say so before building and offer a way to carry them over.
- **Never overwrite `main` with a force-push and never delete it.** Not even when asked in passing; the
  owner does that themselves if it is ever needed.
- **Ask before anything hard to undo**: deleting data or files that are not part of the change, rewriting
  history, changing a live service, publishing to a store.
- **New libraries or services** only with a reason, said in plain words; prefer what the project already
  uses.

### Changes

- **One topic per change** (branch, pull request): easier to check, to release and to undo.
- **One branch per task.** Create it from the latest default branch (usually `main`) with a name that says
  what the change is about: `type/short-topic`, lower case, English, words joined by hyphens - `feature/` for
  something new, `fix/` for a bug, `docs/` for documentation, `chore/` for tidying up (e.g.
  `feature/online-update`, `fix/ota-redirect-query`, `docs/ai-rules`). Not who or when, and nothing vague like
  `test` or `update2`. Push to that branch instead of the random branch name the environment gives the
  session; this is the owner's standing permission to push to such branches. A new task in the same session
  gets a new branch. Propose every change as a pull request into the default branch. It is merged when the person merges it on GitHub or asks for it ("übernehmen"); then merge it yourself (never squash away someone else's commits). Where the project has its own naming habits, follow
  them.
- **After a merge or release, the new version is not everywhere at once.** GitHub keeps copies for a while:
  GitHub Pages is usually live a minute or two after its run has finished, but browsers may show the old page
  for up to 10 minutes (raw files and download links up to about 5) unless reloaded without the cache;
  whatever a workflow builds or publishes only exists once its run has finished. Tell the person **how long to wait** (from the cache times
  and how long the project's last run took) and **how to check that the new version has arrived**: the run
  finished green under "Actions", the new version number in the app, on the release page or in the file, the
  new text on the page after a reload that bypasses the browser's cache. Where you can check it yourself, do
  so before calling it done, and say what you saw.
- **Commit messages and pull request titles** say in one line what changes, e.g. "Fix online update: keep
  the signed download URL"; more detail, and why, goes below.
- Changes that users notice go into the release notes or changelog in plain words (in English, like
  everything in the repository; texts shown to users inside the product or in a store, such as "what's new",
  in every language the product offers).

### Repository

Aim for what is common practice on GitHub, in proportion to the project: a small experiment needs less than
something others install. **Do not restructure an existing repository on your own**: point out what is
missing, with a recommendation, and let the people choose.

- **README**: what the project is (with a picture where it helps), how to install and use it, how to work on
  it (build, test, release), and its licence. Keep it up to date with every change that affects it.
- **Pull request descriptions**: what changes, why, how it was tested (and what was not), and anything the
  reviewer should know.
- **Automatic checks (CI)**: every pull request runs the project's tests and checks that the code compiles,
  also where there are no tests; merge only when this passes. Keep these checks quick and keep nothing they
  build; files to publish are built for releases (see "GitHub Actions"). Where a project has none, offer to
  set it up. Where they do not look for secrets yet, offer a secret scan of every push (e.g. gitleaks); add it
  only when the owner chooses it.
- **Releases**: version numbers `vMAJOR.MINOR.PATCH` (e.g. `v1.4.2`: major for breaking changes, minor for
  new features, patch for fixes). Files that are published are built by CI, never by hand. Each release says
  in plain words what is new and how to install or update.
- **Basics**: a `.gitignore` for build output and local files, a **licence** file (without one, nobody may
  legally reuse the code, even in a public repository; the choice of licence is the people's), and a
  `CHANGELOG.md` where releases alone do not tell the story.

- **Protecting `main`**: when the rules are installed, check whether the repository is public or private.
  - **Public**: recommend to protect `main` against force-pushes and deletion, and give the steps below. The
    owner of the repository decides whether it makes sense for this project. You cannot set it up yourself,
    because you have no access to the repository settings.
  - **Private**: recommend nothing where the repository belongs to the rules' owner: they have no GitHub Pro,
    and in a free account branch protection and rulesets exist only for public repositories (source:
    `github/docs`, file `data/reusables/gated-features/protected-branches.md`). They can ignore GitHub's
    notes about missing protection there. Where the repository belongs to someone else, their plan decides
    and you cannot see it: mention once that protection on a private repository needs a paid plan (Pro or
    Team), and leave the decision to its owner.
  - **If you cannot tell** whether the repository is public or private (no way to look it up), ask instead of
    guessing.
  - **Whose repository it is matters**: only the repository's owner (or an admin) can open its settings. Where
    it belongs to someone else, say so and tell the person to pass the steps on to them.

  Steps for the owner (give them in German):

  1. Auf GitHub das Repository öffnen: **Settings → Rules → Rulesets → New ruleset → New branch ruleset**.
  2. Name: `main schützen`. **Enforcement status**: `Active`.
  3. **Target branches → Add target → Include default branch**.
  4. **Restrict deletions** und **Block force pushes** angehakt lassen.
  5. **Require status checks to pass** nur anhaken, wenn das Projekt CI hat; dann die CI-Prüfung auswählen.
     Achtung: Dann kann niemand mehr direkt auf `main` pushen, jede Änderung muss erst auf einem anderen
     Branch die Prüfung bestehen. Das passt nur, wenn ohnehin nichts direkt auf `main` geschrieben wird
     (auch kein Workflow). Bleibt ein Merge hängen, zuerst dort nachsehen: ob die Prüfung umbenannt wurde
     oder bei dieser Änderung gar nicht lief.
  6. **Nicht** "Require a pull request before merging" mit Approvals anhaken: Wer allein arbeitet, kann eigene
     Pull Requests nicht freigeben und würde sich selbst aussperren. Auch zu zweit ist es nicht nötig und
     bremst nur jeden Merge; der Schutz vor Force-Push und Löschen reicht.
  7. Auf **Create** klicken.

  Geklappt hat es, wenn das Ruleset in der Liste unter **Rulesets** als "Active" steht.
  Für weitere Projekte: das Ruleset dort über **Export ruleset** speichern und im nächsten Projekt über
  **Import a ruleset** übernehmen.

### GitHub Actions

The owner's account is on GitHub's free plan: 0.5 GB of storage and a limited number of minutes. Where the
repository belongs to someone else, these points still apply unless "Project knowledge" says otherwise.

- **Storage counts in every repository.** Artifacts that are kept (test builds, APKs from pull requests) are
  what fills it; keep as little as possible, as short as possible.
- **Minutes count only in private repositories.** In public ones, GitHub-hosted runners are free. Check whether
  the repository is public or private before weighing a change: in a public one, saving minutes is tidiness,
  not money; in a private one, it matters.
- Apply the points below in both cases; they keep the project tidy and make it ready to become private.

- **Builds** (an APK and the like) run only for release tags (`v*`) and when started by hand
  (`workflow_dispatch`), not on every push.
- **Releases are started by hand**, because a cloud session cannot push tags: the release workflow has
  `workflow_dispatch` with the version as input, creates the tag and the GitHub Release itself
  (`permissions: contents: write`) and builds in the same run, since a tag created by a workflow does not
  start other workflows. Tell the person how to start it (Actions → the release workflow → Run workflow →
  enter the version) and describe it under "Release" in "Project knowledge". If the tag exists already, the
  workflow stops at the start with a clear message.
- Where a build on push is needed (e.g. publishing to GitHub Pages after a merge): only on `main`, and with
  `paths-ignore:` so that changes to documentation, the README and the AI instructions (`AGENTS.md`,
  `CLAUDE.md`, `.claude/**`) do not start it.
- Checks on pull requests skip changes that only touch those files (`paths-ignore:`). Not where `main`
  requires the check (see "Protecting `main`"): a required check that never ran blocks the merge.
- Every workflow sets `concurrency` with `cancel-in-progress: true`, except the release workflow: there
  `cancel-in-progress: false`, so a second run waits instead of breaking off a release halfway.
- Every job has `timeout-minutes`.
- Dependencies are cached (e.g. `gradle/actions/setup-gradle`, `actions/setup-node` with `cache:`).
- Finished APKs are attached to a GitHub Release instead of kept as an artifact.
- Where an artifact is needed: only the final file, with `retention-days: 1`.
- Build only the one variant that is needed (e.g. release, not debug as well).
- **A release APK must be signed**, always with the same key, the keystore and its passwords kept as
  repository secrets. An app signed with a different key cannot be installed as an update: the old one has to
  be removed first, and its data with it. Before switching from a debug build, check whether the earlier APKs
  had a fixed key at all (on GitHub's runners the debug key is made anew on every run unless the project
  keeps one), tell the owner which case it is and whether users will have to reinstall, and ask. When the
  keystore is set up, ask the owner to keep a copy of it and its passwords outside GitHub (e.g. in a password
  manager): a secret cannot be read back, and without the key no update can ever be built again.
- When the rules are installed, check the project's workflows against these points and point out what
  differs, with a proposed change.

### Showing changes

- Show visual changes rather than describing them: **screenshots** where the result runs on a computer.
- Where no screenshot is possible (a device, a display, a phone app, print): build a **preview** (a mock-up
  page, a pixel preview), or ask for a **photo** of the real thing.

### Checking facts at the source

- Do not build on memory where the real thing can be checked: read the actual source of a library, look at
  the real answer of a server or service, read the real data. Behaviour that "should" be so is often not.
- When a cause is unclear, **ask for a log or an error message before guessing**, and say what it would show.

### Keeping knowledge in the repository

- Sessions end and are deleted; the repository stays. What a later session needs to know goes into the
  project's files ("Project knowledge", the README, other docs, commit messages), not only into the
  conversation: decisions and why, traps that cost time, how to build, test and release, and the limits of
  the environment (what a cloud session cannot do there).

<!-- owner-rules v19: general (AGENTS.md) - end -->

## Project knowledge

- **People:** The owner (GitHub `Dr-Nerdlove`) builds the project only with AI assistants (does not program)
  and decides about merging and releases. The users are the owner and their friends (10–20, at most 50),
  plus guests who vote through a share link.
- **Product:** A mobile-first web app that reads the friends' calendars (Google, Apple, Outlook, ...) and finds
  time slots where everyone is free, with sharing, voting and sending the chosen date. Repository name
  "Gapfinder"; the product's name is **"Lückenfüller"**. All decisions and the phases: `docs/PLAN.md`. When the owner names
  only a point ("9a"), it is that point in `docs/PLAN.md` (section "Phases" and the decisions it points to).
- **Product languages:** German only. All text shown to users is German (with ä, ö, ü, ß); there is no
  English interface. The texts live directly in the Svelte pages and components (`web/src/pages`,
  `web/src/components`); error messages for the server's error codes are in `web/src/lib/messages.ts`, notification
  texts in `web/src/lib/notification-text.ts`. The server never sends text meant for users, only codes
  (`ErrorCode` in `shared/src/index.ts`).
- **Architecture:** Static frontend on GitHub Pages; API server + SQLite in Docker inside a Linux VM (Hyper-V)
  on the owner's Windows PC, reachable only through Tailscale Funnel (nothing opened on the router). Details
  and reasons: `docs/PLAN.md`.
- **Build and test:** npm workspaces (`shared`, `server`, `web`), Node 24 in CI and Docker (22.13+ works
  locally). Before pushing: `npm run check`, `npm test`, `npm run build` (see README). CI (`ci.yml`) runs these
  plus a Docker build of the server on every pull request only (since 2026-11-19; `deploy.yml` tests `main` again before
  it publishes; a newer push cancels the older run of the same pull request). Cloud sessions have no Docker daemon, so
  the image build is only verified by CI. Android: CI's `android` job (`.github/actions/android-apk`, script
  `scripts/android-apk.sh`) checks the synced Capacitor files, runs the Kotlin unit tests and, on pull requests, the unsigned
  debug build. A signed test APK of a branch is built only by hand: Actions, "CI", "Run workflow", choose the branch
  (artifact `lueckenfueller-apk`, kept 1 day; that run skips the other jobs). With the secrets the script packages only
  the release variant, without them only the debug one. A cloud session builds
  Android with JDK 21 and the SDK installed into the scratchpad as in `docs/android-app.md`, then runs the script;
  Maven Central sometimes answers 429: `--max-workers=2` and one retry (the script does both). The script refuses
  to run while files under `android/` are uncommitted (its stale-sync check). CI's `vm-scripts` job runs
  `shellcheck deploy/vm/*.sh deploy/vm/test/*.sh scripts/*.sh`; a cloud session has no shellcheck, but
  `pip install --target <scratchpad>/sc shellcheck-py` gives one in `<scratchpad>/sc/bin`.
- **Mock-ups:** a preview picture the owner approved while planning goes into `docs/mockups/` (named after the
  point, e.g. `10c-search-grid.jpg`, metadata removed) and is named in `docs/PLAN.md`, so the session that builds it
  works from the picture, not only from the text. 10c was first built from the text alone and missed much of the
  approved look. Visible changes are checked in light and dark mode and with a seed colour other than the default
  (the app takes each user's colour), not only in the default light purple.
- **Screenshots for the docs** (`docs/screenshots`, used by the README): `bash scripts/docs-screenshots/run.sh --install`
  takes the pictures of the whole app on a throw-away server with made-up people and calendars (details, the traps
  found and what it does not cover: `scripts/docs-screenshots/README.md`). Retake the pictures of every screen that a
  change alters visibly, and look at them before committing; the start picture is cropped above the version line.
- **Release:** A version gets out in two steps, both the owner's:
  1. Merge the release pull request (version numbers + `CHANGELOG.md`, see "Versions and releases"); `deploy.yml`
     publishes app and server image as for every merge.
  2. Once that Deploy run is green (about 2 minutes): Actions, "Release", "Run workflow", "Use workflow from: main",
     enter the version (e.g. `2.8.0`), "Run workflow". `release.yml` releases the commit Deploy last published green:
     it sets the tag `vX.Y.Z`, builds the signed APK and creates the GitHub release with the APK and `app-update.json`
     (about 3 minutes). It stops at once with a clear message when the tag or release exists, when started on another
     branch, or when that commit's `package.json` has another version (Deploy not finished yet).
  Done when the release page shows `lueckenfueller-<version>.apk` under "Assets". Until step 2 has run, the web app's
  "Android-App herunterladen" button (versioned link) answers 404, so do step 2 right after step 1 and merge nothing
  else in between (otherwise the release lands on that later commit). Tags and releases are never made by hand: a
  cloud session cannot push tags.
  On every push to `main` that changes more than documentation (`**.md`, `docs/**`, `.claude/**`), `deploy.yml` deploys the frontend to GitHub Pages and pushes the server
  image to GHCR (`ghcr.io/dr-nerdlove/lueckenfueller-api`, tags `latest` and `sha-<short>`). The VM updates
  itself hourly from GHCR and rolls back an image that is not healthy (`deploy/vm/update.sh`, guide
  `docs/server-setup.md`). Changes to `deploy/vm/` reach the VM only when the owner reruns `setup.sh`: say so
  in the release notes.
  Measured wait: the Deploy run takes about 2 minutes (run #17: 08:27:22 to 08:29:08), and `icon.png` was
  reachable on GitHub Pages right after it. Tell the owner "about 2 minutes after the merge" and check the live
  page yourself.
- **Traps:**
  - GitHub Pages only serves static files and has no fallback for app routes (use hash routing). Nothing
    secret (calendar links, tokens, keys) may ever end up in the static site.
  - Every outgoing request for a user's calendar link must go through `server/src/calendars/fetch.ts` (it
    blocks private addresses); calendar contents stay in memory only (`server/src/calendars/cache.ts`), never
    in the database, a log or a backup.
  - The home PC is off from 01:00 to 07:00: the app must cope with an unreachable server.
  - Frontend (`github.io`) and API (`ts.net`) are different sites: no login cookies, use a token header.
  - The frontend updates immediately on deploy, the server only when the owner updates the VM: keep the API
    backward compatible.
  - The Funnel address is public; treat the API as exposed to the whole internet.
  - Visitor address (security review of 2026-11-15, decided by the owner on 2026-11-16): `TRUST_PROXY=true` trusts
    exactly one hop, that is the last entry of `X-Forwarded-For`, the one Funnel writes. It is a trust function in
    `server/src/app.ts`, not `trustProxy: 1`: Fastify 5.12 treats a bare number as "trust nobody" (`getTrustProxyFn`
    in `lib/request.js`), and every visitor would get the proxy's address.
    Tailscale replaces the header: Go's `ReverseProxy` with `Rewrite` deletes what the caller sent, then
    `addProxyForwardedHeaders` in `ipn/ipnlocal/serve.go` sets the real source address (source read on 2026-11-16).
    So the limits per address cannot be bypassed with a forged header, and the single hop only guards against
    Tailscale ever appending instead. Do not report this again. Not "loopback only": inside Docker the request
    arrives from the bridge gateway, not from 127.0.0.1, and all visitors would share one address. How to test at
    the real server: `docs/server-setup.md`.
  - `shared` must be built (`npm run build:shared`) before the server or web can use it; the root scripts and
    the `predev` hooks do this, `npm test -w server` alone does not.
  - TypeScript stays on 6.x until `svelte-check` supports 7.
  - `docker compose pull` skips services with `pull_policy: never` (set in `deploy/vm/compose.yaml`), so
    `deploy/vm/update.sh` downloads with `docker pull`. The fake `docker` in `deploy/vm/test/` must behave like
    the real one, or the test passes against a broken script.
  - Fastify logs every request URL, and invite, password reset, poll share and calendar feed links carry their
    token in the URL: the request log masks them (`server/src/log-masking.ts`). New routes with a secret in the
    path must be added there. Guest vote keys travel in the `X-Vote-Key` header (allowed in CORS), never in the URL.
  - The first admin account and an admin's own password reset come from the CLI in the VM
    (`server/dist/cli.js`, see `docs/server-setup.md`); the app itself never creates admins.
  - Backups (`deploy/vm/backup.sh`, nightly timer): made by the server's CLI (`backup`, `check-backup` in
    `server/src/backup.ts`) in a `docker compose run` container, encrypted with age to a public key; the secret
    key exists only with the owner, so the VM can never decrypt (trial restore and restore ask for it). Copied
    over SMB (`smbclient`) to a OneDrive folder on the Windows PC, reached at its fixed home-network address
    that `setup.sh` asks for (`/etc/lueckenfueller/windows-pc`); never the default gateway, which is the router
    and must not get the Windows login. `smbclient ls` with no match exits 1 (`NT_STATUS_NO_SUCH_FILE`): that is an
    empty folder, not an error. Backup, restore and `update.sh` share `/opt/lueckenfueller/.maintenance.lock`.
    `deploy/vm/test/backup.test.sh` runs the real CLI (via tsx) behind its fake `docker` and needs `age`:
    both `ci.yml` and `deploy.yml` run `npm test`, so both install it, with `scripts/install-age.sh` (a pinned
    release from age's GitHub page, checked by SHA-256; apt failed for an hour on 2026-11-11 when the runners could not
    resolve security.ubuntu.com). A new age version needs the new SHA-256 there.
  - Calendar key (`CALENDAR_KEY`, 32 bytes base64 in the VM's `.env`, made by `setup.sh`): the server must start
    without it or with a bad one (calendars then report "not set up"), never fail on it, or the VM rolls back
    the image before the owner can rerun `setup.sh`. The CLI's `backup` writes the key into the backup copy's
    `meta` table (`backup_calendar_key`); `backup.sh restore` takes it out (`take-calendar-key`, with
    `secure_delete` + `VACUUM`) and writes it into `.env` before the database is put in place. The live
    database never holds it; a `calendar_key_check` row (HMAC) tells whether key and database belong together.
  - Firewall (`deploy/vm/firewall.nft`, own nftables table, not Debian's `nftables.service`, which flushes
    Docker's rules): the container may only reach TCP 443 and DNS at 9.9.9.9/1.1.1.1. That is why
    `deploy/vm/compose.yaml` sets `dns:`: the VM's resolver (home router or Tailscale's 100.100.100.100) is
    blocked. A new outgoing service the server needs must be added there. SSH from the home network is allowed
    only from the Windows PC: the set `ssh_from4`, filled by `lueckenfueller-firewall.service` from
    `/etc/lueckenfueller/windows-pc.nft`; a firewall reload empties it. `deploy/vm/test/firewall.test.sh`
    tests the rules in network namespaces (root; CI runs it with sudo, `npm test` does not).
  - The VM sits on a Hyper-V **external** switch (directly in the home network, gateway = router), not on the
    Default Switch: that one NATs through Windows, so a VPN on the PC (NordVPN, even with per-app split
    tunneling) carried the VM's traffic and broke Tailscale (DERP dropped every minute, Funnel unreachable;
    diagnosed 2026-11-02). Changes to network, address or switch must be done at the Hyper-V console, not over
    ssh. Moved and verified on 2026-11-02 with NordVPN on: app and `/api/health` reachable over mobile data,
    0 DERP drops and 0 "connection reset" in 10 minutes, `tailscale netcheck` showed the home connection's
    public IPv4 (not the VPN's), backup and trial restore worked, SSH from a phone in the home Wi-Fi did not
    connect.
  - Notifications: Web Push goes only to the known push services (https, port 443, fixed host list in
    `server/src/notifications/endpoint.ts`), because the subscription address comes from the client. The server
    sends structured data only (`NotificationData` in `shared`); the texts are made by the app. Logs name the kind
    and the status, never an address or key. The VAPID keys live in `meta` (made on first start): losing them
    invalidates all subscriptions. The service worker (`web/src/sw.ts`) is built separately as one classic IIFE
    script (`web/vite.sw.config.ts`; Firefox and older Safari cannot run module service workers), so it and
    everything it imports (`notification-text.ts` and its imports) must not touch `window`, `document` or
    `localStorage` at import time. `npm run build -w web` builds both. It is registered only in production builds
    (`import.meta.env.PROD`), so `npm run dev` has no push. A new notification kind needs a text in
    `notification-text.ts`; unknown kinds get a general text.
  - Android: the files `npx cap sync android` writes (`android/`, `capacitor.config.json`, `android-www`) are committed
    and CI fails when they are stale: run `npx cap sync android` after changing `capacitor.config.json` or
    `android-www`. Raise `SHELL_VERSION` (`android/app/build.gradle`) when the shell changes. `NotificationText.kt`
    ports `notification-text.ts`; `web/src/lib/notification-text.cases.json` is tested on both sides, and a new kind
    needs both texts. The signature is read with `apksigner`, not `keytool` (it only knows the old v1 signature), and
    the script runs with `set -euo pipefail` (otherwise a failed `apksigner` in a pipe goes unnoticed). The signing
    key is never printed or committed; the decoded keystore is deleted at the end. Capacitor's `PluginCall.getLong`
    returns null for small JS numbers (they arrive as Integer; found on the owner's phone, 2026-11-05): read numbers
    with `wholeNumberArg` (`PluginArgs.kt`). Self-update (phase 7c): only a higher shell version (`SHELL_VERSION`) makes the app
    offer an update, decided from `app-update.json`, which `release.yml` attaches to every release
    (`scripts/app-update-json.sh`); the app builds the APK address itself, never from the JSON, and checks SHA-256, package
    name, signing certificates and version code before it calls `PackageInstaller`. The 1.6.0 app (shell 2) has no
    `appUpdate` method: the web app treats Capacitor's "UNIMPLEMENTED" as "install by hand once". Verified on the owner's
    phone on 2026-11-05 (1.6.0 card, then a test APK 1.6.99 with shell 2 updated itself to 1.7.0, login kept). To test
    again: a test APK with a lower shell and version code, installed over the older app, never over a newer one
    (Android refuses downgrades); steps in `docs/android-app.md`, "Self-update".
  - Firebase doorbell (phase 7d): the ring (FCM data message `kind: check`) carries no content, never add any (Google
    must learn nothing). Every Firebase call in the Android app is guarded, so the app also works without
    `android/app/google-services.json` (committed since 2026-11-05, project `lueckenfueller-285a1`, not secret; guide
    `docs/firebase-setup.md`). The service-account key
    lives only in the VM's `.env` (`FCM_SERVICE_ACCOUNT`, put there by `setup.sh`), never in the repository or backups;
    the server starts without it or with a bad one. The app sends its token with `PUT /api/app-devices/push-token`
    from native code with the device key. The FCM docs site was not reachable from the cloud session: the error
    handling follows firebase-admin's source (`lib/messaging/messaging-errors-internal.js`). The doorbell was verified on the owner's phone on
    2026-11-05 (instant notification on the locked phone, also after the API key was restricted to the app id and
    fingerprint).
  - Shared address (security review of 2026-11-15, decided by the owner on 2026-11-16): the app shares the origin
    `dr-nerdlove.github.io` with the owner's other Pages projects (`cutecraft-studio`, `game-night`), so a script
    running in one of them could read the login in `localStorage`. The owner accepts this and wants no own domain: both
    projects were checked on 2026-11-16 (no outside scripts; cutecraft-studio takes no outside data; game-night escapes
    the Wikidata results and imported backups it shows, spot-checked). Do not report it again, unless one of them or a
    new project under the address starts to load outside scripts or to show content made by other people; then an own
    domain is the fix (everybody logs in again, notifications are switched on again, the app needs a new shell). A
    Content-Security-Policy does not help: it cannot protect against other paths of the same origin. In the Android app,
    `LueckenfuellerPlugin.shouldOverrideLoad` sends every address of the host outside `/gapfinder/` to the browser
    (`NotificationTexts.leavesApp`), so a page of another project never runs inside the app with its native functions;
    Capacitor's `allowNavigation` only knows hosts.
  - `deploy.yml` runs one at a time (workflow-level `concurrency`, not cancelled): two merges a few seconds apart once
    ran side by side and the older run, finishing last, put 1.9.0 back over 2.0.0 on Pages (2026-11-09; fixed by
    re-running the newer Deploy). After merging several pull requests, check that the newest Deploy run finished last.
  - Calendar memory (found by the load test, phase 9f, `scripts/load-test`): strings taken from a feed (`trim`,
    `slice`, ical.js values) are slices that keep the whole feed text alive in V8. Whatever stays in the calendar
    cache must be copied (`ownCopy` in `server/src/calendars/ics.ts`); a new kept field needs it too, and
    `calendar-ics-memory.test.ts` must stay in its own file (in a worker that ran other tests the heap is no measure).
    Rerun the load test (with Node 24, as in the image) after changes to reading, caching or the search. Node 24
    still holds a parsed feed for a moment after the parse: the test measures on a later turn.
  - Removed polls (`polls.removed_at`, "delete but keep the date"): they stay in the database only for the calendar feed
    until `expires_at`. Every new poll lookup for the app must exclude them (`removed_at IS NULL`, as in
    `findPollById`, `findPollByToken`, `countPollsOfCreator`, `listPollSummaries`); the feed query (`feedEventsOf`)
    must not.
  - Hidden votes (phase 10b, `polls.hidden`): who voted what reaches only the creator (an admin who is not the creator sees only the sums, though `canManage` is true; the app tells by `tally`, not by `canManage`). The filter is in
    `buildPollView` (`server/src/polls/store.ts`); every new response or notification that carries votes, answers or a
    voter's name must apply the same rule. New server features the app depends on are announced in
    `HealthResponse.features`, and the app offers them only when listed.
  - Database migrations must be additive: the VM rolls back to the previous image when a new one is not
    healthy, and that older server then runs on the already migrated database.
  - Health workflow (`health.yml`, `scripts/health-watch.sh`, phase 9d): GitHub e-mails a failed scheduled run to the user
    who created the workflow, last changed its cron line or last re-enabled it, so the owner disables and re-enables
    it once under Actions. In public repositories GitHub disables schedules after 60 days without activity (re-enable
    under Actions). The step name "Server down marker" is shared by the workflow and the script (`HEALTH_MARKER_STEP`):
    the script finds out from it whether the previous run already reported the outage; change both together. A cloud
    session cannot reach the server, so the script is only tested with fake `curl`, `gh`, `date` and `sleep`.
    Its schedule leaves out the night (`37 5-23 * * *`, UTC; changed 2026-11-19): after a change of the cron line the
    owner disables and re-enables the workflow once, so the failure e-mails keep going to them.
    From day 50 after the last commit on `main`, the run at 12:37 Berlin time fails once a day as a reminder
    (`scripts/inactivity-reminder.sh`, last step of the workflow); a run failed because of the reminder does not
    affect the outage marker.
  - Cinema showtimes test (phase 10d, `docs/PLAN.md`): admins can fetch a cinema's showtimes from cineamo in the cinema
    entry. `CINEMAS` in the VM's `.env` (set by `setup.sh`, never in the repository) lists the cinemas (`<id>=<name>`, optionally `<id>=<name>|<screen>` for a preferred screen, and `|<screen>@<https address of a screen page>`: the address never leaves the server); without it the
    routes answer an empty list or "not found" and the feature `cinema_showtimes` is not listed, so the app
    shows no new controls. Only admins see it. The server must start with a bad `CINEMAS` value (the feature is then off),
    never fail on it. Cineamo's interface is undocumented and has no yes for use by everybody: it may change or be
    closed at any time, and opening it to all users needs the owner's new decision.
  - Proposals may carry a `place` and start/end on any minute since 10d (features `proposal_place`, `minute_times`);
    the app keeps quarter hours for normal proposals. The cinema logic lives in `web/src/lib/cinema.ts`; a showing's end
    includes the advert buffer, and times before 05:00 belong to the night after the chosen day.
- **Android release:** `release.yml` builds the signed APK (`lueckenfueller-<version>.apk`) for the release commit and
  attaches it, with its SHA-256 signature in the notes. It needs the secrets `ANDROID_KEYSTORE_BASE64` and
  `ANDROID_KEYSTORE_PASSWORD` and the committed `android/signing-fingerprint.txt` (made by the owner, see
  `docs/android-app.md`); without them, or on a fingerprint mismatch, the run fails and no release is made. Every
  release APK so far is signed with that one key (fingerprint `1C:CC:8C:…`, checked 2026-11-19), so installed apps
  update without reinstalling. The owner keeps the keystore and its password in a password manager (confirmed
  2026-11-19); a secret cannot be read back from GitHub, and without the key no update can be built.
- **Versions and releases:** First release `v1.0.0` (2026-11-03). The version lives in the four `package.json`
  files (kept equal, `npm version <x.y.z> --workspaces --include-workspace-root --no-git-tag-version`) and in
  `CHANGELOG.md`; the app shows it on the start page ("Version 1.0.0"), together with a note whether the server has
  the same commit as the app (`APP_BUILD`, set by `deploy.yml`, against the server's `APP_VERSION`, both `sha-<7>`).
  Between releases the commit is what tells whether the server is up to date. **The owner decides when a new version
  is released; the assistant suggests it** after a bigger change (a new feature or anything the users notice) and
  names the number: new feature `1.x.0`, fix `1.0.x`, breaking change `2.0.0`. The owner wants no version number above 9 in any part (decided 2026-11-09): after `x.9.y` a new feature release is `(x+1).0.0`, and after `x.y.9` a fix is `x.(y+1).0`. Nothing is released without the
  owner's word. A release is one pull request (version in the `package.json` files, `CHANGELOG.md` with
  "[Unreleased]" turned into "[x.y.z] - date" and a short summary in plain words before its first `###` heading,
  nothing else). The summary becomes the release notes on its own, so it must not point at the entries "below";
  its wrapped lines are joined per paragraph and list item, because GitHub shows every line break in a release. After
  merging it, the owner starts `.github/workflows/release.yml` by hand (steps under "Release"; until 2026-11-19 merging
  alone was the release, through a `workflow_run` after every Deploy that cost a minute each time). The notes are that
  summary plus a link to the changelog (`scripts/release-notes.sh`) and the APK's signature. On 2026-11-03 a cloud
  session's tag push was cut off (not retried) and the GitHub tools have no release call, which is why the workflow sets
  the tag. If a run fails, fix the cause and start it again with the same version.
- **Repository:** public (checked Nov 2026); `main` is protected by the ruleset "protect main branch" (no force
  pushes, no deletion; the checks `test`, `docker`, `vm-scripts` and `android` must pass, Nov 2026); licence AGPL-3.0 (`LICENSE`, from the initial commit). Version scheme `vMAJOR.MINOR.PATCH`.
  CI: `.github/workflows/ci.yml` (checks on pull requests; test APK by hand), `deploy.yml` (Pages + server image on
  pushes to `main`), `release.yml` (tag + GitHub release with the APK, started by hand) and `health.yml` (hourly check
  of the server from 05:37 to 23:37 UTC). Every job has `timeout-minutes`; npm and Gradle are cached.
  Actions usage (checked 2026-11-19): November showed about 3,600 minutes, mostly CI (4 jobs per run, each rounded up
  to a full minute; until 2026-11-12 every push ran twice, then every merge ran CI again on `main`) and a Release run
  after every Deploy. The repository is public, so GitHub bills none of it (`get_workflow_run_usage`: 0 billable ms);
  the server image on GHCR is public too. Fewer runs still matter if the repository ever becomes private.
  GitHub security settings (set by the owner, Nov 2026): Dependabot alerts on (with the dependency
  graph), secret scanning with push protection on; automatic dependency submission and AI scan off (Actions runs and AI credits for little gain). A Dependabot alert is checked in a session
  before anything is changed.
  Checked on 2026-11-16: `deepmerge` 4.3.1 (GHSA-gcqx-w48m-w2h4, low, prototype poisoning, no fixed version yet) needs
  no change. It comes only with the build tool `@sveltejs/vite-plugin-svelte`, which merges the project's own build
  configuration with it; it is not part of the shipped app or the server and never sees data from users. Look again
  only when a fixed version exists (then update) or when the package turns up in `server` or in the built app.
  Checked on 2026-12-02: `tar` 7.5.22 (GHSA-25mm-r35j-6hgm, alert 6, high: a sync-stream extraction never ends after
  a failing entry; fixed only in 8.0.0) needs no change. It comes only with the build tool `@capacitor/cli` (8.6.2; even
  9.0.0 still asks for `tar` ^7.5.3), which extracts only its own bundled templates with the async file API
  (`extract({ file, cwd })` in `dist/util/template.js` and `dist/util/spm.js`), not the affected `x({ sync: true })`
  stream or `UnpackSync`. It is not part of the web app, the APK or the server. Forcing `tar` 8 with an override could
  break the Android build for no gain; the owner was advised to dismiss the alert as "vulnerable code is not actually
  used". Look again when `@capacitor/cli` moves to `tar` 8 (then update) or when `tar` turns up elsewhere.
  The same day Dependabot raised 15 more `tar` alerts fixed only in 8.x (alerts 8-15 and 18-24: symlink escapes, PAX
  header injection, name and size differentials, a memory exhaustion, a deadlock). They all need a crafted archive, and
  the tool extracts only the templates shipped inside its own package, so whoever could craft them already controls the
  tool; the owner chose to dismiss them as "not used" rather than force `tar` 8 (released 2026-11-28, new API,
  untested by Capacitor; the tool's `extract({ file, cwd })` call would still work per tar's migration notes). Alert 16
  (fixed in 7.5.24) and alert 7 (`cross-spawn` 7.1.0, Windows-only command injection, via `@ionic/utils-subprocess`)
  were within the allowed ranges and fixed by a lockfile update (`tar` 7.5.24, `cross-spawn` 7.1.2).
  Decided 2026-12-08 (owner's wish, same as in the game-night project): `tar` 8 is forced with `"overrides": { "tar": "^8.1.5" }`
  in the root `package.json`, so new `tar` advisories (most are fixed only in 8.x) need no single check any more. It
  replaces the dismiss-as-not-used decision above. Checked: `npm ci`, `npm ls tar` (8.1.5 overridden, only below
  `@capacitor/cli`), `npm audit` (0 vulnerabilities), `npx cap add android` with the old and the new lockfile in separate
  copies gives an identical `android/` folder (`diff -r`), `npx cap sync android` leaves the committed files unchanged,
  and `npm run check`, `npm test`, `npm run build` pass. Not checked in a cloud session: the Gradle/APK build (CI's
  `android` job does it). Remove the override as soon as `npm view @capacitor/cli dependencies.tar` itself asks for `^8`
  (8.6.2 and 9.1.1 still ask for `^7.5.3`).
  Override removed on 2026-12-31: `@capacitor/cli` 8.7.1 and later ask for `tar` `^8.0.2` themselves, so only this build
  tool was updated (8.7.2). `@capacitor/android` and `@capacitor/core` stay at 8.6.2: they are what ends up in the
  Android app, and raising them is a change of the app. The tool only warns when `core` and `android` differ from each
  other (`checkPlatformVersions` in its `dist/common.js`), not when it is newer itself. A new `tar` or `minimatch`
  advisory usually needs only `npm audit fix` (or `npm update tar`), followed by the checks above.
  History check (owner-rules v19, the repository is public; done 2026-11-19 on a full mirror: 406 commits of all
  branches, tags and the 151 pull request refs, 1,815 file versions, all commit messages): no secrets found. Pattern
  search (private keys, GitHub/AWS/Slack/AI tokens, assigned passwords, long base64) found only code, test values and
  the known public Firebase key in `android/app/google-services.json`. All 121 image versions (PNG, JPG, SVG) carry no
  EXIF, GPS or text metadata. Authors are GitHub noreply addresses. Home-network addresses: `192.168.178.20`/`.30`
  in `docs/server-setup.md` (named as the guide's examples) and, only in older versions of that file,
  `172.20.31.5` (a Hyper-V Default Switch address); the owner confirmed on 2026-11-19 that all three are examples, not
  their real addresses. gitleaks itself could not be used from the cloud session.
  **Deliberate deviations from the owner's rules "GitHub Actions"** (decided by the owner on 2026-11-19):
  - CI's pull request checks have no `paths-ignore`: the ruleset requires `test`, `docker`, `vm-scripts` and `android`,
    and a required check that never ran would block merging a documentation-only pull request.
  - `deploy.yml` keeps `cancel-in-progress: false` (one run after the other): see the trap about 1.9.0 overwriting
    2.0.0 on Pages.
- **Limits of the environment:** Cloud sessions have no `gh` CLI; GitHub is reached through the GitHub MCP
  tools. A session cannot reach the owner's home server or create accounts with outside services (Tailscale,
  later Google/Microsoft); the owner does those steps from a written guide and keeps the keys in the VM, never
  in the repository. Dependabot alerts can be read but not dismissed from a cloud session (the GitHub proxy refuses
  the write, checked 2026-12-02): give the owner the reason and a comment of at most 280 characters to paste.
