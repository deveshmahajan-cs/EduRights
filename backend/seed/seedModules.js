const { Module, Level, Quiz, KnowledgeContent } = require("../models");

const seedModules = async () => {
  // Clear previous sample modules, levels, and quizzes if any to prevent duplicates
  await Module.deleteMany({});
  await Level.deleteMany({});
  await Quiz.deleteMany({});
  await KnowledgeContent.deleteMany({});

  // 1. Module: Right to Education (UNCRC Article 28 & 29)
  const eduModule = await Module.create({
    title: "Right to Education",
    description: "Discover why every child has the fundamental right to free, quality education, books, and safe learning environments.",
    topic: "Education Rights",
    content: {
      introduction: "Education empowers children to dream, build skills, and shape a bright future.",
      story: "Aarav loved learning about the stars, but his village school lacked desks and teachers. With the help of the village council and children's rights advocates, community members restored the school, proving that education is an undeniable right for every girl and boy under UNCRC Article 28.",
      keyPoints: [
        "Free and compulsory primary education is guaranteed for all children without exception.",
        "Schools must be safe, welcoming, and strictly free from discrimination.",
        "Every child has the right to develop their personality, talents, and physical abilities to their fullest potential.",
      ],
    },
    order: 1,
    isPublished: true,
  });

  // Level 1: Basics of Education Rights
  const eduLvl1 = await Level.create({
    moduleId: eduModule._id,
    levelNumber: 1,
    title: "Understanding Free Education",
    description: "Learn what the UNCRC says about primary education and school accessibility.",
    unlockRequirement: { previousLevelRequired: false, minimumScore: 0 },
    order: 1,
    isPublished: true,
  });

  // Quiz for Level 1: 5 Questions with Feedback Explanations
  await Quiz.create({
    moduleId: eduModule._id,
    levelId: eduLvl1._id,
    title: "Education Fundamentals Quiz",
    description: "Test your understanding of primary education rights.",
    passingScore: 50,
    isPublished: true,
    questions: [
      {
        question: "According to international child rights standards, primary education should be:",
        options: [
          "Free and compulsory for all children",
          "Only for children who can afford fees",
          "Voluntary and expensive",
          "Reserved for older teenagers"
        ],
        correctAnswer: 0,
        explanation: "Article 28 of the UNCRC guarantees that primary education must be free and compulsory for all children everywhere.",
        points: 10,
      },
      {
        question: "Can a school turn away a child because of their background, gender, or religion?",
        options: [
          "Yes, if the school decides so",
          "No, every child has the right to non-discrimination in education",
          "Only during certain seasons",
          "Yes, if they do not speak the local dialect"
        ],
        correctAnswer: 1,
        explanation: "Article 2 guarantees non-discrimination. Every child has an equal right to go to school regardless of race, gender, background, or ability.",
        points: 10,
      },
      {
        question: "What is an essential requirement of a safe and dignified school environment?",
        options: [
          "No playgrounds allowed",
          "Clean drinking water, sanitation facilities, and protection from violence",
          "Strict examinations every single day",
          "Locking students inside without breaks"
        ],
        correctAnswer: 1,
        explanation: "Safe schools provide clean water, private sanitation facilities, and protection from all forms of physical and emotional harm.",
        points: 10,
      },
      {
        question: "According to UNCRC Article 29, what should education aim to develop in children?",
        options: [
          "Only rote memorization of facts",
          "Their personality, talents, and mental and physical abilities to the fullest",
          "Fear of questioning authority",
          "Silence and blind obedience"
        ],
        correctAnswer: 1,
        explanation: "Article 29 stresses that education must nurture a child's unique talents, critical thinking, personality, and human dignity.",
        points: 10,
      },
      {
        question: "Who shares the responsibility to ensure children can attend school?",
        options: [
          "Only the child alone",
          "Governments, legal guardians, and communities together",
          "Nobody has this duty",
          "Private commercial companies only"
        ],
        correctAnswer: 1,
        explanation: "States, parents, and community guardians have a shared duty to remove economic and social barriers so all children can learn.",
        points: 10,
      },
    ],
  });

  // Level 2: Inclusive Classrooms & Equal Opportunity
  const eduLvl2 = await Level.create({
    moduleId: eduModule._id,
    levelNumber: 2,
    title: "Inclusive Classrooms & Equal Opportunity",
    description: "Explore how schools must adapt to support children with disabilities and diverse needs.",
    unlockRequirement: { previousLevelRequired: true, minimumScore: 50 },
    order: 2,
    isPublished: true,
  });

  // Quiz for Level 2: 6 Questions
  await Quiz.create({
    moduleId: eduModule._id,
    levelId: eduLvl2._id,
    title: "Inclusive Classrooms Challenge",
    description: "Demonstrate your knowledge of accessibility and inclusive learning.",
    passingScore: 50,
    isPublished: true,
    questions: [
      {
        question: "What does 'inclusive education' mean?",
        options: [
          "Separating children into different buildings based on tests",
          "Welcoming all students together and providing necessary accommodations",
          "Only educating top scoring students",
          "Teaching in one single way without adjustments"
        ],
        correctAnswer: 1,
        explanation: "Inclusive education ensures every child learns together in mainstream classrooms with needed accessibility support.",
        points: 10,
      },
      {
        question: "How should schools support children with physical or mobility disabilities?",
        options: [
          "By installing wheelchair ramps, accessible restrooms, and learning aids",
          "By asking them to stay at home",
          "By exempting them from learning",
          "By making doorways narrower"
        ],
        correctAnswer: 0,
        explanation: "Physical accessibility ensures equal participation in school life and extracurricular activities.",
        points: 10,
      },
      {
        question: "Do children have the right to express their opinions about school activities and policies?",
        options: [
          "No, children should never speak up",
          "Yes, children have the right to express views freely on matters affecting their education (Article 12)",
          "Only if they get top examination marks",
          "Only once every five years"
        ],
        correctAnswer: 1,
        explanation: "Under Article 12, children have the fundamental right to express their views on matters affecting their education and wellbeing.",
        points: 10,
      },
      {
        question: "What role does rest and recreation play alongside school study?",
        options: [
          "It is a distraction that should be eliminated",
          "It is an essential right that supports physical and mental wellbeing (Article 31)",
          "It is only allowed during summer breaks",
          "It is only for children who finish all homework early"
        ],
        correctAnswer: 1,
        explanation: "Article 31 protects the child's right to rest, leisure, and play, balancing intellectual study with emotional wellness.",
        points: 10,
      },
      {
        question: "Can teachers or staff use physical punishment or humiliation to discipline students?",
        options: [
          "Yes, whenever students make mistakes",
          "No, school discipline must respect the child's human dignity and strictly prohibit violence",
          "Yes, if parents agree in writing",
          "Only during sports or physical training"
        ],
        correctAnswer: 1,
        explanation: "Article 28(2) mandates that school discipline must be administered in a manner consistent with the child's human dignity.",
        points: 10,
      },
      {
        question: "What should you do if a classmate is being bullied or excluded at school?",
        options: [
          "Join in with the bullies",
          "Ignore it and walk away",
          "Speak up respectfully, support the classmate, and inform a trusted teacher or counselor",
          "Blame the classmate"
        ],
        correctAnswer: 2,
        explanation: "Standing up or reporting bullying protects a safe, respectful learning space for everyone.",
        points: 10,
      },
    ],
  });

  // 2. Module: Child Protection & Anti-Abuse (UNCRC Article 19 & 32)
  const safetyModule = await Module.create({
    title: "Safety & Protection from Harm",
    description: "Learn how laws protect children from violence, exploitation, hazardous labor, and cyber risks.",
    topic: "Child Protection",
    content: {
      introduction: "Every child has the absolute right to live safely, free from abuse, neglect, and exploitation.",
      story: "Maya learned in school about bodily boundaries and trusted adults. When a stranger online offered gifts in exchange for private photos, Maya immediately remembered her rights and alerted her elder sister and school counselor. Her vigilance kept her and her friends safe.",
      keyPoints: [
        "Children have the absolute right to be protected from physical and emotional violence (Article 19).",
        "Child labor that harms education, physical health, or mental development is strictly prohibited (Article 32).",
        "Every child has the right to bodily privacy, digital safety, and confidential support.",
      ],
    },
    order: 2,
    isPublished: true,
  });

  // Level 1: Personal Boundaries & Safe Networks
  const safeLvl1 = await Level.create({
    moduleId: safetyModule._id,
    levelNumber: 1,
    title: "Personal Safety & Trusted Networks",
    description: "Recognize safe vs unsafe situations and learn how to identify trusted adults.",
    unlockRequirement: { previousLevelRequired: false, minimumScore: 0 },
    order: 1,
    isPublished: true,
  });

  // Quiz for Safety Level 1: 5 Questions
  await Quiz.create({
    moduleId: safetyModule._id,
    levelId: safeLvl1._id,
    title: "Personal Safety Fundamentals Quiz",
    description: "Assess understanding of personal safety boundaries and trusted guardians.",
    passingScore: 50,
    isPublished: true,
    questions: [
      {
        question: "Who is considered a 'trusted adult' in times of danger or distress?",
        options: [
          "An unknown stranger on a social media app",
          "A parent, school counselor, doctor, teacher, or child protection officer",
          "Someone asking you to keep harmful secrets",
          "A person who offers gifts for private photos"
        ],
        correctAnswer: 1,
        explanation: "Trusted adults are responsible, verified guardians who listen attentively and prioritize your protection without demanding secrets.",
        points: 10,
      },
      {
        question: "What is the recommended 3-step action if someone violates your bodily boundaries?",
        options: [
          "Say NO firmly, GO to a safe place, and TELL a trusted adult immediately",
          "Keep quiet and pretend it never happened",
          "Blame yourself for being in that situation",
          "Promise never to tell anyone"
        ],
        correctAnswer: 0,
        explanation: "Remember the safety rule: Say NO clearly, GO away to a safe location, and TELL someone you trust right away.",
        points: 10,
      },
      {
        question: "Is it ever a child's fault if an adult or peer mistreats or harms them?",
        options: [
          "Yes, if they did not follow strict instructions",
          "No, violence or abuse is NEVER the child's fault under any circumstance",
          "Only if it happens outside their home",
          "Yes, if they were out after sunset"
        ],
        correctAnswer: 1,
        explanation: "The UNCRC and child protection laws state unequivocally that abuse or violence is never the child's fault.",
        points: 10,
      },
      {
        question: "What is Childline 1098 (or emergency child protection hotlines)?",
        options: [
          "A paid tutoring subscription line",
          "A free, toll-free 24/7 emergency helpline for children in need of care and protection",
          "A commercial marketing service",
          "An online gaming support forum"
        ],
        correctAnswer: 1,
        explanation: "Emergency child helplines like 1098 are toll-free, 24/7 confidential services providing rescue, counseling, and shelter.",
        points: 10,
      },
      {
        question: "Why does UNCRC Article 32 strictly prohibit hazardous child labor?",
        options: [
          "Because children should work longer hours",
          "Because it deprives children of schooling, rest, and harms physical and mental health",
          "Because only adults should learn new skills",
          "It is only prohibited during rain"
        ],
        correctAnswer: 1,
        explanation: "Article 32 protects children from economic exploitation and work that interferes with education or harms their health.",
        points: 10,
      },
    ],
  });

  // Level 2: Digital Safety & Confidential Reporting
  const safeLvl2 = await Level.create({
    moduleId: safetyModule._id,
    levelNumber: 2,
    title: "Digital Safety & Speaking Up",
    description: "Learn how to stay safe on internet platforms and report cyberbullying.",
    unlockRequirement: { previousLevelRequired: true, minimumScore: 50 },
    order: 2,
    isPublished: true,
  });

  // Quiz for Safety Level 2: 6 Questions
  await Quiz.create({
    moduleId: safetyModule._id,
    levelId: safeLvl2._id,
    title: "Digital Safety & Confidential Reporting Challenge",
    description: "Test scenarios regarding online privacy, cyberbullying, and confidential reporting.",
    passingScore: 50,
    isPublished: true,
    questions: [
      {
        question: "What should you do if an online user asks you for private photos, your school address, or passwords?",
        options: [
          "Share them if they promise to be your friend",
          "Do not share anything, block the user, take a screenshot, and inform a trusted adult",
          "Send only your phone number instead",
          "Forward the request to your friends"
        ],
        correctAnswer: 1,
        explanation: "Never share personal identifiers online. Block the individual and report the incident to an adult or platform moderator.",
        points: 10,
      },
      {
        question: "What is the key difference between a 'fun surprise' and a 'harmful secret'?",
        options: [
          "A fun surprise makes someone happy and is temporary; a harmful secret causes worry, fear, or involves touch or threats",
          "There is no difference between secrets",
          "Harmful secrets should always be kept indefinitely",
          "Fun surprises must be reported to the police"
        ],
        correctAnswer: 0,
        explanation: "Harmful secrets induce fear or discomfort and should always be broken by telling a trusted adult.",
        points: 10,
      },
      {
        question: "If a friend tells you they are facing abuse at home, what is the best way to support them?",
        options: [
          "Promise to keep it secret and tell no one",
          "Listen with empathy, believe them, and help them speak to a counselor, teacher, or call 1098 together",
          "Post their story publicly on social media without permission",
          "Tell them to deal with it on their own"
        ],
        correctAnswer: 1,
        explanation: "Supporting a peer means validating their feelings and safely connecting them to professional protection resources.",
        points: 10,
      },
      {
        question: "What does 'cyberbullying' include?",
        options: [
          "Playing video games with friends cooperatively",
          "Sending mean messages, spreading rumors, or sharing non-consensual images online to harass someone",
          "Searching for homework information",
          "Joining an online educational webinar"
        ],
        correctAnswer: 1,
        explanation: "Cyberbullying is intentional, repeated hostility or harassment carried out through digital devices.",
        points: 10,
      },
      {
        question: "Can children access child helpline services confidentially?",
        options: [
          "No, everyone's name is announced publicly",
          "Yes, child helplines treat information with strict confidentiality and prioritize child safety",
          "Only if they pay an upfront fee",
          "Only with a lawyer present"
        ],
        correctAnswer: 1,
        explanation: "Confidentiality ensures children can seek urgent advice and intervention safely without fear of retaliation.",
        points: 10,
      },
      {
        question: "Which UNCRC Article guarantees protection from all forms of physical or mental violence?",
        options: [
          "Article 19",
          "Article 54",
          "Article 1",
          "Article 99"
        ],
        correctAnswer: 0,
        explanation: "Article 19 explicitly mandates that governments must protect children from all forms of violence, abuse, and neglect.",
        points: 10,
      },
    ],
  });

  // 3. Module: Right to Health & Nutrition (UNCRC Article 24)
  const healthModule = await Module.create({
    title: "Right to Health & Nutrition",
    description: "Discover why every child is entitled to quality healthcare, clean water, wholesome food, and a healthy living environment.",
    topic: "Health Rights",
    content: {
      introduction: "Good health is the foundation of every child's growth, learning, and happiness.",
      story: "When an outbreak of waterborne illness struck Priya and Kabir's neighborhood, school attendance dropped drastically. The youth rights club advocated with the municipal health department to repair broken pipelines and install clean filtration plants. Soon, safe water flowed, showing how Article 24 protects children's life and health.",
      keyPoints: [
        "Every child has the right to the highest attainable standard of health and healthcare access (Article 24).",
        "Governments must combat disease and malnutrition through adequate nutritious food and clean drinking water.",
        "Children and parents must have access to essential health education, hygiene knowledge, and preventive care.",
      ],
    },
    order: 3,
    isPublished: true,
  });

  // Level 1: Clean Water, Hygiene & Nutrition
  const healthLvl1 = await Level.create({
    moduleId: healthModule._id,
    levelNumber: 1,
    title: "Clean Water & Nutrition Basics",
    description: "Understand the essentials of clean water, balanced diet, and sanitation rights.",
    unlockRequirement: { previousLevelRequired: false, minimumScore: 0 },
    order: 1,
    isPublished: true,
  });

  // Quiz for Health Level 1: 5 Questions
  await Quiz.create({
    moduleId: healthModule._id,
    levelId: healthLvl1._id,
    title: "Health & Nutrition Fundamentals Quiz",
    description: "Check your knowledge on health rights, clean drinking water, and nutritious food.",
    passingScore: 50,
    isPublished: true,
    questions: [
      {
        question: "What does UNCRC Article 24 promise every child?",
        options: [
          "The right to the highest attainable standard of health and medical care",
          "A guarantee that they never need doctors",
          "Free video games at all clinics",
          "Only emergency medicine for adults"
        ],
        correctAnswer: 0,
        explanation: "Article 24 guarantees the child's right to quality healthcare services, treatment of illness, and rehabilitation.",
        points: 10,
      },
      {
        question: "Why is access to clean drinking water recognized as a core human right for children?",
        options: [
          "It prevents deadly waterborne diseases like cholera and supports physical growth",
          "It is only needed for swimming pools",
          "Water is only required during sports hours",
          "It is a privilege reserved for wealthy households"
        ],
        correctAnswer: 0,
        explanation: "Clean water and sanitation are fundamental necessities to prevent fatal illnesses and ensure healthy development.",
        points: 10,
      },
      {
        question: "What is an essential component of combating childhood malnutrition?",
        options: [
          "Access to nutritious food, fresh vegetables, clean milk, and essential vitamins",
          "Relying entirely on packaged sugary drinks",
          "Skipping breakfast every morning",
          "Eating fast food every day"
        ],
        correctAnswer: 0,
        explanation: "Adequate balanced nutrition provides the vital nutrients required for brain development and physical growth.",
        points: 10,
      },
      {
        question: "How do routine childhood immunizations and vaccines protect communities?",
        options: [
          "They shield children from preventable infectious diseases like polio and measles",
          "They make children immune to doing homework",
          "They have no proven scientific benefit",
          "They only protect adults"
        ],
        correctAnswer: 0,
        explanation: "Vaccines build immunity and prevent severe contagious diseases, safeguarding both individual children and the wider community.",
        points: 10,
      },
      {
        question: "Who holds the primary obligation to provide healthcare clinics and clean environments for children?",
        options: [
          "Governments and public health authorities",
          "Only international tourists",
          "Children themselves must build hospitals",
          "Nobody has this responsibility"
        ],
        correctAnswer: 0,
        explanation: "State parties to the UNCRC have an active legal duty to develop primary health centers and maternal-child health services.",
        points: 10,
      },
    ],
  });

  // Level 2: Healthcare Access & Preventing Illness
  const healthLvl2 = await Level.create({
    moduleId: healthModule._id,
    levelNumber: 2,
    title: "Healthcare Access & Healthy Living",
    description: "Explore preventive medicine, mental wellness, and community health centers.",
    unlockRequirement: { previousLevelRequired: true, minimumScore: 50 },
    order: 2,
    isPublished: true,
  });

  // Quiz for Health Level 2: 5 Questions
  await Quiz.create({
    moduleId: healthModule._id,
    levelId: healthLvl2._id,
    title: "Community Health & Wellbeing Challenge",
    description: "Test scenarios regarding mental health, hygiene, and emergency medical treatment.",
    passingScore: 50,
    isPublished: true,
    questions: [
      {
        question: "Does the right to health under UNCRC Article 24 include mental and emotional wellbeing?",
        options: [
          "Yes, holistic health encompasses physical, mental, and emotional health",
          "No, only broken bones count as health issues",
          "Mental health is only important for adults over 40",
          "Only if a child requests it in court"
        ],
        correctAnswer: 0,
        explanation: "Article 24 defines health broadly, covering emotional, psychological, and physical well-being.",
        points: 10,
      },
      {
        question: "What should happen if a child requires emergency medical treatment but their family cannot pay immediately?",
        options: [
          "They must be treated immediately; emergency medical care cannot be denied to a child in life-threatening distress",
          "They should be turned away at the hospital gate",
          "They must wait until they turn 18",
          "They must work at the hospital to pay first"
        ],
        correctAnswer: 0,
        explanation: "The best interests of the child (Article 3) and right to health require life-saving emergency care regardless of financial status.",
        points: 10,
      },
      {
        question: "Why is handwashing with soap and clean sanitation critical in schools?",
        options: [
          "It significantly cuts the transmission of diarrheal and respiratory infections among students",
          "It is just a decorative routine with no health impact",
          "It only keeps clothes clean",
          "It is only required on exam days"
        ],
        correctAnswer: 0,
        explanation: "Proper hygiene and clean school sanitation drastically reduce absenteeism and stop infectious outbreaks.",
        points: 10,
      },
      {
        question: "What is the duty of society regarding children living with chronic conditions or disabilities?",
        options: [
          "Provide equal access to specialized medical care, therapies, and inclusive community support",
          "Isolate them from peer groups",
          "Deny them sports and leisure opportunities",
          "Ignore their specialized health needs"
        ],
        correctAnswer: 0,
        explanation: "Under Articles 23 and 24, children with chronic conditions or disabilities are entitled to specialized healthcare and full social inclusion.",
        points: 10,
      },
      {
        question: "Can teenagers access confidential guidance about their reproductive and mental health?",
        options: [
          "Yes, youth-friendly health services provide confidential, judgment-free counsel to protect youth health",
          "No, healthcare must always be public and unconfidential",
          "Only in private expensive clubs",
          "Never until adulthood"
        ],
        correctAnswer: 0,
        explanation: "Youth-friendly health clinics ensure adolescents receive accurate, confidential guidance on health and safety.",
        points: 10,
      },
    ],
  });

  // 4. Module: Right to Play, Rest & Recreation (UNCRC Article 31)
  const playModule = await Module.create({
    title: "Right to Play & Recreation",
    description: "Understand why rest, leisure, sports, play, and participation in cultural and artistic life are essential rights for every child.",
    topic: "Play & Recreation",
    content: {
      introduction: "Play is not just fun—it is fundamental to children's physical, creative, social, and emotional development.",
      story: "Between long school hours, home chores, and exam pressure, Leo felt exhausted and stressed. When the neighborhood playground was locked by property managers, the children presented a petition to the city council citing UNCRC Article 31. The council reopened and upgraded the park with accessible swings, lighting, and art benches, proving that rest and play are vital child rights.",
      keyPoints: [
        "Every child has the absolute right to rest, leisure, play, and age-appropriate recreational activities (Article 31).",
        "Play relieves mental stress, nurtures imagination, builds teamwork, and promotes physical health.",
        "Communities and schools must guarantee equal access to safe, inclusive play spaces for children of all physical abilities.",
      ],
    },
    order: 4,
    isPublished: true,
  });

  // Level 1: The Importance of Rest & Leisure
  const playLvl1 = await Level.create({
    moduleId: playModule._id,
    levelNumber: 1,
    title: "The Power of Rest & Play",
    description: "Discover why rest and free play are essential to healthy brain development and mental health.",
    unlockRequirement: { previousLevelRequired: false, minimumScore: 0 },
    order: 1,
    isPublished: true,
  });

  // Quiz for Play Level 1: 7 Questions with Feedback
  await Quiz.create({
    moduleId: playModule._id,
    levelId: playLvl1._id,
    title: "Right to Play & Recreation Quiz",
    description: "Evaluate your understanding of rest, recreation, sports, and cultural rights under Article 31.",
    passingScore: 50,
    isPublished: true,
    questions: [
      {
        question: "Under UNCRC Article 31, rest and recreation are defined as:",
        options: [
          "A fundamental human right for every child",
          "A luxury only allowed when top test scores are achieved",
          "A waste of valuable study time",
          "Something only adults are entitled to"
        ],
        correctAnswer: 0,
        explanation: "Article 31 clearly recognizes the child's right to rest, leisure, play, and participation in cultural and artistic life.",
        points: 10,
      },
      {
        question: "Why is unstructured, free play vital for cognitive brain development in children?",
        options: [
          "It stimulates creativity, problem-solving skills, and emotional resilience",
          "It trains children to sit still for 10 hours",
          "It replaces the need for schools entirely",
          "It has no measurable psychological benefit"
        ],
        correctAnswer: 0,
        explanation: "Unstructured play enables children to explore social dynamics, experiment with creative ideas, and manage stress.",
        points: 10,
      },
      {
        question: "What makes a playground or recreational park truly 'inclusive'?",
        options: [
          "It offers accessible equipment (e.g., wheelchair-accessible swings, sensory play) so children of all physical abilities play together",
          "It bans all noisy sports",
          "It charges an expensive entrance fee",
          "It only allows older children"
        ],
        correctAnswer: 0,
        explanation: "Inclusivity means eliminating architectural and social barriers so children with and without disabilities play side by side.",
        points: 10,
      },
      {
        question: "What should parents, schools, and coaches avoid when organizing youth sports and arts?",
        options: [
          "Excessive pressure and exhausting schedules that eliminate free leisure and harm mental wellbeing",
          "Encouraging teamwork and friendly sportsmanship",
          "Providing water breaks and adequate rest",
          "Teaching fair play rules"
        ],
        correctAnswer: 0,
        explanation: "Recreation must be enjoyable and balanced. Overburdening children with high-stakes athletic pressure violates the spirit of Article 31.",
        points: 10,
      },
      {
        question: "Do children have the right to participate in cultural and artistic activities (music, painting, theater)?",
        options: [
          "Yes, Article 31 encourages states to promote cultural and artistic opportunities for all children equally",
          "No, artistic activities are strictly forbidden",
          "Only if they become professional artists",
          "Only during national holidays"
        ],
        correctAnswer: 0,
        explanation: "Article 31(2) specifically directs governments to encourage and respect the right of children to fully participate in cultural and artistic life.",
        points: 10,
      },
      {
        question: "How does adequate sleep and daily rest affect a child's academic learning?",
        options: [
          "It sharpens memory consolidation, focus, mood regulation, and physical health",
          "It reduces intelligence",
          "It causes children to forget what they studied",
          "It has zero impact on learning"
        ],
        correctAnswer: 0,
        explanation: "Sleep and rest are biological imperatives that consolidate memory and recharge neurological pathways.",
        points: 10,
      },
      {
        question: "What can children do if their local neighborhood has no safe open spaces or playgrounds to play in?",
        options: [
          "Organize together, speak with teachers or local council members, and petition for safe public parks",
          "Accept that children do not deserve parks",
          "Play on hazardous highways without supervision",
          "Stop playing forever"
        ],
        correctAnswer: 0,
        explanation: "Children have the right under Article 12 to voice community needs and advocate for child-friendly urban spaces.",
        points: 10,
      },
    ],
  });

  // 5. Module: Child Helpline & Emergency Safe Reporting
  const helplineModule = await Module.create({
    title: "Child Helpline & Safe Reporting",
    description: "Learn step-by-step how to reach national child helplines, confidentially report danger, and access emergency protection.",
    topic: "Helplines & Safety",
    content: {
      introduction: "No child should face danger, exploitation, or abuse alone. Help is always just a free phone call away.",
      story: "Tara noticed that her classmate Rohan stopped coming to school and was being forced by an employer to work long hours in a hazardous workshop. Remembering her rights training, Tara approached her school counselor, who helped them call Childline 1098. The child welfare committee intervened safely, restored Rohan to his family, and ensured he returned to school.",
      keyPoints: [
        "National child helplines (like 1098 in India and emergency numbers globally) are toll-free, 24/7, and completely confidential.",
        "Children or concerned friends can call whenever they face physical violence, abandonment, forced child labor, or mental crisis.",
        "Seeking help or reporting harm is an act of courage and is strictly protected under child welfare legislation.",
      ],
    },
    order: 5,
    isPublished: true,
  });

  // Level 1: Calling the Helpline
  const helplineLvl1 = await Level.create({
    moduleId: helplineModule._id,
    levelNumber: 1,
    title: "Reaching the Helpline (1098)",
    description: "Learn how child helplines operate, what information to provide, and how confidentiality protects you.",
    unlockRequirement: { previousLevelRequired: false, minimumScore: 0 },
    order: 1,
    isPublished: true,
  });

  // Quiz for Helpline Level 1: 5 Questions with Feedback
  await Quiz.create({
    moduleId: helplineModule._id,
    levelId: helplineLvl1._id,
    title: "Emergency Reporting & Helpline Mastery Quiz",
    description: "Test scenarios regarding emergency numbers, calling protocols, and confidential protection.",
    passingScore: 50,
    isPublished: true,
    questions: [
      {
        question: "What is the dedicated 24/7 toll-free emergency helpline number for children in India?",
        options: [
          "1098 (Childline)",
          "1000",
          "5555",
          "4040"
        ],
        correctAnswer: 0,
        explanation: "1098 is the nationwide, 24/7 toll-free emergency phone service for children in need of care and protection.",
        points: 10,
      },
      {
        question: "Do you need money, a special mobile SIM card, or phone credit to dial 1098?",
        options: [
          "No, it is 100% free and can be dialed from any landline or mobile phone without balance",
          "Yes, it costs a high per-minute fee",
          "Only if calling from a smartphone",
          "Only on weekends"
        ],
        correctAnswer: 0,
        explanation: "Childline is completely toll-free, ensuring any child or citizen can seek rescue and advice with zero financial barrier.",
        points: 10,
      },
      {
        question: "What happens when you call a child helpline?",
        options: [
          "A trained child protection counselor listens empathetically, assesses immediate safety, and coordinates rescue or support",
          "An automated robot records your voice and disconnects",
          "You are scolded for reporting",
          "The call is broadcast on public radio"
        ],
        correctAnswer: 0,
        explanation: "Helplines connect callers directly to compassionate counselors trained in crisis de-escalation and emergency intervention.",
        points: 10,
      },
      {
        question: "Can someone call 1098 anonymously if they fear retaliation?",
        options: [
          "Yes, callers can report emergencies while requesting that their identity remain strictly confidential",
          "No, callers must submit official government documents first",
          "Only lawyers can make calls",
          "Only school principals are allowed to call"
        ],
        correctAnswer: 0,
        explanation: "Confidentiality and anonymous reporting protect vulnerable children and whistleblowers from retribution.",
        points: 10,
      },
      {
        question: "Which situations warrant contacting child protection authorities or helplines?",
        options: [
          "Physical abuse, child marriage, hazardous labor, abandonment, severe neglect, or extreme distress",
          "Only when someone loses their pencil",
          "Only on school holidays",
          "Never, children must solve all crises on their own"
        ],
        correctAnswer: 0,
        explanation: "Helplines handle acute welfare crises, ensuring immediate legal, medical, and emotional intervention.",
        points: 10,
      },
    ],
  });

  console.log("✓ Module 5 (Child Helpline and Safe Reporting) designed.");

  // 6. Module: Freedom of Expression & Thought (UNCRC Articles 12–14)
  const expressionModule = await Module.create({
    title: "Freedom of Expression & Thought",
    description: "Explore your right to share ideas, be heard in decisions that affect you, and practice respectful digital citizenship.",
    topic: "Expression & Voice",
    content: {
      introduction: "Your thoughts, questions, and ideas matter. Under the UNCRC, children have the right to be heard and to think freely.",
      story: "When Tara's school proposed canceling art and debate clubs to add extra test prep, students felt unheard. Instead of staying silent or posting angry rumors online, Tara and her classmates formed a student council, gathered constructive feedback from every grade, and presented a balanced proposal to the principal. Impressed by their respectful dialogue, the school kept the clubs running.",
      keyPoints: [
        "Every child has the right to express their views freely on matters affecting them, and adults must listen seriously (Article 12).",
        "Children have the right to seek, receive, and share information and ideas through art, writing, speech, or safe media (Article 13).",
        "Freedom of expression also carries a responsibility to respect others' rights, avoid cyberbullying, and verify facts before sharing (Article 14 & 13).",
      ],
    },
    order: 6,
    isPublished: true,
  });

  // Level 1: Child Voice, Student Councils & Responsible Expression
  const expressionLvl1 = await Level.create({
    moduleId: expressionModule._id,
    levelNumber: 1,
    title: "Your Voice & Respectful Dialogue",
    description: "Learn how Articles 12–14 protect your opinions while balancing kindness, truth, and online responsibility.",
    unlockRequirement: { previousLevelRequired: false, minimumScore: 0 },
    order: 1,
    isPublished: true,
  });

  // Quiz for Expression Level 1: 8 Multi-Difficulty Questions
  await Quiz.create({
    moduleId: expressionModule._id,
    levelId: expressionLvl1._id,
    title: "Freedom of Expression & Digital Citizenship Quiz",
    description: "Test your understanding of child participation, freedom of thought, and responsible communication.",
    passingScore: 50,
    isPublished: true,
    questions: [
      {
        question: "What does UNCRC Article 12 guarantee for every child capable of forming their own views?",
        options: [
          "The right to express those views freely in all matters affecting them",
          "The right to speak only after turning 18",
          "The right to ignore all school rules without discussion",
          "The right to decide every family budget alone"
        ],
        correctAnswer: 0,
        explanation: "Article 12 ensures children's voices are heard and given due weight in schools, communities, and legal decisions affecting them.",
        points: 10,
      },
      {
        question: "Under Article 13, through which mediums can children express their ideas and creativity?",
        options: [
          "Speaking, writing, art, music, print, or safe digital media",
          "Only through handwritten letters to the government",
          "Only during annual school exams",
          "Only in private diaries that no one can read"
        ],
        correctAnswer: 0,
        explanation: "Article 13 protects freedom of expression across spoken, written, artistic, and digital forms.",
        points: 10,
      },
      {
        question: "Does freedom of expression mean a person is allowed to cyberbully, harass, or spread hate against classmates online?",
        options: [
          "No, freedom of expression is limited when it harms the rights, safety, or reputation of others",
          "Yes, anything typed online is automatically protected",
          "Only if it is posted anonymously",
          "Yes, as long as it is meant as a joke"
        ],
        correctAnswer: 0,
        explanation: "Article 13 explicitly states that freedom of expression may be restricted to respect the rights and reputations of others.",
        points: 10,
      },
      {
        question: "You see a shocking rumor about a classmate shared in a group chat. What is the most responsible action?",
        options: [
          "Do not forward it, verify the facts, and speak up kindly or alert a trusted teacher if someone is being targeted",
          "Forward it to more groups so everyone knows",
          "Add funny emojis to make it spread faster",
          "Assume everything online is true without checking"
        ],
        correctAnswer: 0,
        explanation: "Stopping misinformation and refusing to amplify rumors protects your peers' dignity and keeps digital spaces safe.",
        points: 10,
      },
      {
        question: "How does a school student council support UNCRC Article 12?",
        options: [
          "By giving students a structured, respectful way to share feedback and co-create school improvements",
          "By letting teachers make all decisions without asking students",
          "By punishing students who ask questions",
          "By replacing all classroom subjects"
        ],
        correctAnswer: 0,
        explanation: "Student councils put Article 12 into practice by turning student ideas into constructive dialogue with school leaders.",
        points: 10,
      },
      {
        question: "What does UNCRC Article 14 protect?",
        options: [
          "The child's right to freedom of thought, conscience, and religion, with loving guidance from parents",
          "Only the right to play outdoor sports",
          "The right to skip school whenever tired",
          "Only adult voting rights"
        ],
        correctAnswer: 0,
        explanation: "Article 14 respects every child's inner beliefs, conscience, and values while recognizing parents' supportive role.",
        points: 10,
      },
      {
        question: "If two classmates strongly disagree on a school project idea, what reflects respectful dialogue?",
        options: [
          "Listening to each other's reasoning without insults and finding a fair compromise",
          "Shouting louder until the other person gives up",
          "Making fun of the other student's background",
          "Refusing to work with anyone ever again"
        ],
        correctAnswer: 0,
        explanation: "Healthy expression means defending ideas with respect and listening openly to different perspectives.",
        points: 10,
      },
      {
        question: "Why is access to reliable, age-appropriate information (books, libraries, safe internet) important for Article 13?",
        options: [
          "Because informed children can form thoughtful opinions, learn new skills, and make safer decisions",
          "Because children should memorize every webpage",
          "It is only useful for university students",
          "Information has no connection to expressing opinions"
        ],
        correctAnswer: 0,
        explanation: "Article 13 and Article 17 highlight that seeking and receiving trustworthy information empowers children to think critically.",
        points: 10,
      },
    ],
  });

  // 7. Knowledge Hub: Articles, FAQs & Case Studies
  await KnowledgeContent.create([
    {
      title: "What is the UNCRC?",
      type: "ARTICLE",
      summary: "An introduction to the United Nations Convention on the Rights of the Child.",
      content: "The UN Convention on the Rights of the Child (UNCRC) is the most widely ratified human rights treaty in history. Adopted in 1989, it outlines the civil, political, economic, social, health, and cultural rights of every person under age 18—from education and play to protection and being heard.",
      language: "en",
      relatedModuleId: eduModule._id,
      isPublished: true,
    },
    {
      title: "Can children express opinions in school or legal decisions?",
      type: "FAQ",
      summary: "How Article 12 guarantees the child's right to be heard.",
      content: "Yes! Article 12 of the UNCRC grants every child capable of forming their own views the right to express them freely in all matters affecting them—whether in school policies, family matters, or legal proceedings—with weight given to their age and maturity.",
      language: "en",
      relatedModuleId: expressionModule._id,
      isPublished: true,
    },
    {
      title: "The Story of Malala: The Fight for Girls' Education",
      type: "CASE",
      summary: "How one young advocate's courage inspired global action for schooling.",
      content: "Malala Yousafzai spoke out for every girl's right to attend school even when facing severe threats. Her resilience sparked global awareness, led to the Malala Fund, and earned her the Nobel Peace Prize, showing how young voices can champion Article 28 worldwide.",
      language: "en",
      relatedModuleId: eduModule._id,
      isPublished: true,
    },
    {
      title: "Staying Safe While Speaking Up Online",
      type: "ARTICLE",
      summary: "Practical digital citizenship habits for sharing ideas safely.",
      content: "Sharing your art, writing, or opinions online can be empowering, but safety comes first. Keep personal details (home address, school name, phone number) private, verify facts before reposting, and never hesitate to block and report anyone who harasses you.",
      language: "en",
      relatedModuleId: safetyModule._id,
      isPublished: true,
    },
    {
      title: "How Youth Advocates Improved Neighborhood Clean Water",
      type: "CASE",
      summary: "Students using Article 24 and Article 12 to fix local drinking water access.",
      content: "In several communities, school eco-clubs documented broken water taps and presented water-quality logs to local municipal leaders. By combining facts with their right to health (Article 24) and participation (Article 12), students helped secure safe filtration stations for their schools.",
      language: "en",
      relatedModuleId: healthModule._id,
      isPublished: true,
    },
    {
      title: "How does Childline 1098 protect my privacy?",
      type: "FAQ",
      summary: "Understanding confidentiality when calling emergency child helplines.",
      content: "Childline 1098 is a free, 24/7 confidential helpline. Trained counselors listen without judgment, prioritize your immediate safety, and allow you to report emergencies or ask for guidance without exposing your identity to anyone who might put you at risk.",
      language: "en",
      relatedModuleId: helplineModule._id,
      isPublished: true,
    },
  ]);

  console.log("✓ Seeded Modules 1–6, Levels, Quizzes, and Knowledge Content.");
};

module.exports = seedModules;





