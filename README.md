# Portfolio Back Office (`admin/`) — Full Project Description & Functionalities

A **zero-dependency, local-only CMS and static site generator** built with Node.js (`>= 18`), vanilla JavaScript, and HTML/CSS. It manages all portfolio content in a single structured JSON source (`data/portfolio-data.json`), compiles it into a static frontend (`index.html`, `config.js`, `i18n.js`, `diagrams.js`) for GitHub Pages, and stays completely excluded from the public deployment via `.gitignore`.

---

## 1. Architecture & Repository Separation

```text
zakariae-chelle/
├── admin/                        # Local back office (excluded from public deploy)
│   ├── server.js                 # HTTP server, auth, REST API, Ollama & GitHub integrations
│   ├── lib/
│   │   ├── builder.js            # Static site compiler (JSON + template -> public files)
│   │   ├── validate.js           # Schema & link validation (errors block save, warnings advise)
│   │   ├── store.js              # Atomic JSON persistence, optimistic locking, 50-slot backups
│   │   ├── i18n.js               # SHA-1 translation freshness tracking & orphan pruning
│   │   └── git.js                # Shell-safe Git wrapper (execFile)
│   ├── public/                   # Back-office SPA (zero frameworks, XSS-safe DOM builder)
│   │   ├── index.html
│   │   ├── admin.css
│   │   └── js/
│   │       ├── core.js           # State, API client, toasts, modals, field helpers
│   │       ├── editors.js        # Reusable master/detail list & repeater editors
│   │       ├── diagram-editor.js # Interactive SVG drag-and-drop & LR/TB layout editor
│   │       ├── views-content.js  # Profile, Featured, More, Skills, Experience & Education
│   │       ├── views-tools.js    # Overview, Translations, Live Preview, Publish, History
│   │       ├── assistant.js      # Slide-over local Ollama AI Assistant drawer
│   │       └── app.js            # Navigation, hash routing, save/discard/quit lifecycle
│   ├── template/
│   │   └── index.template.html   # HTML template with {{PLACEHOLDER}} tokens & SVG icon symbols
│   └── test/
│       └── run.js                # Automated test suite (builder, diagrams, security, data)
├── data/
│   ├── portfolio-data.json       # Single source of truth for all portfolio content & i18n
│   └── .backups/                 # Automatic timestamped snapshots (up to 50 retained)
├── mobile/                       # Android WebView companion app (com.zakariaechelle.backoffice)
├── resources/CV/                 # Uploaded English & French PDF resumes
├── diagram.js                    # Shared SVG architecture diagram engine (public + admin)
├── index.html, config.js,        # Compiled public static site artifacts
│   i18n.js, diagrams.js
├── start-admin.{bat,ps1,sh}      # Localhost launchers
├── start-admin-lan.bat           # LAN mode launcher (for mobile access over Wi-Fi)
├── sync-admin-private.bat        # Mirrors admin/, data/, mobile/ to private admin repo
└── setup-portfolio.bat           # Merges private admin repo with public portfolio repo
```

---

## 2. Core Functionalities

### A. Content Management Views (`views-content.js`)

1. **Overview Dashboard (`#/overview`)**
   - Live counters for visible Featured projects, More projects, Skill groups, Experience roles, and Hidden items.
   - Interactive architecture flow diagram (`Back office → portfolio-data → Builder → front/ → Git push → GitHub Pages`).
   - Validation **Checks** panel listing errors (blocking save) and warnings, each clickable to jump directly to the offending field.
   - Translation progress bars per language (`fr`, `es`, `ar`) showing translated, outdated, and missing counts.

2. **Profile & Site Settings (`#/profile`)**
   - **Identity & Hero**: Name, title, headline (supports `<em>…</em>` highlight), lead paragraph, availability status badge, and location.
   - **About & Contact**: Two-paragraph bio, primary & academic emails, GitHub & LinkedIn URLs.
   - **CV / Resume Upload**: Direct PDF upload for English (`en`) and French (`fr`) resumes (`POST /api/cv?lang=…`, max 12 MB, validated by `%PDF-` magic bytes), stored in `resources/CV/` and automatically triggering a site rebuild.
   - **Quick Facts & Animated Numbers**: Reorderable key/value facts and About-section stat counters (manual values or automatic counts for `projects` and `roles`).
   - **Hero System Pipeline**: Reorderable pipeline steps with a live visual strip preview.
   - **Technology Marquee**: Drag/reorderable scrolling tag list.
   - **SEO & Sharing**: Browser tab title (`metaTitle`), meta description (with character counter), canonical `siteUrl`, Open Graph / Twitter Card tags, and Schema.org `Person` JSON-LD generation.

