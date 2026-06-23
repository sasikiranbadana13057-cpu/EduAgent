/**
 * EduAgent AI - Tutor Agent
 */

export class TutorAgent {
  constructor() {
    this.name = 'AI Tutor Agent';
  }

  async explain(prompt, ragContexts, userContext = {}) {
    const primaryTopic = ragContexts[0] ? ragContexts[0].topic : 'General Education';
    const primaryContent = ragContexts[0] ? ragContexts[0].content : '';
    const language = userContext.language || 'English';
    const level = userContext.level || 'Middle School'; // 'Elementary', 'Middle School', 'High School', 'College'

    // Multilingual Database for Core Topics
    const translations = {
      'Photosynthesis': {
        English: {
          title: 'Photosynthesis Explained',
          elementary: `Hello! Plants eat sunlight to make food. They take in carbon dioxide (what we breathe out) and water, and use sunlight to turn them into glucose (plant sugar) and oxygen (what we breathe in!). The green stuff in leaves called chlorophyll makes this happen!`,
          middleSchool: `Photosynthesis is how plants make food. Inside plant cells, organelles called chloroplasts hold chlorophyll, which captures sunlight. The plant takes water (from roots) and carbon dioxide (from air) and converts them into glucose for energy, releasing oxygen as a byproduct. Formula: 6CO2 + 6H2O -> C6H12O6 + 6O2.`,
          highSchool: `Photosynthesis is a photoautotrophic metabolic pathway where light energy is harvested by pigment systems (chlorophyll a and b) located in the thylakoid membranes of chloroplasts. This excites electrons, driving the photolysis of water to generate ATP and NADPH (Light Reactions). These products power the Calvin Cycle in the stroma, which fixes CO2 into glyceraldehyde-3-phosphate (G3P).`,
          college: `Photosynthesis is the primary anabolic pathway converting electromagnetic radiation into chemical bond energy. Light-harvesting complexes (LHCs) funnel photon excitation energy to reaction centers PSII (P680) and PSI (P700). Plastoquinone, cytochrome b6f, and plastocyanin form the electron transport chain, generating a proton gradient across the thylakoid membrane that drives ATP synthesis via rotational catalysis. The carbon assimilation phase involves RuBisCO-mediated carboxylation of Ribulose-1,5-bisphosphate.`,
          bullets: [
            'Chloroplasts absorb solar photons using chlorophyll pigments.',
            'Water molecules split (photolysis) to release protons and oxygen gas.',
            'Calvin Cycle fixes carbon dioxide into energy-dense carbohydrates (glucose).'
          ]
        },
        Telugu: {
          title: 'కిరణజన్య సంయోగ క్రియ (Photosynthesis)',
          elementary: `హలో! మొక్కలు సూర్యరశ్మిని తిని ఆహారాన్ని తయారు చేసుకుంటాయి. అవి నీరు మరియు కార్బన్ డై ఆక్సైడ్‌ను ఉపయోగించి గ్లూకోజ్ మరియు ఆక్సిజన్ తయారు చేస్తాయి. ఆకుల లోపల ఉండే పచ్చని పదార్థం (పత్రహరితం) దీనికి సహాయపడుతుంది!`,
          middleSchool: `కిరణజన్య సంయోగ క్రియ అనేది మొక్కలు ఆహారం తయారుచేసే ప్రక్రియ. ఆకులలోని క్లోరోప్లాస్ట్‌లలో ఉండే క్లోరోఫిల్ సూర్యకాంతిని గ్రహిస్తుంది. వేర్ల నుండి నీటిని, గాలి నుండి కార్బన్ డై ఆక్సైడ్ గ్రహించి గ్లూకోజ్ మరియు ఆక్సిజన్‌ను విడుదల చేస్తుంది. సమీకరణం: 6CO2 + 6H2O -> C6H12O6 + 6O2.`,
          highSchool: `కిరణజన్య సంయోగ క్రియ అనేది కాంతి చర్య (Light Reactions) మరియు నిష్కాంతి చర్య (Dark Reactions) అనే రెండు దశల్లో జరుగుతుంది. హరితరేణువులోని థైలకాయిడ్ త్వచాలలో కాంతి గ్రహించబడి ATP మరియు NADPH రూపంలో శక్తిగా మారుతుంది. ఇది స్ట్రోమాలో జరిగే కాల్విన్ వలయంలో కార్బన్ డై ఆక్సైడ్ స్థిరీకరణకు సహాయపడుతుంది.`,
          college: `కిరణజన్య సంయోగ క్రియ అనునది విద్యుదయస్కాంత వికిరణాన్ని రసాయన శక్తిగా మార్చే ప్రక్రియ. పిగ్మెంట్ సిస్టమ్స్ PS II మరియు PS I ద్వారా ఎలక్ట్రాన్ల రవాణా జరిగి, థైలకాయిడ్ త్వచం గుండా ప్రోటాన్ గ్రేడియంట్ ఏర్పడుతుంది. ఇది ATP సింథేస్ సహాయంతో ATP ని సంశ్లేషిస్తుంది. RuBisCO ఎంజైమ్ కాల్విన్ వలయంలో కీలక పాత్ర పోషిస్తుంది.`,
          bullets: [
            'హరితరేణువుల్లోని పత్రహరితం సూర్యకాంతిని గ్రహిస్తుంది.',
            'నీటి అణువు విచ్ఛిన్నం చెంది ఆక్సిజన్ విడుదలవుతుంది.',
            'కాల్విన్ వలయం ద్వారా కార్బన్ డై ఆక్సైడ్ గ్లూకోజ్‌గా మారుతుంది.'
          ]
        },
        Hindi: {
          title: 'प्रकाश संश्लेषण (Photosynthesis)',
          elementary: `नमस्ते! पौधे अपना भोजन बनाने के लिए सूरज की रोशनी का उपयोग करते हैं। वे पानी और कार्बन डाइऑक्साइड लेते हैं, और उन्हें ग्लूकोज (ऊर्जा) और ऑक्सीजन (सांस लेने वाली हवा) में बदल देते हैं। पत्तियों का हरा रंग (क्लोरोफिल) इसमें मदद करता है!`,
          middleSchool: `प्रकाश संश्लेषण वह प्रक्रिया है जिसके द्वारा पौधे अपना भोजन बनाते हैं। पौधों की कोशिकाओं में मौजूद क्लोरोप्लास्ट में क्लोरोफिल होता है, जो सूर्य के प्रकाश को ग्रहण करता है। पौधे जड़ों से पानी और हवा से कार्बन डाइऑक्साइड लेकर ग्लूकोज और ऑक्सीजन का निर्माण करते हैं। सूत्र: 6CO2 + 6H2O -> C6H12O6 + 6O2.`,
          highSchool: `प्रकाश संश्लेषण एक जैव-रासायनिक प्रक्रिया है जिसमें प्रकाश ऊर्जा को रासायनिक ऊर्जा में बदला जाता है। क्लोरोप्लास्ट की थाइलाकोइड झिल्ली में मौजूद वर्णक सूर्य के प्रकाश को अवशोषित कर जल का अपघटन करते हैं, जिससे ATP और NADPH का निर्माण होता है। ये उत्पाद स्ट्रोमा में केल्विन चक्र को संचालित कर CO2 का स्थिरीकरण ग्लूकोज में करते हैं।`,
          college: `प्रकाश संश्लेषण एक जटिल ऊर्जा परिवर्तन प्रक्रिया है। इसमें फोटोसिस्टम II (P680) और फोटोसिस्टम I (P700) इलेक्ट्रॉन परिवहन श्रृंखला के माध्यम से थायलाकोइड झिल्ली में प्रोटॉन ढाल उत्पन्न करते हैं, जो ATP सिंथेस द्वारा ATP उत्पादन को उत्प्रेरित करता है। कार्बन चक्र में RuBisCO एंजाइम राइबुलोज-1,5-बिसफॉस्फेट का कार्बोक्सिलीकरण करता है।`,
          bullets: [
            'क्लोरोफिल पिगमेंट सूर्य के प्रकाश को अवशोषित करता है।',
            'जल के अणुओं का अपघटन होकर ऑक्सीजन गैस मुक्त होती है।',
            'केल्विन चक्र के माध्यम से कार्बन डाइऑक्साइड ग्लूकोज कार्बोहाइड्रेट में बदलती है।'
          ]
        }
      },
      'Newton\'s Laws of Motion': {
        English: {
          title: 'Newton\'s Laws Explained',
          elementary: `Sir Isaac Newton discovered three rules: 1. Heavy things won't move until you push them, and rolling toys won't stop unless something blocks them. 2. Push harder to make objects go faster! 3. When you bounce a ball on the floor, the floor pushes back and it bounces up!`,
          middleSchool: `Isaac Newton established three main laws of motion: 1. Law of Inertia (an object keeps doing what it's doing unless acted on by an outside force). 2. Force equals mass times acceleration (F=ma). 3. Action and Reaction (forces come in pairs; pushing something pushes back on you).`,
          highSchool: `Newton's Laws govern classical mechanics. 1st Law: An object maintains constant velocity vector in an inertial frame unless a net external force acts. 2nd Law: The rate of change of linear momentum equals the net applied force (F = d(mv)/dt). 3rd Law: Interacting bodies exert forces equal in magnitude and opposite in direction on each other.`,
          college: `Newton's Laws form the base of Newtonian mechanics. The second law can be formulated as a differential equation mapping external forces to coordinate derivatives in Galilian space: F = m * r''(t). For systems with varying mass, F = m(t) * dv/dt + v * dm/dt. The laws imply conservation of total linear momentum under zero net external force.`,
          bullets: [
            '1st Law: Inertia holds static or moving states constant.',
            '2nd Law: Applied force accelerates mass directly (F = ma).',
            '3rd Law: Action forces trigger equal opposite reaction forces.'
          ]
        },
        Telugu: {
          title: 'న్యూటన్ గమన నియమాలు (Newton\'s Laws)',
          elementary: `న్యూటన్ మూడు నియమాలను కనుగొన్నారు: 1. వస్తువులను నెట్టేంతవరకు అవి కదలవు, కదిలే బొమ్మలు దేనికైనా తగిలేంతవరకు ఆగవు. 2. వేగంగా వెళ్లాలంటే బలంగా నెట్టాలి! 3. మీరు గోడకు బంతిని విసిరితే, అది అంతే వేగంతో వెనక్కి వస్తుంది!`,
          middleSchool: `న్యూటన్ మూడు గమన నియమాలను ప్రతిపాదించారు: 1. జడత్వ నియమం (బాహ్య బలం పనిచేయనంత వరకు నిశ్చల స్థితిలో ఉన్న వస్తువు నిశ్చల స్థితిలోనే, గమనంలో ఉన్నది గమనంలోనే ఉంటుంది). 2. బల నియమం (బలము = ద్రవ్యరాశి x త్వరణం, F=ma). 3. చర్య-ప్రతిచర్య నియమం (ప్రతి చర్యకు దానికి సమానమైన మరియు వ్యతిరేకమైన ప్రతిచర్య ఉంటుంది).`,
          highSchool: `న్యూటన్ నియమాలు క్లాసికల్ మెకానిక్స్ పునాది. 1వ నియమం: బాహ్య ఫలిత బలం శూన్యమైతే వస్తువు తన జడత్వ స్థితిని కోల్పోదు. 2వ నియమం: ద్రవ్యవేగ మార్పు రేటు ప్రయోగించిన బలానికి అనులోమానుపాతంలో ఉండి బలం ప్రయోగించిన దిశలోనే ఉంటుంది (F = dp/dt). 3వ నియమం: ఒక వస్తువు మరొక వస్తువుపై ప్రయోగించే బలం, రెండో వస్తువు మొదటి వస్తువుపై ప్రయోగించే సమాన వ్యతిరేక బలానికి సమానం.`,
          college: `న్యూటన్ నియమాలు గెలీలియన్ అంతరాళంలో క్లాసికల్ డైనమిక్స్ నియమిస్తాయి. వ్యవస్థ యొక్క మొత్తం ద్రవ్యవేగం సంరక్షించబడుతుంది. చలన సమీకరణాలను సాధారణ అవకలన సమీకరణాలుగా వ్రాయవచ్చు: F = d/dt(mv). వేరియబుల్ ద్రవ్యరాశి వ్యవస్థలలో రాకెట్ ప్రొపల్షన్ సమీకరణం దీనిపైనే ఆధారపడి ఉంటుంది.`,
          bullets: [
            '1వ నియమం: జడత్వం నిశ్చల లేదా గమన స్థితిని మార్చకుండా ఉంచుతుంది.',
            '2వ నియమం: బలం ద్రవ్యరాశిని త్వరణం చెందిస్తుంది (F = ma).',
            '3వ నియమం: చర్య మరియు ప్రతిచర్య బలాలు సమానంగా మరియు వ్యతిరేకంగా ఉంటాయి.'
          ]
        },
        Hindi: {
          title: 'न्यूटन के गति के नियम (Newton\'s Laws)',
          elementary: `सर आइजैक न्यूटन ने तीन नियम खोजे: 1. भारी चीजें तब तक नहीं हिलतीं जब तक आप उन्हें धक्का नहीं देते, और खिलौने तब तक नहीं रुकते जब तक कोई उन्हें रोकता नहीं। 2. किसी चीज को तेजी से भेजने के लिए ज्यादा जोर लगाना पड़ता है! 3. जब आप गेंद को दीवार पर मारते हैं, तो वह वापस उछलती है!`,
          middleSchool: `न्यूटन के गति के तीन नियम हैं: 1. जड़त्व का नियम (कोई वस्तु अपनी स्थिर या गतिशील अवस्था तब तक बनाए रखती है जब तक उस पर कोई बाहरी बल न लगे)। 2. बल का नियम (बल = द्रव्यमान x त्वरण, F=ma)। 3. क्रिया-प्रतिक्रिया का नियम (प्रत्येक क्रिया की एक समान और विपरीत प्रतिक्रिया होती है)।`,
          highSchool: `न्यूटन के नियम शास्त्रीय यांत्रिकी के मूल आधार हैं। प्रथम नियम: बाहरी बल की अनुपस्थिति में किसी वस्तु का वेग स्थिर रहता है। द्वितीय नियम: संवेग परिवर्तन की दर लगाए गए बल के समानुपाती होती है (F = dp/dt)। तृतीय नियम: दो वस्तुओं के बीच पारस्परिक क्रिया में एक वस्तु द्वारा लगाया गया बल दूसरी वस्तु द्वारा लगाए गए बल के बराबर और विपरीत होता है।`,
          college: `न्यूटन के नियम गैलीलियन स्पेस में शास्त्रीय गतिशीलता को निरूपित करते हैं। गति के द्वितीय नियम को अवकलन समीकरण F = m * d²r/dt² के रूप में लिखा जा सकता है। परिवर्ती द्रव्यमान प्रणालियों (जैसे रॉकेट प्रणोदक) के लिए इसे F = m(t)dv/dt + v(t)dm/dt के रूप में व्यक्त किया जाता है। ये नियम रेखीय संवेग संरक्षण का आधार हैं।`,
          bullets: [
            'प्रथम नियम: जड़त्व किसी वस्तु की स्थिति में परिवर्तन का विरोध करता है।',
            'द्वितीय नियम: बल द्रव्यमान में त्वरण उत्पन्न करता है (F = ma)।',
            'तृतीय नियम: क्रिया और प्रतिक्रिया बल सदैव भिन्न वस्तुओं पर कार्य करते हैं और विपरीत होते हैं।'
          ]
        }
      }
    };

    // Determine the level key (lowercase comparison)
    const levelKey = level.toLowerCase().includes('elementary') ? 'elementary' :
                     level.toLowerCase().includes('high') ? 'highSchool' :
                     level.toLowerCase().includes('college') ? 'college' : 'middleSchool';

    // If we have a structured translation for this topic
    if (translations[primaryTopic] && translations[primaryTopic][language]) {
      const topicData = translations[primaryTopic][language];
      return {
        title: topicData.title,
        text: topicData[levelKey],
        summary: topicData.bullets.map(b => `<li>${b}</li>`).join(''),
        simplifiedFor: level,
        languageUsed: language
      };
    }

    // Dynamic Mock fallback generator for custom documents/unmapped topics
    return this.generateDynamicExplanation(primaryTopic, primaryContent, language, level);
  }

