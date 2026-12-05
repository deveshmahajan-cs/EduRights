# EduRights Backend API 🎓✨

[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-green.svg)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express-4.19-lightgrey.svg)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%208-brightgreen.svg)](https://www.mongodb.com/)
[![Authentication](https://img.shields.io/badge/Auth-JWT%20%2B%20Bcrypt-blue.svg)](https://jwt.io/)
[![License: ISC](https://img.shields.io/badge/License-ISC-yellow.svg)](https://opensource.org/licenses/ISC)

EduRights is an interactive, gamified education platform dedicated to empowering children, youth, and communities with knowledge about their fundamental rights under the **UN Convention on the Rights of the Child (UNCRC)** and national child protection frameworks.

This repository houses the **EduRights Backend API & Gamification Engine**, a secure, modular RESTful service built with Node.js, Express, and MongoDB.

---

## 🏛️ System Architecture & Core Principles

The backend is built with a decoupled, modular MVC architecture (Routes ➔ Middleware ➔ Controllers ➔ Services ➔ Models):

```text
HTTP Client (Web / Mobile)
           │
           ▼
    Express Router & CORS (/api/*)
           │
           ▼
   Auth Middleware (JWT Verify & RBAC: child | admin)
           │
           ▼
    Controllers (Request Validation & Response Formatting)
           │
           ▼
    Service Layer (Gamification, Normalized Scoring & Badge Engine)
           │
           ▼
     Mongoose Models (Validation & Schemas)
           │
           ▼
     MongoDB Database
```

### Key Engineering Features
1. **Decoupled Gamification Engine**: Score calculations, badge awards, level progression, and unlock criteria are executed exclusively in the backend `services/` layer. Clients cannot spoof progress or rewards.
2. **Normalized Module Scoring**: Different modules contain varying numbers of levels (3 to 4 levels). To guarantee fairness across the leaderboard, module scores are normalized to a consistent 0–100 scale where each level contributes equal weight.
3. **Dynamic Derived Leaderboard**: User ranks are calculated on the fly by aggregating normalized progress scores directly from the `Progress` collection. No brittle static rank storage.
4. **Role-Based Access Control (RBAC)**: Secure access protection segregating standard learner access (`child`) from administrative management (`admin`).
5. **Interactive 5–9 Question Quiz Engine**: Dynamic quiz generation with answer verification, pass thresholds (>= 70%), and actionable explanation feedback.

---

## 📁 Project Directory Structure

```text
EduRights/
├── backend/
│   ├── config/              # Database connection & environment configuration
│   ├── controllers/         # Express route handler controllers
│   ├── middleware/          # JWT auth, RBAC, error & validation middlewares
│   ├── models/              # Mongoose schemas (User, Module, Level, Quiz, Progress, Badge, etc.)
│   ├── routes/              # Express API route declarations
│   ├── seed/                # Database seeders (Admin, Modules, Badges, All)
│   ├── services/            # Gamification, scoring, and badge evaluation services
│   ├── utils/               # Helper utilities & token generators
│   ├── validators/          # Input schema validation rules
│   ├── tests/               # End-to-end API test and verification suites
│   ├── server.js            # Express application entrypoint
│   ├── .env.example         # Environment template
│   └── package.json         # Backend dependencies & local scripts
├── docs/
│   ├── api/                 # Detailed API endpoint documentation
│   ├── architecture/        # System design & database schema models
│   ├── project/             # Setup and deployment specifications
│   └── ui-ux/               # Platform user flows and interaction specs
├── .gitignore               # Single unified project gitignore
├── package.json             # Root workspace runner scripts
└── README.md                # Comprehensive project documentation
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js**: `v18.x` or higher
- **MongoDB**: Local MongoDB instance (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas URI

### 2. Installation
Install all backend dependencies from the project root:
```bash
npm run install:backend
```
*(Or navigate to the backend folder directly: `cd backend && npm install`)*

### 3. Environment Configuration
Create a `.env` file in the `backend/` directory:
```bash
cp backend/.env.example backend/.env
```

Ensure the configuration variables are set in `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/edurights
JWT_SECRET=your_super_secret_jwt_key_here
```

### 4. Database Seeding
Populate the database with default UNCRC learning modules, levels, multi-question quizzes, badges, and the default admin account:
```bash
# Seed all initial data at once
npm run seed

# Or run individual seeders as needed:
npm run seed:admin     # Seeds default admin credentials
npm run seed:modules   # Seeds UNCRC modules, levels, and quizzes
npm run seed:badges    # Seeds gamification badge definitions
```

> **Default Admin Account:**
> - **Email**: `admin@edurights.org`
> - **Password**: `Admin@123`

### 5. Running the API Server
Start the development server with live file watching:
```bash
npm run dev
```

For production mode:
```bash
npm start
```
The server will start listening at `http://localhost:5000`.

Check API health:
```bash
curl http://localhost:5000/api/health
```

---

## 📡 REST API Reference

All API routes are prefixed with `/api`. Protected routes require a Bearer token in the `Authorization` header (`Bearer <jwt_token>`).

### 1. Authentication & User Profile (`/api/auth`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new user (`child` or `admin`) |
| `POST` | `/api/auth/login` | Public | Authenticate user and receive JWT |
| `GET` | `/api/auth/me` | Protected | Fetch current logged-in user profile |
| `PUT` | `/api/auth/profile` | Protected | Update profile (name, avatar, age) |

### 2. Learning Modules & Levels (`/api/modules`, `/api/levels`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/modules` | Public / Child | Retrieve all active child rights modules |
| `GET` | `/api/modules/:id` | Public / Child | Get module details with levels and status |
| `POST` | `/api/modules` | Admin | Create a new module |
| `PUT` | `/api/modules/:id` | Admin | Update an existing module |
| `DELETE` | `/api/modules/:id` | Admin | Delete a module |
| `GET` | `/api/levels/:id` | Protected | Get single level educational content |

### 3. Quizzes & Evaluation Engine (`/api/quizzes`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/quizzes/module/:moduleId/level/:levelNumber` | Child | Fetch randomized 5–9 question quiz for level |
| `POST` | `/api/quizzes/submit` | Child | Submit answers, calculate score, unlock progress |

### 4. Progress & Leaderboard (`/api/progress`, `/api/leaderboard`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/progress/me` | Child | Get overall progress, completed levels & total score |
| `GET` | `/api/progress/module/:moduleId` | Child | Get progress for a specific module |
| `GET` | `/api/leaderboard` | Public / Child | Fetch dynamic ranked leaderboard (top users) |
| `GET` | `/api/leaderboard/rank` | Child | Fetch current user's specific leaderboard rank |

### 5. Gamification Badges (`/api/badges`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/badges` | Public | List all available earnable badges |
| `GET` | `/api/badges/me` | Child | View all badges unlocked by the logged-in user |

### 6. Knowledge Hub & Child Helpline Feedback (`/api/knowledge`, `/api/feedback`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/knowledge` | Public | Browse child rights articles and helpline directory |
| `POST` | `/api/feedback` | Public / Child | Submit learner feedback or confidential helpline inquiry |

---

## 🧪 Testing & Verification

The project includes an end-to-end CRUD and business logic verification suite that tests:
- User registration and JWT authentication
- Role-based authorization guardrails
- Module & Level retrieval
- Quiz evaluation, passing thresholds, and level unlock mechanisms
- Automated badge qualification and award triggers
- Dynamic leaderboard scoring calculations

To execute the test suite:
```bash
npm run test:crud
```

---

## 📚 Complete Technical Documentation

Comprehensive documentation for all architectural components can be found in the `docs/` folder:

- [API Specification Documentation](file:///docs/api/api-documentation.md)
- [Database Schemas & ER Models](file:///docs/architecture/database-schema.md)
- [System Architecture & Data Flows](file:///docs/architecture/system-architecture.md)
- [Local Development Setup](file:///docs/project/setup.md)
- [4-Week Team Milestone & Git Roadmap](file:///docs/project/milestones/README.md)
- [Deployment & Production Guidelines](file:///docs/project/deployment.md)
- [Platform UX & Learner Flows](file:///docs/ui-ux/user-flow.md)

---

## 🛡️ License

This project is licensed under the [ISC License](file:///backend/package.json).
