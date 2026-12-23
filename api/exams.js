// Permanent exam pages: /exam/rrb-group-d, /te/exam/rrb-group-d, /hi/exam/rrb-group-d and the list at /exams.
// One page for each big exam that students search all year, with five parts: Notification, Admit Card, Result,
// Syllabus and Cut Off. Every fact here comes from the exam body's own website or notice (see "official" for each exam).
// Where the official site has nothing yet, the page says "not announced yet". Never write a guessed date here.
// Posts already on the site are added to each part by themselves, by the words in their titles (see "match").
// Update the facts by hand when the exam body publishes something new, and change CHECKED to that day.

export const CHECKED = { en: '23 December 2026', te: '23 డిసెంబర్ 2026', hi: '23 दिसंबर 2026' };

export const EXAM_PARTS = [
  ['notification', { en: 'Notification', te: 'నోటిఫికేషన్', hi: 'अधिसूचना' }],
  ['admit-card', { en: 'Admit Card', te: 'హాల్ టికెట్', hi: 'एडमिट कार्ड' }],
  ['result', { en: 'Result', te: 'ఫలితం', hi: 'रिज़ल्ट' }],
  ['syllabus', { en: 'Syllabus', te: 'సిలబస్', hi: 'सिलेबस' }],
  ['cut-off', { en: 'Cut Off', te: 'కటాఫ్', hi: 'कट ऑफ' }],
];

const L = {
  en: { now: 'Where it stands now', checked: 'Checked on', from: 'from the official website.', official: 'Official links', posts: 'Posts on JobGuruWorld', none: 'No post on this yet. We add it here on the day it is released.', all: 'All exam pages', note: 'JobGuruWorld is not a government website. Always confirm dates and rules in the official notice before you apply.', lang: 'Read in', exams: 'Big exams', hub: 'Big Government Exams: Notification, Admit Card, Result, Syllabus and Cut Off', hubIntro: 'One page for each big exam that lakhs of students write, kept up to date from the official websites: notification, admit card, result, syllabus and cut off in one place.' },
  te: { now: 'ఇప్పుడు ఎక్కడ ఉంది', checked: 'అధికారిక వెబ్‌సైట్‌లో చూసిన తేదీ:', from: '', official: 'అధికారిక లింకులు', posts: 'JobGuruWorld లో పోస్టులు', none: 'దీనిపై ఇంకా పోస్టు లేదు. విడుదలైన రోజే ఇక్కడ చేర్చుతాం.', all: 'అన్ని పరీక్షల పేజీలు', note: 'JobGuruWorld ప్రభుత్వ వెబ్‌సైట్ కాదు. దరఖాస్తు చేసే ముందు తేదీలు, నిబంధనలు అధికారిక నోటిఫికేషన్‌లో తప్పకుండా సరిచూసుకోండి.', lang: 'ఈ భాషలో చదవండి', exams: 'పెద్ద పరీక్షలు', hub: 'పెద్ద ప్రభుత్వ పరీక్షలు: నోటిఫికేషన్, హాల్ టికెట్, ఫలితం, సిలబస్, కటాఫ్', hubIntro: 'లక్షల మంది రాసే ప్రతి పెద్ద పరీక్షకు ఒక పేజీ. అధికారిక వెబ్‌సైట్ల నుంచి తాజాగా ఉంచుతాం.' },
  hi: { now: 'अभी की स्थिति', checked: 'आधिकारिक वेबसाइट पर जाँच की तारीख:', from: '', official: 'आधिकारिक लिंक', posts: 'JobGuruWorld पर पोस्ट', none: 'इस पर अभी कोई पोस्ट नहीं है। जारी होने के दिन ही यहाँ जोड़ देंगे।', all: 'सभी परीक्षा पेज', note: 'JobGuruWorld सरकारी वेबसाइट नहीं है। आवेदन से पहले तारीखें और नियम आधिकारिक अधिसूचना में ज़रूर जाँच लें।', lang: 'इस भाषा में पढ़ें', exams: 'बड़ी परीक्षाएँ', hub: 'बड़ी सरकारी परीक्षाएँ: अधिसूचना, एडमिट कार्ड, रिज़ल्ट, सिलेबस और कट ऑफ', hubIntro: 'लाखों छात्रों वाली हर बड़ी परीक्षा का एक पेज, आधिकारिक वेबसाइटों से अपडेट।' },
};

