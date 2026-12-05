# 🚀 Week 1 Milestone: System Foundations & Architecture

**Goal:** Establish the foundational infrastructure, database schemas, authentication guardrails, pedagogical guidelines, and client scaffolding.

---

## 👥 Member Breakdown & Commit Tasks

### 💻 Member 1: Backend Engineer
**Branch:** `feat/backend-week1`

| Commit # | Conventional Commit Message | Target Files | Description |
| :--- | :--- | :--- | :--- |
| **Commit 1** | `feat(auth): implement JWT token generation and role guardrails` | `backend/utils/generateToken.js`<br>`backend/middleware/authMiddleware.js`<br>`backend/middleware/roleMiddleware.js` | Generates signed JWTs with expiration and implements bearer token verification with `child` and `admin` role checking. |
| **Commit 2** | `feat(validation): introduce zod schemas for request validation` | `backend/validators/authValidator.js`<br>`backend/validators/moduleValidator.js`<br>`backend/middleware/validateMiddleware.js` | Implements declarative request validation middleware using Zod for registration, login, and module payloads. |
| **Commit 3** | `feat(security): implement model-level password hashing and verification` | `backend/models/User.js`<br>`backend/controllers/authController.js` | Uses Mongoose `pre('save')` hook for bcrypt hashing and instance method `matchPassword`, hiding password fields by default. |
| **Commit 4** | `refactor(controllers): integrate express-async-handler for error handling` | `backend/controllers/authController.js`<br>`backend/middleware/errorMiddleware.js` | Strips try-catch boilerplate and standardizes error responses for CastError, duplicate keys, and validation issues. |
| **Commit 5** | `test(auth): add automated authentication and profile integration tests` | `backend/tests/testCrud.js` | Adds integration tests for registration, credential verification, profile inspection, and token validation. |

---

### 🗄️ Member 2: Database Engineer
**Branch:** `feat/db-week1`

| Commit # | Conventional Commit Message | Target Files | Description |
| :--- | :--- | :--- | :--- |
| **Commit 1** | `feat(models): initialize core user, module, and level mongoose schemas` | `backend/models/User.js`<br>`backend/models/Module.js`<br>`backend/models/Level.js`<br>`backend/models/index.js` | Establishes Mongoose schemas with field constraints (`minlength`, `maxlength`, `required`, `enums`). |
| **Commit 2** | `feat(models): define progress, quiz, and gamification badge schemas` | `backend/models/Progress.js`<br>`backend/models/Quiz.js`<br>`backend/models/Badge.js`<br>`backend/models/UserBadge.js` | Implements nested level progress schemas, quiz question schemas, and badge requirement models. |
| **Commit 3** | `feat(db): enforce compound unique indexes and sensitive projections` | `backend/models/UserBadge.js`<br>`backend/models/Level.js`<br>`backend/models/Progress.js` | Adds compound indexes `{ userId: 1, badgeId: 1 }` and `{ moduleId: 1, levelNumber: 1 }` to guarantee data integrity. |
| **Commit 4** | `feat(seeds): architect modular bulkWrite seeder pipeline` | `backend/seed/seedBadges.js`<br>`backend/seed/seedAdmin.js`<br>`backend/seed/seedAll.js` | Implements atomic database seeding with batch upserts for initial badges and default admin credentials. |
| **Commit 5** | `docs(schema): document database architecture and entity relationship model` | `docs/architecture/database-schema.md` | Documents field types, validation constraints, references, and indexing strategies in markdown. |

---

### 🎨 Member 3: Module & Curriculum Designer
**Branch:** `feat/curriculum-week1`

| Commit # | Conventional Commit Message | Target Files | Description |
| :--- | :--- | :--- | :--- |
| **Commit 1** | `feat(curriculum): map UNCRC child rights framework to modular syllabus` | `docs/ui-ux/user-flow.md` | Aligns UNCRC articles (Articles 19, 28, 31, etc.) into sequential, age-appropriate educational learning tracks. |
| **Commit 2** | `feat(content): author module 1 Right to Education story and key takeaways` | `backend/seed/seedModules.js` | Crafts child-friendly introduction story, key learning takeaways, and level milestones for Article 28. |
| **Commit 3** | `feat(quizzes): author 5 questions for education fundamentals level 1` | `backend/seed/seedModules.js` | Writes 5 interactive multiple-choice questions with answer choices and detailed feedback explanations. |
| **Commit 4** | `feat(gamification): design initial badge criteria and icon taxonomy` | `backend/seed/seedBadges.js` | Defines badge names, achievement thresholds, and emoji icons (e.g. "First Steps", "Rights Champion"). |
| **Commit 5** | `docs(pedagogy): establish guidelines for age-appropriate rights education` | `docs/project/pedagogy-guidelines.md` | Documents linguistic tone, reading comprehension levels, and child safety guidelines for learning content. |

---

### 🖥️ Member 4: Frontend Engineer
**Branch:** `feat/frontend-week1`

| Commit # | Conventional Commit Message | Target Files | Description |
| :--- | :--- | :--- | :--- |
| **Commit 1** | `chore(frontend): initialize react vite application structure` | `frontend/package.json`<br>`frontend/vite.config.js`<br>`frontend/index.html` | Initializes modern Vite + React single-page app configuration with development scripts and strict mode. |
| **Commit 2** | `feat(design): define core design tokens and playful color palette` | `frontend/src/index.css`<br>`frontend/src/styles/theme.css` | Implements CSS custom properties for vibrant colors, child-accessible typography, shadows, and card styling. |
| **Commit 3** | `feat(api): create axios client with auth interceptors and error handling` | `frontend/src/services/api.js` | Sets up centralized HTTP client automatically injecting Bearer JWT tokens and handling 401 unauthenticated redirects. |
| **Commit 4** | `feat(views): scaffold login and registration pages with validation` | `frontend/src/pages/Login.jsx`<br>`frontend/src/pages/Register.jsx` | Builds responsive authentication forms with client-side feedback, loading states, and redirect logic. |
| **Commit 5** | `feat(routes): configure client-side router and protected route wrappers` | `frontend/src/App.jsx`<br>`frontend/src/components/ProtectedRoute.jsx` | Configures React Router with route guarding, separating public guest routes from authenticated child portals. |
