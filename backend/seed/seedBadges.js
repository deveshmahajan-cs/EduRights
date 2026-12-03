const { Badge } = require("../models");

const badgesData = [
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
    description: "Completed 3 quizzes successfully.",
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
    description: "Scored 100% on a level quiz!",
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
    description: "Earned 100 total points across all learning modules.",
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
  console.log(`✓ Seeded ${badgesData.length} Badges.`);
};

module.exports = seedBadges;
