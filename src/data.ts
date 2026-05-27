import { NoteMaterial, QuizQuestion, PushNotification, BsebNews, AppBanner } from './types';

export const INITIAL_BANNERS: AppBanner[] = [
  {
    id: 'b1',
    title: 'BSEB Class 10 & 12 Study Kit',
    tagline: 'Get Hindi & English Medium High-Quality Notes & Free Quizzes!',
    btnText: 'Start Learning',
    bgColor: 'from-blue-600 to-indigo-700'
  },
  {
    id: 'b2',
    title: 'Bihar Board Model Paper 2026',
    tagline: 'Solve latest BSEB objective & subjective papers with solutions.',
    btnText: 'Solve Now',
    bgColor: 'from-amber-500 to-yellow-600'
  },
  {
    id: 'b3',
    title: 'Scholarship Update Notification',
    tagline: 'Apply for Bihar Matric & Inter passed students scholarships.',
    btnText: 'Learn More',
    bgColor: 'from-emerald-600 to-teal-700'
  }
];

export const INITIAL_NEWS: BsebNews[] = [
  {
    id: 'news-1',
    title: 'Class 10 & 12 Annual Exam 2026 Timetable Announced',
    content: 'The Bihar School Examination Board (BSEB) has officially released the detailed date sheet for the upcoming Intermediate (Class 12) and Matric (Class 10) examinations. Inter exams will start in early February, followed by Matric examinations. Students are advised to download the model papers and start solving them.',
    dateStr: 'May 24, 2026'
  },
  {
    id: 'news-2',
    title: 'Bihar Board Sent-up Exam Registration Guidelines',
    content: 'BSEB has set the registration guidelines for class 10 & 12 candidate sent-up exams. Minimum attendance of 75% in respective public school classrooms is mandatory for receiving the active admit card.',
    dateStr: 'May 20, 2026'
  },
  {
    id: 'news-3',
    title: 'Bihar Board Matric Passed Scholarship Portal Re-opened',
    content: 'Eligible students who passed the matriculation exam in the first division can now apply on the Medhasoft portal for the Rs. 10,000 incentive amount. Check updates on documents needed under the scholarship tab.',
    dateStr: 'May 15, 2026'
  }
];

export const INITIAL_NOTIFICATIONS: PushNotification[] = [
  {
    id: 'n-1',
    title: '🔥 Free PDF Notes Published',
    body: 'Class 10 Physics Chapter 1 (Light Reflection & Refraction) Notes added in Hindi Medium. Download now!',
    type: 'news',
    timestamp: '1 hours ago',
    read: false
  },
  {
    id: 'n-2',
    title: '🎓 Medhasoft Scholarship Open',
    body: 'Registration link for Bihar Protsahan Yojana is active now. Apply before June 15.',
    type: 'scholarship',
    timestamp: '5 hours ago',
    read: false
  },
  {
    id: 'n-3',
    title: '📝 Chemistry Sample Quiz Live',
    body: 'Test your understanding on Class 12 Organic Chemistry equations. 10 MCQs ready with Timer!',
    type: 'exam',
    timestamp: '1 day ago',
    read: true
  }
];