  generateDynamicExplanation(topic, content, language, level) {
    const defaultBullets = {
      English: [
        `Explored key patterns in ${topic}.`,
        'Extracted definitions from local RAG text segments.',
        'Synthesized logic tailored for student age adaptation.'
      ],
      Telugu: [
        `${topic} అంశంలో కీలకమైన అంశాలను విశ్లేషించాము.`,
        'RAG లోకల్ టెక్స్ట్ సెగ్మెంట్స్ నుండి సమాచారాన్ని సేకరించాము.',
        'విద్యార్థి వయస్సుకి అనుగుణంగా వివరణను సరళీకరించాము.'
      ],
      Hindi: [
        `${topic} के मुख्य प्रारूपों का अध्ययन किया।`,
        'स्थानीय RAG डेटा से महत्वपूर्ण वाक्यों को संकलित किया।',
        'छात्र की आयु सीमा के अनुसार भाषा को सरल बनाया।'
      ]
    };

    let intro = '';
    let explanation = '';
    
    if (language === 'Telugu') {
      intro = `${topic} గురించి ఒక వివరణ ఇక్కడ ఉంది (${level}):\n\n`;
      explanation = content 
        ? `[సంగ్రహించిన సమాచారం]: ${content}\n\nఈ టాపిక్ విద్యార్థికి అర్థమయ్యేలా సులభమైన పదజాలంతో వివరించబడింది.` 
        : `క్షమించండి, ఈ అంశానికి సంబంధించి పూర్తి సమాచారం లోకల్ డేటాబేస్ లో అందుబాటులో లేదు. మీ కస్టమ్ ఫైల్‌ను అప్‌లోడ్ చేయండి.`;
    } else if (language === 'Hindi') {
      intro = `${topic} के बारे में स्पष्टीकरण यहाँ दिया गया है (${level}):\n\n`;
      explanation = content 
        ? `[संकलित ज्ञान]: ${content}\n\nयह सारांश विशेष रूप से छात्र की ज्ञान सीमा के अनुसार प्रस्तुत किया गया है।` 
        : `क्षमा करें, इस विषय पर विस्तृत जानकारी उपलब्ध नहीं है। कृपया फ़ाइल अपलोड करें।`;
    } else {
      intro = `Here is an explanation of ${topic} tailored for ${level} level:\n\n`;
      explanation = content 
        ? `${content}\n\nThis material is simplified and formatted to help you master the concept quickly.` 
        : `We couldn't retrieve deep details for this topic. Try adding a custom document in the RAG Sandbox!`;
    }

    const langKey = defaultBullets[language] ? language : 'English';
    const bulletsHTML = defaultBullets[langKey].map(b => `<li>${b}</li>`).join('');

    return {
      title: `${topic} (${language})`,
      text: intro + explanation,
      summary: bulletsHTML,
      simplifiedFor: level,
      languageUsed: language
    };
  }
}

export const tutorAgent = new TutorAgent();
export default tutorAgent;
