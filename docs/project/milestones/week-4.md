# 🛡️ Week 4 Milestone: Security, Hardening, Polish & Deployment

**Goal:** Perform end-to-end regression testing, security hardening (rate limiting, helmet, sanitized logs), mobile responsiveness audit, database indexing audit, and production deployment.

---

## 👥 Member Breakdown & Commit Tasks

### 💻 Member 1: Backend Engineer
**Branch:** `feat/backend-week4`

| Commit # | Conventional Commit Message | Target Files | Description |
| :--- | :--- | :--- | :--- |
| **Commit 1** | `feat(security): configure helmet, cors, and api rate limiting` | `backend/server.js`<br>`backend/package.json` | Adds `helmet` HTTP headers, restricts CORS origins, and limits burst requests via `express-rate-limit`. |
| **Commit 2** | `chore(logging): redirect test logs to tests directory with opt-in flag` | `backend/tests/testCrud.js` | Modifies test runner to output directly to stdout, eliminating stray log pollution in project root. |
| **Commit 3** | `test(e2e): execute full CRUD audit covering all 10 platform collections` | `backend/tests/testCrud.js` | Runs comprehensive automated suite verifying auth, modules, levels, attempts, progress, badges, and feedback. |
| **Commit 4** | `chore(env): validate production environment configuration and secrets` | `backend/.env.example`<br>`backend/config/db.js` | Verifies environment variable fallbacks, TLS MongoDB URI compatibility, and strong secret enforcement. |
| **Commit 5** | `ci(deploy): add dockerfile and production container configuration` | `backend/Dockerfile`<br>`backend/.dockerignore` | Builds lightweight multi-stage Node.js container setup for cloud hosting deployment. |

---

### 🗄️ Member 2: Database Engineer
**Branch:** `feat/db-week4`

| Commit # | Conventional Commit Message | Target Files | Description |
| :--- | :--- | :--- | :--- |
| **Commit 1** | `perf(profiling): execute query explain plans and index usage audit` | `docs/architecture/database-schema.md` | Profiles query execution plans (`explain('executionStats')`) to ensure all hot queries leverage indexes. |
| **Commit 2** | `chore(db): create database backup and restore automation script` | `backend/scripts/backupDb.js` | Writes automated script dumping database collections to compressed BSON/JSON archives for backup. |
| **Commit 3** | `chore(seeds): implement production sanitization check in seedAll script` | `backend/seed/seedAll.js` | Adds production guard preventing accidental sample data overwrites in live production databases. |
| **Commit 4** | `feat(db): establish MongoDB Atlas connection resilience and retry logic` | `backend/config/db.js` | Configures Mongoose connection pooling (`maxPoolSize: 10`), heartbeat intervals, and auto-reconnects. |
| **Commit 5** | `docs(ops): finalize production database runbook and monitoring guide` | `docs/project/deployment.md` | Documents cluster sizing, backup retention, alerting policies, and disaster recovery procedures. |

---

### 🎨 Member 3: Module & Curriculum Designer
**Branch:** `feat/curriculum-week4`

| Commit # | Conventional Commit Message | Target Files | Description |
| :--- | :--- | :--- | :--- |
| **Commit 1** | `feat(content): design Module 6 Freedom of Expression and Thought (Article 12-14)` | `backend/seed/seedModules.js` | Authors stories on child voice, student councils, freedom of opinion, and respectful dialogue. |
| **Commit 2** | `feat(quizzes): author 8 multi-difficulty questions for Module 6` | `backend/seed/seedModules.js` | Authors questions assessing freedom of speech vs preventing cyberbullying and misinformation. |
| **Commit 3** | `docs(knowledge): finalize child rights knowledge base articles and cases` | `backend/seed/seedModules.js` | Seeds real-world inspiring case studies of youth advocates and UNCRC landmark breakthroughs. |
| **Commit 4** | `test(content): conduct user acceptance testing for reading accessibility` | `docs/project/uat-report.md` | Reviews clarity, typography readability, and question fairness with representative young learners. |
| **Commit 5** | `docs(handbook): assemble complete child rights learning handbook` | `docs/project/curriculum-handbook.md` | Compiles full educational syllabus, rights cross-references, and glossary of child protection terms. |

---

### 🖥️ Member 4: Frontend Engineer
**Branch:** `feat/frontend-week4`

| Commit # | Conventional Commit Message | Target Files | Description |
| :--- | :--- | :--- | :--- |
| **Commit 1** | `feat(knowledge): build knowledge hub article browser and search` | `frontend/src/pages/KnowledgeHub.jsx`<br>`frontend/src/components/ArticleCard.jsx` | Builds searchable, categorized view for Article, FAQ, and Case Study educational resources. |
| **Commit 2** | `feat(a11y): perform mobile responsive audit and accessibility polish` | `frontend/src/index.css`<br>`frontend/src/components/Navbar.jsx` | Optimizes touch targets, color contrast ratios, screen-reader labels, and mobile viewport styling. |
| **Commit 3** | `feat(sound): integrate optional audio sound effects and audio toggle` | `frontend/src/utils/soundEffects.js` | Adds gentle chime sounds for correct quiz answers, badge unlocks, and level completions with mute toggle. |
| **Commit 4** | `build(prod): configure production bundle optimization and compression` | `frontend/vite.config.js` | Configures rollup chunk splitting, asset minification, and gzip/brotli production readiness. |
| **Commit 5** | `ci(deploy): configure static hosting deployment and spa rewrite rules` | `frontend/vercel.json`<br>`frontend/Dockerfile` | Configures production SPA routing rules and client deployment configuration. |