export const INITIAL_QUIZ_QUESTIONS: QuizQuestion[] = [
  // Physics / Science
  {
    id: 'q-1',
    subject: 'Science',
    question: 'समतल दर्पण द्वारा बना प्रतिबिंब सदा कैसा होता है? (What is the nature of the image formed by a plane mirror?)',
    options: ['वास्तविक (Real)', 'आभासी और सीधा (Virtual and Erect)', 'वास्तविक और उल्टा (Real and Inverted)', 'इनमें से कोई नहीं (None of these)'],
    correctAnswerIndex: 1,
    explanation: 'समतल दर्पण द्वारा बना प्रतिबिंब सदैव आभासी (virtual) तथा सीधा (erect) होता है और आकार में वस्तु के बराबर होता है।'
  },
  {
    id: 'q-2',
    subject: 'Science',
    question: 'मानव नेत्र के किस भाग पर किसी वस्तु का प्रतिबिंब बनता है? (On which part of the human eye is the image of an object formed?)',
    options: ['कॉर्निया (Corniea)', 'परितारिका (Iris)', 'पुतली (Pupil)', 'रेटिना या दृष्टिपटल (Retina)'],
    correctAnswerIndex: 3,
    explanation: 'मानव नेत्र के दृष्टिपटल या रेटिना (Retina) पर वस्तु का वास्तविक और उल्टा प्रतिबिंब बनता है।'
  },
  {
    id: 'q-3',
    subject: 'Science',
    question: 'विद्युत धारा का SI मात्रक क्या है? (What is the SI unit of Electric Current?)',
    options: ['वोल्ट (Volt)', 'कूलॉम (Coulomb)', 'एम्पियर (Ampere)', 'ओम (Ohm)'],
    correctAnswerIndex: 2,
    explanation: 'विद्युत धारा का SI मात्रक एम्पियर (Ampere) होता है, जिसे "A" संक्षेप से दर्शाया जाता है।'
  },
  // Mathematics
  {
    id: 'q-4',
    subject: 'Math',
    question: 'यदि α और β द्विघात बहुपद x² - 3x + 5 के शून्यक हों, तो α + β का मान होगा: (If α, β are zeroes of quadratic polynomial x² - 3x + 5, value of α + β is:)',
    options: ['3', '-3', '5', '-5'],
    correctAnswerIndex: 0,
    explanation: 'शून्यकों का योगफल (α + β) = -b/a होता है। यहाँ b = -3, a = 1 है, अतः -(-3)/1 = 3।'
  },
  {
    id: 'q-5',
    subject: 'Math',
    question: 'अर्धवृत्त का कोण होता है: (The angle in a semicircle is:)',
    options: ['60°', '90°', '180°', '360°'],
    correctAnswerIndex: 1,
    explanation: 'अर्धवृत्त में बना कोण सदैव समकोण होता है, अर्थात इसका मान 90 डिग्री होता है।'
  },
  // Chemistry
  {
    id: 'q-6',
    subject: 'Chemistry',
    question: 'चूना पत्थर (Limestone) का रासायनिक सूत्र क्या है? (What is the chemical formula of Limestone?)',
    options: ['Ca(OH)2', 'CaO', 'CaCO3', 'CaCl2'],
    correctAnswerIndex: 2,
    explanation: 'चूना पत्थर का रासायनिक नाम कैल्शियम कार्बोनेट है और इसका सूत्र CaCO3 होता है।'
  },
  // Biology
  {
    id: 'q-7',
    subject: 'Biology',
    question: 'प्रकाश संश्लेषण क्रिया में ऑक्सीजन बाहर निकलती है: (In photosynthesis, oxygen is released from:)',
    options: ['जल से (From Water)', 'CO2 से (From Carbon dioxide)', 'ग्लूकोज से (From Glucose)', 'पर्णहरित से (From Chlorophyll)'],
    correctAnswerIndex: 0,
    explanation: 'प्रकाश संश्लेषण क्रिया में निकलने वाली ऑक्सीजन, जल (H2O) के प्रकाश-अपघटन के फलस्वरुप बाहर निकलती है।'
  },
  // Social Science
  {
    id: 'q-8',
    subject: 'Social Science',
    question: 'यंग इटली की स्थापना किसने की थी? (Who founded Young Italy?)',
    options: ['गैरीबाल्डी (Garibaldi)', 'मेजिनी (Mazzini)', 'बिस्मार्क (Bismarck)', 'कावूर (Cavour)'],
    correctAnswerIndex: 1,
    explanation: 'यंग इटली की स्थापना सन 1831 में जोसेफ मेजिनी (Giuseppe Mazzini) ने की थी।'
  }
];

