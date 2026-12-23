/* Classes, subjects, books and chapters.
   Hindi and English titles come from the two editions of each textbook. Where the title of one edition could not be
   confirmed it is left empty: the interface then says so, and the administrator sees the gap. Nothing is translated. */

export const CLASSES = [9, 10, 11, 12];

export const SUBJECTS = {
  his: { t: { hi: 'इतिहास', en: 'History' }, ic: 'his', g: 'soc' },
  geo: { t: { hi: 'भूगोल', en: 'Geography' }, ic: 'geo', g: 'soc' },
  pol: { t: { hi: 'राजनीति विज्ञान', en: 'Political Science' }, ic: 'pol', g: 'soc' },
  eco: { t: { hi: 'अर्थशास्त्र', en: 'Economics' }, ic: 'eco', g: 'soc' },
  sst: { t: { hi: 'सामाजिक विज्ञान', en: 'Social Science' }, ic: 'his', g: 'soc' },
  soc: { t: { hi: 'समाजशास्त्र', en: 'Sociology' }, ic: 'soc', g: 'soc' },
  psy: { t: { hi: 'मनोविज्ञान', en: 'Psychology' }, ic: 'psy', g: 'soc' },
  sci: { t: { hi: 'विज्ञान', en: 'Science' }, ic: 'sci', g: 'sci' },
  phy: { t: { hi: 'भौतिकी', en: 'Physics' }, ic: 'phy', g: 'sci' },
  che: { t: { hi: 'रसायन विज्ञान', en: 'Chemistry' }, ic: 'sci', g: 'sci' },
  bio: { t: { hi: 'जीव विज्ञान', en: 'Biology' }, ic: 'bio', g: 'sci' },
  mat: { t: { hi: 'गणित', en: 'Mathematics' }, ic: 'mat', g: 'sci' },
  acc: { t: { hi: 'लेखाशास्त्र', en: 'Accountancy' }, ic: 'acc', g: 'com' },
  bst: { t: { hi: 'व्यवसाय अध्ययन', en: 'Business Studies' }, ic: 'bst', g: 'com' },
  hin: { t: { hi: 'हिंदी', en: 'Hindi' }, ic: 'lang', g: 'lan' },
  eng: { t: { hi: 'अंग्रेज़ी', en: 'English' }, ic: 'lang', g: 'lan' }
};

export const GROUPS = {
  soc: { hi: 'सामाजिक विज्ञान', en: 'Social sciences' },
  sci: { hi: 'विज्ञान और गणित', en: 'Science and mathematics' },
  com: { hi: 'वाणिज्य', en: 'Commerce' },
  lan: { hi: 'भाषाएँ', en: 'Languages' }
};

export const STREAMS = {
  hum: { t: { hi: 'मानविकी', en: 'Humanities' }, subs: ['his', 'geo', 'pol', 'eco', 'soc', 'psy', 'hin', 'eng'] },
  sci: { t: { hi: 'विज्ञान', en: 'Science' }, subs: ['phy', 'che', 'bio', 'mat', 'hin', 'eng'] },
  com: { t: { hi: 'वाणिज्य', en: 'Commerce' }, subs: ['acc', 'bst', 'eco', 'mat', 'hin', 'eng'] }
};

/* id, class, subject, codes of the two editions, title, prefix of the chapter number, chapters "Hindi | English" */
const L = [];
function book(id, cls, sub, code, hi, en, pre, text, opt) {
  const ch = text.trim().split('\n').map((l) => { const [h, e] = l.split('|').map((x) => x.trim()); return { hi: h || null, en: e || null }; });
  L.push({ id, cls, sub, code, t: { hi, en }, pre, ch, ...(opt || {}) });
}

