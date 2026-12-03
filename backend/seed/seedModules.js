const { Module, Level, Quiz, KnowledgeContent } = require("../models");

const seedModules = async () => {
  await Module.deleteMany({});
  await Level.deleteMany({});
  await Quiz.deleteMany({});
  await KnowledgeContent.deleteMany({});

  // 1. Module: Right to Education
  const eduModule = await Module.create({
    title: "Right to Education",
    description:
      "Discover why every child has the fundamental right to free, quality education, books, and safe learning environments.",
    topic: "Education Rights",
    content: {
      introduction:
        "Education empowers children to dream, build skills, and shape a bright future.",
      story:
        "Aarav loved learning about the stars, but his village school lacked desks and teachers. With the help of the village council and children's rights advocates, community members restored the school, proving that education is an undeniable right for every girl and boy.",
      keyPoints: [
        "Free and compulsory primary education is guaranteed for all children.",
        "Schools must be safe, welcoming, and free from discrimination.",
        "Every child has the right to develop their personality, talents, and abilities.",
      ],
    },
    translations: {
      hi: {
        title: "शिक्षा का अधिकार",
        description:
          "जानें कि क्यों हर बच्चे को निःशुल्क, गुणवत्तापूर्ण शिक्षा, पुस्तकों और सुरक्षित शिक्षण वातावरण का मौलिक अधिकार है।",
        topic: "शिक्षा अधिकार",
        content: {
          introduction:
            "शिक्षा बच्चों को सपने देखने, कौशल विकसित करने और उज्ज्वल भविष्य गढ़ने की शक्ति देती है।",
          story:
            "आरव को तारों के बारे में पढ़ना बहुत पसंद था, लेकिन उसके गाँव के स्कूल में डेस्क और शिक्षकों की कमी थी। ग्राम परिषद और बाल अधिकार कार्यकर्ताओं की मदद से समुदाय ने स्कूल को फिर से सुधारा—यह साबित करते हुए कि शिक्षा हर लड़की और लड़के का अटल अधिकार है।",
          keyPoints: [
            "सभी बच्चों के लिए निःशुल्क और अनिवार्य प्रारंभिक शिक्षा की गारंटी है।",
            "स्कूल सुरक्षित, स्वागतयोग्य और किसी भी भेदभाव से मुक्त होने चाहिए।",
            "हर बच्चे को अपने व्यक्तित्व, प्रतिभा और क्षमताओं के विकास का अधिकार है।",
          ],
        },
      },
    },
    order: 1,
    isPublished: true,
  });

  // Level 1: Basics of Education Rights
  const eduLvl1 = await Level.create({
    moduleId: eduModule._id,
    levelNumber: 1,
    title: "Understanding Free Education",
    description:
      "Learn what the UNCRC says about primary education and school accessibility.",
    translations: {
      hi: {
        title: "निःशुल्क शिक्षा की समझ",
        description:
          "जानें कि UNCRC प्रारंभिक शिक्षा और विद्यालय की सुलभता के बारे में क्या कहता है।",
      },
    },
    unlockRequirement: { previousLevelRequired: false, minimumScore: 0 },
    order: 1,
    isPublished: true,
  });

  await Quiz.create({
    moduleId: eduModule._id,
    levelId: eduLvl1._id,
    title: "Education Fundamentals Quiz",
    description: "Test your understanding of primary education rights.",
    translations: {
      hi: {
        title: "शिक्षा के मूल सिद्धांत प्रश्नोत्तरी",
        description: "प्रारंभिक शिक्षा के अधिकारों की अपनी समझ को परखें।",
      },
    },
    passingScore: 50,
    isPublished: true,
    questions: [
      {
        question:
          "According to international child rights standards, primary education should be:",
        options: [
          "Free and compulsory for all children",
          "Only for children who can afford fees",
          "Voluntary and expensive",
          "Reserved for older teenagers",
        ],
        correctAnswer: 0,
        explanation:
          "Article 28 of the UNCRC states that primary education must be free and compulsory for all.",
        points: 10,
        translations: {
          hi: {
            question: "अंतरराष्ट्रीय बाल अधिकार मानकों के अनुसार, प्रारंभिक शिक्षा कैसी होनी चाहिए?",
            options: [
              "सभी बच्चों के लिए निःशुल्क और अनिवार्य",
              "केवल उन्हीं बच्चों के लिए जो फीस भर सकें",
              "स्वैच्छिक और महँगी",
              "केवल बड़े किशोरों के लिए आरक्षित",
            ],
            explanation:
              "UNCRC के अनुच्छेद 28 के अनुसार प्रारंभिक शिक्षा सभी के लिए निःशुल्क और अनिवार्य होनी चाहिए।",
          },
        },
      },
      {
        question:
          "Can a school turn away a child because of their background or identity?",
        options: [
          "Yes, if the school decides so",
          "No, every child has the right to non-discrimination in education",
          "Only during certain seasons",
          "Yes, if they do not speak the local dialect",
        ],
        correctAnswer: 1,
        explanation:
          "All children have the right to education regardless of race, gender, background, or ability.",
        points: 10,
        translations: {
          hi: {
            question: "क्या कोई स्कूल किसी बच्चे को उसकी पृष्ठभूमि या पहचान के कारण प्रवेश देने से मना कर सकता है?",
            options: [
              "हाँ, यदि स्कूल ऐसा तय करे",
              "नहीं, हर बच्चे को शिक्षा में गैर-भेदभाव का अधिकार है",
              "केवल कुछ विशेष मौसम में",
              "हाँ, यदि वे स्थानीय बोली न बोलते हों",
            ],
            explanation:
              "जाति, लिंग, पृष्ठभूमि या क्षमता की परवाह किए बिना सभी बच्चों को शिक्षा का अधिकार है।",
          },
        },
      },
      {
        question: "What is an essential requirement of a safe school environment?",
        options: [
          "No playgrounds allowed",
          "Clean drinking water, sanitation, and safety from violence",
          "Strict tests every single day",
          "Locking students inside without breaks",
        ],
        correctAnswer: 1,
        explanation:
          "Safe schools provide clean water, sanitation, and protection from harm.",
        points: 10,
        translations: {
          hi: {
            question: "सुरक्षित स्कूल वातावरण की एक आवश्यक शर्त क्या है?",
            options: [
              "खेल के मैदान की अनुमति न होना",
              "स्वच्छ पेयजल, स्वच्छता और हिंसा से सुरक्षा",
              "हर दिन कठोर परीक्षाएँ",
              "बिना अवकाश के छात्रों को अंदर बंद रखना",
            ],
            explanation:
              "सुरक्षित स्कूल स्वच्छ पानी, शौचालय/स्वच्छता और नुकसान से सुरक्षा प्रदान करते हैं।",
          },
        },
      },
      {
        question: "What should education aim to develop in children?",
        options: [
          "Only rote memorization",
          "Their personality, talents, and mental and physical abilities",
          "Fear of authority",
          "Silence and obedience",
        ],
        correctAnswer: 1,
        explanation:
          "Article 29 stresses developing the child's personality, talents, and fullest potential.",
        points: 10,
        translations: {
          hi: {
            question: "शिक्षा का उद्देश्य बच्चों में क्या विकसित करना होना चाहिए?",
            options: [
              "केवल रटकर याद करना",
              "उनका व्यक्तित्व, प्रतिभा तथा मानसिक और शारीरिक क्षमताएँ",
              "अधिकारियों का भय",
              "केवल चुप्पी और आज्ञाकारिता",
            ],
            explanation:
              "अनुच्छेद 29 बच्चे के व्यक्तित्व, प्रतिभा और पूर्ण क्षमता के विकास पर बल देता है।",
          },
        },
      },
      {
        question: "Who shares the duty to ensure children can attend school?",
        options: [
          "Only the child alone",
          "Governments, parents, and community guardians",
          "Nobody has this duty",
          "Private companies only",
        ],
        correctAnswer: 1,
        explanation:
          "States and legal guardians have a joint duty to ensure school access.",
        points: 10,
        translations: {
          hi: {
            question: "यह सुनिश्चित करने की जिम्मेदारी किसकी है कि बच्चे स्कूल जा सकें?",
            options: [
              "केवल बच्चे की",
              "सरकारों, माता-पिता और समुदाय के अभिभावकों की",
              "किसी की भी नहीं",
              "केवल निजी कंपनियों की",
            ],
            explanation:
              "स्कूल तक पहुँच सुनिश्चित करना राज्यों और अभिभावकों का साझा कर्तव्य है।",
          },
        },
      },
    ],
  });

  // Level 2: Inclusive & Quality Classrooms
  const eduLvl2 = await Level.create({
    moduleId: eduModule._id,
    levelNumber: 2,
    title: "Inclusive Classrooms & Equal Opportunity",
    description:
      "Explore how schools must adapt to support children with disabilities and diverse needs.",
    translations: {
      hi: {
        title: "समावेशी कक्षाएँ और समान अवसर",
        description:
          "जानें कि दिव्यांग और विविध आवश्यकताओं वाले बच्चों की सहायता के लिए स्कूलों को कैसे अनुकूलित होना चाहिए।",
      },
    },
    unlockRequirement: { previousLevelRequired: true, minimumScore: 50 },
    order: 2,
    isPublished: true,
  });

  await Quiz.create({
    moduleId: eduModule._id,
    levelId: eduLvl2._id,
    title: "Inclusive Classrooms Challenge",
    description:
      "Demonstrate your knowledge of accessibility and inclusive learning.",
    translations: {
      hi: {
        title: "समावेशी कक्षा चुनौती",
        description: "सुलभता और समावेशी शिक्षण के अपने ज्ञान का प्रदर्शन करें।",
      },
    },
    passingScore: 50,
    isPublished: true,
    questions: [
      {
        question: "What does 'inclusive education' mean?",
        options: [
          "Separating children into different buildings",
          "Welcoming all students together and providing necessary accommodations",
          "Only educating top scoring students",
          "Teaching in one single way without adjustments",
        ],
        correctAnswer: 1,
        explanation:
          "Inclusive education ensures every child learns together with needed support.",
        points: 10,
        translations: {
          hi: {
            question: "'समावेशी शिक्षा' का क्या अर्थ है?",
            options: [
              "बच्चों को अलग-अलग इमारतों में बाँटना",
              "सभी छात्रों का एक साथ स्वागत करना और आवश्यक सुविधाएँ प्रदान करना",
              "केवल सर्वोच्च अंक पाने वाले छात्रों को पढ़ाना",
              "बिना किसी बदलाव के केवल एक ही तरीके से पढ़ाना",
            ],
            explanation:
              "समावेशी शिक्षा यह सुनिश्चित करती है कि हर बच्चा आवश्यक सहयोग के साथ एक साथ सीखे।",
          },
        },
      },
      {
        question: "How should schools support children with physical disabilities?",
        options: [
          "By installing wheelchair ramps, accessible restrooms, and learning aids",
          "By asking them to stay at home",
          "By exempting them from learning",
          "By making hallways narrower",
        ],
        correctAnswer: 0,
        explanation:
          "Physical accessibility ensures equal participation in school life.",
        points: 10,
        translations: {
          hi: {
            question: "स्कूलों को शारीरिक रूप से दिव्यांग बच्चों का समर्थन कैसे करना चाहिए?",
            options: [
              "व्हीलचेयर रैंप, सुलभ शौचालय और शिक्षण सहायक सामग्री उपलब्ध कराकर",
              "उन्हें घर पर रहने के लिए कहकर",
              "उन्हें पढ़ाई से अलग रखकर",
              "गलियारों को संकरा बनाकर",
            ],
            explanation:
              "भौतिक सुलभता स्कूली जीवन में समान भागीदारी सुनिश्चित करती है।",
          },
        },
      },
      {
        question:
          "Do children have the right to express their opinions about school activities?",
        options: [
          "No, children should never speak",
          "Yes, children have the right to express their views on matters affecting them",
          "Only if they get top marks",
          "Only once a year",
        ],
        correctAnswer: 1,
        explanation:
          "Under Article 12, children have the right to express views on matters affecting their education.",
        points: 10,
        translations: {
          hi: {
            question: "क्या बच्चों को स्कूल की गतिविधियों के बारे में अपने विचार व्यक्त करने का अधिकार है?",
            options: [
              "नहीं, बच्चों को कभी नहीं बोलना चाहिए",
              "हाँ, बच्चों को उनसे जुड़े मामलों पर अपने विचार रखने का अधिकार है",
              "केवल तभी जब वे शीर्ष अंक लाएँ",
              "साल में केवल एक बार",
            ],
            explanation:
              "अनुच्छेद 12 के तहत बच्चों को अपनी शिक्षा को प्रभावित करने वाले विषयों पर विचार व्यक्त करने का अधिकार है।",
          },
        },
      },
      {
        question: "What role does play and recreation have in education?",
        options: [
          "It is a distraction that should be eliminated",
          "It is a vital right that supports physical and mental growth",
          "It is only allowed during summer vacation",
          "It is only for children who finish all homework early",
        ],
        correctAnswer: 1,
        explanation:
          "Article 31 protects the child's right to rest, leisure, and play.",
        points: 10,
        translations: {
          hi: {
            question: "शिक्षा में खेल और मनोरंजन की क्या भूमिका है?",
            options: [
              "यह एक बाधा है जिसे समाप्त कर देना चाहिए",
              "यह एक महत्वपूर्ण अधिकार है जो शारीरिक और मानसिक विकास में मदद करता है",
              "यह केवल गर्मियों की छुट्टियों में अनुमत है",
              "यह केवल होमवर्क जल्दी खत्म करने वाले बच्चों के लिए है",
            ],
            explanation:
              "अनुच्छेद 31 बच्चे के विश्राम, अवकाश और खेल के अधिकार की रक्षा करता है।",
          },
        },
      },
      {
        question: "Can teachers use physical punishment to discipline students?",
        options: [
          "Yes, whenever students make mistakes",
          "No, schools must maintain discipline with dignity and no violence",
          "Yes, if parents agree",
          "Only in sports classes",
        ],
        correctAnswer: 1,
        explanation:
          "School discipline must respect the child's human dignity and forbid violence.",
        points: 10,
        translations: {
          hi: {
            question: "क्या शिक्षक छात्रों को अनुशासित करने के लिए शारीरिक दंड का उपयोग कर सकते हैं?",
            options: [
              "हाँ, जब भी छात्र गलती करें",
              "नहीं, स्कूलों को सम्मानपूर्वक और बिना हिंसा के अनुशासन बनाए रखना चाहिए",
              "हाँ, यदि माता-पिता सहमत हों",
              "केवल खेल कक्षाओं में",
            ],
            explanation:
              "स्कूल अनुशासन में बच्चे की मानवीय गरिमा का सम्मान होना चाहिए और हिंसा वर्जित है।",
          },
        },
      },
      {
        question:
          "What should you do if a classmate is being bullied or excluded at school?",
        options: [
          "Join in with the bullies",
          "Ignore it and walk away",
          "Speak up, support the classmate, or inform a trusted teacher",
          "Blame the classmate",
        ],
        correctAnswer: 2,
        explanation:
          "Standing up or reporting bullying protects a safe, respectful learning space for everyone.",
        points: 10,
        translations: {
          hi: {
            question: "यदि स्कूल में किसी सहपाठी को धमकाया जा रहा है या अलग-थलग किया जा रहा है, तो आपको क्या करना चाहिए?",
            options: [
              "धमकाने वालों का साथ दें",
              "अनदेखा करें और चले जाएँ",
              "आवाज़ उठाएँ, सहपाठी का समर्थन करें या किसी विश्वसनीय शिक्षक को सूचित करें",
              "सहपाठी को ही दोष दें",
            ],
            explanation:
              "बुलिंग के खिलाफ खड़े होना या उसकी सूचना देना सभी के लिए सुरक्षित और सम्मानजनक वातावरण बनाए रखता है।",
          },
        },
      },
    ],
  });

  // 2. Module: Safety & Protection from Harm
  const safetyModule = await Module.create({
    title: "Safety & Protection",
    description:
      "Learn how laws protect children from violence, exploitation, hazardous labor, and cyber risks.",
    topic: "Child Protection",
    content: {
      introduction:
        "Every child has the absolute right to live safely, free from abuse, neglect, and exploitation.",
      story:
        "Maya learned in school about bodily boundaries and trusted adults. When a stranger online offered gifts in exchange for private photos, Maya immediately told her elder sister and counselor. Her vigilance kept her and her friends safe.",
      keyPoints: [
        "Children have the right to be protected from physical and emotional violence.",
        "Child labor that harms education or health is strictly prohibited.",
        "Every child has the right to privacy and online safety.",
      ],
    },
    translations: {
      hi: {
        title: "सुरक्षा और संरक्षण",
        description:
          "जानें कि कानून बच्चों को हिंसा, शोषण, खतरनाक श्रम और साइबर जोखिमों से कैसे बचाते हैं।",
        topic: "बाल संरक्षण",
        content: {
          introduction:
            "हर बच्चे को दुर्व्यवहार, उपेक्षा और शोषण से मुक्त होकर सुरक्षित जीवन जीने का पूर्ण अधिकार है।",
          story:
            "माया ने स्कूल में व्यक्तिगत सीमाओं और विश्वसनीय वयस्कों के बारे में सीखा था। जब एक अनजान व्यक्ति ने ऑनलाइन निजी तस्वीरों के बदले उपहार देने की पेशकश की, तो माया ने तुरंत अपनी बड़ी बहन और काउंसलर को बताया। उसकी सतर्कता ने उसे और उसके दोस्तों को सुरक्षित रखा।",
          keyPoints: [
            "बच्चों को शारीरिक और भावनात्मक हिंसा से सुरक्षा का अधिकार है।",
            "शिक्षा या स्वास्थ्य को नुकसान पहुँचाने वाला बाल श्रम सख्त वर्जित है।",
            "हर बच्चे को गोपनीयता और ऑनलाइन सुरक्षा का अधिकार है।",
          ],
        },
      },
    },
    order: 2,
    isPublished: true,
  });

  const safeLvl1 = await Level.create({
    moduleId: safetyModule._id,
    levelNumber: 1,
    title: "Personal Safety & Trusted Networks",
    description:
      "Recognize safe vs unsafe situations and learn how to seek help.",
    translations: {
      hi: {
        title: "व्यक्तिगत सुरक्षा और विश्वसनीय नेटवर्क",
        description:
          "सुरक्षित और असुरक्षित परिस्थितियों को पहचानें और सहायता माँगना सीखें।",
      },
    },
    unlockRequirement: { previousLevelRequired: false, minimumScore: 0 },
    order: 1,
    isPublished: true,
  });

  await Quiz.create({
    moduleId: safetyModule._id,
    levelId: safeLvl1._id,
    title: "Personal Safety Quiz",
    description:
      "Check your knowledge about identifying safe adults and keeping safe.",
    translations: {
      hi: {
        title: "व्यक्तिगत सुरक्षा प्रश्नोत्तरी",
        description:
          "सुरक्षित वयस्कों की पहचान करने और सुरक्षित रहने से जुड़े अपने ज्ञान की जाँच करें।",
      },
    },
    passingScore: 50,
    isPublished: true,
    questions: [
      {
        question: "Who is considered a 'trusted adult' in times of danger?",
        options: [
          "An unknown stranger online",
          "A parent, teacher, school counselor, or child protection officer",
          "Someone asking you to keep harmful secrets",
          "A person who offers prizes for private photos",
        ],
        correctAnswer: 1,
        explanation:
          "Trusted adults are responsible guardians who listen and protect you from harm.",
        points: 10,
        translations: {
          hi: {
            question: "खतरे के समय 'विश्वसनीय वयस्क' किसे माना जाता है?",
            options: [
              "ऑनलाइन कोई अनजान व्यक्ति",
              "माता-पिता, शिक्षक, स्कूल काउंसलर या बाल संरक्षण अधिकारी",
              "कोई जो आपसे नुकसानदायक राज़ छिपाने को कहे",
              "कोई व्यक्ति जो निजी तस्वीरों के बदले इनाम दे",
            ],
            explanation:
              "विश्वसनीय वयस्क वे जिम्मेदार अभिभावक हैं जो आपकी बात सुनते हैं और नुकसान से बचाते हैं।",
          },
        },
      },
      {
        question:
          "What should you do if someone touches you or speaks to you in a way that makes you feel uncomfortable?",
        options: [
          "Say NO firmly, move away to a safe place, and tell a trusted adult",
          "Keep it a secret forever",
          "Pretend it never happened",
          "Think it is your fault",
        ],
        correctAnswer: 0,
        explanation:
          "Remember the safety rule: Say NO, GO away, and TELL someone you trust.",
        points: 10,
        translations: {
          hi: {
            question: "यदि कोई आपको ऐसे छुए या बात करे जिससे आप असहज महसूस करें, तो आपको क्या करना चाहिए?",
            options: [
              "दृढ़ता से 'नहीं' कहें, सुरक्षित स्थान पर जाएँ और किसी विश्वसनीय वयस्क को बताएँ",
              "इसे हमेशा के लिए गुप्त रखें",
              "ऐसा दिखाएँ जैसे कुछ हुआ ही नहीं",
              "इसे अपनी गलती मान लें",
            ],
            explanation:
              "सुरक्षा नियम याद रखें: 'नहीं' कहें, दूर जाएँ और किसी भरोसेमंद व्यक्ति को बताएँ।",
          },
        },
      },
      {
        question:
          "Is it ever a child's fault if someone mistreats or harms them?",
        options: [
          "Yes, if they did not follow instructions",
          "No, violence or mistreatment is NEVER the child's fault",
          "Only if it happens outside school",
          "Yes, if they did not shout",
        ],
        correctAnswer: 1,
        explanation:
          "Children are never to blame for abuse or mistreatment by others.",
        points: 10,
        translations: {
          hi: {
            question: "यदि कोई किसी बच्चे के साथ दुर्व्यवहार करता है या नुकसान पहुँचाता है, तो क्या यह कभी बच्चे की गलती होती है?",
            options: [
              "हाँ, यदि उसने निर्देश नहीं माने",
              "नहीं, हिंसा या दुर्व्यवहार कभी भी बच्चे की गलती नहीं होती",
              "केवल यदि यह स्कूल के बाहर हो",
              "हाँ, यदि वह चिल्लाया नहीं",
            ],
            explanation:
              "दूसरों द्वारा किए गए दुर्व्यवहार या शोषण के लिए बच्चे कभी दोषी नहीं होते।",
          },
        },
      },
      {
        question:
          "What is Childline (e.g. 1098 in India, 911/hotlines worldwide)?",
        options: [
          "A video game hotline",
          "A free, confidential 24/7 helpline for children in need of care and protection",
          "A fee-based tutoring service",
          "An automated commercial call",
        ],
        correctAnswer: 1,
        explanation:
          "Emergency child protection helplines provide immediate rescue and guidance.",
        points: 10,
        translations: {
          hi: {
            question: "चाइल्डलाइन (जैसे भारत में 1098) क्या है?",
            options: [
              "एक वीडियो गेम हेल्पलाइन",
              "देखभाल और सुरक्षा की आवश्यकता वाले बच्चों के लिए एक निःशुल्क, गोपनीय 24/7 हेल्पलाइन",
              "एक सशुल्क ट्यूशन सेवा",
              "एक स्वचालित विज्ञापन कॉल",
            ],
            explanation:
              "आपातकालीन बाल संरक्षण हेल्पलाइन तत्काल बचाव और मार्गदर्शन प्रदान करती है।",
          },
        },
      },
      {
        question: "Why is child labor harmful?",
        options: [
          "It prepares children for life too early",
          "It deprives children of their childhood, schooling, and endangers their health",
          "It is only harmful if it rains",
          "It has no negative effects",
        ],
        correctAnswer: 1,
        explanation:
          "Article 32 protects children from economic exploitation and hazardous work.",
        points: 10,
        translations: {
          hi: {
            question: "बाल श्रम क्यों हानिकारक है?",
            options: [
              "यह बच्चों को जीवन के लिए जल्दी तैयार करता है",
              "यह बच्चों से उनका बचपन और शिक्षा छीन लेता है और उनके स्वास्थ्य को खतरे में डालता है",
              "यह केवल बारिश में हानिकारक है",
              "इसका कोई नकारात्मक प्रभाव नहीं है",
            ],
            explanation:
              "अनुच्छेद 32 बच्चों को आर्थिक शोषण और खतरनाक काम से बचाता है।",
          },
        },
      },
    ],
  });

  // 3. Module: Inclusive & Foundational Learning (NEP 2020 & DoSEL)
  const inclusiveModule = await Module.create({
    title: "Inclusive & Foundational Learning",
    description:
      "Understand how India's NEP 2020, Samagra Shiksha, and DoSEL guidelines ensure inclusive classrooms, foundational literacy, and barrier-free schools.",
    topic: "Inclusive Education",
    content: {
      introduction:
        "Every student—including Children with Special Needs (CWSN)—has the right to learn in an equitable, accessible, and joyful classroom.",
      story:
        "When Kabir, who uses a wheelchair, joined his neighbourhood school, the School Management Committee used Samagra Shiksha provisions to build ramps, add tactile learning kits, and introduce joyful NIPUN Bharat reading corners so every student could participate together.",
      keyPoints: [
        "NEP 2020 and NIPUN Bharat prioritize universal Foundational Literacy and Numeracy by Grade 3.",
        "Samagra Shiksha integrates pre-school to Class XII support with barrier-free infrastructure for CWSN.",
        "PM SHRI schools model inclusive, green, and technology-enabled classrooms.",
      ],
    },
    translations: {
      hi: {
        title: "समावेशी और बुनियादी शिक्षा",
        description:
          "समझें कि भारत की NEP 2020, समग्र शिक्षा और DoSEL दिशानिर्देश समावेशी कक्षाएँ, बुनियादी साक्षरता और बाधारहित स्कूल कैसे सुनिश्चित करते हैं।",
        topic: "समावेशी शिक्षा",
        content: {
          introduction:
            "विशेष आवश्यकता वाले बच्चों (CWSN) सहित प्रत्येक विद्यार्थी को एक समान, सुलभ और आनंददायक कक्षा में सीखने का अधिकार है।",
          story:
            "जब व्हीलचेयर का उपयोग करने वाले कबीर ने अपने पड़ोस के स्कूल में प्रवेश लिया, तो विद्यालय प्रबंधन समिति ने समग्र शिक्षा प्रावधानों का उपयोग करके रैंप बनाए, स्पर्शनीय शिक्षण किट जोड़ीं और निपुण भारत रीडिंग कॉर्नर शुरू किए ताकि हर छात्र एक साथ सीख सके।",
          keyPoints: [
            "NEP 2020 और निपुण भारत कक्षा 3 तक सार्वभौमिक बुनियादी साक्षरता और संख्यात्मकता को प्राथमिकता देते हैं।",
            "समग्र शिक्षा प्री-स्कूल से कक्षा 12 तक की सहायता और दिव्यांग बच्चों के लिए बाधारहित ढाँचा जोड़ती है।",
            "PM SHRI स्कूल समावेशी, हरित और तकनीक-सक्षम कक्षाओं का आदर्श प्रस्तुत करते हैं।",
          ],
        },
      },
    },
    order: 3,
    isPublished: true,
  });

  const inclusiveLvl1 = await Level.create({
    moduleId: inclusiveModule._id,
    levelNumber: 1,
    title: "NEP 2020, NIPUN Bharat & Inclusion",
    description:
      "Explore national school education policies and equitable classroom practices.",
    translations: {
      hi: {
        title: "NEP 2020, निपुण भारत और समावेशन",
        description:
          "राष्ट्रीय विद्यालयी शिक्षा नीतियों और समान कक्षा प्रथाओं के बारे में जानें।",
      },
    },
    unlockRequirement: { previousLevelRequired: false, minimumScore: 0 },
    order: 1,
    isPublished: true,
  });

  await Quiz.create({
    moduleId: inclusiveModule._id,
    levelId: inclusiveLvl1._id,
    title: "Inclusive Policy & DoSEL Quiz",
    description:
      "Check what you know about NEP 2020, RTE, NIPUN Bharat, and school support schemes.",
    translations: {
      hi: {
        title: "समावेशी नीति और DoSEL प्रश्नोत्तरी",
        description:
          "NEP 2020, RTE, निपुण भारत और स्कूली सहायता योजनाओं के बारे में अपना ज्ञान परखें।",
      },
    },
    passingScore: 50,
    isPublished: true,
    questions: [
      {
        question:
          "Which Act guarantees free and compulsory education for children aged 6 to 14 in India?",
        options: [
          "RTE Act, 2009",
          "Motor Vehicles Act",
          "Copyright Act",
          "Companies Act",
        ],
        correctAnswer: 0,
        explanation:
          "The Right of Children to Free and Compulsory Education (RTE) Act, 2009 makes elementary education a fundamental right.",
        points: 10,
        translations: {
          hi: {
            question: "भारत में 6 से 14 वर्ष की आयु के बच्चों को निःशुल्क और अनिवार्य शिक्षा की गारंटी कौन-सा अधिनियम देता है?",
            options: [
              "शिक्षा का अधिकार (RTE) अधिनियम, 2009",
              "मोटर वाहन अधिनियम",
              "कॉपीराइट अधिनियम",
              "कंपनी अधिनियम",
            ],
            explanation:
              "निःशुल्क और अनिवार्य बाल शिक्षा का अधिकार (RTE) अधिनियम, 2009 प्रारंभिक शिक्षा को मौलिक अधिकार बनाता है।",
          },
        },
      },
      {
        question:
          "What is the primary goal of the NIPUN Bharat mission under DoSEL?",
        options: [
          "Only college entrance coaching",
          "Universal Foundational Literacy and Numeracy by Grade 3",
          "Removing libraries from schools",
          "Teaching only one subject",
        ],
        correctAnswer: 1,
        explanation:
          "NIPUN Bharat focuses on helping every child achieve foundational reading with understanding and numeracy by Grade 3.",
        points: 10,
        translations: {
          hi: {
            question: "DoSEL के अंतर्गत 'निपुण भारत' मिशन का मुख्य लक्ष्य क्या है?",
            options: [
              "केवल कॉलेज प्रवेश कोचिंग",
              "कक्षा 3 तक सार्वभौमिक बुनियादी साक्षरता और संख्यात्मकता (FLN)",
              "स्कूलों से पुस्तकालय हटाना",
              "केवल एक विषय पढ़ाना",
            ],
            explanation:
              "निपुण भारत का लक्ष्य कक्षा 3 तक हर बच्चे में समझ के साथ पढ़ने और बुनियादी गणित की दक्षता विकसित करना है।",
          },
        },
      },
      {
        question:
          "Which centrally sponsored DoSEL scheme spans pre-school to Class XII to support RTE and NEP 2020?",
        options: [
          "Samagra Shiksha",
          "Highway Expansion Fund",
          "Space Launch Program",
          "Maritime Trade Policy",
        ],
        correctAnswer: 0,
        explanation:
          "Samagra Shiksha is the integrated scheme supporting school education from pre-school to Class XII.",
        points: 10,
        translations: {
          hi: {
            question: "RTE और NEP 2020 को समर्थन देने के लिए प्री-स्कूल से कक्षा 12 तक कौन-सी केंद्र प्रायोजित DoSEL योजना संचालित है?",
            options: [
              "समग्र शिक्षा",
              "राजमार्ग विस्तार कोष",
              "अंतरिक्ष प्रक्षेपण कार्यक्रम",
              "समुद्री व्यापार नीति",
            ],
            explanation:
              "समग्र शिक्षा प्री-स्कूल से कक्षा 12 तक विद्यालयी शिक्षा का समर्थन करने वाली एकीकृत योजना है।",
          },
        },
      },
      {
        question: "What does the PM POSHAN scheme focus on in schools?",
        options: [
          "Providing nutritious school meals to support children's health and learning",
          "Selling fast food on campus",
          "Charging extra lunch fees",
          "Canceling lunch breaks",
        ],
        correctAnswer: 0,
        explanation:
          "PM POSHAN improves the nutritional status of school children and encourages regular attendance.",
        points: 10,
        translations: {
          hi: {
            question: "स्कूलों में PM POSHAN योजना किस पर केंद्रित है?",
            options: [
              "बच्चों के स्वास्थ्य और सीखने में सहायता हेतु पौष्टिक मध्याह्न भोजन प्रदान करना",
              "परिसर में फास्ट फूड बेचना",
              "अतिरिक्त दोपहर के भोजन की फीस लेना",
              "दोपहर के भोजन का अवकाश रद्द करना",
            ],
            explanation:
              "PM POSHAN स्कूली बच्चों के पोषण स्तर को सुधारती है और नियमित उपस्थिति को प्रोत्साहित करती है।",
          },
        },
      },
      {
        question:
          "According to DoSEL Guidelines on School Safety and Security, schools must:",
        options: [
          "Ignore cyberbullying",
          "Ensure physical, emotional, disaster, and cyber safety with clear accountability",
          "Ban emergency exits",
          "Avoid informing parents about safety",
        ],
        correctAnswer: 1,
        explanation:
          "DoSEL & NCERT School Safety Guidelines cover physical, emotional, health, disaster, and online safety.",
        points: 10,
        translations: {
          hi: {
            question: "विद्यालय सुरक्षा और संरक्षण पर DoSEL दिशानिर्देशों के अनुसार, स्कूलों को क्या करना चाहिए?",
            options: [
              "साइबरबुलिंग को अनदेखा करना",
              "स्पष्ट जवाबदेही के साथ शारीरिक, भावनात्मक, आपदा और साइबर सुरक्षा सुनिश्चित करना",
              "आपातकालीन निकास बंद करना",
              "अभिभावकों को सुरक्षा की जानकारी न देना",
            ],
            explanation:
              "DoSEL और NCERT विद्यालय सुरक्षा दिशानिर्देश शारीरिक, भावनात्मक, स्वास्थ्य, आपदा और ऑनलाइन सुरक्षा को कवर करते हैं।",
          },
        },
      },
    ],
  });

  // 4. Knowledge Hub Articles, Official DoSEL Documents & FAQs (Bilingual EN/HI)
  await KnowledgeContent.create([
    {
      title: "Right of Children to Free and Compulsory Education (RTE) Act, 2009",
      type: "ARTICLE",
      summary:
        "Official DoSEL legislative framework guaranteeing free elementary education, neighbourhood schools, and child dignity.",
      content:
        "Hosted under Acts & Policies by the Department of School Education & Literacy (DoSEL), Ministry of Education, the RTE Act, 2009 establishes free and compulsory education for children aged 6 to 14. Key directives cover neighbourhood school access, free textbooks and uniforms for eligible children, School Management Committees (SMCs), and strict prohibition of physical punishment or mental harassment.",
      language: "en",
      sourceName: "DoSEL (dsel-education.gov.in)",
      sourceUrl: "https://www.dsel-education.gov.in/documents?page=1",
      translations: {
        hi: {
          title: "निःशुल्क और अनिवार्य बाल शिक्षा का अधिकार (RTE) अधिनियम, 2009",
          summary:
            "निःशुल्क प्रारंभिक शिक्षा, पड़ोस के स्कूल और बाल गरिमा की गारंटी देने वाला आधिकारिक DoSEL विधिक ढाँचा।",
          content:
            "शिक्षा मंत्रालय के स्कूल शिक्षा और साक्षरता विभाग (DoSEL) द्वारा अधिनियम और नीतियों के तहत प्रकाशित RTE अधिनियम, 2009 6 से 14 वर्ष की आयु के बच्चों के लिए निःशुल्क और अनिवार्य शिक्षा सुनिश्चित करता है। इसके प्रमुख प्रावधानों में पड़ोस के विद्यालय में प्रवेश, पात्र बच्चों के लिए निःशुल्क पाठ्यपुस्तकें और यूनिफॉर्म, विद्यालय प्रबंधन समितियाँ (SMC), और शारीरिक दंड या मानसिक उत्पीड़न पर पूर्ण प्रतिबंध शामिल है।",
          sourceName: "DoSEL (dsel-education.gov.in)",
        },
      },
      relatedModuleId: eduModule._id,
      isPublished: true,
    },
    {
      title: "Guidelines on School Safety and Security (DoSEL & NCERT)",
      type: "ARTICLE",
      summary:
        "Comprehensive safety mandates covering physical infrastructure, emotional wellbeing, disaster readiness, and cyber safety.",
      content:
        "Developed by DoSEL in coordination with NCERT, NDMA, and NCPCR frameworks, these guidelines establish zero tolerance toward negligence in schools. They define clear accountability for school management and educators across physical safety, health, disaster preparedness, emotional wellbeing, and cyber safety—including protection against cyberbullying and safe web browsing.",
      language: "en",
      sourceName: "DoSEL (dsel-education.gov.in)",
      sourceUrl: "https://www.dsel-education.gov.in/documents?page=1",
      translations: {
        hi: {
          title: "विद्यालय सुरक्षा और संरक्षण दिशानिर्देश (DoSEL और NCERT)",
          summary:
            "भौतिक अवसंरचना, भावनात्मक कल्याण, आपदा तैयारी और साइबर सुरक्षा को समेटने वाले व्यापक सुरक्षा नियम।",
          content:
            "DoSEL द्वारा NCERT, NDMA और NCPCR के समन्वय से तैयार ये दिशानिर्देश स्कूलों में लापरवाही के प्रति शून्य सहनशीलता स्थापित करते हैं। इनमें भौतिक सुरक्षा, स्वास्थ्य, आपदा प्रबंधन, भावनात्मक कल्याण और साइबरबुलिंग से बचाव व सुरक्षित इंटरनेट उपयोग सहित साइबर सुरक्षा के लिए स्कूल प्रबंधन और शिक्षकों की स्पष्ट जवाबदेही तय की गई है।",
          sourceName: "DoSEL (dsel-education.gov.in)",
        },
      },
      relatedModuleId: safetyModule._id,
      isPublished: true,
    },
    {
      title: "National Education Policy (NEP) 2020 & NIPUN Bharat Guidelines",
      type: "ARTICLE",
      summary:
        "Policy roadmap for foundational literacy and numeracy, equity, inclusion, and multidisciplinary learning.",
      content:
        "DoSEL's NEP 2020 and NIPUN Bharat implementation documents outline the structural roadmap for Indian school education—prioritizing universal Foundational Literacy and Numeracy (FLN) by Grade III, joyful learning, parent and community participation, and equitable access for every learner.",
      language: "en",
      sourceName: "DoSEL (dsel-education.gov.in)",
      sourceUrl: "https://www.dsel-education.gov.in/documents?page=1",
      translations: {
        hi: {
          title: "राष्ट्रीय शिक्षा नीति (NEP) 2020 और निपुण भारत दिशानिर्देश",
          summary:
            "बुनियादी साक्षरता व संख्यात्मकता, समानता, समावेशन और बहु-विषयक शिक्षा की नीति रूपरेखा।",
          content:
            "DoSEL के NEP 2020 और निपुण भारत कार्यान्वयन दस्तावेज़ भारतीय विद्यालयी शिक्षा की संरचनात्मक दिशा तय करते हैं—जिसमें कक्षा 3 तक सार्वभौमिक बुनियादी साक्षरता और संख्यात्मकता (FLN), आनंददायक शिक्षण, अभिभावक व समुदाय की भागीदारी, और हर शिक्षार्थी के लिए समान अवसर को प्राथमिकता दी गई है।",
          sourceName: "DoSEL (dsel-education.gov.in)",
        },
      },
      relatedModuleId: inclusiveModule._id,
      isPublished: true,
    },
    {
      title: "National Guidelines on Equitable & Inclusive Education (Samagra Shiksha)",
      type: "ARTICLE",
      summary:
        "Implementation framework ensuring barrier-free access and accommodations for Children with Special Needs (CWSN).",
      content:
        "Formulated under Samagra Shiksha—DoSEL's integrated scheme from pre-school to Class XII—these guidelines ensure barrier-free school buildings, assistive learning aids, and academic accommodations so Children with Special Needs learn alongside their peers with dignity.",
      language: "en",
      sourceName: "DoSEL (dsel-education.gov.in)",
      sourceUrl: "https://www.dsel-education.gov.in/documents?page=1",
      translations: {
        hi: {
          title: "समान और समावेशी शिक्षा पर राष्ट्रीय दिशानिर्देश (समग्र शिक्षा)",
          summary:
            "विशेष आवश्यकता वाले बच्चों (CWSN) के लिए बाधारहित प्रवेश और शैक्षणिक सहायता सुनिश्चित करने वाला ढाँचा।",
          content:
            "प्री-स्कूल से कक्षा 12 तक की DoSEL की एकीकृत योजना 'समग्र शिक्षा' के अंतर्गत तैयार ये दिशानिर्देश बाधारहित स्कूल भवन, सहायक शिक्षण उपकरण और शैक्षणिक सुविधाएँ सुनिश्चित करते हैं ताकि विशेष आवश्यकता वाले बच्चे अपने साथियों के साथ सम्मानपूर्वक सीख सकें।",
          sourceName: "DoSEL (dsel-education.gov.in)",
        },
      },
      relatedModuleId: inclusiveModule._id,
      isPublished: true,
    },
    {
      title: "What is PM POSHAN and how does it support school children?",
      type: "FAQ",
      summary:
        "DoSEL guidelines and nutritional norms for India's school nutrition program.",
      content:
        "Pradhan Mantri Poshan Shakti Nirman (PM POSHAN) is a DoSEL-administered scheme providing hot, nutritious meals in eligible schools to improve children's nutritional status, support healthy growth, and encourage regular classroom attendance, including provisions for special and inclusive schools.",
      language: "en",
      sourceName: "DoSEL (dsel-education.gov.in)",
      sourceUrl: "https://www.dsel-education.gov.in/documents?page=1",
      translations: {
        hi: {
          title: "PM POSHAN क्या है और यह स्कूली बच्चों की सहायता कैसे करता है?",
          summary:
            "भारत के विद्यालय पोषण कार्यक्रम के लिए DoSEL दिशानिर्देश और पोषण मानदंड।",
          content:
            "प्रधानमंत्री पोषण शक्ति निर्माण (PM POSHAN) DoSEL द्वारा संचालित योजना है जो पात्र विद्यालयों में बच्चों के पोषण स्तर को सुधारने, स्वस्थ विकास को बढ़ावा देने और नियमित उपस्थिति को प्रोत्साहित करने के लिए गर्म और पौष्टिक भोजन उपलब्ध कराती है, जिसमें विशेष व समावेशी विद्यालयों के प्रावधान भी शामिल हैं।",
          sourceName: "DoSEL (dsel-education.gov.in)",
        },
      },
      relatedModuleId: eduModule._id,
      isPublished: true,
    },
    {
      title: "PM SHRI Exemplar Schools & PRAGYATA Digital Education Guidelines",
      type: "CASE",
      summary:
        "Transforming schools with modern infrastructure, green practices, and balanced digital wellness.",
      content:
        "Under PM SHRI (PM Schools for Rising India), DoSEL selects and upgrades schools into NEP 2020 exemplar institutions with ICT labs, smart classrooms, and green practices. Paired with PRAGYATA guidelines for digital education, schools follow age-appropriate screen-time norms and safe online learning practices.",
      language: "en",
      sourceName: "DoSEL (dsel-education.gov.in)",
      sourceUrl: "https://www.dsel-education.gov.in/documents?page=1",
      translations: {
        hi: {
          title: "PM SHRI आदर्श विद्यालय और PRAGYATA डिजिटल शिक्षा दिशानिर्देश",
          summary:
            "आधुनिक बुनियादी ढाँचे, हरित प्रथाओं और संतुलित डिजिटल स्वास्थ्य के साथ विद्यालयों का रूपांतरण।",
          content:
            "PM SHRI (पीएम स्कूल्स फॉर राइजिंग इंडिया) के अंतर्गत DoSEL विद्यालयों को ICT प्रयोगशालाओं, स्मार्ट कक्षाओं और हरित प्रथाओं से युक्त NEP 2020 आदर्श संस्थानों के रूप में विकसित करता है। डिजिटल शिक्षा के लिए PRAGYATA दिशानिर्देशों के साथ स्कूल आयु-उपयुक्त स्क्रीन-टाइम मानकों और सुरक्षित ऑनलाइन शिक्षण का पालन करते हैं।",
          sourceName: "DoSEL (dsel-education.gov.in)",
        },
      },
      relatedModuleId: inclusiveModule._id,
      isPublished: true,
    },
    {
      title: "What is the UNCRC?",
      type: "ARTICLE",
      summary:
        "An introduction to the United Nations Convention on the Rights of the Child.",
      content:
        "The UN Convention on the Rights of the Child (UNCRC) is the most widely ratified human rights treaty in history. Adopted in 1989, it outlines civil, political, economic, social, health, and cultural rights of all human beings under age 18.",
      language: "en",
      translations: {
        hi: {
          title: "UNCRC क्या है?",
          summary: "संयुक्त राष्ट्र बाल अधिकार अभिसमय (UNCRC) का परिचय।",
          content:
            "संयुक्त राष्ट्र बाल अधिकार अभिसमय (UNCRC) इतिहास की सबसे व्यापक रूप से स्वीकृत मानवाधिकार संधि है। 1989 में अपनाई गई यह संधि 18 वर्ष से कम आयु के सभी बच्चों के नागरिक, राजनीतिक, आर्थिक, सामाजिक, स्वास्थ्य और सांस्कृतिक अधिकारों को परिभाषित करती है।",
        },
      },
      relatedModuleId: eduModule._id,
      isPublished: true,
    },
    {
      title: "Can children express opinions in legal decisions?",
      type: "FAQ",
      summary: "How Article 12 guarantees the child's right to be heard.",
      content:
        "Yes! Article 12 of the UNCRC grants every child capable of forming their own views the right to express those views freely in all matters affecting them, with appropriate weight given to their age and maturity.",
      language: "en",
      translations: {
        hi: {
          title: "क्या बच्चे कानूनी निर्णयों में अपने विचार व्यक्त कर सकते हैं?",
          summary: "अनुच्छेद 12 किस प्रकार बच्चे के सुने जाने के अधिकार की गारंटी देता है।",
          content:
            "हाँ! UNCRC का अनुच्छेद 12 अपने विचार बनाने में सक्षम प्रत्येक बच्चे को उससे जुड़े सभी मामलों में स्वतंत्र रूप से अपने विचार व्यक्त करने का अधिकार देता है, तथा उनकी आयु और परिपक्वता के अनुसार उनके विचारों को उचित महत्व दिया जाता है।",
        },
      },
      relatedModuleId: eduModule._id,
      isPublished: true,
    },
    {
      title: "The Story of Malala: The Fight for Girls' Education",
      type: "CASE",
      summary: "How one young activist's courage changed the world.",
      content:
        "Malala Yousafzai stood up for every girl's right to attend school despite extreme danger. Her resilience led to global awareness, the Malala Fund, and the Nobel Peace Prize, inspiring millions of children worldwide to claim their right to education.",
      language: "en",
      translations: {
        hi: {
          title: "मलाला की कहानी: बालिकाओं की शिक्षा के लिए संघर्ष",
          summary: "कैसे एक युवा कार्यकर्ता के साहस ने पूरी दुनिया को प्रेरित किया।",
          content:
            "मलाला यूसुफजई ने अत्यधिक खतरे के बावजूद हर लड़की के स्कूल जाने के अधिकार के लिए आवाज़ उठाई। उनके साहस से वैश्विक जागरूकता बढ़ी, मलाला फंड की स्थापना हुई और उन्हें नोबेल शांति पुरस्कार मिला—जिससे दुनिया भर के लाखों बच्चों को अपने शिक्षा के अधिकार के लिए खड़े होने की प्रेरणा मिली।",
        },
      },
      relatedModuleId: eduModule._id,
      isPublished: true,
    },
  ]);

  console.log("✓ Seeded Bilingual Modules, Levels, Quizzes, and Knowledge Content.");
};

module.exports = seedModules;