3. **Featured Projects (`#/featured`) & More Projects (`#/more`)**
   - Master/detail editor with **Add**, **Duplicate**, **Reorder (`↑`/`↓`)**, **Hide/Show on site**, and **Delete** controls.
   - **Featured Projects**: Full case-study fields (`Title`, `Category`, `Subtitle`, `Status badge`, `Description`, `Problem`, `Core`, `System`, `Value`, `Technologies`, `GitHub / Demo / Report` links) plus an embedded **Architecture Diagram Editor**.
   - **More Projects**: Compact card fields (`Title`, `Category`, `SVG Icon` picker from template symbols, `Description`, `Note`, `Technologies`, links).
   - **Promote / Demote**: One-click conversion between *Featured* (with starter diagram) and *More* projects.
   - **GitHub Repository Importer (`POST /api/github/import`)**: Paste any `https://github.com/owner/repo` URL to automatically fetch repo metadata, topics, primary language, homepage, and README summary into a new project draft.

4. **Skills, Experience & Education (`#/skills`, `#/experience`)**
   - **Skills**: Grouped skill cards with SVG icon selector and tag editor.
   - **Experience & Education**: Tabbed editor for work roles (role, company, location, dates, multi-line bullet repeater, tech tags) and academic entries (degree, school, date).

---

### B. Interactive Architecture Diagram Editor (`diagram.js` & `diagram-editor.js`)

Shared between the admin preview and the live public portfolio so previews match production 1:1.

- **Two Layout Modes**:
  - **Auto Layout (`mode: 'auto'`)**: Topological longest-path layering (`rankNodes`) with neighbor-barycenter ordering. Supports switching between **Horizontal (`→ LR`)** and **Vertical (`↓ TB`)** flow directions.
  - **Custom Placement (`mode: 'spec'`)**: Drag any node directly on the Desktop SVG preview to position it freely. Connected Bézier edges and arrowheads dynamically re-route (`pathFor`) in real time while dragging, and the SVG canvas expands automatically if nodes are placed near edges.
- **Node & Edge Controls**:
  - Node types (`KINDS`): `ai` (AI core), `data` (Data), `svc` (Service), `watch` (Monitoring).
  - Edge styles: `f` (solid flow arrow), `c` (dashed control arrow), `b` (two-way bidirectional arrow with animated dual packets).
  - Numeric `X` / `Y` coordinate inputs in custom mode for pixel-exact alignment, plus a **Reset to auto layout** button.
  - Live **Desktop** and **Mobile (2-column responsive grid)** previews.

---

### C. Multilingual Localization (`admin/lib/i18n.js` & `#/i18n`)

- Manages translations for **French (`fr`)**, **Spanish (`es`)**, and **Arabic (`ar`, with RTL textarea direction)** against dynamically extracted English keys from `builder.js`.
- **Freshness Tracking (`i18nSources`)**: Stores an 8-char SHA-1 hash of the English source text for every translated key. If English content is edited later, existing translations are automatically flagged as **Outdated** instead of silently going stale.
- **Workflow Tools**:
  - Filter by `All`, `Missing`, or `Outdated`, plus live keyword search.
  - **Auto-translate via Local Ollama (`POST /api/i18n/translate`)**: Translates missing/outdated strings in batches of 8 using a locally running Ollama instance (`127.0.0.1:11434`), preserving technical terms.
  - **Export Missing JSON / Import JSON**: Offline/external translation workflow.
  - **Mark Reviewed**: Clears `outdated` flags when a translation is still accurate.
  - **Prune Orphans**: Removes translation keys belonging to deleted content.

---

### D. Built-in Local AI Assistant (`assistant.js`)

- Accessible from the top bar (**`✦ Assistant`**) as a slide-over side drawer.
- Connects to local **Ollama** (`/api/assistant/models`, `/api/assistant/chat`) with automatic detection of running/installed models and manual model selection.
- Optional **Include portfolio draft** toggle injects a compact summary of the current profile, projects, and skills into the system prompt.
- Includes one-click quick prompts (**Improve pitch**, **Suggest diagram**, **Check i18n gaps**) and copy-to-clipboard on replies.

---

### E. Static Site Builder & Live Preview (`builder.js` & `#/preview`)

- **Deterministic Build (`npm run build` / on Save)**:
  - Compiles `data/portfolio-data.json` + `admin/template/index.template.html` into `index.html`, `config.js`, `i18n.js`, and `diagrams.js`.
  - Only writes files whose contents actually changed.
  - Escapes all user content (`esc`, `escEm`) to prevent HTML/XSS injection.
- **Live Preview (`#/preview`)**:
  - Embedded `/preview/` iframe with viewport presets (**Desktop `100%`**, **Tablet `820px`**, **Mobile `390px`**), live **EN / FR / ES / AR** language switching, reload, and open-in-new-tab controls.

---

### F. Validation, Persistence & Backup History (`validate.js`, `store.js`, `#/history`)