/* ---------- Class 9: the new books of 2026-27 ---------- */
book('sst9-1', 9, 'sst', { en: 'iest1' }, '', 'Understanding Society: India and Beyond, Part 1', '', `
| Understanding Social Science
| Shaping of the Earth's Surface
| Atmosphere and Climate
| Early Humans and Beginning of Civilisation
| State and Society up to 1000 CE
| Democracy
| Elections
| Building Blocks in Economics: The Problem of Choice
| The Price Puzzle: What Drives the Market`, { year: '2026-27' });
book('sst9-2', 9, 'sst', {}, '', 'Understanding Society: India and Beyond, Part 2', 'b', `
| Oceans and Life
| Life on Earth
| Resistance and Resilience
| Governance and Public Policy
| Managing Your Personal Finances
| From Ideas to Startups`, { year: '2026-27' });
book('sci9', 9, 'sci', {}, 'अन्वेषण', 'Exploration', '', `
अन्वेषण: माध्यमिक विज्ञान के संसार में प्रवेश | Exploration: Entering the World of Secondary Science
कोशिका: जीवन की निर्माण इकाई | Cell: The Building Block of Life
क्रियाशील ऊतक | Tissues in Action
अपने परिवेश में गति का वर्णन | Describing Motion Around Us
मिश्रण एवं उनके पृथक्करण का अन्वेषण | Exploring Mixtures and their Separation
गति पर बलों का प्रभाव | How Forces Affect Motion
कार्य, ऊर्जा एवं सरल मशीनें | Work, Energy and Simple Machines
एक यात्रा: परमाणु के भीतर | Journey Inside the Atom
द्रव्य का परमाण्विक आधार | Atomic Foundations of Matter
ध्वनि तरंगें: अभिलक्षण एवं अनुप्रयोग | Sound Waves: Characteristics and Applications
जनन: जीवन की निरंतरता | Reproduction: How Life Continues
जीवजगत का स्वरूप: विविधता एवं वर्गीकरण | Patterns in Life: Diversity and Classification
पृथ्वी एक तंत्र: ऊर्जा, द्रव्य और जीवन | Earth as a System: Energy, Matter and Life`, { year: '2026-27' });
book('mat9-1', 9, 'mat', {}, 'गणित मंजरी, भाग 1', 'Ganita Manjari, Part 1', '', `
स्वयं को प्रवृत्त करना: निर्देशांकों का उपयोग | Orienting Yourself: The Use of Coordinates
रैखिक बहुपदों का परिचय | Introduction to Linear Polynomials
संख्याओं का संसार | The World of Numbers
बीजीय सर्वसमिकाओं का अन्वेषण | Exploring Algebraic Identities
मैं हूँ गोल-गोल, ऊपर-नीचे | I'm Up and Down, and Round and Round
समष्टि मापन: परिमाप और क्षेत्रफल | Measuring Space: Perimeter and Area
संभावनाओं की गणित: प्रायिकता का परिचय | The Mathematics of Maybe: Introduction to Probability
अगले पद का पूर्वानुमान: अनुक्रमों और श्रेणियों का अन्वेषण | Predicting What Comes Next: Exploring Sequences and Progressions`, { year: '2026-27' });
book('mat9-2', 9, 'mat', {}, '', 'Ganita Manjari, Part 2', '', `
| Propositions and their Converses
| How Quantities Combine: Understanding Data
| The World of Algorithms
| Quadrilaterals
| Two Variables, One Line
| Math of Space: Surface Area and Volume`, { year: '2026-27', from: 9 });
book('hin9', 9, 'hin', {}, 'गंगा', 'गंगा', '', `
दो बैलों की कथा | दो बैलों की कथा
क्या लिखूँ? | क्या लिखूँ?
संवादहीन | संवादहीन
ऐसी भी बातें होती हैं | ऐसी भी बातें होती हैं
आख़िरी चट्टान तक | आख़िरी चट्टान तक
रीढ़ की हड्डी | रीढ़ की हड्डी
मैं और मेरा देश | मैं और मेरा देश
रैदास के पद | रैदास के पद
राम-लक्ष्मण-परशुराम संवाद | राम-लक्ष्मण-परशुराम संवाद
भारती, जय, विजय करे! | भारती, जय, विजय करे!
झाँसी की रानी | झाँसी की रानी
घर की याद | घर की याद`, { year: '2026-27', one: 'hi' });
book('eng9', 9, 'eng', {}, 'Kaveri', 'Kaveri', '', `
How I Taught My Grandmother to Read | How I Taught My Grandmother to Read
The Pot Maker | The Pot Maker
Winds of Change | Winds of Change
Vitamin-M | Vitamin-M
The World of Limitless Possibilities | The World of Limitless Possibilities
Twin Melodies | Twin Melodies
Carrier of Words | Carrier of Words
Follow That Dream | Follow That Dream`, { year: '2026-27', one: 'en' });

