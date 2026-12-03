# 🏆 Week 3 Milestone: Gamification, Quiz Engine & Dynamic Leaderboard

**Goal:** Implement the evaluation engine, 0–100 normalized scoring, instant quiz feedback, real-time badge qualifications, and the derived leaderboard.

---

## 👥 Member Breakdown & Commit Tasks

### 💻 Member 1: Backend Engineer
**Branch:** `feat/backend-week3`

| Commit # | Conventional Commit Message | Target Files | Description |
| :--- | :--- | :--- | :--- |
| **Commit 1** | `feat(quizzes): implement O(N+M) quiz submission evaluation engine` | `backend/services/gamificationService.js`<br>`backend/controllers/quizController.js` | Uses Map lookup for instantaneous answer comparison, calculates raw points, and records `QuizAttempt`. |
| **Commit 2** | `feat(scoring): implement normalized 0-100 module score calculation` | `backend/services/scoringService.js` | Normalizes module progress across unequal level counts, ensuring fair weighting on the global leaderboard. |
| **Commit 3** | `feat(badges): build batch badge evaluation and awarding service` | `backend/services/badgeService.js`<br>`backend/controllers/badgeController.js` | Automatically checks eligibility (`PERFECT_SCORE`, `QUIZ_COMPLETION`, `POINTS_REACHED`) and inserts awards. |
| **Commit 4** | `feat(leaderboard): expose dynamic ranked leaderboard endpoints` | `backend/controllers/leaderboardController.js`<br>`backend/routes/leaderboardRoutes.js` | Implements `/api/leaderboard` with pagination and rank resolution. |
| **Commit 5** | `feat(feedback): add learner module rating and helpline inquiry API` | `backend/controllers/feedbackController.js`<br>`backend/routes/feedbackRoutes.js` | Implements user rating submissions and confidential feedback routes with Zod validation. |

---

### 🗄️ Member 2: Database Engineer
**Branch:** `feat/db-week3`

| Commit # | Conventional Commit Message | Target Files | Description |
| :--- | :--- | :--- | :--- |
| **Commit 1** | `feat(aggregation): engineer dynamic derived leaderboard pipeline` | `backend/services/leaderboardService.js` | Constructs MongoDB aggregation (`$group` on userId, `$lookup` on users, `$unwind`, `$project`, `$sort`). |
| **Commit 2** | `perf(db): add compound index for quiz attempt history lookups` | `backend/models/QuizAttempt.js` | Enforces index `{ userId: 1, quizId: 1, completedAt: -1 }` ensuring fast query responses for attempts. |
| **Commit 3** | `perf(badges): optimize UserBadge bulk insertions with insertMany` | `backend/services/badgeService.js` | Replaces sequential create calls with `UserBadge.insertMany(docs, { ordered: false })` for batch throughput. |
| **Commit 4** | `feat(models): implement KnowledgeContent and Feedback schemas` | `backend/models/KnowledgeContent.js`<br>`backend/models/Feedback.js` | Implements content schemas with language filtering and indexed user feedback models. |
| **Commit 5** | `test(aggregation): verify leaderboard rank ordering and tie-breakers` | `backend/tests/testCrud.js` | Tests aggregation sorting order by `overallScore: -1`, `totalPoints: -1`, and completed module counts. |

---

### 🎨 Member 3: Module & Curriculum Designer
**Branch:** `feat/curriculum-week3`

| Commit # | Conventional Commit Message | Target Files | Description |
| :--- | :--- | :--- | :--- |
| **Commit 1** | `feat(content): design Module 4 Right to Play and Recreation (Article 31)` | `backend/seed/seedModules.js` | Authors stories on rest, play, sports, cultural activities, and equal playground accessibility. |
| **Commit 2** | `feat(quizzes): author 7 questions with feedback for Right to Play` | `backend/seed/seedModules.js` | Creates engaging scenarios assessing the balance between study, play, and mental health. |
| **Commit 3** | `feat(content): design Module 5 Child Helpline and Safe Reporting` | `backend/seed/seedModules.js` | Authors step-by-step guidance on how children can seek emergency assistance and use national helplines. |
| **Commit 4** | `feat(badges): author 5 advanced achievement badge rules and rewards` | `backend/seed/seedBadges.js` | Defines "Point Pioneer", "Module Master", "Truth Seeker", and "Equality Advocate" milestone criteria. |
| **Commit 5** | `docs(knowledge): author emergency directory and child rights FAQ library` | `docs/api/child-helplines-directory.md` | Compiles emergency helpline phone numbers, trusted child welfare organizations, and rights FAQs. |

---

### 🖥️ Member 4: Frontend Engineer
**Branch:** `feat/frontend-week3`

| Commit # | Conventional Commit Message | Target Files | Description |
| :--- | :--- | :--- | :--- |
| **Commit 1** | `feat(quiz): build interactive quiz component with progress indicator` | `frontend/src/pages/QuizView.jsx`<br>`frontend/src/components/QuizQuestion.jsx` | Builds dynamic 5–9 question presenter with answer selection, animated feedback, and submit logic. |
| **Commit 2** | `feat(quiz): display instant explanations and score evaluation modal` | `frontend/src/components/QuizResultModal.jsx` | Renders pass/fail celebratory animations, earned score percentages, points awarded, and unlock notifications. |
| **Commit 3** | `feat(badges): create celebratory unlocked badge modal with confetti` | `frontend/src/components/BadgeModal.jsx`<br>`frontend/src/pages/BadgesView.jsx` | Implements badge trophy room showcasing locked vs unlocked badges with timestamped awards. |
| **Commit 4** | `feat(leaderboard): implement global leaderboard table and rank cards` | `frontend/src/pages/Leaderboard.jsx` | Builds dynamic leaderboard view highlighting top learners, podium spots, and the user's personal rank. |
| **Commit 5** | `feat(feedback): add module star rating and review submission modal` | `frontend/src/components/FeedbackModal.jsx` | Creates 1–5 star interactive feedback dialogue submitting to `POST /api/feedback`. |