export const INITIAL_NOTES: NoteMaterial[] = [
  // Class 10 Notes
  {
    id: 'note-1',
    title: 'Physics Chapter 1: प्रकाश का परावर्तन और अपवर्तन (Reflection & Refraction)',
    subject: 'Science',
    targetClass: '10',
    type: 'Notes',
    language: 'Hindi',
    viewsCount: 342,
    size: '1.2 MB',
    isBookmarked: false,
    dateStr: 'May 23, 2026',
    pdfText: `=========================================
BIHAR BOARD CLASS 10 SCIENCE (PHYSICS)
अध्याय 1: प्रकाश का परावर्तन तथा अपवर्तन
=========================================

1. प्रकाश (Light):
प्रकाश ऊर्जा का वह रूप है जिसकी सहायता से हम वस्तुओं को देख पाते हैं। प्रकाश हमेशा एक सरल सीधी रेखा में गमन करता है। प्रकाश विद्युत चुंबकीय तरंग है, इसलिए इसे संचरण के लिए माध्यम की आवश्यकता नहीं होती। निर्वात में प्रकाश की चाल सबसे अधिक 3 * 10^8 m/s होती है।

2. प्रकाश का परावर्तन (Reflection of Light):
जब प्रकाश की किरणें किसी चमकदार व चिकनी सतह से टकराकर उसी माध्यम में वापस लौट जाती हैं, तो उसे प्रकाश का परावर्तन कहते हैं।
परावर्तन के नियम:
(i) आपतन कोण (i), परावर्तन कोण (r) के सदा बराबर होता है। (∠i = ∠r)
(ii) आपतित किरण, दर्पण के आपतन बिंदु पर अभिलंब तथा परावर्तित किरण, सभी एक ही तल पर स्थित होते हैं।

3. गोलीय दर्पण (Spherical Mirrors):
गोलीय दर्पण का परावर्तक पृष्ठ अंदर व बाहर की ओर वक्रित हो सकता है।
- अवतल दर्पण (Concave Mirror): परावर्तक पृष्ठ अंदर की तरफ वक्रित होता है। यह किरणों को अभिसरित करता है।
- उत्तल दर्पण (Convex Mirror): परावर्तक पृष्ठ बाहर की तरफ वक्रित होता है। यह किरणों को अपसरित करता है।

4. दर्पण सूत्र (Mirror Formula):
1/v + 1/u = 1/f
जहाँ u = वस्तु की दूरी, v = प्रतिबिम्ब की दूरी, f = फोकस दूरी।

5. प्रकाश का अपवर्तन (Refraction of Light):
जब प्रकाश की किरण एक पारदर्शी माध्यम से दूसरे पारदर्शी माध्यम में प्रवेश करती है, तो वह अपने मुख्य पथ से विचलित हो जाती है। इसे प्रकाश का अपवर्तन कहते हैं।
स्नेल का नियम: sin i / sin r = constant (Refractive Index, µ)`
  },
  {
    id: 'note-2',
    title: 'Maths Chapter 1: वास्तविक संख्याएँ (Real Numbers) Theory & Formulas',
    subject: 'Math',
    targetClass: '10',
    type: 'Notes',
    language: 'Hindi',
    viewsCount: 512,
    size: '0.8 MB',
    isBookmarked: true,
    dateStr: 'May 22, 2026',
    pdfText: `=========================================
BIHAR BOARD CLASS 10 MATHEMATICS
अध्याय 1: वास्तविक संख्याएँ (Real Numbers)
=========================================

1. यूक्लिड विभाजन प्रमेयिका (Euclid Division Lemma):
दो धनात्मक पूर्णांक a और b दिए रहने पर, ऐसी अद्वितीय पूर्ण संख्याएँ q और r विद्यमान हैं कि:
a = bq + r, जहाँ 0 <= r < b.
जहाँ:
a = भाज्य (Dividend)
b = भाजक (Divisor)
q = भागफल (Quotient)
r = शेषफल (Remainder)

2. अंकगणित की आधारभूत प्रमेय (Fundamental Theorem of Arithmetic):
प्रत्येक भाज्य संख्या को अभाज्य संख्याओं के एक गुणनफल के रूप में व्यक्त (गुणनखंडित) किया जा सकता है तथा यह गुणनखंडन अभाज्य गुणनखंडों के आने वाले क्रम के बिना अद्वितीय होता है।
उदाहरण: 120 = 2 * 2 * 2 * 3 * 5 = 2^3 * 3 * 5

3. महत्तम समापवर्तक (HCF) और लघुत्तम समापवर्त्य (LCM):
दो संख्याओं a और b के लिए:
HCF(a, b) * LCM(a, b) = a * b

4. अपरिमेय संख्याएँ (Irrational Numbers):
वे संख्याएँ जिन्हें p/q के रूप में नहीं लिखा जा सकता, जहाँ p और q पूर्णांक हैं और q != 0 है। जैसे: √2, √3, √5, π इत्यादि।
सिद्ध कीजिए कि √2 एक अपरिमेय संख्या है:
मान लेते हैं की √2 = p/q एक परिमेय संख्या है।
दोनो पक्षों का वर्ग करने पर: 2 = p²/q² => 2q² = p²
इससे सिद्ध होता है कि p, 2 से विभाजित होता है। मान लेते हैं p = 2c, तो 2q² = 4c² => q² = 2c²
इससे सिद्ध होता है कि q भी 2 से विभाजित होता है। लेकिन हमने माना था कि p और q सह-अभाज्य (co-prime) हैं, जो एक विरोधाभास पैदा करता है। अतः √2 एक अपरिमेय संख्या है।`
  },
  {
    id: 'note-3',
    title: 'Social Science: भारत में राष्ट्रवाद (Nationalism in India)',
    subject: 'Social Science',
    targetClass: '10',
    type: 'Important Questions',
    language: 'Hindi',
    viewsCount: 228,
    size: '1.5 MB',
    isBookmarked: false,
    dateStr: 'May 18, 2026',
    pdfText: `=========================================
BIHAR BOARD CLASS 10 SOCIAL SCIENCE
इतिहास: भारत में राष्ट्रवाद (Nationalism in India)
=========================================

मत्वपूर्ण घटनाक्रम और वस्तुनिष्ठ प्रश्न उत्तर:

1. प्रथम विश्व युद्ध (1914 - 1918):
प्रथम विश्व युद्ध ने भारत में एक नई आर्थिक और राजनीतिक स्थिति पैदा कर दी थी। रक्षा व्यय में भारी इजाफा हुआ, सीमाओं पर टैक्स बढ़ाए गए और आयकर कानून शुरू किया गया।

2. महात्मा गांधी का भारत आगमन:
जनवरी 1915 में महात्मा गांधी दक्षिण अफ्रीका से भारत लौटे। उन्होंने आते ही सत्याग्रह आंदोलन शुरू किए:
- चंपारण सत्याग्रह (1917, बिहार): बागान व्यवस्था के विरुद्ध नील किसानों का संघर्ष।
- खेड़ा सत्याग्रह (1917, गुजरात): फसल खराब होने के कारण लगान माफी के लिए।
- अहमदाबाद सूती मिल मजदूर आंदोलन (1918, गुजरात)।

3. रॉलेट एक्ट (1919):
इस कानून द्वारा सरकार को राजनीतिक गतिविधियों को कुचलने और बिना मुकदमा चलाए राजनीतिक कैदियों को दो साल तक जेल में बंद रखने का अधिकार मिल गया था।

4. जलियांवाला बाग हत्याकांड (13 अप्रैल 1919):
अमृतसर में जलियांवाला बाग में रोलेट एक्ट के विरोध में शांतिपूर्ण आम सभा पर जनरल डायर ने अंधाधुंध गोलियां चलवाईं, जिसमें सैकड़ों निर्दोष लोग मारे गए।

5. असहयोग आंदोलन (1920 - 1922):
दिसम्बर 1920 में कांग्रेस के नागपुर अधिवेशन में असहयोग आंदोलन के प्रस्ताव पर स्वीकृति की मुहर लगी। गांधीजी ने कहा था कि यदि हम अंग्रेजों का सहयोग करना बंद कर दें, तो एक साल के भीतर स्वराज मिल जाएगा। फरवरी 1922 में चौरी-चौरा कांड के बाद गांधीजी ने इस आंदोलन को वापस ले लिया।`
  },
  
  // Class 12 Notes
  {
    id: 'note-4',
    title: 'Physics Chapter 1: वैद्युत आवेश तथा क्षेत्र (Electric Charges & Fields)',
    subject: 'Physics',
    targetClass: '12',
    type: 'Notes',
    language: 'Hindi',
    viewsCount: 410,
    size: '1.8 MB',
    isBookmarked: false,
    dateStr: 'May 24, 2026',
    pdfText: `=========================================
BIHAR BOARD CLASS 12 PHYSICS
अध्याय 1: वैद्युत आवेश तथा क्षेत्र
=========================================

1. वैद्युत आवेश (Electric Charge):
आवेश पदार्थ का वह मूल गुण है जिसके कारण वह वैद्युत और चुंबकीय प्रभाव उत्पन्न करता है तथा उनका अनुभव करता है। आवेश दो प्रकार के होते हैं:
- धनावेश (Positive Charge)
- ऋणावेश (Negative Charge)

आवेश का मात्रक कूलॉम (C) होता है। इलेक्ट्रॉन पर आवेश = -1.6 * 10^-19 C होता है।
आवेश का क्वांटीकरण: Q = ±ne, जहाँ n एक पूर्णांक है।

2. कूलॉम का नियम (Coulomb's Law):
किन्हीं दो बिंदु आवेशों q1 व q2 के बीच लगने वाला आकर्षण या प्रतिकर्षण बल आवेशों के परिमाण के गुणनफल के अनुक्रमानुपाती तथा उनके बीच की दूरी के वर्ग के व्युत्क्रमानुपाती होता है।
F = k * (|q1 * q2| / r²)
जहाँ k = 1 / (4πε0) = 9 * 10^9 N m²/C²

3. वैद्युत क्षेत्र (Electric Field):
किसी आवेश के चारों ओर का वह क्षेत्र जिसमें अन्य आवेश आकर्षण या प्रतिकर्षण बल का अनुभव करता है।
वैद्युत क्षेत्र की तीव्रता E = F / q0. मात्रक: N/C या V/m.

4. वैद्युत द्विध्रुव (Electric Dipole):
दो विपरीत व समान परिमाण के आवेश जब अत्यंत अल्प दूरी (2l) पर स्थित हों तो इस निकाय को विद्युत द्विध्रुव कहते हैं।
द्विध्रुव आघूर्ण p = q * 2l.

5. गॉस का नियम (Gauss's Law):
किसी बंद पृष्ठ से गुजरने वाला कुल वैद्युत फ्लक्स (Φ) उस पृष्ठ के भीतर उपस्थित कुल आवेश का 1/ε0 गुना होता है।
Φ = ∮ E • dA = Q_enclosed / ε0`
  },
  {
    id: 'note-5',
    title: 'Chemistry: Solution Chapter Best Short Notes',
    subject: 'Chemistry',
    targetClass: '12',
    type: 'Notes',
    language: 'English',
    viewsCount: 308,
    size: '1.1 MB',
    isBookmarked: false,
    dateStr: 'May 21, 2026',
    pdfText: `=========================================
BIHAR BOARD CLASS 12 CHEMISTRY
PHYSICAL CHEMISTRY - CHAPTER: SOLUTIONS
=========================================

1. Definition of Solutions:
A solution is a homogeneous mixture of two or more non-reacting chemical substances. The component that is present in the largest quantity is called solvent, and other components are solutes.

2. Methods of Expressing Concentration:
(a) Mass Percentage (w/w): (Mass of solute / Total mass of solution) * 100
(b) Volume Percentage (v/v): (Volume of solute / Total volume of solution) * 100
(c) Molarity (M): Number of moles of solute dissolved in 1 Litre of solution.
    M = (Moles of solute) / (Volume of solution in Litres)
(d) Molality (m): Number of moles of solute per kg of solvent. (Independent of temperature!)
    m = (Moles of solute) / (Mass of solvent in kg)
(e) Mole Fraction (X): Ratio of number of moles of a component to the total moles of all components.
    X_A = n_A / (n_A + n_B)

3. Henry's Law of Solubility:
At constant temperature, the solubility of a gas in a liquid is directly proportional to the partial pressure of the gas present above the surface of the liquid.
p = K_H * x
Where K_H is Henry's constant, x is mole fraction of gas.

4. Raoult's Law:
For a solution of volatile liquids, the partial vapour pressure of each component of the solution is directly proportional to its mole fraction present in solution.
p_A = p_0_A * x_A

5. Colligative Properties:
Properties of dilute solutions that depend ONLY on the number of solute particles and not on their chemical identity:
- Relative lowering of vapour pressure
- Elevation of boiling point (ΔTb = Kb * m)
- Depression of freezing point (ΔTf = Kf * m)
- Osmotic pressure (π = CRT)`
  },
  {
    id: 'note-6',
    title: 'English Class 12: Indian Civilization and Culture Summary',
    subject: 'English',
    targetClass: '12',
    type: 'Objective Questions',
    language: 'English',
    viewsCount: 295,
    size: '0.6 MB',
    isBookmarked: true,
    dateStr: 'May 14, 2026',
    pdfText: `=========================================
BIHAR BOARD CLASS 12 ENGLISH Literature
PROSE 1: INDIAN CIVILIZATION AND CULTURE
=========================================
By Mahatma Gandhi

Core Summary of Chapter 1:
"Indian Civilization and Culture" is an essay written by Mahatma Gandhi, the father of the nation. In this prose piece, Gandhi comparison matches Indian civilization with Western civilization. He states that Indian civilization elevates the moral being whereas Western civilization propagates immoral values and a worship of materialism.

Key Objective Q&A:

Q1. "Indian Civilization and Culture" is written by:
(a) Mahatma Gandhi (Correct)
(b) Zakir Husain
(c) Manohar Malgaonkar
(d) Pearl S. Buck

Q2. Indian civilization is superior because:
(a) It teaches us the path of duty (Correct)
(b) It teaches us violence
(c) It makes us lazy
(d) It is modern based

Q3. What is the soul of Indian civilization according to Gandhi?
Ans: The soul of Indian civilization is that it relies on self-restraint, simple living, and high thinking. Our ancestors forbade us from luxuries and pleasures because they knew mind is a restless bird; the more it gets, the more it wants, and still remains unsatisfied.

Q4. Gandhi says "Western civilization is the worship of the..."
Ans: Material, brute in us, and machines.`
  },
  {
    id: 'note-7',
    title: 'Commerce: Economics Chapter 1 Micro Introduction',
    subject: 'Commerce',
    targetClass: '12',
    type: 'Model Paper',
    language: 'English',
    viewsCount: 184,
    size: '1.4 MB',
    isBookmarked: false,
    dateStr: 'May 10, 2026',
    pdfText: `=========================================
BIHAR BOARD CLASS 12 COMMERCE / ARTS
ECONOMICS: INTRODUCTION TO MICRO ECONOMICS
=========================================

1. What is an Economy?
An economy is a system that provides people with the means to work and earn a living. It comprises production, consumption, investment, and exchange.

2. Central Problems of an Economy:
Every economy faces scarcity of resources relative to unlimited human wants, giving rise to three central questions:
- What to produce and in what quantities?
- How to produce? (Labour intensive vs Capital intensive)
- For whom to produce? (Distribution of national income)

3. Micro vs Macro Economics:
- Microeconomics: Studies the economic behavior of individual units (e.g., a household, a firm, price of a single commodity).
- Macroeconomics: Studies the economic systems as a whole (e.g., National Income, inflation, aggregate demand, employment rate).

4. Production Possibility Curve (PPC):
PPC is a graphical representation of all possible combinations of two goods that can be produced with given resources and technology implemented efficiently.`
  }
];

