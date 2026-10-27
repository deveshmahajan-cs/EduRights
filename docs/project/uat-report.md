# Reading Accessibility & Content UAT Report

**Platform:** EduRights  
**Reviewer:** Member 3 (Module & Curriculum Designer)  
**Scope:** Modules 1–6, Level Quizzes (5–8 Questions), Badges, and Knowledge Hub

---

## 1. Objectives

Before finalizing the curriculum seed data, all stories, key takeaways, quiz questions, and explanations were reviewed against the [Pedagogical Guidelines](file:///docs/project/pedagogy-guidelines.md) to verify:
1. **Age-appropriate readability** for learners aged 8–16.
2. **Clarity and fairness** of multiple-choice questions and distractors.
3. **Emotional safety** on sensitive topics (abuse, cyber risks, child labor, emergency reporting).
4. **Consistency** with backend schema constraints (`Quiz` 5–9 question range, `>= 50%` pass threshold).

---

## 2. Readability & Clarity Audit

| Module | Topic | Target Age Band | Tone & Language Check | Story Length |
| :--- | :--- | :--- | :--- | :--- |
| **Module 1** | Right to Education (Art. 28–29) | 8–16 | Clear, uplifting; legal terms explained inline | Short (1 paragraph + 3 bullets) |
| **Module 2** | Safety & Protection (Art. 19, 32) | 8–16 | Trauma-informed, non-graphic, empowering | Short + 3-Step Safety Rule |
| **Module 3** | Health & Nutrition (Art. 24) | 8–16 | Practical hygiene/water focus; relatable peer story | Short + 3 bullets |
| **Module 4** | Right to Play & Recreation (Art. 31) | 8–14 | Playful, validates rest and inclusive play | Short + 3 bullets |
| **Module 5** | Child Helpline & Safe Reporting | 8–16 | Calm, reassuring; normalizes calling 1098 | Short + actionable steps |
| **Module 6** | Freedom of Expression (Art. 12–14) | 10–16 | Respectful dialogue, digital citizenship, fact-checking | Short + 3 bullets |

---

## 3. Quiz Fairness & Schema Verification

* **Question Count Compliance:** Every level quiz contains between **5 and 8 questions**, staying within the Mongoose `Quiz` validator bounds (`5 <= questions.length <= 9`).
* **Distractor Quality:** Reviewed all 4-option questions to eliminate trick phrasing, double negatives, and overly ambiguous choices.
* **Educative Explanations:** Confirmed every question includes a non-empty `explanation` string linking the correct choice back to the relevant UNCRC article or safety rule.
* **Unlock Calibration:** Level 1 in each module starts unlocked (`previousLevelRequired: false, minimumScore: 0`); Level 2 requires `>= 50%` on Level 1 (`minimumScore: 50`).

---

## 4. Accessibility & UI Recommendations

1. **Chunked Narrative Display:** Story cards should display the `introduction`, `story`, and `keyPoints` in separate visual blocks with generous line spacing (`line-height >= 1.5`).
2. **High-Contrast Quiz Feedback:** Correct/incorrect states should pair color with clear icons and text explanations rather than relying on color alone.
3. **Always-Accessible Helpline Link:** Keep the [Child Helplines Directory](file:///docs/api/child-helplines-directory.md) reachable from the Knowledge Hub without requiring quiz completion.

---

## 5. Sign-Off

All 6 modules, 9 level quizzes, 10 achievement badges, and 6 Knowledge Hub entries passed content clarity, safety, and schema alignment checks.
