# API Documentation - EduRights

## Base URL
`/api`

## Endpoints

### 1. Authentication (`/api/auth`)
- `POST /register`: Create a new user account (`name`, `email`, `password`, `preferredLanguage`).
- `POST /login`: Authenticate and receive a JWT token.
- `GET /me`: Get current authenticated user profile.

### 2. Modules (`/api/modules`)
- `GET /`: List all published modules.
- `GET /:moduleId`: Retrieve single module details.
- `POST /`: (Admin) Create a new module.
- `PUT /:moduleId`: (Admin) Update module.
- `DELETE /:moduleId`: (Admin) Remove module.

### 3. Levels (`/api/levels`)
- `GET /modules/:moduleId/levels`: List all levels for a module.
- `GET /:levelId`: Get specific level details.

### 4. Quizzes (`/api/quizzes`)
- `GET /levels/:levelId/quiz`: Fetch level quiz (questions without correct answers revealed to child).
- `POST /:quizId/submit`: Submit quiz answers, evaluate score, update progress & badges.
- `GET /:quizId/attempts`: View user's past attempts for this quiz.

### 5. Progress (`/api/progress`)
- `GET /`: Get current user's progress records across all modules.
- `GET /:moduleId`: Get user's progress on a specific module.

### 6. Badges (`/api/badges`)
- `GET /`: List all available badges.
- `GET /me`: List badges earned by the authenticated user.

### 7. Leaderboard (`/api/leaderboard`)
- `GET /`: Get derived global leaderboard sorted by normalized overall score.

### 8. Knowledge Hub (`/api/knowledge`)
- `GET /`: Browse knowledge content with optional filter by `type` (ARTICLE, FAQ, CASE).
- `GET /:id`: Get specific article or FAQ detail.

### 9. Feedback (`/api/feedback`)
- `POST /`: Submit module rating (1-5) and feedback comment.
- `GET /my`: Get current user's feedback history.