- **Validation**: Checks required fields, email formats, `http(s)` URLs, unique slug IDs, diagram node/edge integrity, and CV file presence. Errors block saving (`422`); warnings appear as tips.
- **Optimistic Locking**: Every load returns a SHA-1 `rev` hash of `portfolio-data.json`. Saving with a stale `rev` returns `409 Conflict` with options to reload or download unsaved edits.
- **Atomic Writes & Rolling Backups**: Writes via `.tmp` + `renameSync`. Every save (`save`, `review`, `prune`, `cv-en`, `cv-fr`) archives the previous `portfolio-data.json` in `data/.backups/`, keeping the **last 50 backups**.
- **History & Restore (`#/history`)**: Inspects any backup with a diff summary (project counts & profile changes) and loads it into the editor as an unsaved draft so nothing is overwritten until explicitly saved.

---

### G. Pre-Publish Health Check & Git Publishing (`git.js` & `#/publish`)

- **Pre-Publish Health Check (`POST /api/health`)**:
  1. Runs full data validation.
  2. Checks translation completeness across `fr`, `es`, `ar`.
  3. Performs concurrent `HEAD` requests on all unique external project links (`github`, `demo`, `report`) to detect broken URLs.
  4. Executes the automated test suite (`admin/test/run.js`).
- **Git Manager (`GitManager`)**:
  - Displays current branch, upstream tracking, ahead/behind counts, changed files, and commit history.
  - Supports **Fetch**, **Pull (`--ff-only`)**, **Show changes (colorized `git diff`)**, **Commit only**, **Push**, and **Commit & push**.
  - Warns if there are unsaved editor changes before committing.

---

### H. LAN Mode & Android Companion App (`mobile/`, `start-admin-lan.bat`)

- **LAN Mode (`ADMIN_LAN=1`)**: Binds the server to `0.0.0.0`, whitelists local IPv4 LAN interface addresses in `Host`/`Origin` checks, and prints a clickable phone URL with the session token.
- **Android App (`mobile/`)**: A lightweight native Android WebView wrapper (`com.zakariaechelle.backoffice`, min SDK 24 / target SDK 34) packaged as `PortfolioBackOffice.apk` for accessing the back office from a phone on the same Wi-Fi network.

---

## 3. Security Design (`admin/server.js` & `admin/test/run.js`)

Even though the back office runs locally, it enforces strict localhost hardening:

| Threat / Vector | Defense Implemented |
| :--- | :--- |
| **Unauthorized Access** | Random 24-byte hex `TOKEN` at startup (or `ADMIN_TOKEN` env); constant-time `crypto.timingSafeEqual` check; one-time `/?t=<token>` login sets `HttpOnly; SameSite=Strict` cookie (`zc_admin`). |
| **DNS Rebinding** | Strict `Host` header validation (`127.0.0.1:<port>`, `localhost:<port>`, plus LAN IPs only when `ADMIN_LAN=1`); rejects foreign hosts with `421`. |
| **CSRF / Cross-Origin** | State-changing `/api/*` routes verify `Sec-Fetch-Site` (`same-origin`/`none`) and `Origin` header, require `application/json` (or `application/pdf` for CVs), and emit **zero CORS headers**. |
| **XSS & Content Injection** | Strict `Content-Security-Policy` headers (`script-src 'self'`, `object-src 'none'`); admin UI builds DOM exclusively via `ZC.h` (`textContent`, never `innerHTML`); builder HTML-escapes all fields. |
| **Path Traversal** | `serveFile` resolves paths and asserts `file.startsWith(root + path.sep)` and blocks null bytes. |
| **Shell Injection** | `GitManager` invokes `git` exclusively via `execFile` with argument arrays and `GIT_TERMINAL_PROMPT=0` (never a shell). |
| **Malicious Uploads** | CV endpoint enforces `application/pdf`, 12 MB cap, `%PDF-` header check, and strict `resources/CV/` target path containment. |

---

## 4. Commands, Scripts & Launchers

| Command / File | Purpose |
| :--- | :--- |
| `npm run admin` / `start-admin.bat` / `.ps1` / `.sh` | Starts the local back office on `http://127.0.0.1:3333` (auto-increments port if busy) and opens the authenticated URL in the browser. |
| `start-admin-lan.bat` | Starts the back office with `ADMIN_LAN=1` for desktop + phone access on local Wi-Fi. |
| `npm run build` | Compiles `data/portfolio-data.json` into `index.html`, `config.js`, `i18n.js`, and `diagrams.js`. |
| `npm run serve` | Serves the built public site locally via `scripts/serve.js`. |
| `npm test` | Runs `admin/test/run.js` on an isolated temp copy (verifies deterministic build, LR/TB/spec diagrams, server security defenses, optimistic locking, escaping, backups, and git injection safety). |
| `sync-admin-private.bat` | Mirrors `admin/`, `data/portfolio-data.json`, `mobile/`, and launchers to the separate private `zakariae-chelle-admin` Git repository. |
| `setup-portfolio.bat` | Combines the private admin repository with the public `zakariae-chelle` repository on a new machine and runs an initial build. |