/* ---------- Class 10 ---------- */
book('his10', 10, 'his', { hi: 'jhss3', en: 'jess3' }, 'भारत और समकालीन विश्व-2', 'India and the Contemporary World-II', '', `
यूरोप में राष्ट्रवाद का उदय | The Rise of Nationalism in Europe
भारत में राष्ट्रवाद | Nationalism in India
भूमंडलीकृत विश्व का बनना | The Making of a Global World
औद्योगीकरण का युग | The Age of Industrialisation
मुद्रण संस्कृति और आधुनिक दुनिया | Print Culture and the Modern World`);
book('geo10', 10, 'geo', { hi: 'jhss1', en: 'jess1' }, 'समकालीन भारत-2', 'Contemporary India-II', '', `
संसाधन एवं विकास | Resources and Development
वन एवं वन्य जीव संसाधन | Forest and Wildlife Resources
जल संसाधन | Water Resources
कृषि | Agriculture
खनिज तथा ऊर्जा संसाधन | Minerals and Energy Resources
विनिर्माण उद्योग | Manufacturing Industries
राष्ट्रीय अर्थव्यवस्था की जीवन रेखाएँ | Lifelines of National Economy`);
book('pol10', 10, 'pol', { hi: 'jhss4', en: 'jess4' }, 'लोकतांत्रिक राजनीति-2', 'Democratic Politics-II', '', `
सत्ता की साझेदारी | Power-sharing
संघवाद | Federalism
जाति, धर्म और लैंगिक मसले | Gender, Religion and Caste
राजनीतिक दल | Political Parties
लोकतंत्र के परिणाम | Outcomes of Democracy`);
book('eco10', 10, 'eco', { hi: 'jhss2', en: 'jess2' }, 'आर्थिक विकास की समझ', 'Understanding Economic Development', '', `
विकास | Development
भारतीय अर्थव्यवस्था के क्षेत्रक | Sectors of the Indian Economy
मुद्रा और साख | Money and Credit
वैश्वीकरण और भारतीय अर्थव्यवस्था | Globalisation and the Indian Economy
उपभोक्ता अधिकार | Consumer Rights`);
book('sci10', 10, 'sci', { hi: 'jhsc1', en: 'jesc1' }, 'विज्ञान', 'Science', '', `
रासायनिक अभिक्रियाएँ एवं समीकरण | Chemical Reactions and Equations
अम्ल, क्षारक एवं लवण | Acids, Bases and Salts
धातु एवं अधातु | Metals and Non-metals
कार्बन एवं उसके यौगिक | Carbon and its Compounds
जैव प्रक्रम | Life Processes
नियंत्रण एवं समन्वय | Control and Coordination
जीव जनन कैसे करते हैं | How do Organisms Reproduce?
आनुवंशिकता | Heredity
प्रकाश: परावर्तन तथा अपवर्तन | Light: Reflection and Refraction
मानव नेत्र तथा रंगबिरंगा संसार | The Human Eye and the Colourful World
विद्युत | Electricity
विद्युत धारा के चुंबकीय प्रभाव | Magnetic Effects of Electric Current
हमारा पर्यावरण | Our Environment`);
book('mat10', 10, 'mat', { hi: 'jhmh1', en: 'jemh1' }, 'गणित', 'Mathematics', '', `
वास्तविक संख्याएँ | Real Numbers
बहुपद | Polynomials
दो चर वाले रैखिक समीकरण युग्म | Pair of Linear Equations in Two Variables
द्विघात समीकरण | Quadratic Equations
समांतर श्रेढ़ियाँ | Arithmetic Progressions
त्रिभुज | Triangles
निर्देशांक ज्यामिति | Coordinate Geometry
त्रिकोणमिति का परिचय | Introduction to Trigonometry
त्रिकोणमिति के कुछ अनुप्रयोग | Some Applications of Trigonometry
वृत्त | Circles
वृत्तों से संबंधित क्षेत्रफल | Areas Related to Circles
पृष्ठीय क्षेत्रफल और आयतन | Surface Areas and Volumes
सांख्यिकी | Statistics
प्रायिकता | Probability`);
book('hin10', 10, 'hin', { hi: 'jhks1' }, 'क्षितिज भाग 2', 'क्षितिज भाग 2', '', `
सूरदास: पद | सूरदास: पद
तुलसीदास: राम-लक्ष्मण-परशुराम संवाद | तुलसीदास: राम-लक्ष्मण-परशुराम संवाद
जयशंकर प्रसाद: आत्मकथ्य | जयशंकर प्रसाद: आत्मकथ्य
सूर्यकांत त्रिपाठी 'निराला': उत्साह, अट नहीं रही है | सूर्यकांत त्रिपाठी 'निराला': उत्साह, अट नहीं रही है
नागार्जुन: यह दंतुरित मुसकान, फसल | नागार्जुन: यह दंतुरित मुसकान, फसल
मंगलेश डबराल: संगतकार | मंगलेश डबराल: संगतकार
स्वयं प्रकाश: नेताजी का चश्मा | स्वयं प्रकाश: नेताजी का चश्मा
रामवृक्ष बेनीपुरी: बालगोबिन भगत | रामवृक्ष बेनीपुरी: बालगोबिन भगत
यशपाल: लखनवी अंदाज़ | यशपाल: लखनवी अंदाज़
मन्नू भंडारी: एक कहानी यह भी | मन्नू भंडारी: एक कहानी यह भी
यतींद्र मिश्र: नौबतखाने में इबादत | यतींद्र मिश्र: नौबतखाने में इबादत
भदंत आनंद कौसल्यायन: संस्कृति | भदंत आनंद कौसल्यायन: संस्कृति`, { one: 'hi' });
book('hin10-2', 10, 'hin', { hi: 'jhkr1' }, 'कृतिका भाग 2', 'कृतिका भाग 2', 'b', `
माता का अँचल | माता का अँचल
साना-साना हाथ जोड़ि | साना-साना हाथ जोड़ि
मैं क्यों लिखता हूँ? | मैं क्यों लिखता हूँ?`, { one: 'hi' });
book('eng10', 10, 'eng', { en: 'jeff1' }, 'First Flight', 'First Flight', '', `
A Letter to God | A Letter to God
Nelson Mandela: Long Walk to Freedom | Nelson Mandela: Long Walk to Freedom
Two Stories about Flying | Two Stories about Flying
From the Diary of Anne Frank | From the Diary of Anne Frank
Glimpses of India | Glimpses of India
Mijbil the Otter | Mijbil the Otter
Madam Rides the Bus | Madam Rides the Bus
The Sermon at Benares | The Sermon at Benares
The Proposal | The Proposal`, { one: 'en' });
book('eng10-2', 10, 'eng', { en: 'jefp1' }, 'Footprints without Feet', 'Footprints without Feet', 'b', `
A Triumph of Surgery | A Triumph of Surgery
The Thief's Story | The Thief's Story
The Midnight Visitor | The Midnight Visitor
A Question of Trust | A Question of Trust
Footprints without Feet | Footprints without Feet
The Making of a Scientist | The Making of a Scientist
The Necklace | The Necklace
Bholi | Bholi
The Book That Saved the Earth | The Book That Saved the Earth`, { one: 'en' });

