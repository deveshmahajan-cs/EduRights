const { Badge } = require("../models");

// Gamification badge rules & achievement taxonomy (Week 1 foundation + Week 3 advanced badges)
const badgesData = [
  // Foundation Badges (Week 1)
  {
    name: "First Steps",
    description: "Completed your first quiz on child rights!",
    icon: "🌟",
    translations: {
      hi: {
        name: "पहला कदम",
        description: "बाल अधिकारों पर अपनी पहली प्रश्नोत्तरी पूरी की!",
      },
    },
    requirement: {
      type: "QUIZ_COMPLETION",
      value: 1,
    },
    isActive: true,
  },
  {
    name: "Rights Champion",
    description: "Completed 3 child rights quizzes successfully.",
    icon: "🏆",
    translations: {
      hi: {
        name: "अधिकार चैंपियन",
        description: "3 प्रश्नोत्तरी सफलतापूर्वक पूरी कीं।",
      },
    },
    requirement: {
      type: "QUIZ_COMPLETION",
      value: 3,
    },
    isActive: true,
  },
  {
    name: "Perfect Scholar",
    description: "Scored 100% on any educational level quiz!",
    icon: "💯",
    translations: {
      hi: {
        name: "पूर्ण विद्वान",
        description: "किसी स्तर की प्रश्नोत्तरी में 100% अंक प्राप्त किए!",
      },
    },
    requirement: {
      type: "PERFECT_SCORE",
      value: 100,
    },
    isActive: true,
  },
  {
    name: "Point Pioneer",
    description: "Earned 100 total learning points across all modules.",
    icon: "⚡",
    translations: {
      hi: {
        name: "अंक अग्रदूत",
        description: "सभी शिक्षण मॉड्यूल में कुल 100 अंक अर्जित किए।",
      },
    },
    requirement: {
      type: "POINTS_REACHED",
      value: 100,
    },
    isActive: true,
  },
  {
    name: "Module Master",
    description: "Successfully finished all levels in an educational module!",
    icon: "🎓",
    translations: {
      hi: {
        name: "मॉड्यूल मास्टर",
        description: "एक शैक्षिक मॉड्यूल के सभी स्तर सफलतापूर्वक पूरे किए!",
      },
    },
    requirement: {
      type: "MODULE_COMPLETION",
      value: 1,
    },
    isActive: true,
  },

  // Advanced Milestone Badges (Week 3)
  {
    name: "Truth Seeker",
    description: "Completed 5 quizzes exploring safety, boundaries, and emergency helplines.",
    icon: "🔍",
    requirement: {
      type: "QUIZ_COMPLETION",
      value: 5,
    },
    isActive: true,
  },
  {
    name: "Equality Advocate",
    description: "Mastered 2 complete learning modules promoting equal rights for all children.",
    icon: "⚖️",
    requirement: {
      type: "MODULE_COMPLETION",
      value: 2,
    },
    isActive: true,
  },
  {
    name: "Health Hero",
    description: "Reached advanced milestones across primary health, clean water, and sanitation.",
    icon: "🛡️",
    requirement: {
      type: "LEVEL_REACHED",
      value: 3,
    },
    isActive: true,
  },
  {
    name: "Play Champion",
    description: "Earned 200 total learning points championing recreation, arts, and well-being.",
    icon: "⚽",
    requirement: {
      type: "POINTS_REACHED",
      value: 200,
    },
    isActive: true,
  },
  {
    name: "Master of Rights",
    description: "Demonstrated exemplary mastery by completing 3 full child rights modules!",
    icon: "👑",
    requirement: {
      type: "MODULE_COMPLETION",
      value: 3,
    },
    isActive: true,
  },
];

const seedBadges = async () => {
  const operations = badgesData.map((b) => ({
    updateOne: {
      filter: { name: b.name },
      update: { $set: b },
      upsert: true,
    },
  }));
  await Badge.bulkWrite(operations);
  console.log(`✓ Seeded ${badgesData.length} Badges into gamification catalog.`);
};

module.exports = seedBadges;