export const EXAMS = {
  'rrb-group-d': {
    match: /\bgroup[\s-]*d\b|\b(RRB|railway)\b[^:]*\blevel[\s-]*(1|i)\b|\bCEN\s*0?9\/2025\b/i,
    official: [
      ['https://www.rrbcdg.gov.in/uploads/2025/09-LVL1/092025-CEN.pdf', { en: 'CEN No. 09/2025 notice (PDF, Railway Recruitment Board)', te: 'CEN నం. 09/2025 నోటిఫికేషన్ (PDF)', hi: 'CEN संख्या 09/2025 अधिसूचना (PDF)' }],
      ['https://www.rrbcdg.gov.in/2025-09-level1.php', { en: 'CEN 09/2025 notices and corrigenda (RRB Chandigarh)', te: 'CEN 09/2025 నోటీసులు, సవరణలు (RRB చండీగఢ్)', hi: 'CEN 09/2025 नोटिस और शुद्धिपत्र (RRB चंडीगढ़)' }],
    ],
    en: {
      name: 'RRB Group D', title: 'RRB Group D 2026: Notification, Admit Card, Result, Syllabus, Cut Off',
      h1: 'RRB Group D 2026: Notification, Admit Card, Result, Syllabus and Cut Off',
      desc: 'Railway Recruitment Board (RRB) Group D (Level 1) CEN 09/2025: 22,195 posts, age, fee, Computer Based Test pattern, Physical Efficiency Test and minimum marks, from the official notice.',
      intro: 'Railway Recruitment Board (RRB) Group D means Pay Level 1 posts in Indian Railways, such as Track Maintainer and Assistant posts. The latest recruitment is Centralised Employment Notice (CEN) No. 09/2025.',
      now: 'Applications for CEN 09/2025 are closed. For its exam dates and results, check your regional Railway Recruitment Board website. The next Group D notification is not announced yet.',
      notification: [
        '<strong>Latest notice:</strong> CEN No. 09/2025 for Pay Level 1 posts, released on 31 January 2026.',
        '<strong>Posts:</strong> 22,195 in the notice. The Railways changed the vacancies by corrigenda on 7 and 16 February 2026, so see the latest corrigendum for the final number.',
        '<strong>Applications:</strong> opened on 31 January 2026 and are now closed. A corrigendum on 2 March 2026 revised the dates.',
        '<strong>Age:</strong> 18 to 33 years as on 1 January 2026. Upper age relaxation: Other Backward Classes (Non-Creamy Layer) 3 years, Scheduled Caste and Scheduled Tribe 5 years, Persons with Benchmark Disabilities 10 to 15 years.',
        '<strong>Pay:</strong> Level 1 of the 7th Central Pay Commission pay matrix, starting pay ₹18,000 a month.',
        '<strong>Fee:</strong> ₹500 for general candidates (₹400 comes back after you write the Computer Based Test). ₹250 for Scheduled Caste, Scheduled Tribe, Ex-Servicemen, Persons with Benchmark Disabilities, women, transgender, minority and Economically Backward Class candidates (fully refunded after the test).',
        '<strong>Next notification:</strong> not announced yet.',
      ],
      'admit-card': [
        'The Railway Recruitment Boards first give an exam city slip and then the admit card (e-call letter) on their official websites.',
        'Exam dates and admit card for CEN 09/2025: check your regional Railway Recruitment Board website. We add the link here as soon as we confirm it.',
      ],
      result: [
        '<strong>Stages:</strong> Computer Based Test, then Physical Efficiency Test (qualifying only), then Document Verification, then Medical Examination.',
        'For the Physical Efficiency Test, the Railways call 3 times the number of vacancies. For Document Verification, they call as many candidates as there are vacancies.',
        'Results of CEN 09/2025: check your regional Railway Recruitment Board website. We add them here once we confirm them.',
      ],
      syllabus: [
        '<strong>Computer Based Test:</strong> 100 questions, 1 mark each, 90 minutes (120 minutes for candidates allowed a scribe).',
        '<strong>Subjects:</strong> General Science 25 questions, Mathematics 25, General Intelligence and Reasoning 30, General Awareness and Current Affairs 20.',
        '<strong>Negative marking:</strong> one third of a mark is cut for each wrong answer.',
        '<strong>Physical Efficiency Test, men:</strong> carry 35 kg for 100 metres within 2 minutes in one chance, then run 1,000 metres in 4 minutes 15 seconds.',
        '<strong>Physical Efficiency Test, women:</strong> carry 20 kg for 100 metres within 2 minutes in one chance, then run 1,000 metres in 5 minutes 40 seconds.',
      ],
      'cut-off': [
        '<strong>Minimum marks to be considered:</strong> Unreserved 40%, Economically Weaker Sections 40%, Other Backward Classes (Non-Creamy Layer) 30%, Scheduled Caste 30%, Scheduled Tribe 30%. Persons with Benchmark Disabilities may get 2 marks relaxation.',
        'The cut-off marks for the next stage are given by each Railway Recruitment Board with its result. We add the CEN 09/2025 cut-off here once we confirm it.',
      ],
    },
    te: {
      name: 'RRB గ్రూప్ D', title: 'RRB గ్రూప్ D 2026: నోటిఫికేషన్, హాల్ టికెట్, ఫలితం, సిలబస్, కటాఫ్',
      h1: 'RRB గ్రూప్ D 2026: నోటిఫికేషన్, హాల్ టికెట్, ఫలితం, సిలబస్, కటాఫ్',
      desc: 'రైల్వే రిక్రూట్‌మెంట్ బోర్డు (RRB) గ్రూప్ D (లెవెల్ 1) CEN 09/2025: 22,195 పోస్టులు, వయసు, ఫీజు, కంప్యూటర్ ఆధారిత పరీక్ష విధానం, శారీరక సామర్థ్య పరీక్ష, కనీస మార్కులు.',
      intro: 'రైల్వే రిక్రూట్‌మెంట్ బోర్డు (RRB) గ్రూప్ D అంటే భారతీయ రైల్వేలో పే లెవెల్ 1 పోస్టులు (ట్రాక్ మెయింటైనర్, అసిస్టెంట్ వంటివి). తాజా భర్తీ కేంద్రీకృత ఉద్యోగ ప్రకటన (CEN) నం. 09/2025.',
      now: 'CEN 09/2025 దరఖాస్తులు ముగిశాయి. పరీక్ష తేదీలు, ఫలితాల కోసం మీ ప్రాంతీయ రైల్వే రిక్రూట్‌మెంట్ బోర్డు వెబ్‌సైట్ చూడండి. తదుపరి గ్రూప్ D నోటిఫికేషన్ ఇంకా ప్రకటించలేదు.',
      notification: [
        '<strong>తాజా నోటిఫికేషన్:</strong> పే లెవెల్ 1 పోస్టుల కోసం CEN నం. 09/2025, 31 జనవరి 2026న విడుదల.',
        '<strong>పోస్టులు:</strong> నోటిఫికేషన్‌లో 22,195. 7, 16 ఫిబ్రవరి 2026 సవరణల్లో ఖాళీలు మార్చారు, కాబట్టి తుది సంఖ్య కోసం తాజా సవరణ చూడండి.',
        '<strong>దరఖాస్తులు:</strong> 31 జనవరి 2026న మొదలై ఇప్పుడు ముగిశాయి. 2 మార్చి 2026 సవరణలో తేదీలు మార్చారు.',
        '<strong>వయసు:</strong> 1 జనవరి 2026 నాటికి 18 నుంచి 33 ఏళ్లు. గరిష్ఠ వయసు సడలింపు: ఇతర వెనుకబడిన తరగతులు (నాన్ క్రీమీ లేయర్) 3 ఏళ్లు, ఎస్సీ, ఎస్టీ 5 ఏళ్లు, దివ్యాంగులు 10 నుంచి 15 ఏళ్లు.',
        '<strong>జీతం:</strong> 7వ కేంద్ర వేతన సంఘం పే మ్యాట్రిక్స్ లెవెల్ 1, ప్రారంభ జీతం నెలకు ₹18,000.',
        '<strong>ఫీజు:</strong> జనరల్ అభ్యర్థులకు ₹500 (కంప్యూటర్ ఆధారిత పరీక్ష రాసిన తర్వాత ₹400 తిరిగి వస్తుంది). ఎస్సీ, ఎస్టీ, మాజీ సైనికులు, దివ్యాంగులు, మహిళలు, ట్రాన్స్‌జెండర్, మైనారిటీ, ఆర్థికంగా వెనుకబడిన తరగతి అభ్యర్థులకు ₹250 (పరీక్ష తర్వాత పూర్తిగా తిరిగి వస్తుంది).',
        '<strong>తదుపరి నోటిఫికేషన్:</strong> ఇంకా ప్రకటించలేదు.',
      ],
      'admit-card': [
        'రైల్వే రిక్రూట్‌మెంట్ బోర్డులు ముందుగా పరీక్ష కేంద్రం నగర సమాచారం (సిటీ స్లిప్), తర్వాత హాల్ టికెట్ (ఈ-కాల్ లెటర్) అధికారిక వెబ్‌సైట్లలో ఇస్తాయి.',
        'CEN 09/2025 పరీక్ష తేదీలు, హాల్ టికెట్: మీ ప్రాంతీయ రైల్వే రిక్రూట్‌మెంట్ బోర్డు వెబ్‌సైట్ చూడండి. మేము నిర్ధారించిన వెంటనే లింక్ ఇక్కడ చేర్చుతాం.',
      ],
      result: [
        '<strong>దశలు:</strong> కంప్యూటర్ ఆధారిత పరీక్ష, తర్వాత శారీరక సామర్థ్య పరీక్ష (అర్హత మాత్రమే), తర్వాత ధ్రువపత్రాల పరిశీలన, తర్వాత వైద్య పరీక్ష.',
        'శారీరక సామర్థ్య పరీక్షకు ఖాళీలకు 3 రెట్లు మందిని పిలుస్తారు. ధ్రువపత్రాల పరిశీలనకు ఖాళీలు ఎన్ని ఉన్నాయో అంత మందిని పిలుస్తారు.',
        'CEN 09/2025 ఫలితాలు: మీ ప్రాంతీయ రైల్వే రిక్రూట్‌మెంట్ బోర్డు వెబ్‌సైట్ చూడండి. మేము నిర్ధారించిన తర్వాత ఇక్కడ చేర్చుతాం.',
      ],
      syllabus: [
        '<strong>కంప్యూటర్ ఆధారిత పరీక్ష:</strong> 100 ప్రశ్నలు, ఒక్కో ప్రశ్నకు 1 మార్కు, 90 నిమిషాలు (స్క్రైబ్ అనుమతి ఉన్నవారికి 120 నిమిషాలు).',
        '<strong>సబ్జెక్టులు:</strong> జనరల్ సైన్స్ 25 ప్రశ్నలు, గణితం 25, జనరల్ ఇంటెలిజెన్స్ అండ్ రీజనింగ్ 30, జనరల్ అవేర్‌నెస్, కరెంట్ అఫైర్స్ 20.',
        '<strong>నెగెటివ్ మార్కులు:</strong> ప్రతి తప్పు సమాధానానికి మూడో వంతు మార్కు కోత.',
        '<strong>శారీరక సామర్థ్య పరీక్ష, పురుషులు:</strong> 35 కిలోల బరువు 100 మీటర్లు 2 నిమిషాల్లో ఒకే ప్రయత్నంలో మోయాలి, తర్వాత 1,000 మీటర్లు 4 నిమిషాల 15 సెకన్లలో పరుగెత్తాలి.',
        '<strong>శారీరక సామర్థ్య పరీక్ష, మహిళలు:</strong> 20 కిలోల బరువు 100 మీటర్లు 2 నిమిషాల్లో ఒకే ప్రయత్నంలో మోయాలి, తర్వాత 1,000 మీటర్లు 5 నిమిషాల 40 సెకన్లలో పరుగెత్తాలి.',
      ],
      'cut-off': [
        '<strong>పరిగణనకు కనీస మార్కులు:</strong> అన్‌రిజర్వ్‌డ్ 40%, ఆర్థికంగా బలహీన వర్గాలు 40%, ఇతర వెనుకబడిన తరగతులు (నాన్ క్రీమీ లేయర్) 30%, ఎస్సీ 30%, ఎస్టీ 30%. దివ్యాంగులకు 2 మార్కుల సడలింపు ఉండవచ్చు.',
        'తదుపరి దశకు కటాఫ్ మార్కులను ప్రతి రైల్వే రిక్రూట్‌మెంట్ బోర్డు ఫలితంతో పాటు ఇస్తుంది. CEN 09/2025 కటాఫ్ నిర్ధారించిన తర్వాత ఇక్కడ చేర్చుతాం.',
      ],
    },
    hi: {
      name: 'RRB ग्रुप D', title: 'RRB ग्रुप D 2026: अधिसूचना, एडमिट कार्ड, रिज़ल्ट, सिलेबस, कट ऑफ',
      h1: 'RRB ग्रुप D 2026: अधिसूचना, एडमिट कार्ड, रिज़ल्ट, सिलेबस और कट ऑफ',
      desc: 'रेलवे भर्ती बोर्ड (RRB) ग्रुप D (लेवल 1) CEN 09/2025: 22,195 पद, आयु, शुल्क, कंप्यूटर आधारित परीक्षा का पैटर्न, शारीरिक दक्षता परीक्षा और न्यूनतम अंक, आधिकारिक अधिसूचना से।',
      intro: 'रेलवे भर्ती बोर्ड (RRB) ग्रुप D का मतलब है भारतीय रेलवे में पे लेवल 1 के पद, जैसे ट्रैक मेंटेनर और असिस्टेंट। ताज़ा भर्ती केंद्रीकृत रोज़गार सूचना (CEN) संख्या 09/2025 है।',
      now: 'CEN 09/2025 के आवेदन बंद हो चुके हैं। परीक्षा की तारीखें और रिज़ल्ट अपने क्षेत्रीय रेलवे भर्ती बोर्ड की वेबसाइट पर देखें। अगली ग्रुप D अधिसूचना अभी घोषित नहीं हुई है।',
      notification: [
        '<strong>ताज़ा अधिसूचना:</strong> पे लेवल 1 पदों के लिए CEN संख्या 09/2025, 31 जनवरी 2026 को जारी।',
        '<strong>पद:</strong> अधिसूचना में 22,195। रेलवे ने 7 और 16 फरवरी 2026 के शुद्धिपत्रों में रिक्तियाँ बदलीं, इसलिए अंतिम संख्या के लिए ताज़ा शुद्धिपत्र देखें।',
        '<strong>आवेदन:</strong> 31 जनवरी 2026 को शुरू हुए और अब बंद हैं। 2 मार्च 2026 के शुद्धिपत्र में तारीखें बदली गईं।',
        '<strong>आयु:</strong> 1 जनवरी 2026 को 18 से 33 वर्ष। ऊपरी आयु में छूट: अन्य पिछड़ा वर्ग (नॉन क्रीमी लेयर) 3 वर्ष, अनुसूचित जाति और अनुसूचित जनजाति 5 वर्ष, दिव्यांगजन 10 से 15 वर्ष।',
        '<strong>वेतन:</strong> 7वें केंद्रीय वेतन आयोग के पे मैट्रिक्स का लेवल 1, शुरुआती वेतन ₹18,000 प्रति माह।',
        '<strong>शुल्क:</strong> सामान्य उम्मीदवारों के लिए ₹500 (कंप्यूटर आधारित परीक्षा देने के बाद ₹400 वापस)। अनुसूचित जाति, अनुसूचित जनजाति, पूर्व सैनिक, दिव्यांगजन, महिला, ट्रांसजेंडर, अल्पसंख्यक और आर्थिक रूप से पिछड़ा वर्ग के लिए ₹250 (परीक्षा के बाद पूरा वापस)।',
        '<strong>अगली अधिसूचना:</strong> अभी घोषित नहीं हुई है।',
      ],
      'admit-card': [
        'रेलवे भर्ती बोर्ड पहले परीक्षा शहर की सूचना (सिटी स्लिप) और फिर एडमिट कार्ड (ई-कॉल लेटर) अपनी आधिकारिक वेबसाइटों पर देते हैं।',
        'CEN 09/2025 की परीक्षा तारीखें और एडमिट कार्ड: अपने क्षेत्रीय रेलवे भर्ती बोर्ड की वेबसाइट देखें। पुष्टि होते ही हम लिंक यहाँ जोड़ देंगे।',
      ],
      result: [
        '<strong>चरण:</strong> कंप्यूटर आधारित परीक्षा, फिर शारीरिक दक्षता परीक्षा (केवल क्वालीफाइंग), फिर दस्तावेज़ सत्यापन, फिर मेडिकल परीक्षा।',
        'शारीरिक दक्षता परीक्षा के लिए रिक्तियों के 3 गुना उम्मीदवार बुलाए जाते हैं। दस्तावेज़ सत्यापन के लिए जितनी रिक्तियाँ, उतने उम्मीदवार।',
        'CEN 09/2025 का रिज़ल्ट: अपने क्षेत्रीय रेलवे भर्ती बोर्ड की वेबसाइट देखें। पुष्टि के बाद हम यहाँ जोड़ देंगे।',
      ],
      syllabus: [
        '<strong>कंप्यूटर आधारित परीक्षा:</strong> 100 प्रश्न, हर प्रश्न 1 अंक, 90 मिनट (लेखक/स्क्राइब की अनुमति वालों के लिए 120 मिनट)।',
        '<strong>विषय:</strong> सामान्य विज्ञान 25 प्रश्न, गणित 25, सामान्य बुद्धिमत्ता और तर्कशक्ति 30, सामान्य जागरूकता और करंट अफेयर्स 20।',
        '<strong>नेगेटिव मार्किंग:</strong> हर गलत उत्तर पर एक तिहाई अंक कटता है।',
        '<strong>शारीरिक दक्षता परीक्षा, पुरुष:</strong> 35 किलो वज़न 100 मीटर तक 2 मिनट में एक ही बार में उठाकर ले जाना, फिर 1,000 मीटर 4 मिनट 15 सेकंड में दौड़ना।',
        '<strong>शारीरिक दक्षता परीक्षा, महिला:</strong> 20 किलो वज़न 100 मीटर तक 2 मिनट में एक ही बार में उठाकर ले जाना, फिर 1,000 मीटर 5 मिनट 40 सेकंड में दौड़ना।',
      ],
      'cut-off': [
        '<strong>विचार के लिए न्यूनतम अंक:</strong> अनारक्षित 40%, आर्थिक रूप से कमज़ोर वर्ग 40%, अन्य पिछड़ा वर्ग (नॉन क्रीमी लेयर) 30%, अनुसूचित जाति 30%, अनुसूचित जनजाति 30%। दिव्यांगजन को 2 अंक की छूट मिल सकती है।',
        'अगले चरण के कट ऑफ अंक हर रेलवे भर्ती बोर्ड अपने रिज़ल्ट के साथ देता है। CEN 09/2025 का कट ऑफ पुष्टि के बाद यहाँ जोड़ देंगे।',
      ],
    },
  },

  'ssc-gd-constable': {
    match: /\bSSC\b[^:]*\bGD\b|\bGD\s+constable\b|constable\s*\(\s*GD\s*\)|constable\s*\(?\s*general\s+duty/i,
    official: [
      ['https://ssc.gov.in/', { en: 'Staff Selection Commission official website', te: 'స్టాఫ్ సెలక్షన్ కమిషన్ అధికారిక వెబ్‌సైట్', hi: 'कर्मचारी चयन आयोग की आधिकारिक वेबसाइट' }],
    ],
    pending: true,
    en: {
      name: 'SSC GD Constable', title: 'SSC GD Constable 2026: Notification, Admit Card, Result, Syllabus, Cut Off',
      h1: 'SSC GD Constable 2026: Notification, Admit Card, Result, Syllabus and Cut Off',
      desc: 'Staff Selection Commission (SSC) Constable (General Duty) recruitment in the Central Armed Police Forces: notification, admit card, result, syllabus and cut off in one place, from ssc.gov.in.',
      intro: 'The Staff Selection Commission (SSC) recruits Constables (General Duty) for the Central Armed Police Forces and other forces every year, through a Computer Based Examination followed by physical tests, medical examination and document verification.',
      now: 'We are confirming the latest notices of this exam from the Staff Selection Commission website. Until then, please check ssc.gov.in for dates.',
      notification: ['Notification details: we are confirming them from the official Staff Selection Commission website. We add them here once confirmed.'],
      'admit-card': ['Admit card details: we are confirming them from the official website. We add them here once confirmed.'],
      result: ['Result details: we are confirming them from the official website. We add them here once confirmed.'],
      syllabus: ['Exam pattern and syllabus: we are confirming them from the official notice. We add them here once confirmed.'],
      'cut-off': ['Cut-off marks: we are confirming them from the official result notice. We add them here once confirmed.'],
    },
    te: {
      name: 'SSC GD కానిస్టేబుల్', title: 'SSC GD కానిస్టేబుల్ 2026: నోటిఫికేషన్, హాల్ టికెట్, ఫలితం, సిలబస్, కటాఫ్',
      h1: 'SSC GD కానిస్టేబుల్ 2026: నోటిఫికేషన్, హాల్ టికెట్, ఫలితం, సిలబస్, కటాఫ్',
      desc: 'స్టాఫ్ సెలక్షన్ కమిషన్ (SSC) కేంద్ర సాయుధ పోలీసు బలగాల్లో కానిస్టేబుల్ (జనరల్ డ్యూటీ) భర్తీ: నోటిఫికేషన్, హాల్ టికెట్, ఫలితం, సిలబస్, కటాఫ్ ఒకే చోట.',
      intro: 'స్టాఫ్ సెలక్షన్ కమిషన్ (SSC) ప్రతి సంవత్సరం కేంద్ర సాయుధ పోలీసు బలగాలు, ఇతర బలగాల్లో కానిస్టేబుల్ (జనరల్ డ్యూటీ) పోస్టులు భర్తీ చేస్తుంది. కంప్యూటర్ ఆధారిత పరీక్ష తర్వాత శారీరక పరీక్షలు, వైద్య పరీక్ష, ధ్రువపత్రాల పరిశీలన ఉంటాయి.',
      now: 'ఈ పరీక్ష తాజా నోటీసులను స్టాఫ్ సెలక్షన్ కమిషన్ వెబ్‌సైట్ నుంచి నిర్ధారిస్తున్నాం. అప్పటివరకు తేదీల కోసం ssc.gov.in చూడండి.',
      notification: ['నోటిఫికేషన్ వివరాలు: అధికారిక వెబ్‌సైట్ నుంచి నిర్ధారిస్తున్నాం. నిర్ధారించిన తర్వాత ఇక్కడ చేర్చుతాం.'],
      'admit-card': ['హాల్ టికెట్ వివరాలు: అధికారిక వెబ్‌సైట్ నుంచి నిర్ధారిస్తున్నాం. నిర్ధారించిన తర్వాత ఇక్కడ చేర్చుతాం.'],
      result: ['ఫలితం వివరాలు: అధికారిక వెబ్‌సైట్ నుంచి నిర్ధారిస్తున్నాం. నిర్ధారించిన తర్వాత ఇక్కడ చేర్చుతాం.'],
      syllabus: ['పరీక్ష విధానం, సిలబస్: అధికారిక నోటిఫికేషన్ నుంచి నిర్ధారిస్తున్నాం. నిర్ధారించిన తర్వాత ఇక్కడ చేర్చుతాం.'],
      'cut-off': ['కటాఫ్ మార్కులు: అధికారిక ఫలిత నోటీసు నుంచి నిర్ధారిస్తున్నాం. నిర్ధారించిన తర్వాత ఇక్కడ చేర్చుతాం.'],
    },
    hi: {
      name: 'SSC GD कांस्टेबल', title: 'SSC GD कांस्टेबल 2026: अधिसूचना, एडमिट कार्ड, रिज़ल्ट, सिलेबस, कट ऑफ',
      h1: 'SSC GD कांस्टेबल 2026: अधिसूचना, एडमिट कार्ड, रिज़ल्ट, सिलेबस और कट ऑफ',
      desc: 'कर्मचारी चयन आयोग (SSC) केंद्रीय सशस्त्र पुलिस बलों में कांस्टेबल (जनरल ड्यूटी) भर्ती: अधिसूचना, एडमिट कार्ड, रिज़ल्ट, सिलेबस और कट ऑफ एक जगह।',
      intro: 'कर्मचारी चयन आयोग (SSC) हर साल केंद्रीय सशस्त्र पुलिस बलों और अन्य बलों में कांस्टेबल (जनरल ड्यूटी) की भर्ती करता है। कंप्यूटर आधारित परीक्षा के बाद शारीरिक परीक्षा, मेडिकल परीक्षा और दस्तावेज़ सत्यापन होता है।',
      now: 'इस परीक्षा के ताज़ा नोटिस हम कर्मचारी चयन आयोग की वेबसाइट से जाँच रहे हैं। तब तक तारीखों के लिए ssc.gov.in देखें।',
      notification: ['अधिसूचना का विवरण: आधिकारिक वेबसाइट से जाँच रहे हैं। पुष्टि के बाद यहाँ जोड़ देंगे।'],
      'admit-card': ['एडमिट कार्ड का विवरण: आधिकारिक वेबसाइट से जाँच रहे हैं। पुष्टि के बाद यहाँ जोड़ देंगे।'],
      result: ['रिज़ल्ट का विवरण: आधिकारिक वेबसाइट से जाँच रहे हैं। पुष्टि के बाद यहाँ जोड़ देंगे।'],
      syllabus: ['परीक्षा पैटर्न और सिलेबस: आधिकारिक अधिसूचना से जाँच रहे हैं। पुष्टि के बाद यहाँ जोड़ देंगे।'],
      'cut-off': ['कट ऑफ अंक: आधिकारिक रिज़ल्ट नोटिस से जाँच रहे हैं। पुष्टि के बाद यहाँ जोड़ देंगे।'],
    },
  },

  'ssc-cgl': {
    match: /\bCGL\b|\bCGLE\b|combined\s+graduate\s+level/i,
    official: [
      ['https://ssc.gov.in/', { en: 'Staff Selection Commission official website', te: 'స్టాఫ్ సెలక్షన్ కమిషన్ అధికారిక వెబ్‌సైట్', hi: 'कर्मचारी चयन आयोग की आधिकारिक वेबसाइट' }],
    ],
    pending: true,
    en: {
      name: 'SSC CGL', title: 'SSC CGL 2026: Notification, Admit Card, Result, Syllabus, Cut Off',
      h1: 'SSC CGL 2026: Notification, Admit Card, Result, Syllabus and Cut Off',
      desc: 'Staff Selection Commission (SSC) Combined Graduate Level (CGL) Examination for graduates: notification, admit card, result, syllabus and cut off in one place, from ssc.gov.in.',
      intro: 'The Staff Selection Commission (SSC) Combined Graduate Level (CGL) Examination fills Group B and Group C posts in central government ministries, departments and offices. Graduates can apply.',
      now: 'We are confirming the latest notices of this exam from the Staff Selection Commission website. Until then, please check ssc.gov.in for dates.',
      notification: ['Notification details: we are confirming them from the official Staff Selection Commission website. We add them here once confirmed.'],
      'admit-card': ['Admit card details: we are confirming them from the official website. We add them here once confirmed.'],
      result: ['Result details: we are confirming them from the official website. We add them here once confirmed.'],
      syllabus: ['Exam pattern and syllabus: we are confirming them from the official notice. We add them here once confirmed.'],
      'cut-off': ['Cut-off marks: we are confirming them from the official result notice. We add them here once confirmed.'],
    },
    te: {
      name: 'SSC CGL', title: 'SSC CGL 2026: నోటిఫికేషన్, హాల్ టికెట్, ఫలితం, సిలబస్, కటాఫ్',
      h1: 'SSC CGL 2026: నోటిఫికేషన్, హాల్ టికెట్, ఫలితం, సిలబస్, కటాఫ్',
      desc: 'డిగ్రీ చదివినవారికి స్టాఫ్ సెలక్షన్ కమిషన్ (SSC) కంబైన్డ్ గ్రాడ్యుయేట్ లెవెల్ (CGL) పరీక్ష: నోటిఫికేషన్, హాల్ టికెట్, ఫలితం, సిలబస్, కటాఫ్ ఒకే చోట.',
      intro: 'స్టాఫ్ సెలక్షన్ కమిషన్ (SSC) కంబైన్డ్ గ్రాడ్యుయేట్ లెవెల్ (CGL) పరీక్ష ద్వారా కేంద్ర ప్రభుత్వ మంత్రిత్వ శాఖలు, విభాగాలు, కార్యాలయాల్లో గ్రూప్ B, గ్రూప్ C పోస్టులు భర్తీ చేస్తారు. డిగ్రీ ఉన్నవారు దరఖాస్తు చేయవచ్చు.',
      now: 'ఈ పరీక్ష తాజా నోటీసులను స్టాఫ్ సెలక్షన్ కమిషన్ వెబ్‌సైట్ నుంచి నిర్ధారిస్తున్నాం. అప్పటివరకు తేదీల కోసం ssc.gov.in చూడండి.',
      notification: ['నోటిఫికేషన్ వివరాలు: అధికారిక వెబ్‌సైట్ నుంచి నిర్ధారిస్తున్నాం. నిర్ధారించిన తర్వాత ఇక్కడ చేర్చుతాం.'],
      'admit-card': ['హాల్ టికెట్ వివరాలు: అధికారిక వెబ్‌సైట్ నుంచి నిర్ధారిస్తున్నాం. నిర్ధారించిన తర్వాత ఇక్కడ చేర్చుతాం.'],
      result: ['ఫలితం వివరాలు: అధికారిక వెబ్‌సైట్ నుంచి నిర్ధారిస్తున్నాం. నిర్ధారించిన తర్వాత ఇక్కడ చేర్చుతాం.'],
      syllabus: ['పరీక్ష విధానం, సిలబస్: అధికారిక నోటిఫికేషన్ నుంచి నిర్ధారిస్తున్నాం. నిర్ధారించిన తర్వాత ఇక్కడ చేర్చుతాం.'],
      'cut-off': ['కటాఫ్ మార్కులు: అధికారిక ఫలిత నోటీసు నుంచి నిర్ధారిస్తున్నాం. నిర్ధారించిన తర్వాత ఇక్కడ చేర్చుతాం.'],
    },
    hi: {
      name: 'SSC CGL', title: 'SSC CGL 2026: अधिसूचना, एडमिट कार्ड, रिज़ल्ट, सिलेबस, कट ऑफ',
      h1: 'SSC CGL 2026: अधिसूचना, एडमिट कार्ड, रिज़ल्ट, सिलेबस और कट ऑफ',
      desc: 'स्नातकों के लिए कर्मचारी चयन आयोग (SSC) संयुक्त स्नातक स्तरीय (CGL) परीक्षा: अधिसूचना, एडमिट कार्ड, रिज़ल्ट, सिलेबस और कट ऑफ एक जगह।',
      intro: 'कर्मचारी चयन आयोग (SSC) की संयुक्त स्नातक स्तरीय (CGL) परीक्षा से केंद्र सरकार के मंत्रालयों, विभागों और कार्यालयों में ग्रुप B और ग्रुप C के पद भरे जाते हैं। स्नातक आवेदन कर सकते हैं।',
      now: 'इस परीक्षा के ताज़ा नोटिस हम कर्मचारी चयन आयोग की वेबसाइट से जाँच रहे हैं। तब तक तारीखों के लिए ssc.gov.in देखें।',
      notification: ['अधिसूचना का विवरण: आधिकारिक वेबसाइट से जाँच रहे हैं। पुष्टि के बाद यहाँ जोड़ देंगे।'],
      'admit-card': ['एडमिट कार्ड का विवरण: आधिकारिक वेबसाइट से जाँच रहे हैं। पुष्टि के बाद यहाँ जोड़ देंगे।'],
      result: ['रिज़ल्ट का विवरण: आधिकारिक वेबसाइट से जाँच रहे हैं। पुष्टि के बाद यहाँ जोड़ देंगे।'],
      syllabus: ['परीक्षा पैटर्न और सिलेबस: आधिकारिक अधिसूचना से जाँच रहे हैं। पुष्टि के बाद यहाँ जोड़ देंगे।'],
      'cut-off': ['कट ऑफ अंक: आधिकारिक रिज़ल्ट नोटिस से जाँच रहे हैं। पुष्टि के बाद यहाँ जोड़ देंगे।'],
    },
  },

  'india-post-gds': {
    match: /\bGDS\b|gramin\s+dak\s+sevak/i,
    official: [
      ['https://www.indiapost.gov.in/gdsonlineengagement', { en: 'India Post GDS Online Engagement portal', te: 'ఇండియా పోస్ట్ GDS ఆన్‌లైన్ ఎంగేజ్‌మెంట్ పోర్టల్', hi: 'इंडिया पोस्ट GDS ऑनलाइन एंगेजमेंट पोर्टल' }],
      ['https://www.indiapost.gov.in/gdsonlineengagement/pdf/descriptive-notification.pdf', { en: 'Schedule-II, July 2026 notification (PDF)', te: 'షెడ్యూల్-II, జూలై 2026 నోటిఫికేషన్ (PDF)', hi: 'शेड्यूल-II, जुलाई 2026 अधिसूचना (PDF)' }],
    ],
    en: {
      name: 'India Post GDS', title: 'India Post GDS 2026: Notification, Merit List, Result, Eligibility, Cut Off',
      h1: 'India Post GDS 2026: Notification, Merit List, Result, Eligibility and Cut Off',
      desc: 'India Post Gramin Dak Sevak (GDS) Schedule-II July 2026: dates, age, 10th class eligibility, fee, Time Related Continuity Allowance pay and how the merit list is made, from the official notification.',
      intro: 'India Post engages Gramin Dak Sevaks (GDS) as Branch Postmaster (BPM), Assistant Branch Postmaster (ABPM) and Dak Sevak in village post offices. There is no written exam: selection is by a merit list made from 10th class marks.',
      now: 'For Schedule-II, July 2026, applications are closed and List-I of shortlisted candidates is published circle-wise on the official portal. The next schedule is not announced yet.',
      notification: [
        '<strong>Latest notice:</strong> Gramin Dak Sevak Online Engagement Schedule-II, July 2026, Notification No. 17-12/2026-GDS dated 20 August 2026.',
        '<strong>Dates:</strong> registration 31 August to 19 September 2026; application and fee 2 to 21 September 2026; corrections 23 to 24 September 2026 (all up to 5 PM). Now closed.',
        '<strong>Posts:</strong> division-wise vacancies are listed on the official portal under each circle.',
        '<strong>Age:</strong> 18 to 40 years on the last date of application. Relaxation: Scheduled Caste and Scheduled Tribe 5 years, Other Backward Classes 3 years, Persons with Benchmark Disabilities 10 years (13 years with Other Backward Classes, 15 years with Scheduled Caste or Scheduled Tribe).',
        '<strong>Qualification:</strong> 10th class pass with passing marks in Mathematics and English, and the local language of the circle studied up to 10th class (for example, Telugu for the Andhra Pradesh circle).',
        '<strong>Fee:</strong> ₹100. No fee for women, Scheduled Caste, Scheduled Tribe, Persons with Benchmark Disabilities and transwomen candidates.',
        '<strong>Pay (Time Related Continuity Allowance, TRCA):</strong> Branch Postmaster ₹12,000 to ₹29,380; Assistant Branch Postmaster and Dak Sevak ₹10,000 to ₹24,470.',
        '<strong>Next schedule:</strong> not announced yet.',
      ],
      'admit-card': [
        'There is no written exam for Gramin Dak Sevak, so there is no admit card.',
        'Shortlisted candidates get a message and must go for document verification as the official list says.',
      ],
      result: [
        '<strong>Schedule-II, July 2026:</strong> List-I of shortlisted candidates is published circle-wise on the official portal (Andhra Pradesh, Telangana and all other circles).',
        'Shortlisted candidates must complete document verification within 15 days and the joining formalities within 30 days of the offer.',
        'More lists for this schedule: not announced yet.',
      ],
      syllabus: [
        '<strong>No written exam.</strong> A computer-made merit list is prepared from your 10th class marks, as a percentage to 4 decimal places.',
        'Where marks are given as grades or Cumulative Grade Point Average (CGPA), they are turned into marks by multiplying by 9.5.',
        'If two candidates have the same marks, the older candidate (by date of birth) comes first.',
        'You must give an undertaking that you can use a computer, laptop or smartphone from the first day.',
      ],
      'cut-off': [
        'India Post does not release a separate cut-off list. The marks of the last shortlisted candidate for a post work as the cut-off for that post.',
        'Check the shortlisted list of your circle on the official portal to see the marks for each post.',
      ],
    },
    te: {
      name: 'ఇండియా పోస్ట్ GDS', title: 'ఇండియా పోస్ట్ GDS 2026: నోటిఫికేషన్, మెరిట్ లిస్ట్, ఫలితం, అర్హత, కటాఫ్',
      h1: 'ఇండియా పోస్ట్ GDS 2026: నోటిఫికేషన్, మెరిట్ లిస్ట్, ఫలితం, అర్హత, కటాఫ్',
      desc: 'ఇండియా పోస్ట్ గ్రామీణ డాక్ సేవక్ (GDS) షెడ్యూల్-II జూలై 2026: తేదీలు, వయసు, 10వ తరగతి అర్హత, ఫీజు, జీతం, మెరిట్ లిస్ట్ ఎలా తయారవుతుంది.',
      intro: 'ఇండియా పోస్ట్ గ్రామాల పోస్టాఫీసుల్లో బ్రాంచ్ పోస్ట్‌మాస్టర్ (BPM), అసిస్టెంట్ బ్రాంచ్ పోస్ట్‌మాస్టర్ (ABPM), డాక్ సేవక్‌లుగా గ్రామీణ డాక్ సేవక్‌లను (GDS) తీసుకుంటుంది. రాత పరీక్ష లేదు, 10వ తరగతి మార్కుల మెరిట్ లిస్ట్‌తో ఎంపిక.',
      now: 'షెడ్యూల్-II, జూలై 2026 దరఖాస్తులు ముగిశాయి. ఎంపికైన అభ్యర్థుల మొదటి జాబితా (లిస్ట్-I) సర్కిల్ వారీగా అధికారిక పోర్టల్‌లో విడుదలైంది. తదుపరి షెడ్యూల్ ఇంకా ప్రకటించలేదు.',
      notification: [
        '<strong>తాజా నోటిఫికేషన్:</strong> గ్రామీణ డాక్ సేవక్ ఆన్‌లైన్ ఎంగేజ్‌మెంట్ షెడ్యూల్-II, జూలై 2026, నోటిఫికేషన్ నం. 17-12/2026-GDS, తేదీ 20 ఆగస్టు 2026.',
        '<strong>తేదీలు:</strong> రిజిస్ట్రేషన్ 31 ఆగస్టు నుంచి 19 సెప్టెంబర్ 2026; దరఖాస్తు, ఫీజు 2 నుంచి 21 సెప్టెంబర్ 2026; సవరణలు 23 నుంచి 24 సెప్టెంబర్ 2026 (అన్నీ సాయంత్రం 5 వరకు). ఇప్పుడు ముగిశాయి.',
        '<strong>పోస్టులు:</strong> డివిజన్ వారీ ఖాళీలు అధికారిక పోర్టల్‌లో ప్రతి సర్కిల్ కింద ఉన్నాయి.',
        '<strong>వయసు:</strong> దరఖాస్తు చివరి తేదీ నాటికి 18 నుంచి 40 ఏళ్లు. సడలింపు: ఎస్సీ, ఎస్టీ 5 ఏళ్లు, ఇతర వెనుకబడిన తరగతులు 3 ఏళ్లు, దివ్యాంగులు 10 ఏళ్లు (ఓబీసీ దివ్యాంగులు 13, ఎస్సీ/ఎస్టీ దివ్యాంగులు 15 ఏళ్లు).',
        '<strong>అర్హత:</strong> గణితం, ఇంగ్లిష్‌లో పాస్ మార్కులతో 10వ తరగతి ఉత్తీర్ణత, సర్కిల్ స్థానిక భాషను 10వ తరగతి వరకు చదివి ఉండాలి (ఉదాహరణకు ఆంధ్రప్రదేశ్ సర్కిల్‌కు తెలుగు).',
        '<strong>ఫీజు:</strong> ₹100. మహిళలు, ఎస్సీ, ఎస్టీ, దివ్యాంగులు, ట్రాన్స్‌విమెన్ అభ్యర్థులకు ఫీజు లేదు.',
        '<strong>జీతం (టైమ్ రిలేటెడ్ కంటిన్యుటీ అలవెన్స్, TRCA):</strong> బ్రాంచ్ పోస్ట్‌మాస్టర్ ₹12,000 నుంచి ₹29,380; అసిస్టెంట్ బ్రాంచ్ పోస్ట్‌మాస్టర్, డాక్ సేవక్ ₹10,000 నుంచి ₹24,470.',
        '<strong>తదుపరి షెడ్యూల్:</strong> ఇంకా ప్రకటించలేదు.',
      ],
      'admit-card': [
        'గ్రామీణ డాక్ సేవక్‌కు రాత పరీక్ష లేదు, కాబట్టి హాల్ టికెట్ ఉండదు.',
        'ఎంపికైన అభ్యర్థులకు సందేశం వస్తుంది, అధికారిక జాబితాలో చెప్పినట్లు ధ్రువపత్రాల పరిశీలనకు వెళ్లాలి.',
      ],
      result: [
        '<strong>షెడ్యూల్-II, జూలై 2026:</strong> ఎంపికైన అభ్యర్థుల లిస్ట్-I సర్కిల్ వారీగా అధికారిక పోర్టల్‌లో విడుదలైంది (ఆంధ్రప్రదేశ్, తెలంగాణ, మిగతా అన్ని సర్కిళ్లు).',
        'ఎంపికైనవారు 15 రోజుల్లో ధ్రువపత్రాల పరిశీలన, ఆఫర్ వచ్చిన 30 రోజుల్లో చేరిక ప్రక్రియ పూర్తి చేయాలి.',
        'ఈ షెడ్యూల్‌కు మరిన్ని జాబితాలు: ఇంకా ప్రకటించలేదు.',
      ],
      syllabus: [
        '<strong>రాత పరీక్ష లేదు.</strong> మీ 10వ తరగతి మార్కుల శాతం (4 దశాంశ స్థానాల వరకు) ఆధారంగా కంప్యూటర్ మెరిట్ లిస్ట్ తయారు చేస్తుంది.',
        'మార్కులు గ్రేడ్‌లు లేదా క్యుములేటివ్ గ్రేడ్ పాయింట్ యావరేజ్ (CGPA) రూపంలో ఉంటే, 9.5తో గుణించి మార్కులుగా మారుస్తారు.',
        'ఇద్దరికి సమాన మార్కులు వస్తే, పుట్టిన తేదీ ప్రకారం పెద్దవారికి ముందు స్థానం.',
        'మొదటి రోజు నుంచే కంప్యూటర్, ల్యాప్‌టాప్ లేదా స్మార్ట్‌ఫోన్ వాడగలమని హామీ పత్రం ఇవ్వాలి.',
      ],
      'cut-off': [
        'ఇండియా పోస్ట్ ప్రత్యేక కటాఫ్ జాబితా ఇవ్వదు. ఒక పోస్టుకు ఎంపికైన చివరి అభ్యర్థి మార్కులే ఆ పోస్టుకు కటాఫ్.',
        'ప్రతి పోస్టు మార్కుల కోసం అధికారిక పోర్టల్‌లో మీ సర్కిల్ ఎంపిక జాబితా చూడండి.',
      ],
    },
    hi: {
      name: 'इंडिया पोस्ट GDS', title: 'इंडिया पोस्ट GDS 2026: अधिसूचना, मेरिट लिस्ट, रिज़ल्ट, योग्यता, कट ऑफ',
      h1: 'इंडिया पोस्ट GDS 2026: अधिसूचना, मेरिट लिस्ट, रिज़ल्ट, योग्यता और कट ऑफ',
      desc: 'इंडिया पोस्ट ग्रामीण डाक सेवक (GDS) शेड्यूल-II जुलाई 2026: तारीखें, आयु, 10वीं की योग्यता, शुल्क, वेतन और मेरिट लिस्ट कैसे बनती है, आधिकारिक अधिसूचना से।',
      intro: 'इंडिया पोस्ट गाँवों के डाकघरों में ब्रांच पोस्टमास्टर (BPM), असिस्टेंट ब्रांच पोस्टमास्टर (ABPM) और डाक सेवक के रूप में ग्रामीण डाक सेवक (GDS) रखता है। कोई लिखित परीक्षा नहीं है: चयन 10वीं के अंकों की मेरिट लिस्ट से होता है।',
      now: 'शेड्यूल-II, जुलाई 2026 के आवेदन बंद हैं और चुने गए उम्मीदवारों की सूची-I सर्कल वार आधिकारिक पोर्टल पर जारी हो चुकी है। अगला शेड्यूल अभी घोषित नहीं हुआ है।',
      notification: [
        '<strong>ताज़ा अधिसूचना:</strong> ग्रामीण डाक सेवक ऑनलाइन एंगेजमेंट शेड्यूल-II, जुलाई 2026, अधिसूचना संख्या 17-12/2026-GDS, दिनांक 20 अगस्त 2026।',
        '<strong>तारीखें:</strong> रजिस्ट्रेशन 31 अगस्त से 19 सितंबर 2026; आवेदन और शुल्क 2 से 21 सितंबर 2026; सुधार 23 से 24 सितंबर 2026 (सभी शाम 5 बजे तक)। अब बंद।',
        '<strong>पद:</strong> डिवीज़न वार रिक्तियाँ आधिकारिक पोर्टल पर हर सर्कल के अंदर दी गई हैं।',
        '<strong>आयु:</strong> आवेदन की अंतिम तारीख को 18 से 40 वर्ष। छूट: अनुसूचित जाति और अनुसूचित जनजाति 5 वर्ष, अन्य पिछड़ा वर्ग 3 वर्ष, दिव्यांगजन 10 वर्ष (अन्य पिछड़ा वर्ग के साथ 13, अनुसूचित जाति या जनजाति के साथ 15 वर्ष)।',
        '<strong>योग्यता:</strong> गणित और अंग्रेज़ी में पास अंकों के साथ 10वीं पास, और सर्कल की स्थानीय भाषा 10वीं तक पढ़ी हो (जैसे आंध्र प्रदेश सर्कल के लिए तेलुगु)।',
        '<strong>शुल्क:</strong> ₹100। महिला, अनुसूचित जाति, अनुसूचित जनजाति, दिव्यांगजन और ट्रांसवुमन उम्मीदवारों के लिए कोई शुल्क नहीं।',
        '<strong>वेतन (टाइम रिलेटेड कंटिन्युटी अलाउंस, TRCA):</strong> ब्रांच पोस्टमास्टर ₹12,000 से ₹29,380; असिस्टेंट ब्रांच पोस्टमास्टर और डाक सेवक ₹10,000 से ₹24,470।',
        '<strong>अगला शेड्यूल:</strong> अभी घोषित नहीं हुआ है।',
      ],
      'admit-card': [
        'ग्रामीण डाक सेवक के लिए कोई लिखित परीक्षा नहीं है, इसलिए एडमिट कार्ड नहीं होता।',
        'चुने गए उम्मीदवारों को संदेश मिलता है और उन्हें आधिकारिक सूची के अनुसार दस्तावेज़ सत्यापन के लिए जाना होता है।',
      ],
      result: [
        '<strong>शेड्यूल-II, जुलाई 2026:</strong> चुने गए उम्मीदवारों की सूची-I सर्कल वार आधिकारिक पोर्टल पर जारी है (आंध्र प्रदेश, तेलंगाना और बाकी सभी सर्कल)।',
        'चुने गए उम्मीदवारों को 15 दिनों में दस्तावेज़ सत्यापन और ऑफर के 30 दिनों में ज्वाइनिंग की प्रक्रिया पूरी करनी होती है।',
        'इस शेड्यूल की और सूचियाँ: अभी घोषित नहीं हुई हैं।',
      ],
      syllabus: [
        '<strong>कोई लिखित परीक्षा नहीं।</strong> आपके 10वीं के अंकों के प्रतिशत (4 दशमलव तक) से कंप्यूटर मेरिट लिस्ट बनाता है।',
        'जहाँ अंक ग्रेड या संचयी ग्रेड पॉइंट औसत (CGPA) में हों, उन्हें 9.5 से गुणा करके अंकों में बदला जाता है।',
        'दो उम्मीदवारों के अंक बराबर हों तो जन्म तिथि के अनुसार बड़े उम्मीदवार को पहले रखा जाता है।',
        'आपको यह वचन देना होता है कि आप पहले दिन से कंप्यूटर, लैपटॉप या स्मार्टफोन चला सकते हैं।',
      ],
      'cut-off': [
        'इंडिया पोस्ट अलग से कट ऑफ सूची जारी नहीं करता। किसी पद के लिए चुने गए आखिरी उम्मीदवार के अंक ही उस पद का कट ऑफ होते हैं।',
        'हर पद के अंक देखने के लिए आधिकारिक पोर्टल पर अपने सर्कल की चयन सूची देखें।',
      ],
    },
  },

  'upsc-civil-services': {
    match: /civil\s+services|\bUPSC\s+CSE\b|\bIAS\b/i,
    official: [
      ['https://www.upsc.gov.in/examination-calendar/', { en: 'UPSC examination calendar', te: 'UPSC పరీక్షల క్యాలెండర్', hi: 'UPSC परीक्षा कैलेंडर' }],
      ['https://www.upsc.gov.in/active-examinations/civil-services-main-examination-2026/', { en: 'Civil Services (Main) Examination 2026 documents', te: 'సివిల్ సర్వీసెస్ (మెయిన్) 2026 పత్రాలు', hi: 'सिविल सेवा (मुख्य) परीक्षा 2026 के दस्तावेज़' }],
      ['https://www.upsc.gov.in/uploads/2026/05/Civil-Services-Preliminary-Examination-2026-Notice-E.pdf', { en: 'Civil Services Examination 2026 notice (PDF)', te: 'సివిల్ సర్వీసెస్ పరీక్ష 2026 నోటిఫికేషన్ (PDF)', hi: 'सिविल सेवा परीक्षा 2026 अधिसूचना (PDF)' }],
    ],
    en: {
      name: 'UPSC Civil Services', title: 'UPSC Civil Services (IAS) 2027: Notification, Admit Card, Result, Syllabus, Cut Off',
      h1: 'UPSC Civil Services 2027: Notification, Admit Card, Result, Syllabus and Cut Off',
      desc: 'Union Public Service Commission (UPSC) Civil Services Examination (IAS, IPS): 2027 notification on 13 January 2027, Preliminary exam on 23 May 2027, 2026 results, syllabus and cut off, from upsc.gov.in.',
      intro: 'The Union Public Service Commission (UPSC) Civil Services Examination selects officers for the Indian Administrative Service (IAS), Indian Police Service (IPS), Indian Foreign Service (IFS) and other services. It has three stages: Preliminary, Main and Interview (Personality Test).',
      now: 'The 2027 notification comes on 13 January 2027 and the 2027 Preliminary exam is on 23 May 2027 (UPSC calendar). For 2026, the Main written result is out and interviews are going on.',
      notification: [
        '<strong>Civil Services Examination 2027:</strong> notification on 13 January 2027 and Preliminary exam on 23 May 2027, as per the UPSC examination calendar. Number of vacancies and last date: not announced yet.',
        '<strong>Last year (2026):</strong> Notice No. 05/2026-CSE dated 4 February 2026, with about 933 vacancies.',
        '<strong>Age (2026 rule):</strong> 21 to 32 years on 1 August of the exam year. Relaxation: Scheduled Caste and Scheduled Tribe 5 years, Other Backward Classes 3 years, Persons with Benchmark Disabilities 10 years.',
        '<strong>Attempts (2026 rule):</strong> General and Economically Weaker Sections 6, Other Backward Classes 9, Scheduled Caste and Scheduled Tribe no limit. Check the 2027 rules when they come.',
        '<strong>Qualification:</strong> a degree from a recognised university.',
        '<strong>Fee (2026):</strong> ₹100 for the Preliminary and ₹200 for the Main. No fee for women, Scheduled Caste, Scheduled Tribe and Persons with Benchmark Disabilities candidates.',
      ],
      'admit-card': [
        '<strong>2027 Preliminary admit card:</strong> not announced yet. It will be on upsc.gov.in before the exam on 23 May 2027.',
        '<strong>2026:</strong> the e-admit card for the Main exam was released on 14 August 2026. The interview call letters (e-summon) were released on 1 December 2026.',
      ],
      result: [
        '<strong>2026 Preliminary result:</strong> declared in June 2026 (press note of 18 June 2026). 13,343 candidates qualified for the Main exam.',
        '<strong>2026 Main written result:</strong> declared on 5 November 2026. The interview schedule was released on 17 November 2026.',
        '<strong>2026 final result:</strong> not announced yet.',
      ],
      syllabus: [
        '<strong>Preliminary:</strong> Paper I General Studies (200 marks, 2 hours) and Paper II aptitude test (200 marks, 2 hours). Paper II is qualifying: you need at least 33%. One third of a question\'s marks is cut for each wrong answer.',
        '<strong>Main (written):</strong> two qualifying papers, an Indian language and English (300 marks each), and seven papers that count: Essay, General Studies I, II, III and IV, and two papers of your optional subject (250 marks each, 1,750 in all).',
        '<strong>Interview (Personality Test):</strong> 275 marks.',
        '<strong>Final merit:</strong> out of 2,025 marks (Main written 1,750 and interview 275). Preliminary marks are not counted.',
      ],
      'cut-off': [
        'UPSC publishes the cut-off marks, marks and answer keys of the Preliminary exam only after the whole process ends with the final result.',
        'For 2026, the final result is not out yet, so the 2026 cut-off is not published yet.',
        'Paper II of the Preliminary exam needs at least 33% in every year.',
      ],
    },
    te: {
      name: 'UPSC సివిల్ సర్వీసెస్', title: 'UPSC సివిల్ సర్వీసెస్ (IAS) 2027: నోటిఫికేషన్, హాల్ టికెట్, ఫలితం, సిలబస్, కటాఫ్',
      h1: 'UPSC సివిల్ సర్వీసెస్ 2027: నోటిఫికేషన్, హాల్ టికెట్, ఫలితం, సిలబస్, కటాఫ్',
      desc: 'యూనియన్ పబ్లిక్ సర్వీస్ కమిషన్ (UPSC) సివిల్ సర్వీసెస్ పరీక్ష (IAS, IPS): 2027 నోటిఫికేషన్ 13 జనవరి 2027, ప్రిలిమినరీ 23 మే 2027, 2026 ఫలితాలు, సిలబస్, కటాఫ్.',
      intro: 'యూనియన్ పబ్లిక్ సర్వీస్ కమిషన్ (UPSC) సివిల్ సర్వీసెస్ పరీక్ష ద్వారా ఇండియన్ అడ్మినిస్ట్రేటివ్ సర్వీస్ (IAS), ఇండియన్ పోలీస్ సర్వీస్ (IPS), ఇండియన్ ఫారిన్ సర్వీస్ (IFS) వంటి సర్వీసులకు అధికారులను ఎంపిక చేస్తారు. మూడు దశలు: ప్రిలిమినరీ, మెయిన్, ఇంటర్వ్యూ (పర్సనాలిటీ టెస్ట్).',
      now: '2027 నోటిఫికేషన్ 13 జనవరి 2027న, 2027 ప్రిలిమినరీ పరీక్ష 23 మే 2027న (UPSC క్యాలెండర్). 2026 మెయిన్ రాత ఫలితం విడుదలైంది, ఇంటర్వ్యూలు జరుగుతున్నాయి.',
      notification: [
        '<strong>సివిల్ సర్వీసెస్ పరీక్ష 2027:</strong> UPSC పరీక్షల క్యాలెండర్ ప్రకారం నోటిఫికేషన్ 13 జనవరి 2027న, ప్రిలిమినరీ పరీక్ష 23 మే 2027న. ఖాళీల సంఖ్య, చివరి తేదీ: ఇంకా ప్రకటించలేదు.',
        '<strong>గత సంవత్సరం (2026):</strong> నోటీసు నం. 05/2026-CSE, తేదీ 4 ఫిబ్రవరి 2026, సుమారు 933 ఖాళీలు.',
        '<strong>వయసు (2026 నిబంధన):</strong> పరీక్ష సంవత్సరం 1 ఆగస్టు నాటికి 21 నుంచి 32 ఏళ్లు. సడలింపు: ఎస్సీ, ఎస్టీ 5 ఏళ్లు, ఇతర వెనుకబడిన తరగతులు 3 ఏళ్లు, దివ్యాంగులు 10 ఏళ్లు.',
        '<strong>ప్రయత్నాలు (2026 నిబంధన):</strong> జనరల్, ఆర్థికంగా బలహీన వర్గాలు 6, ఇతర వెనుకబడిన తరగతులు 9, ఎస్సీ, ఎస్టీలకు పరిమితి లేదు. 2027 నిబంధనలు వచ్చినప్పుడు సరిచూసుకోండి.',
        '<strong>అర్హత:</strong> గుర్తింపు పొందిన విశ్వవిద్యాలయం నుంచి ఏదైనా డిగ్రీ.',
        '<strong>ఫీజు (2026):</strong> ప్రిలిమినరీకి ₹100, మెయిన్‌కు ₹200. మహిళలు, ఎస్సీ, ఎస్టీ, దివ్యాంగులకు ఫీజు లేదు.',
      ],
      'admit-card': [
        '<strong>2027 ప్రిలిమినరీ హాల్ టికెట్:</strong> ఇంకా ప్రకటించలేదు. 23 మే 2027 పరీక్షకు ముందు upsc.gov.in లో వస్తుంది.',
        '<strong>2026:</strong> మెయిన్ పరీక్ష ఈ-అడ్మిట్ కార్డు 14 ఆగస్టు 2026న, ఇంటర్వ్యూ పిలుపు లేఖలు (ఈ-సమన్) 1 డిసెంబర్ 2026న విడుదలయ్యాయి.',
      ],
      result: [
        '<strong>2026 ప్రిలిమినరీ ఫలితం:</strong> జూన్ 2026లో విడుదల (18 జూన్ 2026 పత్రికా ప్రకటన). 13,343 మంది మెయిన్‌కు అర్హత సాధించారు.',
        '<strong>2026 మెయిన్ రాత ఫలితం:</strong> 5 నవంబర్ 2026న విడుదల. ఇంటర్వ్యూ షెడ్యూల్ 17 నవంబర్ 2026న విడుదలైంది.',
        '<strong>2026 తుది ఫలితం:</strong> ఇంకా ప్రకటించలేదు.',
      ],
      syllabus: [
        '<strong>ప్రిలిమినరీ:</strong> పేపర్ I జనరల్ స్టడీస్ (200 మార్కులు, 2 గంటలు), పేపర్ II ఆప్టిట్యూడ్ టెస్ట్ (200 మార్కులు, 2 గంటలు). పేపర్ II అర్హత పేపర్: కనీసం 33% రావాలి. ప్రతి తప్పు సమాధానానికి ఆ ప్రశ్న మార్కుల్లో మూడో వంతు కోత.',
        '<strong>మెయిన్ (రాత):</strong> రెండు అర్హత పేపర్లు, ఒక భారతీయ భాష, ఇంగ్లిష్ (ఒక్కొక్కటి 300 మార్కులు); లెక్కలోకి వచ్చే ఏడు పేపర్లు: ఎస్సే, జనరల్ స్టడీస్ I, II, III, IV, మీ ఆప్షనల్ సబ్జెక్టు రెండు పేపర్లు (ఒక్కొక్కటి 250 మార్కులు, మొత్తం 1,750).',
        '<strong>ఇంటర్వ్యూ (పర్సనాలిటీ టెస్ట్):</strong> 275 మార్కులు.',
        '<strong>తుది మెరిట్:</strong> 2,025 మార్కులకు (మెయిన్ రాత 1,750, ఇంటర్వ్యూ 275). ప్రిలిమినరీ మార్కులు లెక్కలోకి రావు.',
      ],
      'cut-off': [
        'ప్రిలిమినరీ కటాఫ్ మార్కులు, మార్కులు, ఆన్సర్ కీలను UPSC మొత్తం ప్రక్రియ తుది ఫలితంతో ముగిసిన తర్వాతే విడుదల చేస్తుంది.',
        '2026 తుది ఫలితం ఇంకా రాలేదు, కాబట్టి 2026 కటాఫ్ ఇంకా విడుదల కాలేదు.',
        'ప్రిలిమినరీ పేపర్ II లో ప్రతి సంవత్సరం కనీసం 33% రావాలి.',
      ],
    },
    hi: {
      name: 'UPSC सिविल सेवा', title: 'UPSC सिविल सेवा (IAS) 2027: अधिसूचना, एडमिट कार्ड, रिज़ल्ट, सिलेबस, कट ऑफ',
      h1: 'UPSC सिविल सेवा 2027: अधिसूचना, एडमिट कार्ड, रिज़ल्ट, सिलेबस और कट ऑफ',
      desc: 'संघ लोक सेवा आयोग (UPSC) सिविल सेवा परीक्षा (IAS, IPS): 2027 अधिसूचना 13 जनवरी 2027, प्रारंभिक परीक्षा 23 मई 2027, 2026 के रिज़ल्ट, सिलेबस और कट ऑफ।',
      intro: 'संघ लोक सेवा आयोग (UPSC) की सिविल सेवा परीक्षा से भारतीय प्रशासनिक सेवा (IAS), भारतीय पुलिस सेवा (IPS), भारतीय विदेश सेवा (IFS) और अन्य सेवाओं के अधिकारी चुने जाते हैं। इसके तीन चरण हैं: प्रारंभिक, मुख्य और साक्षात्कार (व्यक्तित्व परीक्षण)।',
      now: '2027 की अधिसूचना 13 जनवरी 2027 को आएगी और 2027 की प्रारंभिक परीक्षा 23 मई 2027 को है (UPSC कैलेंडर)। 2026 की मुख्य लिखित परीक्षा का रिज़ल्ट आ चुका है और साक्षात्कार चल रहे हैं।',
      notification: [
        '<strong>सिविल सेवा परीक्षा 2027:</strong> UPSC परीक्षा कैलेंडर के अनुसार अधिसूचना 13 जनवरी 2027 को और प्रारंभिक परीक्षा 23 मई 2027 को। रिक्तियों की संख्या और अंतिम तारीख: अभी घोषित नहीं।',
        '<strong>पिछला वर्ष (2026):</strong> सूचना संख्या 05/2026-CSE, दिनांक 4 फरवरी 2026, लगभग 933 रिक्तियाँ।',
        '<strong>आयु (2026 का नियम):</strong> परीक्षा वर्ष की 1 अगस्त को 21 से 32 वर्ष। छूट: अनुसूचित जाति और अनुसूचित जनजाति 5 वर्ष, अन्य पिछड़ा वर्ग 3 वर्ष, दिव्यांगजन 10 वर्ष।',
        '<strong>प्रयास (2026 का नियम):</strong> सामान्य और आर्थिक रूप से कमज़ोर वर्ग 6, अन्य पिछड़ा वर्ग 9, अनुसूचित जाति और अनुसूचित जनजाति के लिए कोई सीमा नहीं। 2027 के नियम आने पर जाँच लें।',
        '<strong>योग्यता:</strong> किसी मान्यता प्राप्त विश्वविद्यालय से स्नातक डिग्री।',
        '<strong>शुल्क (2026):</strong> प्रारंभिक के लिए ₹100 और मुख्य के लिए ₹200। महिला, अनुसूचित जाति, अनुसूचित जनजाति और दिव्यांगजन उम्मीदवारों के लिए कोई शुल्क नहीं।',
      ],
      'admit-card': [
        '<strong>2027 प्रारंभिक एडमिट कार्ड:</strong> अभी घोषित नहीं। 23 मई 2027 की परीक्षा से पहले upsc.gov.in पर आएगा।',
        '<strong>2026:</strong> मुख्य परीक्षा का ई-एडमिट कार्ड 14 अगस्त 2026 को और साक्षात्कार के बुलावा पत्र (ई-समन) 1 दिसंबर 2026 को जारी हुए।',
      ],
      result: [
        '<strong>2026 प्रारंभिक रिज़ल्ट:</strong> जून 2026 में जारी (18 जून 2026 की प्रेस विज्ञप्ति)। 13,343 उम्मीदवार मुख्य परीक्षा के लिए सफल हुए।',
        '<strong>2026 मुख्य लिखित रिज़ल्ट:</strong> 5 नवंबर 2026 को जारी। साक्षात्कार का कार्यक्रम 17 नवंबर 2026 को जारी हुआ।',
        '<strong>2026 अंतिम रिज़ल्ट:</strong> अभी घोषित नहीं।',
      ],
      syllabus: [
        '<strong>प्रारंभिक:</strong> पेपर I सामान्य अध्ययन (200 अंक, 2 घंटे) और पेपर II योग्यता परीक्षा (200 अंक, 2 घंटे)। पेपर II क्वालीफाइंग है: कम से कम 33% चाहिए। हर गलत उत्तर पर उस प्रश्न के अंकों का एक तिहाई कटता है।',
        '<strong>मुख्य (लिखित):</strong> दो क्वालीफाइंग पेपर, एक भारतीय भाषा और अंग्रेज़ी (300-300 अंक), और गिने जाने वाले सात पेपर: निबंध, सामान्य अध्ययन I, II, III और IV, और आपके वैकल्पिक विषय के दो पेपर (हर एक 250 अंक, कुल 1,750)।',
        '<strong>साक्षात्कार (व्यक्तित्व परीक्षण):</strong> 275 अंक।',
        '<strong>अंतिम मेरिट:</strong> 2,025 अंकों में से (मुख्य लिखित 1,750 और साक्षात्कार 275)। प्रारंभिक के अंक नहीं जुड़ते।',
      ],
      'cut-off': [
        'UPSC प्रारंभिक परीक्षा के कट ऑफ अंक, अंक और उत्तर कुंजी पूरी प्रक्रिया अंतिम रिज़ल्ट के साथ खत्म होने के बाद ही जारी करता है।',
        '2026 का अंतिम रिज़ल्ट अभी नहीं आया है, इसलिए 2026 का कट ऑफ अभी जारी नहीं हुआ है।',
        'प्रारंभिक परीक्षा के पेपर II में हर साल कम से कम 33% चाहिए।',
      ],
    },
  },
};

// Which part of the page a post belongs to, by its kind and title
const partOf = r => r.category === 'job' ? 'notification' : r.category === 'admit' ? 'admit-card'
  : r.category === 'guide' ? 'syllabus' : (r.category === 'key' || /cut[\s-]*off|answer\s*key/i.test(r.title_en || '')) ? 'cut-off'
  : r.category === 'result' ? 'result' : '';

export const examPath = (key, l) => (l === 'en' ? '' : '/' + l) + '/exam/' + key;

// h = helpers from site.js: { esc, shell, SITE, pathOf, titleOf, shown }
export function examPage(key, l, list, h) {
  const x = EXAMS[key], t = x[l] || x.en, w = L[l] || L.en, { esc, SITE } = h;
  const posts = list.filter(r => h.shown(r) && x.match.test(`${r.title_en} ${r.organization || ''}`));
  const url = SITE + examPath(key, l);
  const linkOf = r => {
    const has = l === 'en' || (l === 'te' ? r.title_te : r.title_hi);
    return `<li><a href="${h.pathOf(r, has && !r.article_url ? l : (r.article_url ? 'te' : 'en'))}">${esc(has ? h.titleOf(r, l) : r.title_en)}</a>${r.last_date ? `<span class="d">${esc(r.last_date)}</span>` : ''}</li>`;
  };
  const tabs = EXAM_PARTS.map(([id, n]) => `<a href="#${id}" role="tab" data-p="${id}">${esc(n[l] || n.en)}</a>`).join('');
  const parts = EXAM_PARTS.map(([id, n]) => {
    const mine = posts.filter(r => partOf(r) === id).slice(0, 12);
    return `<section id="${id}" class="exp"><h2>${esc(t.name)}: ${esc(n[l] || n.en)}</h2><ul class="exf">${(t[id] || []).map(s => `<li>${s}</li>`).join('')}</ul>`
      + `<h3>${esc(w.posts)}</h3>${mine.length ? `<ul>${mine.map(linkOf).join('')}</ul>` : `<p class="exn">${esc(w.none)}</p>`}</section>`;
  }).join('');
  const langs = ['en', 'te', 'hi'].map(x2 => x2 === l ? `<strong>${x2 === 'en' ? 'English' : x2 === 'te' ? 'తెలుగు' : 'हिंदी'}</strong>` : `<a href="${examPath(key, x2)}" hreflang="${x2}">${x2 === 'en' ? 'English' : x2 === 'te' ? 'తెలుగు' : 'हिंदी'}</a>`).join(' · ');
  const others = Object.keys(EXAMS).filter(k => k !== key).map(k => `<a href="${examPath(k, l)}">${esc((EXAMS[k][l] || EXAMS[k].en).name)}</a>`).join(' · ');
  const body = `<p class="exl">${esc(w.lang)}: ${langs}</p><h1>${esc(t.h1)}</h1><p>${esc(t.intro)}</p>`
    + `<div class="exnow"><strong>${esc(w.now)}:</strong> ${esc(t.now)}<br><span>${esc(w.checked)} ${esc(CHECKED[l] || CHECKED.en)} ${esc(w.from)}</span></div>`
    + `<nav class="ext" role="tablist" aria-label="${esc(t.name)}">${tabs}</nav>${parts}`
    + `<h2>${esc(w.official)}</h2><ul class="exf">${x.official.map(([href, n]) => `<li><a href="${esc(href)}" target="_blank" rel="noopener">${esc(n[l] || n.en)}</a></li>`).join('')}</ul>`
    + `<p class="exn">${esc(w.note)}</p><h2>${esc(w.exams)}</h2><p>${others} · <a href="${l === 'en' ? '' : '/' + l}/exams">${esc(w.all)}</a></p>`;
  const css = `<style>.exl{font-size:15px;margin:0 0 4px}.exnow{background:#fff8e1;border-left:5px solid #f59e0b;border-radius:6px;padding:12px 14px;margin:16px 0}.exnow span{font-size:14px;color:#5b5f66}.ext{position:sticky;top:0;z-index:5;background:#fff;display:flex;gap:6px;overflow-x:auto;padding:8px 0;margin:8px 0 4px;border-bottom:2px solid #e3e1dc}.ext a{flex:none;padding:8px 14px;border:1px solid #c9cdd4;border-radius:20px;color:#14336e;text-decoration:none;font-weight:700;font-size:15px;white-space:nowrap}.ext a.on{background:#b3122e;border-color:#b3122e;color:#fff}.exp{scroll-margin-top:60px}.exp h3{font-size:17px;margin:18px 0 4px;color:#14336e}ul.exf li{padding:7px 0;border-bottom:1px solid #eee;font-weight:400}ul.exf li a{font-weight:700}.exn{color:#5b5f66;font-size:15px}.js .exp{display:none}.js .exp.on{display:block}</style>`;
  const js = `<script>(function(){var d=document.documentElement;d.className+=" js";var ids=${JSON.stringify(EXAM_PARTS.map(p => p[0]))};function show(id){if(ids.indexOf(id)<0)id=ids[0];ids.forEach(function(x){var s=document.getElementById(x),a=document.querySelector('.ext a[data-p="'+x+'"]');if(s)s.classList.toggle("on",x===id);if(a){a.classList.toggle("on",x===id);a.setAttribute("aria-selected",x===id?"true":"false");}});}document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest(".ext a[data-p]");if(!a)return;e.preventDefault();var id=a.getAttribute("data-p");show(id);try{history.replaceState(null,"","#"+id);}catch(t){}});show(location.hash.slice(1));window.addEventListener("hashchange",function(){show(location.hash.slice(1));});})();</script>`;
  const alt = ['en', 'te', 'hi'].map(x2 => `<link rel="alternate" hreflang="${x2}" href="${SITE + examPath(key, x2)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${SITE + examPath(key, 'en')}">`;
  const crumbs = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: w.exams, item: SITE + (l === 'en' ? '' : '/' + l) + '/exams' }, { '@type': 'ListItem', position: 3, name: t.h1, item: url }] }).replace(/</g, '\\u003c')}</script>`;
  return h.shell(`${t.title} | JobGuruWorld`, t.desc, url, crumbs + body + js, x.pending ? '<meta name="robots" content="noindex">' : '')
    .replace('<html lang="en">', `<html lang="${l}">`).replace('</head>', `${alt}${css}<meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.desc)}"><meta property="og:url" content="${url}"></head>`);
}