/* ---------- Class 11 ---------- */
book('his11', 11, 'his', { hi: 'khhs1', en: 'kehs1' }, 'विश्व इतिहास के कुछ विषय', 'Themes in World History', '', `
लेखन कला और शहरी जीवन | Writing and City Life
तीन महाद्वीपों में फैला हुआ साम्राज्य | An Empire Across Three Continents
यायावर साम्राज्य | Nomadic Empires
तीन वर्ग | The Three Orders
बदलती हुई सांस्कृतिक परंपराएँ | Changing Cultural Traditions
मूल निवासियों का विस्थापन | Displacing Indigenous Peoples
आधुनिकीकरण के रास्ते | Paths to Modernisation`);
book('geo11', 11, 'geo', { hi: 'khgy2', en: 'kegy2' }, 'भौतिक भूगोल के मूल सिद्धांत', 'Fundamentals of Physical Geography', '', `
भूगोल एक विषय के रूप में | Geography as a Discipline
पृथ्वी की उत्पत्ति एवं विकास | The Origin and Evolution of the Earth
पृथ्वी की आंतरिक संरचना | Interior of the Earth
महासागरों और महाद्वीपों का वितरण | Distribution of Oceans and Continents
भू-आकृतिक प्रक्रियाएँ | Geomorphic Processes
भू-आकृतियाँ तथा उनका विकास | Landforms and their Evolution
वायुमंडल का संघटन तथा संरचना | Composition and Structure of Atmosphere
सौर विकिरण, ऊष्मा संतुलन एवं तापमान | Solar Radiation, Heat Balance and Temperature
वायुमंडलीय परिसंचरण तथा मौसम प्रणालियाँ | Atmospheric Circulation and Weather Systems
वायुमंडल में जल | Water in the Atmosphere
विश्व की जलवायु एवं जलवायु परिवर्तन | World Climate and Climate Change
महासागरीय जल | Water (Oceans)
महासागरीय जल संचलन | Movements of Ocean Water
जैव विविधता एवं संरक्षण | Biodiversity and Conservation`);
book('geo11-2', 11, 'geo', { hi: 'khgy1', en: 'kegy1' }, 'भारत: भौतिक पर्यावरण', 'India: Physical Environment', 'b', `
भारत: स्थिति | India: Location
संरचना तथा भूआकृति विज्ञान | Structure and Physiography
अपवाह तंत्र | Drainage System
जलवायु | Climate
प्राकृतिक वनस्पति | Natural Vegetation
प्राकृतिक संकट तथा आपदाएँ | Natural Hazards and Disasters`);
book('pol11', 11, 'pol', { hi: 'khps2', en: 'keps2' }, 'भारत का संविधान: सिद्धांत और व्यवहार', 'Indian Constitution at Work', '', `
संविधान: क्यों और कैसे? | Constitution: Why and How?
भारतीय संविधान में अधिकार | Rights in the Indian Constitution
चुनाव और प्रतिनिधित्व | Election and Representation
कार्यपालिका | Executive
विधायिका | Legislature
न्यायपालिका | Judiciary
संघवाद | Federalism
स्थानीय शासन | Local Governments
संविधान: एक जीवंत दस्तावेज़ | Constitution as a Living Document
संविधान का राजनीतिक दर्शन | The Philosophy of the Constitution`);
book('pol11-2', 11, 'pol', { hi: 'khps1', en: 'keps1' }, 'राजनीतिक सिद्धांत', 'Political Theory', 'b', `
राजनीतिक सिद्धांत: एक परिचय | Political Theory: An Introduction
स्वतंत्रता | Freedom
समानता | Equality
सामाजिक न्याय | Social Justice
अधिकार | Rights
नागरिकता | Citizenship
राष्ट्रवाद | Nationalism
धर्मनिरपेक्षता | Secularism`);
book('eco11', 11, 'eco', { hi: 'khec1', en: 'keec1' }, 'भारतीय अर्थव्यवस्था का विकास', 'Indian Economic Development', '', `
स्वतंत्रता की पूर्व संध्या पर भारतीय अर्थव्यवस्था | Indian Economy on the Eve of Independence
भारतीय अर्थव्यवस्था (1950 से 1990) | Indian Economy 1950 to 1990
उदारीकरण, निजीकरण और वैश्वीकरण: एक समीक्षा | Liberalisation, Privatisation and Globalisation: An Appraisal
भारत में मानव पूँजी का निर्माण | Human Capital Formation in India
ग्रामीण विकास | Rural Development
रोज़गार: संवृद्धि, अनौपचारीकरण एवं अन्य मुद्दे | Employment: Growth, Informalisation and Other Issues
पर्यावरण और धारणीय विकास | Environment and Sustainable Development
भारत और उसके पड़ोसी देशों के तुलनात्मक विकास अनुभव | Comparative Development Experiences of India and its Neighbours`);
book('eco11-2', 11, 'eco', { hi: 'khst1', en: 'kest1' }, 'अर्थशास्त्र में सांख्यिकी', 'Statistics for Economics', 'b', `
परिचय | Introduction
आँकड़ों का संग्रह | Collection of Data
आँकड़ों का संगठन | Organisation of Data
आँकड़ों का प्रस्तुतीकरण | Presentation of Data
केंद्रीय प्रवृत्ति की माप | Measures of Central Tendency
सहसंबंध | Correlation
सूचकांक | Index Numbers
सांख्यिकीय विधियों के उपयोग | Use of Statistical Tools`);
book('soc11', 11, 'soc', { hi: 'khsy1', en: 'kesy1' }, 'समाजशास्त्र परिचय', 'Introducing Sociology', '', `
समाजशास्त्र एवं समाज | Sociology and Society
समाजशास्त्र में प्रयुक्त शब्दावली, संकल्पनाएँ एवं उनका उपयोग | Terms, Concepts and their Use in Sociology
सामाजिक संस्थाओं को समझना | Understanding Social Institutions
संस्कृति तथा समाजीकरण | Culture and Socialisation
समाजशास्त्र: अनुसंधान पद्धतियाँ | Doing Sociology: Research Methods`);
book('soc11-2', 11, 'soc', { hi: 'khsy2', en: 'kesy2' }, 'समाज का बोध', 'Understanding Society', 'b', `
समाज में सामाजिक संरचना, स्तरीकरण और सामाजिक प्रक्रियाएँ | Social Structure, Stratification and Social Processes in Society
ग्रामीण तथा नगरीय समाज में सामाजिक परिवर्तन तथा सामाजिक व्यवस्था | Social Change and Social Order in Rural and Urban Society
पर्यावरण और समाज | Environment and Society
पाश्चात्य समाजशास्त्री: एक परिचय | Introducing Western Sociologists
भारतीय समाजशास्त्री | Indian Sociologists`);
book('psy11', 11, 'psy', { hi: 'khpy1', en: 'kepy1' }, 'मनोविज्ञान', 'Introduction to Psychology', '', `
मनोविज्ञान क्या है? | What is Psychology?
मनोविज्ञान में जाँच की विधियाँ | Methods of Enquiry in Psychology
मानव विकास | Human Development
संवेदी, अवधानिक एवं प्रात्यक्षिक प्रक्रियाएँ | Sensory, Attentional and Perceptual Processes
अधिगम | Learning
मानव स्मृति | Human Memory
चिंतन | Thinking
अभिप्रेरणा एवं संवेग | Motivation and Emotion`);
book('phy11', 11, 'phy', { hi: 'khph1', en: 'keph1' }, 'भौतिकी भाग 1', 'Physics Part I', '', `
मात्रक और मापन | Units and Measurement
सरल रेखा में गति | Motion in a Straight Line
समतल में गति | Motion in a Plane
गति के नियम | Laws of Motion
कार्य, ऊर्जा और शक्ति | Work, Energy and Power
कणों के निकाय तथा घूर्णी गति | System of Particles and Rotational Motion
गुरुत्वाकर्षण | Gravitation`);
book('phy11-2', 11, 'phy', { hi: 'khph2', en: 'keph2' }, 'भौतिकी भाग 2', 'Physics Part II', '', `
ठोसों के यांत्रिक गुण | Mechanical Properties of Solids
तरलों के यांत्रिकी गुण | Mechanical Properties of Fluids
द्रव्य के तापीय गुण | Thermal Properties of Matter
ऊष्मागतिकी | Thermodynamics
अणुगति सिद्धांत | Kinetic Theory
दोलन | Oscillations
तरंगें | Waves`, { from: 8 });
book('che11', 11, 'che', { hi: 'khch1', en: 'kech1' }, 'रसायन विज्ञान भाग 1', 'Chemistry Part I', '', `
रसायन विज्ञान की कुछ मूल अवधारणाएँ | Some Basic Concepts of Chemistry
परमाणु की संरचना | Structure of Atom
तत्त्वों का वर्गीकरण एवं गुणधर्मों में आवर्तिता | Classification of Elements and Periodicity in Properties
रासायनिक आबंधन तथा आण्विक संरचना | Chemical Bonding and Molecular Structure
ऊष्मागतिकी | Thermodynamics
साम्यावस्था | Equilibrium`);
book('che11-2', 11, 'che', { hi: 'khch2', en: 'kech2' }, 'रसायन विज्ञान भाग 2', 'Chemistry Part II', '', `
अपचयोपचय अभिक्रियाएँ | Redox Reactions
कार्बनिक रसायन: कुछ आधारभूत सिद्धांत तथा तकनीकें | Organic Chemistry: Some Basic Principles and Techniques
हाइड्रोकार्बन | Hydrocarbons`, { from: 7 });
book('bio11', 11, 'bio', { hi: 'khbo1', en: 'kebo1' }, 'जीव विज्ञान', 'Biology', '', `
जीव जगत | The Living World
जीव जगत का वर्गीकरण | Biological Classification
वनस्पति जगत | Plant Kingdom
प्राणि जगत | Animal Kingdom
पुष्पी पादपों की आकारिकी | Morphology of Flowering Plants
पुष्पी पादपों का शारीर | Anatomy of Flowering Plants
प्राणियों में संरचनात्मक संगठन | Structural Organisation in Animals
कोशिका: जीवन की इकाई | Cell: The Unit of Life
जैव अणु | Biomolecules
कोशिका चक्र और कोशिका विभाजन | Cell Cycle and Cell Division
उच्च पादपों में प्रकाश-संश्लेषण | Photosynthesis in Higher Plants
पादप में श्वसन | Respiration in Plants
पादप वृद्धि एवं परिवर्धन | Plant Growth and Development
श्वसन और गैसों का विनिमय | Breathing and Exchange of Gases
शरीर द्रव तथा परिसंचरण | Body Fluids and Circulation
उत्सर्जी उत्पाद एवं उनका निष्कासन | Excretory Products and their Elimination
गमन एवं संचलन | Locomotion and Movement
तंत्रिकीय नियंत्रण एवं समन्वय | Neural Control and Coordination
रासायनिक समन्वय तथा एकीकरण | Chemical Coordination and Integration`);
book('mat11', 11, 'mat', { hi: 'khmh1', en: 'kemh1' }, 'गणित', 'Mathematics', '', `
समुच्चय | Sets
संबंध एवं फलन | Relations and Functions
त्रिकोणमितीय फलन | Trigonometric Functions
सम्मिश्र संख्याएँ और द्विघातीय समीकरण | Complex Numbers and Quadratic Equations
रैखिक असमिकाएँ | Linear Inequalities
क्रमचय और संचय | Permutations and Combinations
द्विपद प्रमेय | Binomial Theorem
अनुक्रम तथा श्रेणी | Sequences and Series
सरल रेखाएँ | Straight Lines
शंकु परिच्छेद | Conic Sections
त्रिविमीय ज्यामिति का परिचय | Introduction to Three Dimensional Geometry
सीमा और अवकलज | Limits and Derivatives
सांख्यिकी | Statistics
प्रायिकता | Probability`);
book('acc11', 11, 'acc', { hi: 'khac1', en: 'keac1' }, 'लेखाशास्त्र: वित्तीय लेखांकन भाग 1', 'Accountancy: Financial Accounting Part I', '', `
लेखांकन: एक परिचय | Introduction to Accounting
लेखांकन के सैद्धांतिक आधार | Theory Base of Accounting
लेन-देनों का अभिलेखन 1 | Recording of Transactions I
लेन-देनों का अभिलेखन 2 | Recording of Transactions II
बैंक समाधान विवरण | Bank Reconciliation Statement
तलपट एवं अशुद्धियों का शोधन | Trial Balance and Rectification of Errors
ह्रास, प्रावधान और संचय | Depreciation, Provisions and Reserves`);
book('acc11-2', 11, 'acc', { hi: 'khac2', en: 'keac2' }, 'लेखाशास्त्र: वित्तीय लेखांकन भाग 2', 'Accountancy: Financial Accounting Part II', '', `
वित्तीय विवरण 1 | Financial Statements I
वित्तीय विवरण 2 | Financial Statements II`, { from: 8 });
book('bst11', 11, 'bst', { hi: 'khbs1', en: 'kebs1' }, '', 'Business Studies', '', `
| Business, Trade and Commerce
| Forms of Business Organisation
| Private, Public and Global Enterprises
| Business Services
| Emerging Modes of Business
| Social Responsibilities of Business and Business Ethics
| Formation of a Company
| Sources of Business Finance
| MSME and Business Entrepreneurship
| Internal Trade
| International Business`);
book('eng11', 11, 'eng', { en: 'kehb1' }, 'Hornbill', 'Hornbill', '', `
The Portrait of a Lady | The Portrait of a Lady
"We're Not Afraid to Die... if We Can All Be Together" | "We're Not Afraid to Die... if We Can All Be Together"
Discovering Tut: the Saga Continues | Discovering Tut: the Saga Continues
The Ailing Planet: the Green Movement's Role | The Ailing Planet: the Green Movement's Role
The Adventure | The Adventure
Silk Road | Silk Road`, { one: 'en' });

