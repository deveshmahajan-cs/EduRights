# 🗺️ EduRights: 4-Week Project Milestone & Commit Roadmap

This directory contains the comprehensive 4-week execution plan for the **EduRights** platform, divided across **4 team members**. Each week is broken down with exact deliverables, target files, and conventional Git commit messages to ensure balanced, traceable contributions and conflict-free collaboration.

---

## 👥 Team Roles & Responsibilities

| Role | Domain | Primary Responsibilities |
| :--- | :--- | :--- |
| **Member 1** | **Backend Engineer** | REST API architecture, JWT authentication, RBAC, Zod validation, Gamification services, Security & E2E tests. |
| **Member 2** | **Database Engineer** | Mongoose schemas, compound indexing, bulk seed pipelines, MongoDB aggregation engines, Performance profiling. |
| **Member 3** | **Module & Curriculum Designer** | UNCRC child rights pedagogy, narrative stories, 5–9 question quiz design, badge rulebook, Knowledge Hub directory. |
| **Member 4** | **Frontend Engineer** | React + Vite architecture, child-friendly design system, API integration, interactive quiz engine, Gamification UI. |

---

## 📅 4-Week Milestone Timeline

```text
Week 1: Foundations & Architecture
├── Backend: Auth, RBAC, Zod middleware, test harness
├── Database: Core schemas, compound unique indexes, seed architecture
├── Curriculum: Framework mapping, Modules 1 & 2 authoring, badge taxonomy
└── Frontend: Vite scaffold, design token theme, Axios client, Auth views

Week 2: Learning Modules & Level Progression Engine
├── Backend: Level unlock pipeline, Module & Level CRUD, ProgressService
├── Database: Progress state constraints, Level ordering indexes, seed modules
├── Curriculum: Modules 3 & 4 (Health, Play & Rest), Level Quizzes authoring
└── Frontend: Learner Dashboard, Module Grid, Story Reader, Level Map UI

Week 3: Gamification, Quiz Engine & Leaderboard
├── Backend: Normalized 0–100 scoring, Badge award service, Leaderboard API
├── Database: Derived leaderboard aggregation pipeline, Badge indexing
├── Curriculum: Modules 5 & 6 (Child Helpline, Equality), Badge rulebook
└── Frontend: Interactive Quiz Component, Badge Unlock modals, Leaderboard page

Week 4: Integration, Testing, Security Hardening & Deployment
├── Backend: Rate limiting, Helmet security headers, Production config
├── Database: Atlas cluster provisioning, backup scripts, index optimization
├── Curriculum: Knowledge Hub FAQs, content proofreading, UAT testing
└── Frontend: Responsive UI polish, accessibility, production build & hosting
```

---

## 📑 Detailed Weekly Breakdown Files

* [**Week 1 Milestone: System Foundations & Architecture**](file:///docs/project/milestones/week-1.md)
* [**Week 2 Milestone: Core Modules & Level Progression Engine**](file:///docs/project/milestones/week-2.md)
* [**Week 3 Milestone: Gamification, Quizzes & Leaderboards**](file:///docs/project/milestones/week-3.md)
* [**Week 4 Milestone: Security, Hardening, Polish & Deployment**](file:///docs/project/milestones/week-4.md)

---

## 🛠️ Git Contribution Rules for Team Members

1. **Branching Strategy:**
   * Never commit directly to `main`.
   * Create feature branches using the convention:
     * `feat/backend-<feature-name>` (Member 1)
     * `feat/db-<feature-name>` (Member 2)
     * `feat/curriculum-<feature-name>` (Member 3)
     * `feat/frontend-<feature-name>` (Member 4)
2. **Commit Formatting:**
   * Always follow the [Conventional Commits](https://www.conventionalcommits.org/) format: `type(scope): description`.
   * Keep commits atomic (one logical change per commit).
3. **Weekly PR & Integration Order:**
   * To prevent merge conflicts, open Pull Requests in this order at the end of each sprint:
     1. Database (`Member 2`)
     2. Curriculum / Seeds (`Member 3`)
     3. Backend Services (`Member 1`)
     4. Frontend Views (`Member 4`)
