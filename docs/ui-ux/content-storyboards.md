# 🎨 Visual Storyboards & Character Concept Prompts

**Platform:** EduRights  
**Deliverable:** UI/UX Content Storyboards & Graphic Specifications  
**Author:** Member 3 (Module & Curriculum Designer)  
**Collaborator:** Member 4 (Frontend Engineer)

---

## 1. Character Roster & Relatable Archetypes

To make UNCRC rights education vivid, warm, and memorable for children, each learning track is anchored by relatable young characters across varied backgrounds.

### Character Profiles

```text
[Aarav - The Dreamer]
├── Age: 10
├── Module: 1 (Right to Education)
├── Personality: Inquisitive, fascinated by astronomy and science.
└── Visual Prompt: Young South Asian boy in a school uniform, telescope under arm, bright curious smile, starry sky backdrop.

[Maya - The Digital Guardian]
├── Age: 13
├── Module: 2 (Child Protection & Anti-Abuse)
├── Personality: Vigilant, tech-savvy, loyal older sister and mentor.
└── Visual Prompt: Adolescent girl wearing a warm teal hoodie, holding a secure smartphone displaying a shield badge, calm confident demeanor.

[Priya & Kabir - The Community Advocates]
├── Ages: 11 & 9
├── Module: 3 (Right to Health & Nutrition)
├── Personality: Energetic, sports enthusiasts, community clean-up champions.
└── Visual Prompt: Brother and sister near a sparkling freshwater drinking fountain, holding fruit baskets and clean steel water bottles.

[Leo - The Play Pioneer]
├── Age: 8
├── Module: 4 (Right to Play & Recreation)
├── Personality: Creative, playful, inventive builder and artist.
└── Visual Prompt: Young child in colorful sneakers with art brushes, running across an inclusive, sunlit playground with wheelchair-friendly slides.

[Tara - The Youth Voice]
├── Age: 14
├── Module: 5 & 6 (Helpline & Freedom of Expression)
├── Personality: Compassionate listener, school student council representative.
└── Visual Prompt: High school girl standing at a school podium, holding an encouraging megaphone and child rights handbook, friendly approachable posture.
```

---

## 2. Module Visual Storyboard Panels

### Storyboard 1: Right to Education (Module 1)
* **Panel 1.1**: Aarav looking through broken school windows at night, dreaming of constellations.
* **Panel 1.2**: Aarav speaking to village elders and child rights advocates about the right to clean desks and books.
* **Panel 1.3**: Community work party painting classrooms, installing solar lights, and welcoming boys and girls.
* **Panel 1.4**: Celebratory classroom view with children reading and smiling under the banner *"Education for All"*.

### Storyboard 2: Safety & Bodily Boundaries (Module 2)
* **Panel 2.1**: Maya receiving an unsolicited message from an unknown user asking for private pictures.
* **Panel 2.2**: The 3-Step Safety Rule animated card: *SAY NO*, *GO AWAY*, *TELL SOMEONE*.
* **Panel 2.3**: Maya showing her smartphone screen safely to her elder sister and school counselor.
* **Panel 2.4**: Warm illustration of the "Safe Circle" showing parents, counselors, teachers, and Childline 1098.

### Storyboard 3: Health, Water & Nutrition (Module 3)
* **Panel 3.1**: Priya and Kabir noticing murky water in the neighborhood tap and children missing football practice.
* **Panel 3.2**: Visiting the primary health center where a friendly pediatrician explains hygiene and water purification.
* **Panel 3.3**: The community installing clean water filtration taps and planting a community vegetable garden.
* **Panel 3.4**: Radiant playground scene with children laughing, drinking fresh water, and sharing nutritious meals.

### Storyboard 4: Right to Play & Recreation (Module 4)
* **Panel 4.1**: Leo overwhelmed by tall stacks of textbooks, rubbing tired eyes under a dim desk lamp.
* **Panel 4.2**: Mother reminding Leo of UNCRC Article 31: *"Rest and play are not rewards for exhaustion; they are your fundamental right."*
* **Panel 4.3**: Leo running out to the vibrant playground, welcoming friends of all physical abilities into a joyful game.

---

## 3. Frontend Component & Illustration Prompts

For Member 4 (Frontend Engineer) when generating or rendering assets:

| Asset ID | Component | Recommended Style | Key Visual Elements |
| :--- | :--- | :--- | :--- |
| `hero-education` | `StoryReader.jsx` (Module 1) | Soft 3D / Isometric illustration | Books, solar classroom, bright sun, blue & gold accents. |
| `hero-safety` | `StoryReader.jsx` (Module 2) | Clean flat design with gentle gradients | Protective shield, safe circle, teal & coral tones. |
| `hero-health` | `StoryReader.jsx` (Module 3) | Vibrant watercolor / modern digital | Fresh fruit, clean water droplets, emerald & azure hues. |
| `hero-play` | `StoryReader.jsx` (Module 4) | High energy, dynamic playful art | Inclusive swings, soccer ball, musical notes, joyful orange. |
| `badge-unlocked` | `BadgeModal.jsx` | Floating 3D metallic medal with confetti | Gold rim, custom emoji center, sparkles, celebratory glow. |

---

## 4. UI Accessibility & Child Readability Guidelines

1. **Color Contrast**: All text overlays on story cards must maintain a contrast ratio >= 4.5:1 (WCAG AA).
2. **Text Chunking**: Break story narratives into 2–3 short paragraphs per view; never present solid walls of text.
3. **Illustrative Feedback**: Accompany quiz success with cheerful visual celebratory icons (⭐, 🎉, 🏅) to maintain positive emotional engagement.