export const DAILY_MOTIVATIONS = [
  "सफलता का मुख्य आधार लगातार मेहनत और अनुशासन है। (Success rests on continuous labor and discipline.)",
  "बिहार बोर्ड परीक्षा में बेहतर परिणाम आपकी आज की सही तैयारी पर निर्भर करता है। (Better BSEB exam scores rely on today's right preparation.)",
  "कठिन राहें अक्सर खूबसूरत मंजिलों की ओर ले जाती हैं। पढ़ते रहें! (Hard paths often lead to beautiful destinations. Keep studying!)",
  "समय और शिक्षा का सही उपयोग ही व्यक्ति को सफल बना देता है। (The right application of time & education makes a person successful.)",
  "लक्ष्य बड़ा हो तो कोशिशें भी बेमिसाल होनी चाहिए। (If the goal is big, the efforts must be extraordinary.)"
];

export const INITIAL_LEADERBOARD_SCORES = [
  { id: 'score-1', studentName: 'अमित कुमार (Amit Kumar)', phone: '9845723410', score: 8, totalQuestions: 8, timeSpentStr: '19s', secondsSpent: 19, subject: 'Science', dateStr: 'May 25, 2026' },
  { id: 'score-2', studentName: 'सुप्रिया सिंह (Supriya Singh)', phone: '9283748291', score: 8, totalQuestions: 8, timeSpentStr: '22s', secondsSpent: 22, subject: 'Science', dateStr: 'May 25, 2026' },
  { id: 'score-3', studentName: 'राहुल यादव (Rahul Yadav)', phone: '9123847293', score: 7, totalQuestions: 8, timeSpentStr: '25s', secondsSpent: 25, subject: 'Math', dateStr: 'May 24, 2026' },
  { id: 'score-4', studentName: 'प्रिया कुमारी (Priya Kumari)', phone: '9855543210', score: 7, totalQuestions: 8, timeSpentStr: '29s', secondsSpent: 29, subject: 'Science', dateStr: 'May 24, 2026' },
  { id: 'score-5', studentName: 'मनीष ओझा (Manish Ojha)', phone: '7832948291', score: 7, totalQuestions: 8, timeSpentStr: '32s', secondsSpent: 32, subject: 'Chemistry', dateStr: 'May 25, 2025' },
  { id: 'score-6', studentName: 'अभिषेक पाठक (Abhishek Pathak)', phone: '9843728392', score: 6, totalQuestions: 8, timeSpentStr: '20s', secondsSpent: 20, subject: 'Science', dateStr: 'May 24, 2026' },
  { id: 'score-7', studentName: 'काजल मेहता (Kajal Mehta)', phone: '9372839482', score: 6, totalQuestions: 8, timeSpentStr: '28s', secondsSpent: 28, subject: 'Biology', dateStr: 'May 25, 2026' },
  { id: 'score-8', studentName: 'रोहन मिश्रा (Rohan Mishra)', phone: '9836271928', score: 5, totalQuestions: 8, timeSpentStr: '18s', secondsSpent: 18, subject: 'Science', dateStr: 'May 23, 2026' },
  { id: 'score-9', studentName: 'अंजलि गुप्ता (Anjali Gupta)', phone: '8294719372', score: 5, totalQuestions: 8, timeSpentStr: '24s', secondsSpent: 24, subject: 'Math', dateStr: 'May 25, 2026' },
  { id: 'score-10', studentName: 'विवेक शर्मा (Vivek Sharma)', phone: '7028374928', score: 5, totalQuestions: 8, timeSpentStr: '30s', secondsSpent: 30, subject: 'Science', dateStr: 'May 24, 2026' },
  { id: 'score-11', studentName: 'दीपक चौरसिया (Deepak Chaurasia)', phone: '8392019382', score: 4, totalQuestions: 8, timeSpentStr: '21s', secondsSpent: 21, subject: 'Social Science', dateStr: 'May 23, 2026' },
  { id: 'score-12', studentName: 'शालू भारद्वाज (Shalu Bhardwaj)', phone: '9382019283', score: 4, totalQuestions: 8, timeSpentStr: '36s', secondsSpent: 36, subject: 'Science', dateStr: 'May 22, 2026' }
];