export function examsHub(l, h) {
  const w = L[l] || L.en, { esc, SITE } = h, url = SITE + (l === 'en' ? '' : '/' + l) + '/exams';
  const items = Object.entries(EXAMS).map(([k, x]) => { const t = x[l] || x.en; return `<li><a href="${examPath(k, l)}">${esc(t.h1)}</a><span>${esc(t.now)}</span></li>`; }).join('');
  const langs = ['en', 'te', 'hi'].map(x2 => x2 === l ? `<strong>${x2 === 'en' ? 'English' : x2 === 'te' ? 'తెలుగు' : 'हिंदी'}</strong>` : `<a href="${x2 === 'en' ? '' : '/' + x2}/exams">${x2 === 'en' ? 'English' : x2 === 'te' ? 'తెలుగు' : 'हिंदी'}</a>`).join(' · ');
  return h.shell(`${w.hub} | JobGuruWorld`, w.hubIntro, url, `<p style="font-size:15px">${langs}</p><h1>${esc(w.hub)}</h1><p>${esc(w.hubIntro)}</p><ul>${items}</ul>`)
    .replace('<html lang="en">', `<html lang="${l}">`);
}

// The list for the sitemap: the hub in three languages, and each exam page that has confirmed facts
export const examUrls = () => ['en', 'te', 'hi'].flatMap(l => [(l === 'en' ? '' : '/' + l) + '/exams', ...Object.keys(EXAMS).filter(k => !EXAMS[k].pending).map(k => examPath(k, l))]);
