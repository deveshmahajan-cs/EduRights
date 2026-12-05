# UI/UX User Flow & UNCRC Framework Mapping - EduRights

## 1. UNCRC Framework to Modular Syllabus Alignment

EduRights translates the United Nations Convention on the Rights of the Child (UNCRC) into sequential, engaging, and age-appropriate learning tracks designed for young learners (ages 8–16).

| Track / Module | UNCRC Articles | Focus Topic | Core Learning Objectives |
| :--- | :--- | :--- | :--- |
| **Module 1: Right to Education** | **Article 28 & 29** | Education & Holistic Growth | Free primary schooling, non-discrimination in school, development of talents and dignity. |
| **Module 2: Child Protection & Safety** | **Article 19 & 32** | Freedom from Violence & Harm | Personal boundaries, safe vs unsafe secrets, trusted adult networks, prevention of hazardous child labor. |
| **Module 3: Right to Health & Nutrition** | **Article 24** | Health, Clean Water & Nutrition | Nutritious food, clean drinking water, immunization, hygiene, and accessible healthcare. |
| **Module 4: Right to Play & Recreation** | **Article 31** | Rest, Play & Culture | The necessity of rest, play as a right for physical and mental wellbeing, inclusive playgrounds and artistic expression. |
| **Module 5: Child Helpline & Safe Reporting** | **Article 3, 19 & 39** | Emergency Support & Intervention | How to reach emergency child helplines (e.g. 1098), confidential reporting, and seeking help without fear. |
| **Module 6: Freedom of Expression & Voice** | **Article 12, 13 & 14** | Participation & Identity | Freedom of opinion, right to be heard in decisions affecting the child, respectful dialogue and digital safety. |

---

## 2. Child User Journey

```text
[Landing / Onboarding]
         │
         ▼
[Registration & Profile Customization]
(Name, Age, Preferred Language, Child Avatar)
         │
         ▼
[Learner Dashboard]
(Points Counter, Active Badges, Normalized Progress Bar, Module Grid)
         │
         ▼
[Module Selection & Story Reading]
(Illustrated narrative, core takeaway concepts, vocabulary helper)
         │
         ▼
[Interactive Level Map]
(Sequential level unlocking: Level 1 ➔ Level 2 ➔ Level 3)
         │
         ▼
[Interactive 5–9 Question Quiz]
(Immediate explanation feedback per choice, retry allowed)
         │
         ├── Score < 50% ──> [Encouraging Retry / Concept Review]
         │
         └── Score >= 50% ─> [Level Completed ⭐ + Points Awarded]
                                  │
                                  ├── [Next Level Unlocked 🔓]
                                  ├── [Automated Badge Awarded 🏆]
                                  └── [Dynamic Leaderboard Rank Updated 📈]
```

---

## 3. Detailed Journey Stages

1. **Onboarding & Safety Guardrails**:
   - Simple, child-friendly registration (Name, Email, Password, Preferred Language).
   - Instant login redirects directly to the personalized learner dashboard without confusing friction.

2. **Personalized Dashboard**:
   - High-level overview: total points earned, normalized overall performance (0–100 scale), and unlocked badges showcase.
   - Quick resume button for currently active in-progress modules.
   - Live leaderboard preview showing peer encouragement rather than stressful competition.

3. **Modular Learning Flow**:
   - Children browse published rights modules categorized by vibrant UNCRC themes.
   - Level 1 is unlocked by default for any new module. Subsequent levels unlock sequentially upon scoring >= 50% on preceding level quizzes.
   - Each level opens with an illustrated, relatable narrative and 3–4 bulleted key takeaway principles.

4. **Quiz & Evaluation Engine**:
   - Dynamic 5–9 question scenario-based quiz per level.
   - Real-time progress bar tracking answered vs remaining questions.
   - Each question provides immediate educative explanations explaining *why* an answer is correct under child rights law.
   - Mastery-based retry model: children can re-attempt quizzes anytime; highest score is preserved.

5. **Gamification, Badges & Rewards**:
   - Automated badge unlocks upon reaching milestones (first quiz completion, perfect score, module completion, point thresholds).
   - Celebratory modal animation with earned badge title and description.
   - Real-time placement on the derived global leaderboard.

6. **Knowledge Hub & Voice Feedback**:
   - Learners can explore emergency helpline directories, inspiring youth case studies, and rights FAQs.
   - Interactive 1–5 star rating and comment dialog allowing children to give feedback on module enjoyment and clarity.
