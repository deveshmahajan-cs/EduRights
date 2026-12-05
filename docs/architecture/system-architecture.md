# System Architecture - EduRights

## Overview

EduRights is built on a 3-tier MERN architecture:

```text
React (Vite) Frontend
         │
         ▼ (HTTP / REST API via JSON)
Express.js + Node.js API
         │
         ▼
Controllers & Service Layer (Scoring, Gamification, Badges)
         │
         ▼
Mongoose ODM
         │
         ▼
MongoDB Database
```

## Core Principles

1. **Decoupled Business Logic**: Score calculations and badge evaluations are strictly executed in the backend `services/` layer. The frontend is never trusted with computing final scores, unlocking levels, or granting badges.
2. **Normalized Module Scoring**: To ensure fair competition on the leaderboard regardless of how many levels a module contains (e.g. 3 vs 4 levels), module scores are normalized to a 0–100 scale, with every level having equal weight.
3. **Derived Leaderboard**: Leaderboard ranks are dynamically aggregated from normalized module scores in the `Progress` collection rather than stored in a brittle static collection.
4. **Role-Based Access Control (RBAC)**: Enforced via JWT authentication and role-checking middleware (`child` vs `admin`).