/* ---------- Class 12 ---------- */
book('his12-1', 12, 'his', { hi: 'lhhs1', en: 'lehs1' }, 'भारतीय इतिहास के कुछ विषय भाग 1', 'Themes in Indian History Part I', '', `
ईंटें, मनके तथा अस्थियाँ: हड़प्पा सभ्यता | Bricks, Beads and Bones: The Harappan Civilisation
राजा, किसान और नगर: आरंभिक राज्य और अर्थव्यवस्थाएँ | Kings, Farmers and Towns: Early States and Economies
बंधुत्व, जाति तथा वर्ग: आरंभिक समाज | Kinship, Caste and Class: Early Societies
विचारक, विश्वास और इमारतें: सांस्कृतिक विकास | Thinkers, Beliefs and Buildings: Cultural Developments`);
book('his12-2', 12, 'his', { hi: 'lhhs2', en: 'lehs2' }, 'भारतीय इतिहास के कुछ विषय भाग 2', 'Themes in Indian History Part II', '', `
यात्रियों के नज़रिए: समाज के बारे में उनकी समझ | Through the Eyes of Travellers: Perceptions of Society
भक्ति-सूफ़ी परंपराएँ: धार्मिक विश्वासों में बदलाव और श्रद्धा ग्रंथ | Bhakti-Sufi Traditions: Changes in Religious Beliefs and Devotional Texts
एक साम्राज्य की राजधानी: विजयनगर | An Imperial Capital: Vijayanagara
किसान, ज़मींदार और राज्य: कृषि समाज और मुग़ल साम्राज्य | Peasants, Zamindars and the State: Agrarian Society and the Mughal Empire`, { from: 5 });
book('his12-3', 12, 'his', { hi: 'lhhs3', en: 'lehs3' }, 'भारतीय इतिहास के कुछ विषय भाग 3', 'Themes in Indian History Part III', '', `
उपनिवेशवाद और देहात: सरकारी अभिलेखों का अध्ययन | Colonialism and the Countryside: Exploring Official Archives
विद्रोही और राज: 1857 का आंदोलन और उसके व्याख्यान | Rebels and the Raj: The Revolt of 1857 and its Representations
महात्मा गांधी और राष्ट्रीय आंदोलन: सविनय अवज्ञा और उससे आगे | Mahatma Gandhi and the Nationalist Movement: Civil Disobedience and Beyond
संविधान का निर्माण: एक नए युग की शुरुआत | Framing the Constitution: The Beginning of a New Era`, { from: 9 });
book('geo12', 12, 'geo', { hi: 'lhgy1', en: 'legy1' }, 'मानव भूगोल के मूल सिद्धांत', 'Fundamentals of Human Geography', '', `
मानव भूगोल: प्रकृति एवं विषय क्षेत्र | Human Geography: Nature and Scope
विश्व जनसंख्या: वितरण, घनत्व और वृद्धि | The World Population: Distribution, Density and Growth
मानव विकास | Human Development
प्राथमिक क्रियाएँ | Primary Activities
द्वितीयक क्रियाएँ | Secondary Activities
तृतीयक और चतुर्थ क्रियाकलाप | Tertiary and Quaternary Activities
परिवहन एवं संचार | Transport and Communication
अंतर्राष्ट्रीय व्यापार | International Trade`);
book('geo12-2', 12, 'geo', { hi: 'lhgy2', en: 'legy2' }, 'भारत: लोग और अर्थव्यवस्था', 'India: People and Economy', 'b', `
जनसंख्या: वितरण, घनत्व, वृद्धि और संघटन | Population: Distribution, Density, Growth and Composition
मानव बस्तियाँ | Human Settlements
भूसंसाधन तथा कृषि | Land Resources and Agriculture
जल-संसाधन | Water Resources
खनिज तथा ऊर्जा संसाधन | Mineral and Energy Resources
भारत के संदर्भ में नियोजन और सततपोषणीय विकास | Planning and Sustainable Development in Indian Context
परिवहन तथा संचार | Transport and Communication
अंतर्राष्ट्रीय व्यापार | International Trade
भौगोलिक परिप्रेक्ष्य में चयनित कुछ मुद्दे एवं समस्याएँ | Geographical Perspective on Selected Issues and Problems`);
book('pol12', 12, 'pol', { hi: 'lhps1', en: 'leps1' }, 'समकालीन विश्व राजनीति', 'Contemporary World Politics', '', `
दो ध्रुवीयता का अंत | The End of Bipolarity
सत्ता के समकालीन केंद्र | Contemporary Centres of Power
समकालीन दक्षिण एशिया | Contemporary South Asia
अंतर्राष्ट्रीय संगठन | International Organisations
समकालीन विश्व में सुरक्षा | Security in the Contemporary World
पर्यावरण और प्राकृतिक संसाधन | Environment and Natural Resources
वैश्वीकरण | Globalisation`);
book('pol12-2', 12, 'pol', { hi: 'lhps2', en: 'leps2' }, 'स्वतंत्र भारत में राजनीति', 'Politics in India since Independence', 'b', `
राष्ट्र-निर्माण की चुनौतियाँ | Challenges of Nation Building
एक दल के प्रभुत्व का दौर | Era of One-party Dominance
नियोजित विकास की राजनीति | Politics of Planned Development
भारत के विदेश संबंध | India's External Relations
कांग्रेस प्रणाली: चुनौतियाँ और पुनर्स्थापना | Challenges to and Restoration of the Congress System
लोकतांत्रिक व्यवस्था का संकट | The Crisis of Democratic Order
क्षेत्रीय आकांक्षाएँ | Regional Aspirations
भारतीय राजनीति: नए बदलाव | Recent Developments in Indian Politics`);
book('eco12', 12, 'eco', { hi: 'lhec2', en: 'leec2' }, 'व्यष्टि अर्थशास्त्र: एक परिचय', 'Introductory Microeconomics', '', `
परिचय | Introduction
उपभोक्ता के व्यवहार का सिद्धांत | Theory of Consumer Behaviour
उत्पादन तथा लागत | Production and Costs
पूर्ण प्रतिस्पर्धा की स्थिति में फर्म का सिद्धांत | The Theory of the Firm under Perfect Competition
बाज़ार संतुलन | Market Equilibrium`);
book('eco12-2', 12, 'eco', { hi: 'lhec1', en: 'leec1' }, 'समष्टि अर्थशास्त्र: एक परिचय', 'Introductory Macroeconomics', 'b', `
परिचय | Introduction
राष्ट्रीय आय का लेखांकन | National Income Accounting
मुद्रा और बैंकिंग | Money and Banking
आय और रोज़गार के निर्धारण | Determination of Income and Employment
सरकारी बजट एवं अर्थव्यवस्था | Government Budget and the Economy
खुली अर्थव्यवस्था: समष्टि अर्थशास्त्र | Open Economy Macroeconomics`);
book('soc12', 12, 'soc', { hi: 'lhsy1', en: 'lesy1' }, 'भारतीय समाज', 'Indian Society', '', `
भारतीय समाज: एक परिचय | Introducing Indian Society
भारतीय समाज की जनसांख्यिकीय संरचना | The Demographic Structure of the Indian Society
सामाजिक संस्थाएँ: निरंतरता एवं परिवर्तन | Social Institutions: Continuity and Change
बाज़ार एक सामाजिक संस्था के रूप में | The Market as a Social Institution
सामाजिक विषमता एवं बहिष्कार के स्वरूप | Patterns of Social Inequality and Exclusion
सांस्कृतिक विविधता की चुनौतियाँ | The Challenges of Cultural Diversity
परियोजना कार्य के लिए सुझाव | Suggestions for Project Work`);
book('soc12-2', 12, 'soc', { hi: 'lhsy2', en: 'lesy2' }, 'भारत में सामाजिक परिवर्तन एवं विकास', 'Social Change and Development in India', 'b', `
संरचनात्मक परिवर्तन | Structural Change
सांस्कृतिक परिवर्तन | Cultural Change
| The Constitution and Social Change
ग्रामीण समाज में विकास एवं परिवर्तन | Change and Development in Rural Society
औद्योगिक समाज में परिवर्तन और विकास | Change and Development in Industrial Society
सामाजिक आंदोलन | Social Movements`);
book('psy12', 12, 'psy', { hi: 'lhpy1', en: 'lepy1' }, 'मनोविज्ञान', 'Psychology', '', `
मनोवैज्ञानिक गुणों में विभिन्नताएँ | Variations in Psychological Attributes
आत्म एवं व्यक्तित्व | Self and Personality
जीवन की चुनौतियों का सामना | Meeting Life Challenges
मनोवैज्ञानिक विकार | Psychological Disorders
चिकित्सा उपागम | Therapeutic Approaches
अभिवृत्ति एवं सामाजिक संज्ञान | Attitude and Social Cognition
सामाजिक प्रभाव एवं समूह प्रक्रम | Social Influence and Group Processes`);
book('phy12', 12, 'phy', { hi: 'lhph1', en: 'leph1' }, 'भौतिकी भाग 1', 'Physics Part I', '', `
वैद्युत आवेश तथा क्षेत्र | Electric Charges and Fields
स्थिरवैद्युत विभव तथा धारिता | Electrostatic Potential and Capacitance
विद्युत धारा | Current Electricity
गतिमान आवेश और चुंबकत्व | Moving Charges and Magnetism
चुंबकत्व एवं द्रव्य | Magnetism and Matter
वैद्युतचुंबकीय प्रेरण | Electromagnetic Induction
प्रत्यावर्ती धारा | Alternating Current
वैद्युतचुंबकीय तरंगें | Electromagnetic Waves`);
book('phy12-2', 12, 'phy', { hi: 'lhph2', en: 'leph2' }, 'भौतिकी भाग 2', 'Physics Part II', '', `
किरण प्रकाशिकी एवं प्रकाशिक यंत्र | Ray Optics and Optical Instruments
तरंग-प्रकाशिकी | Wave Optics
विकिरण तथा द्रव्य की द्वैत प्रकृति | Dual Nature of Radiation and Matter
परमाणु | Atoms
नाभिक | Nuclei
अर्धचालक इलेक्ट्रॉनिकी: पदार्थ, युक्तियाँ तथा सरल परिपथ | Semiconductor Electronics: Materials, Devices and Simple Circuits`, { from: 9 });
book('che12', 12, 'che', { hi: 'lhch1', en: 'lech1' }, 'रसायन विज्ञान भाग 1', 'Chemistry Part I', '', `
विलयन | Solutions
वैद्युतरसायन | Electrochemistry
रासायनिक बलगतिकी | Chemical Kinetics
d- एवं f- ब्लॉक के तत्व | The d- and f-Block Elements
उपसहसंयोजन यौगिक | Coordination Compounds`);
book('che12-2', 12, 'che', { hi: 'lhch2', en: 'lech2' }, 'रसायन विज्ञान भाग 2', 'Chemistry Part II', '', `
हैलोऐल्केन तथा हैलोऐरीन | Haloalkanes and Haloarenes
ऐल्कोहॉल, फ़ीनॉल एवं ईथर | Alcohols, Phenols and Ethers
ऐल्डिहाइड, कीटोन एवं कार्बोक्सिलिक अम्ल | Aldehydes, Ketones and Carboxylic Acids
ऐमीन | Amines
जैव-अणु | Biomolecules`, { from: 6 });
book('bio12', 12, 'bio', { hi: 'lhbo1', en: 'lebo1' }, 'जीव विज्ञान', 'Biology', '', `
पुष्पी पादपों में लैंगिक प्रजनन | Sexual Reproduction in Flowering Plants
मानव जनन | Human Reproduction
जनन स्वास्थ्य | Reproductive Health
वंशागति तथा विविधता के सिद्धांत | Principles of Inheritance and Variation
वंशागति के आणविक आधार | Molecular Basis of Inheritance
विकास | Evolution
मानव स्वास्थ्य तथा रोग | Human Health and Disease
मानव कल्याण में सूक्ष्मजीव | Microbes in Human Welfare
जैव प्रौद्योगिकी: सिद्धांत व प्रक्रम | Biotechnology: Principles and Processes
जैव प्रौद्योगिकी एवं उसके उपयोग | Biotechnology and its Applications
जीव और समष्टियाँ | Organisms and Populations
पारितंत्र | Ecosystem
जैव-विविधता एवं संरक्षण | Biodiversity and Conservation`);
book('mat12', 12, 'mat', { hi: 'lhmh1', en: 'lemh1' }, 'गणित भाग 1', 'Mathematics Part I', '', `
संबंध एवं फलन | Relations and Functions
प्रतिलोम त्रिकोणमितीय फलन | Inverse Trigonometric Functions
आव्यूह | Matrices
सारणिक | Determinants
सांतत्य तथा अवकलनीयता | Continuity and Differentiability
अवकलज के अनुप्रयोग | Application of Derivatives`);
book('mat12-2', 12, 'mat', { hi: 'lhmh2', en: 'lemh2' }, 'गणित भाग 2', 'Mathematics Part II', '', `
समाकलन | Integrals
समाकलनों के अनुप्रयोग | Application of Integrals
अवकल समीकरण | Differential Equations
सदिश बीजगणित | Vector Algebra
त्रि-विमीय ज्यामिति | Three Dimensional Geometry
रैखिक प्रोग्रामन | Linear Programming
प्रायिकता | Probability`, { from: 7 });
book('acc12', 12, 'acc', { hi: 'lhac1', en: 'leac1' }, 'लेखाशास्त्र: साझेदारी खाते', 'Accountancy: Partnership Accounts', '', `
साझेदारी लेखांकन: आधारभूत अवधारणाएँ | Accounting for Partnership: Basic Concepts
साझेदारी फर्म का पुनर्गठन: साझेदार का प्रवेश | Reconstitution of a Partnership Firm: Admission of a Partner
साझेदारी फर्म का पुनर्गठन: साझेदार की सेवानिवृत्ति/मृत्यु | Reconstitution of a Partnership Firm: Retirement/Death of a Partner
साझेदारी फर्म का विघटन | Dissolution of Partnership Firm`);
book('acc12-2', 12, 'acc', { hi: 'lhac2', en: 'leac2' }, 'लेखाशास्त्र: कंपनी खाते एवं वित्तीय विवरणों का विश्लेषण', 'Accountancy: Company Accounts and Analysis of Financial Statements', 'b', `
अंशपूँजी के लिए लेखांकन | Accounting for Share Capital
ऋणपत्रों का निर्गम एवं मोचन | Issue and Redemption of Debentures
कंपनी के वित्तीय विवरण | Financial Statements of a Company
वित्तीय विवरणों का विश्लेषण | Analysis of Financial Statements
लेखांकन अनुपात | Accounting Ratios
रोकड़ प्रवाह विवरण | Cash Flow Statement`);
book('bst12', 12, 'bst', { hi: 'lhbs1', en: 'lebs1' }, 'व्यवसाय अध्ययन भाग 1', 'Business Studies Part I', '', `
प्रबंध की प्रकृति एवं महत्त्व | Nature and Significance of Management
प्रबंध के सिद्धांत | Principles of Management
व्यावसायिक पर्यावरण | Business Environment
नियोजन | Planning
संगठन | Organising
नियुक्तिकरण | Staffing
निर्देशन | Directing
नियंत्रण | Controlling`);
book('eng12', 12, 'eng', { en: 'lefl1' }, 'Flamingo', 'Flamingo', '', `
The Last Lesson | The Last Lesson
Lost Spring | Lost Spring
Deep Water | Deep Water
The Rattrap | The Rattrap
Indigo | Indigo
Poets and Pancakes | Poets and Pancakes
The Interview | The Interview
Going Places | Going Places`, { one: 'en' });

export const BOOKS = L;
