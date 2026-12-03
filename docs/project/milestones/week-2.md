# 📖 Week 2 Milestone: Core Modules & Level Progression Engine

**Goal:** Implement educational module browsing, interactive level maps, progressive unlocking mechanisms, and the dedicated progress service.

---

## 👥 Member Breakdown & Commit Tasks

### 💻 Member 1: Backend Engineer
**Branch:** `feat/backend-week2`

| Commit # | Conventional Commit Message | Target Files | Description |
| :--- | :--- | :--- | :--- |
| **Commit 1** | `feat(modules): implement module and level CRUD controllers` | `backend/controllers/moduleController.js`<br>`backend/controllers/levelController.js`<br>`backend/routes/moduleRoutes.js` | Builds controllers and routes for listing published modules and levels, with admin-protected creation and updates. |
| **Commit 2** | `feat(services): extract progress initialization to dedicated progressService` | `backend/services/progressService.js`<br>`backend/controllers/progressController.js` | Creates encapsulated `progressService.getOrCreateProgress` to enforce DRY initialization of level status. |
| **Commit 3** | `feat(routes): restructure RESTful level paths under module parent resource` | `backend/routes/moduleRoutes.js`<br>`backend/routes/levelRoutes.js` | Mounts `GET /api/modules/:moduleId/levels` while retaining backwards-compatible aliases. |
| **Commit 4** | `feat(security): enforce select:false projection for quiz correct answers` | `backend/models/Quiz.js`<br>`backend/controllers/quizController.js` | Conceals `correctAnswer` in default queries to prevent answer sniffing on student clients. |
| **Commit 5** | `test(progression): write integration tests for level locking and access` | `backend/tests/testCrud.js` | Adds integration assertions verifying Level 2 remains locked until Level 1 quiz passing threshold is met. |

---

### 🗄️ Member 2: Database Engineer
**Branch:** `feat/db-week2`

| Commit # | Conventional Commit Message | Target Files | Description |
| :--- | :--- | :--- | :--- |
| **Commit 1** | `feat(db): optimize level ordering index and module lookups` | `backend/models/Level.js`<br>`backend/models/Module.js` | Adds index `{ isPublished: 1, order: 1 }` for high-throughput module listing queries. |
| **Commit 2** | `feat(models): implement quiz attempt tracking schema and indices` | `backend/models/QuizAttempt.js` | Enforces indexing on `{ userId: 1, quizId: 1, completedAt: -1 }` for rapid attempt history lookups. |
| **Commit 3** | `refactor(progress): optimize document population without roundtrips` | `backend/controllers/progressController.js` | Eliminates redundant `findById` roundtrips after creation by using direct document `populate()`. |
| **Commit 4** | `feat(db): implement cascading level cleanup on module deletion` | `backend/controllers/moduleController.js` | Ensures associated `Level` and `Quiz` documents are cleanly purged when an admin deletes a parent module. |
| **Commit 5** | `test(db): validate schema validation boundaries and cast error handlers` | `backend/middleware/errorMiddleware.js` | Confirms invalid MongoDB ObjectIds and duplicate constraint violations return clean HTTP 400/409 codes. |

---

### 🎨 Member 3: Module & Curriculum Designer
**Branch:** `feat/curriculum-week2`

| Commit # | Conventional Commit Message | Target Files | Description |
| :--- | :--- | :--- | :--- |
| **Commit 1** | `feat(content): design Module 2 Child Protection and Anti-Abuse (Article 19)` | `backend/seed/seedModules.js` | Authors safety narrative, safe-touch concepts, trusted adult networks, and confidential reporting guidance. |
| **Commit 2** | `feat(quizzes): author 6 questions for Child Protection level 1 & 2` | `backend/seed/seedModules.js` | Authors scenario-based questions evaluating child rights awareness, consent, and seeking help. |
| **Commit 3** | `feat(content): design Module 3 Right to Health and Nutrition (Article 24)` | `backend/seed/seedModules.js` | Drafts educational stories on clean water, healthcare access, vaccines, and balanced nutrition for children. |
| **Commit 4** | `feat(levels): define multi-level unlock thresholds and prerequisites` | `backend/seed/seedModules.js` | Calibrates pass mark requirements (>= 50% score for unlock) and level progression steps across modules. |
| **Commit 5** | `docs(content): generate visual storyboards and character concept prompts` | `docs/ui-ux/content-storyboards.md` | Prepares illustrative character prompts and graphic concepts for visual frontend presentation. |

---

### 🖥️ Member 4: Frontend Engineer
**Branch:** `feat/frontend-week2`

| Commit # | Conventional Commit Message | Target Files | Description |
| :--- | :--- | :--- | :--- |
| **Commit 1** | `feat(nav): build responsive application header and learner profile bar` | `frontend/src/components/Navbar.jsx`<br>`frontend/src/components/UserMenu.jsx` | Creates child-friendly top navigation with learner avatar, points badge counter, and quick navigation links. |
| **Commit 2** | `feat(dashboard): implement learner home view with module card grid` | `frontend/src/pages/Dashboard.jsx`<br>`frontend/src/components/ModuleCard.jsx` | Builds dynamic grid consuming `GET /api/modules` with progress indicators and completion badges. |
| **Commit 3** | `feat(levels): create interactive level roadmap visualization component` | `frontend/src/pages/ModuleDetail.jsx`<br>`frontend/src/components/LevelPath.jsx` | Renders visual step-by-step level nodes with clear Locked 🔒, In-Progress ⏳, and Completed ⭐ states. |
| **Commit 4** | `feat(story): implement illustrated narrative reader for level content` | `frontend/src/components/StoryReader.jsx` | Builds engaging, readable card viewer for module introduction stories and key learning bullet points. |
| **Commit 5** | `feat(state): integrate user authentication and profile context provider` | `frontend/src/context/AuthContext.jsx` | Implements React Context managing persistent login sessions, token storage, and learner state. |
