import { useState, useEffect, useRef, createContext, useContext, memo, startTransition, useDeferredValue, useCallback, useMemo, Fragment } from "react";
import { istDaysUntil, toISTDateKey } from "./istDate";
import { supabase, savePushSub } from './supabase';

/* ═══════════════════════════════════════════════════════
   BRAND & THEME
═══════════════════════════════════════════════════════ */
const C = {
  navy:"#0a1f3d", navyMid:"#1a3c6e", navyLight:"#2563eb",
  gold:"#f59e0b", goldDark:"#d97706", goldLight:"#fef3c7",
  green:"#16a34a", greenBg:"#f0fdf4",
  red:"#dc2626", redBg:"#fef2f2",
  blue:"#1d4ed8", blueBg:"#dbeafe",
  orange:"#ea580c", orangeBg:"#fff7ed",
  purple:"#7c3aed", purpleBg:"#f5f3ff",
  teal:"#0d9488", tealBg:"#f0fdfa",
  bg:"#f3f0eb", card:"#fff",
  border:"#e5e1da", text:"#1a1a1a",
  muted:"#556072", subtle:"#64748b",
};

/* ═══════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════ */
const JOBS = [];


const ANSWER_KEYS = [
  {exam:"TSPSC Group-II Prelims 2024",date:"Dec 20, 2024",status:"Official Released",color:C.green},
  {exam:"SSC CGL Tier-I 2024",date:"Jan 5, 2025",status:"Official Released",color:C.blue},
  {exam:"RRB NTPC CBT Phase-1",date:"Dec 28, 2024",status:"Official Released",color:C.orange},
  {exam:"APPSC Group-II Paper-I",date:"Jan 10, 2025",status:"Official Released",color:C.teal},
  {exam:"TS Police SI Prelims",date:"Jan 15, 2025",status:"Official Released",color:"#1e40af"},
  {exam:"SBI Clerk Prelims 2025",date:"Expected Feb 2025",status:"Awaited",color:C.muted},
];

const CURRENT_AFFAIRS = [
  {date:"Today",title:"PM launches Viksit Bharat 2047 roadmap — key highlights",telugu:"PM విక్సిత్ భారత్ 2047 రోడ్‌మ్యాప్ ప్రారంభించారు — ముఖ్యాంశాలు",exam:"UPSC/SSC/TSPSC",importance:"High",cat:"National"},
  {date:"Today",title:"RBI keeps repo rate unchanged at 6.5% — third consecutive hold",telugu:"RBI రెపో రేటు 6.5% వద్ద మార్పు లేకుండా ఉంచింది — మూడవ సారి",exam:"IBPS/SBI/SSC",importance:"High",cat:"Economy"},
  {date:"Today",title:"India becomes world's 3rd largest solar energy producer",telugu:"భారత్ ప్రపంచంలో 3వ అతిపెద్ద సౌర శక్తి ఉత్పత్తిదారుగా మారింది",exam:"UPSC/TSPSC",importance:"Medium",cat:"Science/Tech"},
  {date:"Yesterday",title:"Telangana government launches Rythu Bharosa 3rd installment",telugu:"తెలంగాణ ప్రభుత్వం రైతు భరోసా 3వ వాయిదా విడుదల చేసింది",exam:"TSPSC/APPSC",importance:"High",cat:"Telangana"},
  {date:"Yesterday",title:"ISRO successfully tests Gaganyaan crew module ejection",telugu:"ISRO గగన్‌యాన్ క్రూ మాడ్యూల్ ఎజెక్షన్ విజయవంతంగా పరీక్షించింది",exam:"UPSC/SSC",importance:"Medium",cat:"Science/Tech"},
  {date:"2 days ago",title:"India signs defence deal with France for 26 Rafale Marine jets",telugu:"భారత్ ఫ్రాన్స్‌తో 26 రఫేల్ మెరైన్ యుద్ధ విమానాల రక్షణ ఒప్పందం",exam:"UPSC/CDS/NDA",importance:"High",cat:"Defence"},
];

const HINDU_EDITORIALS = [
  {date:"Today",title:"The promise and peril of AI governance",summary:"Today's editorial discusses India's approach to regulating artificial intelligence...",upscPaper:"GS Paper 3 — Science & Technology",keyPoints:["India's AI regulatory framework still in development","Need to balance innovation with ethics","Global AI governance gaps — India's position"],vocab:["Governance","Regulatory framework","Ethical AI"],questions:["Discuss challenges in AI regulation in India","What are the ethical concerns with AI?"]},
  {date:"Yesterday",title:"Federalism under strain — Centre-State relations",summary:"The editorial examines growing tensions between central and state governments...",upscPaper:"GS Paper 2 — Polity & Governance",keyPoints:["Finance Commission recommendations disputed","Governor's role under scrutiny","Cooperative federalism need of the hour"],vocab:["Federalism","Fiscal autonomy","Governor's discretion"],questions:["Critically analyze Centre-State financial relations","Examine the role of Governor in Indian polity"]},
];


const JOB_MELAS = [
  {name:"Mega Job Mela — Hyderabad",date:"Feb 15, 2025",venue:"Shilpakala Vedika, Madhapur",jobs:"500+ vacancies",companies:"TCS, Wipro, Infosys, HDFC",who:"Any Degree/B.Tech"},
  {name:"Karimnagar District Job Fair",date:"Feb 20, 2025",venue:"Govt Degree College Auditorium",jobs:"200+ vacancies",companies:"Pharma, Manufacturing, Retail",who:"10th to Degree"},
  {name:"Warangal IT Job Mela",date:"Mar 5, 2025",venue:"Kakatiya University",jobs:"300+ IT vacancies",companies:"Tech Mahindra, LTI, Mphasis",who:"B.Tech/BCA/MCA"},
  {name:"Nalgonda Private Jobs Fair",date:"Mar 10, 2025",venue:"Collectorate Grounds",jobs:"150+ vacancies",companies:"FMCG, Banking, Insurance",who:"Intermediate to Degree"},
];

const EXAM_CALENDAR = [
  {month:"January 2025",exams:[{name:"SSC CGL Notification",date:"Jan 15",type:"Notification"},{name:"RRB NTPC Last Date",date:"Jan 28",type:"Last Date"}]},
  {month:"February 2025",exams:[{name:"IBPS Clerk Mains",date:"Feb 20",type:"Exam"},{name:"TSPSC Group-II Last Date",date:"Feb 15",type:"Last Date"},{name:"SBI PO Notification",date:"Feb 10",type:"Notification"}]},
  {month:"March 2025",exams:[{name:"TS Police Admit Card",date:"Mar 22",type:"Admit Card"},{name:"APPSC Group-I Mains",date:"Mar 18",type:"Exam"},{name:"DSC Telangana Apply",date:"Mar 30",type:"Last Date"}]},
  {month:"April 2025",exams:[{name:"AP SSC Results",date:"Apr 15",type:"Result"},{name:"UPSC Prelims",date:"Apr 28",type:"Notification"},{name:"IBPS PO Notification",date:"Apr 5",type:"Notification"}]},
  {month:"May 2025",exams:[{name:"UPSC Prelims Exam",date:"May 25",type:"Exam"},{name:"SSC CHSL Tier-II",date:"May 18",type:"Exam"},{name:"TS Inter Results",date:"May 10",type:"Result"}]},
  {month:"June 2025",exams:[{name:"TSPSC Group-II Exam",date:"June 15",type:"Exam"},{name:"RRB Group D Notification",date:"June 5",type:"Notification"},{name:"APPSC Answer Key",date:"June 20",type:"Answer Key"}]},
];

const ENGLISH_LESSONS = {
  beginner:[
    {id:1,title:"Greeting People",telugu:"పరిచయం చేసుకోవడం",phrases:["Good morning / Good evening","How are you? — I am fine, thank you","What is your name? — My name is...","Nice to meet you!","Where are you from?"],practice:"Say each phrase aloud 3 times. Record yourself and listen back."},
    {id:2,title:"Numbers & Time",telugu:"సంఖ్యలు మరియు సమయం",phrases:["What time is it? — It is 10 o'clock","Today is Monday","The exam is on February 15th","I wake up at 6 AM","I study for 4 hours daily"],practice:"Practice saying today's date and time in English 5 times."},
    {id:3,title:"Basic Office English",telugu:"కార్యాలయ ఆంగ్లం",phrases:["Please have a seat","I have an appointment","Can I speak to the officer?","Please sign here","What documents do I need?"],practice:"Imagine you are at a government office. Practice all sentences."},
  ],
  intermediate:[
    {id:1,title:"Job Interview Basics",telugu:"ఉద్యోగ ఇంటర్వ్యూ",phrases:["Tell me about yourself","I am a graduate from Osmania University","I have 2 years of experience in teaching","My strengths are dedication and hard work","Why do you want this job?"],practice:"Record a 1-minute self-introduction and listen to it."},
    {id:2,title:"Reading Newspaper Headlines",telugu:"వార్తాపత్రిక శీర్షికలు చదవడం",phrases:["Government launches new scheme","Inflation rate drops to 4.5%","Parliament passes important bill","India's GDP grows by 7%","New policy announced for farmers"],practice:"Read The Hindu headline page daily for 15 minutes."},
  ],
  advanced:[
    {id:1,title:"Group Discussion Tips",telugu:"గ్రూప్ డిస్కషన్ సూచనలు",phrases:["I would like to add to that point","In my opinion, the main issue is...","I respectfully disagree because...","To summarize what we have discussed...","The crux of the matter is..."],practice:"Discuss today's current affairs topic for 5 minutes in English."},
    {id:2,title:"UPSC Interview English",telugu:"UPSC ఇంటర్వ్యూ ఆంగ్లం",phrases:["Kindly allow me to elaborate","The constitutional provision states that...","From a policy perspective...","The socioeconomic implications are...","In the context of Indian governance..."],practice:"Read one editorial aloud daily in English."},
  ],
};

const LANGUAGES = [
  {code:"en",name:"English",native:"English",flag:"🇬🇧"},
  {code:"te",name:"Telugu",native:"తెలుగు",flag:"🏛"},
  {code:"hi",name:"Hindi",native:"हिन्दी",flag:"🇮🇳"},
  {code:"ta",name:"Tamil",native:"தமிழ்",flag:"🌺"},
  {code:"kn",name:"Kannada",native:"ಕನ್ನಡ",flag:"🟡"},
  {code:"ml",name:"Malayalam",native:"മലയാളം",flag:"🌴"},
  {code:"mr",name:"Marathi",native:"मराठी",flag:"🟠"},
  {code:"gu",name:"Gujarati",native:"ગુજરાતી",flag:"🔷"},
  {code:"pa",name:"Punjabi",native:"ਪੰਜਾਬੀ",flag:"🌾"},
  {code:"bn",name:"Bengali",native:"বাংলা",flag:"🌸"},
  {code:"or",name:"Odia",native:"ଓଡ଼ିଆ",flag:"🏵"},
  {code:"ur",name:"Urdu",native:"اردو",flag:"☪"},
  {code:"as",name:"Assamese",native:"অসমীয়া",flag:"🍃"},
  {code:"ks",name:"Kashmiri",native:"کٲشُر",flag:"❄"},
  {code:"kok",name:"Konkani",native:"कोंकणी",flag:"🌊"},
  {code:"mai",name:"Maithili",native:"मैथिली",flag:"🌾"},
  {code:"ne",name:"Nepali",native:"नेपाली",flag:"⛰"},
  {code:"sd",name:"Sindhi",native:"سنڌي",flag:"🌊"},
  {code:"sa",name:"Sanskrit",native:"संस्कृतम्",flag:"📿"},
  {code:"doi",name:"Dogri",native:"डोगरी",flag:"🏔"},
  {code:"mni",name:"Manipuri",native:"মেইতেই",flag:"🎭"},
  {code:"bo",name:"Bodo",native:"बड़ो",flag:"🌿"},
];

/* ═══════════════════════════════════════════════════════
   SITE LANGUAGE — English · हिन्दी · తెలుగు
   The choice is saved as "jgw_lang" (the job articles read the same key)
═══════════════════════════════════════════════════════ */
const SITE_LANGS = [
  {code:"en",label:"English"},
  {code:"hi",label:"हिन्दी"},
  {code:"te",label:"తెలుగు"},
];
const T = {
  en:{
    home:"Home", jobs:"Jobs", admissions:"Admissions", admit:"Hall Tickets", results:"Results", "answer-keys":"Answer Keys", "photo-resizer":"Photo Resizer", "age-calculator":"Age Calculator",
    "current-affairs":"Current Affairs", editorial:"The Hindu", "mock-tests":"Mock Tests",
    "exam-calendar":"Exam Calendar", english:"English Practice", scholarships:"Scholarships", prepare:"How to Become",
    "job-mela":"Job Mela", "ai-chat":"AI Guru", premium:"Premium",
    about:"About Us", contact:"Contact",
    heroSub:"Verified government job notifications, explained in English, Hindi and Telugu",
    searchPh:"Search job, exam, organisation... e.g. UPSC, Railway, Bank",
    searchBtn:"Search", eduFilter:"Filter by Education:",
    latest:"Latest Job Notifications",
    allJobsTitle:"All Job Notifications", searchJobs:"Search: UPSC, Railway, Bank, TGPSC...",
    showing:n=>`Showing ${n} notifications · Updated today`,
    posts:"posts", post:"post", seeNotice:"Posts: see notice", qualNotice:"Qualification: see notice", lastDay:"Last day today", noDate:"Last date: see notice", daysLeft:n=>`${n}d left`,
    "Very Hard":"Very Hard", Hard:"Hard", Medium:"Medium", Easy:"Easy",
    back:"← All jobs", shareWa:"Share on WhatsApp", shareTg:"Share on Telegram",
    copy:"Copy", copyShort:"Copy", copiedWa:"Copied! Paste in WhatsApp", waCopy:"WhatsApp copy", copied:"✓ Copied",
    quickLinks:"Quick Links", learn:"Learn", aboutCol:"About", allJobs:"All Jobs",
    langLabel:"Language",
  },
  hi:{
    home:"होम", jobs:"नौकरियां", admissions:"प्रवेश", admit:"हॉल टिकट", results:"परिणाम", "answer-keys":"उत्तर कुंजी", "photo-resizer":"फ़ोटो रीसाइज़र", "age-calculator":"आयु कैलकुलेटर",
    "current-affairs":"करेंट अफेयर्स", editorial:"द हिंदू", "mock-tests":"मॉक टेस्ट",
    "exam-calendar":"परीक्षा कैलेंडर", english:"अंग्रेज़ी अभ्यास", scholarships:"छात्रवृत्ति", prepare:"कैसे बनें",
    "job-mela":"रोज़गार मेला", "ai-chat":"AI गुरु", premium:"प्रीमियम",
    about:"हमारे बारे में", contact:"संपर्क",
    heroSub:"सत्यापित सरकारी नौकरी अधिसूचनाएं, हिंदी, अंग्रेज़ी और तेलुगु में आसान भाषा में",
    searchPh:"नौकरी, परीक्षा या संस्था खोजें... जैसे UPSC, Railway, Bank",
    searchBtn:"खोजें", eduFilter:"शिक्षा के अनुसार:",
    latest:"नई नौकरी अधिसूचनाएं",
    allJobsTitle:"सभी नौकरी अधिसूचनाएं", searchJobs:"खोजें: UPSC, रेलवे, बैंक, TGPSC...",
    showing:n=>`${n} अधिसूचनाएं · आज अपडेट`,
    posts:"पद", post:"पद", seeNotice:"पद: अधिसूचना देखें", qualNotice:"योग्यता: अधिसूचना देखें", lastDay:"आज अंतिम दिन", noDate:"अंतिम तिथि: अधिसूचना देखें", daysLeft:n=>`${n} दिन शेष`,
    "Very Hard":"बहुत कठिन", Hard:"कठिन", Medium:"मध्यम", Easy:"आसान",
    back:"← सभी नौकरियां", shareWa:"WhatsApp पर शेयर करें", shareTg:"Telegram पर शेयर करें",
    copy:"कॉपी", copyShort:"कॉपी", copiedWa:"कॉपी हो गया! WhatsApp में पेस्ट करें", waCopy:"WhatsApp कॉपी", copied:"✓ कॉपी हो गया",
    quickLinks:"त्वरित लिंक", learn:"पढ़ाई", aboutCol:"जानकारी", allJobs:"सभी नौकरियां",
    langLabel:"भाषा",
    All:"सभी", "Central Govt":"केंद्र सरकार", "State PSC":"राज्य PSC", Banking:"बैंकिंग", Railway:"रेलवे",
    Teaching:"शिक्षक", "IT/Software":"IT/सॉफ्टवेयर", Defence:"रक्षा", Police:"पुलिस",
    "10th Pass":"10वीं पास", "12th Pass":"12वीं पास", Diploma:"डिप्लोमा", "Any Degree":"कोई भी डिग्री",
  },
  te:{
    home:"హోమ్", jobs:"ఉద్యోగాలు", admissions:"ప్రవేశాలు", admit:"హాల్ టికెట్లు", results:"ఫలితాలు", "answer-keys":"ఆన్సర్ కీలు", "photo-resizer":"ఫోటో రీసైజర్", "age-calculator":"వయసు కాలిక్యులేటర్",
    "current-affairs":"కరెంట్ అఫైర్స్", editorial:"ది హిందూ", "mock-tests":"మాక్ టెస్టులు",
    "exam-calendar":"పరీక్షల క్యాలెండర్", english:"ఇంగ్లిష్ ప్రాక్టీస్", scholarships:"స్కాలర్‌షిప్‌లు", prepare:"ఎలా అవ్వాలి?",
    "job-mela":"జాబ్ మేళా", "ai-chat":"AI గురు", premium:"ప్రీమియం",
    about:"మా గురించి", contact:"సంప్రదించండి",
    heroSub:"ధృవీకరించిన ప్రభుత్వ ఉద్యోగ ప్రకటనలు, తెలుగు, ఇంగ్లిష్, హిందీలో సులభంగా",
    searchPh:"ఉద్యోగం, పరీక్ష, సంస్థ వెతకండి... ఉదా. UPSC, Railway, Bank",
    searchBtn:"వెతకండి", eduFilter:"విద్యార్హత ప్రకారం:",
    latest:"తాజా ఉద్యోగ నోటిఫికేషన్లు",
    allJobsTitle:"అన్ని ఉద్యోగ నోటిఫికేషన్లు", searchJobs:"వెతకండి: UPSC, రైల్వే, బ్యాంక్, TGPSC...",
    showing:n=>`${n} నోటిఫికేషన్లు · ఈరోజు నవీకరించారు`,
    posts:"పోస్టులు", post:"పోస్టు", seeNotice:"పోస్టులు: నోటిఫికేషన్ చూడండి", qualNotice:"అర్హత: నోటిఫికేషన్ చూడండి", lastDay:"ఈరోజే చివరి రోజు", noDate:"చివరి తేదీ: నోటిఫికేషన్ చూడండి", daysLeft:n=>`ఇంకా ${n} రోజులు`,
    "Very Hard":"చాలా కష్టం", Hard:"కష్టం", Medium:"మధ్యస్థం", Easy:"సులభం",
    back:"← అన్ని ఉద్యోగాలు", shareWa:"WhatsAppలో షేర్ చేయండి", shareTg:"Telegramలో షేర్",
    copy:"కాపీ", copyShort:"కాపీ", copiedWa:"కాపీ అయింది! WhatsAppలో పేస్ట్ చేయండి", waCopy:"WhatsApp కాపీ", copied:"✓ కాపీ అయింది",
    quickLinks:"క్విక్ లింకులు", learn:"నేర్చుకోండి", aboutCol:"మా గురించి", allJobs:"అన్ని ఉద్యోగాలు",
    langLabel:"భాష",
    All:"అన్నీ", "Central Govt":"కేంద్ర ప్రభుత్వం", "State PSC":"రాష్ట్ర PSC", Banking:"బ్యాంకింగ్", Railway:"రైల్వే",
    Teaching:"టీచింగ్", "IT/Software":"IT/సాఫ్ట్‌వేర్", Defence:"రక్షణ", Police:"పోలీస్",
    "10th Pass":"10వ తరగతి", "12th Pass":"ఇంటర్", Diploma:"డిప్లొమా", "Any Degree":"ఏదైనా డిగ్రీ",
  },
};
const isSiteLang = l => SITE_LANGS.some(x=>x.code===l);
const startLang = (()=>{try{const l=localStorage.getItem("jgw_lang");return isSiteLang(l)?l:"en";}catch(e){return "en";}})();
const LangCtx = createContext({lang:startLang,setLang:()=>{}});
const useLang = () => useContext(LangCtx);
// t("key") or t("key", arg) for the few entries that take a number
const useT = () => { const {lang}=useLang(); return (k,arg)=>{const v=(T[lang]&&T[lang][k])??T.en[k]??k;return typeof v==="function"?v(arg):v;}; };
// The job title in the chosen language, with the English title underneath when it differs
const jobTitles = (job,lang) => {
  const main = lang==="te"?(job.teluguTitle||job.title):lang==="hi"?(job.hindiTitle||job.title):job.title;
  return {main, sub: main!==job.title?job.title:null};
};

// More languages: the site is written in English, Hindi and Telugu. Every other Indian language is a free
// machine translation by Google Translate in the reader's own browser (no AI cost); it can have mistakes.
const MORE_LANGS=[["as","অসমীয়া","Assamese"],["bn","বাংলা","Bengali"],["doi","डोगरी","Dogri"],["gu","ગુજરાતી","Gujarati"],["kn","ಕನ್ನಡ","Kannada"],["gom","कोंकणी","Konkani"],["mai","मैथिली","Maithili"],["ml","മലയാളം","Malayalam"],["mni-Mtei","ꯃꯤꯇꯩꯂꯣꯟ","Manipuri"],["mr","मराठी","Marathi"],["ne","नेपाली","Nepali"],["or","ଓଡ଼ିଆ","Odia"],["pa","ਪੰਜਾਬੀ","Punjabi"],["sa","संस्कृतम्","Sanskrit"],["sd","سنڌي","Sindhi"],["ta","தமிழ்","Tamil"],["ur","اردو","Urdu"]];
const gtLang=()=>{try{const m=document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);const v=m?decodeURIComponent(m[1]):"";
  // Telugu and Hindi are our own languages, never Google's: a googtrans cookie for them is left over from an article's translator, so clear it.
  if(v==="te"||v==="hi"){const b=window.location.hostname.replace(/^www\./,"");document.cookie="googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT";if(b.includes("."))document.cookie=`googtrans=;path=/;domain=.${b};expires=Thu, 01 Jan 1970 00:00:00 GMT`;return "";}
  return v&&v!=="en"?v:"";}catch(e){return "";}};
const setGt=code=>{
  const host=window.location.hostname, base=host.replace(/^www\./,"");
  const put=v=>{document.cookie=`googtrans=${v};path=/${v?"":";expires=Thu, 01 Jan 1970 00:00:00 GMT"}`;if(base.includes("."))document.cookie=`googtrans=${v};path=/;domain=.${base}${v?"":";expires=Thu, 01 Jan 1970 00:00:00 GMT"}`;};
  put(code?`/en/${code}`:"");
};
const GT_SCRIPT=`<div id="google_translate_element" style="display:none"></div><script>function jgwGt(){new google.translate.TranslateElement({pageLanguage:'en',autoDisplay:false},'google_translate_element');}</script><script src="https://translate.google.com/translate_a/element.js?cb=jgwGt"></script><style>.goog-te-banner-frame,.skiptranslate,#goog-gt-tt,.goog-te-balloon-frame{display:none!important}body{top:0!important}.goog-text-highlight{background:none!important;box-shadow:none!important}</style>`;
// Her ask (Dec 23): when the site is in Telugu or Hindi and an article has no own section in that language
// (for example the IAS guide has English and Hindi only), Google's free translator turns the English into it,
// inside the article only. Its cookie is cleared again so the rest of the site stays in our own Telugu/Hindi.
const needsMt=(job,lang)=>{const h=job&&job.articleHtml;return !!h&&(lang==="te"||lang==="hi")&&/id=["']en["']/.test(h)&&!new RegExp(`id=["']${lang}["']`).test(h);};
const gtScriptFor=code=>`<div id="google_translate_element" style="display:none"></div><script>(function(){try{var D=Object.getOwnPropertyDescriptor(Document.prototype,"cookie");Object.defineProperty(document,"cookie",{configurable:true,get:function(){return D.get.call(document);},set:function(v){if(/^\\s*googtrans=/.test(v))return;D.set.call(document,v);}});}catch(e){}function clr(){var h="";try{h=parent.location.hostname;}catch(e){}h=h.replace(/^www\\./,"");document.cookie="googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT";document.cookie="googtrans=;path=/;domain=."+h+";expires=Thu, 01 Jan 1970 00:00:00 GMT";}
window.jgwGt=function(){try{new google.translate.TranslateElement({pageLanguage:'en',autoDisplay:false},'google_translate_element');}catch(e){}var n=0,iv=setInterval(function(){n++;var s=document.querySelector('select.goog-te-combo');if(s&&s.options.length>1){if(s.value!=='${code}'){s.value='${code}';s.dispatchEvent(new Event('change'));}clearInterval(iv);setTimeout(clr,1500);setTimeout(clr,5000);}else if(n>80)clearInterval(iv);},250);};})();</script><script src="https://translate.google.com/translate_a/element.js?cb=jgwGt"></script><style>.goog-te-banner-frame,.skiptranslate,#goog-gt-tt,.goog-te-balloon-frame{display:none!important}body{top:0!important}.goog-text-highlight{background:none!important;box-shadow:none!important}</style>`;
// loads Google's translator once, only when a language other than English, Hindi or Telugu was chosen
function useGoogleTranslate(){
  useEffect(()=>{
    if(!gtLang()||document.getElementById("jgw-gt")) return;
    const box=document.createElement("div");box.id="google_translate_element";box.style.display="none";document.body.appendChild(box);
    window.jgwGt=()=>{try{new window.google.translate.TranslateElement({pageLanguage:"en",autoDisplay:false},"google_translate_element");}catch(e){}
      // If the cookie alone did not start the translation, pick the language in Google's own list.
      let n=0;const want=gtLang();const iv=setInterval(()=>{n++;const sel=document.querySelector("select.goog-te-combo");
        if(sel&&sel.options.length>1){if(sel.value!==want){sel.value=want;sel.dispatchEvent(new Event("change"));}clearInterval(iv);}
        else if(n>40)clearInterval(iv);},250);};
    const st=document.createElement("style");st.textContent=".goog-te-banner-frame,.skiptranslate,#goog-gt-tt,.goog-te-balloon-frame{display:none!important}body{top:0!important}.goog-text-highlight{background:none!important;box-shadow:none!important}";document.head.appendChild(st);
    const s=document.createElement("script");s.id="jgw-gt";s.src="https://translate.google.com/translate_a/element.js?cb=jgwGt";s.async=true;document.body.appendChild(s);
  },[]);
}
function LangSwitch({more}){
  const {lang,setLang}=useLang();
  const t=useT();
  // quick tap (27 Dec 2026): the tapped button lights up at once, the page's words change just after
  const [pick,setPick]=useState(null);
  useEffect(()=>setPick(null),[lang]);
  const cur=pick||lang;
  return(
    <div role="group" aria-label={t("langLabel")} style={{display:"flex",flexShrink:0,border:`1px solid ${C.gold}`,borderRadius:7,overflow:"hidden"}}>
      {SITE_LANGS.map(l=>(
        <button key={l.code} type="button" aria-pressed={!gtLang()&&cur===l.code} onClick={()=>{if(gtLang()){setGt("");setLang(l.code);window.location.reload();return;}setPick(l.code===lang?null:l.code);setLang(l.code);}}
          style={{background:!gtLang()&&cur===l.code?C.gold:"transparent",color:!gtLang()&&cur===l.code?"#0a1f3d":"#fde68a",border:"none",borderLeft:l.code!=="en"?`1px solid ${C.gold}`:"none",padding:"6px 10px",fontSize:12,fontWeight:800,cursor:"pointer",whiteSpace:"nowrap"}}>
          {l.label}
        </button>
      ))}
      {more&&<button type="button" onClick={more.onClick} aria-expanded={more.open} aria-label={more.aria} className="notranslate"
          style={{background:more.open||gtLang()?C.gold:"transparent",color:more.open||gtLang()?"#fff":"#fde68a",border:"none",borderLeft:`1px solid ${C.gold}`,padding:"6px 9px",fontSize:12,fontWeight:800,cursor:"pointer",whiteSpace:"nowrap"}}>
        {more.label}
      </button>}
    </div>
  );
}

/* Private preview: open jobguruworld.com/?preview=guru-preview to see unfinished
   sections (remembered on that browser); ?preview=off hides them again. */
const PREVIEW=(()=>{try{
  const q=new URLSearchParams(window.location.search).get("preview");
  if(q==="guru-preview")localStorage.setItem("jgw_preview","1");
  if(q==="off")localStorage.removeItem("jgw_preview");
  return localStorage.getItem("jgw_preview")==="1";
}catch(e){return false;}})();
// Scholarships stays hidden until it has at least 3 posts (an empty tab looks unfinished)
const PUBLIC_PAGES=new Set(["home","jobs","job-detail","about","contact","admissions","admit","results","prepare","scholarships"]);
const canSee=id=>PREVIEW||PUBLIC_PAGES.has(id);

const NAV_ITEMS = [
  {id:"home",label:"Home",icon:"🏠",sub:[]},
  {id:"jobs",label:"Jobs",icon:"📋",sub:["All Jobs","By State","By Category","By Education","By Salary"]},
  {id:"admissions",label:"Admissions",icon:"🏫",sub:[]},
  {id:"admit",label:"Hall Tickets",icon:"🎫",sub:[]},
  {id:"results",label:"Results",icon:"📊",sub:[]},
  {id:"prepare",label:"How to Become",icon:"📚",sub:[]},
  {id:"answer-keys",label:"Answer Keys",icon:"🔑",sub:[]},
  {id:"current-affairs",label:"Current Affairs",icon:"📰",sub:[]},
  {id:"editorial",label:"The Hindu",icon:"📖",sub:[]},
  {id:"mock-tests",label:"Mock Tests",icon:"📝",sub:[]},
  {id:"exam-calendar",label:"Exam Calendar",icon:"📅",sub:[]},
  {id:"english",label:"English Practice",icon:"🗣",sub:["Beginner","Intermediate","Advanced","Level Test"]},
  {id:"scholarships",label:"Scholarships",icon:"🎓",sub:[]},
  {id:"job-mela",label:"Job Mela",icon:"💼",sub:[]},
  {id:"ai-chat",label:"AI Guru",icon:"🤖",sub:[]},
];

/* ═══════════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════════ */
const diffColor = d => d>=80?C.red:d>=60?C.gold:"#16a34a";
const diffLabel = d => d>=80?"Very Hard":d>=60?"Hard":d>=40?"Medium":"Easy";
// Darker, easier-to-read day labels (owner approved after the preview, 26 Dec 2026)

const urgColor = n => n<=7?"#b91c1c":n<=15?"#92400e":"#15803d";
const urgBg = n => n<=7?C.redBg:n<=15?C.goldLight:C.greenBg;

function Tag({children,bg,color,size=10}){
  return <span style={{background:bg,color,fontSize:size,fontWeight:700,padding:"2px 8px",borderRadius:4,display:"inline-block",marginRight:4,marginBottom:2,whiteSpace:"nowrap"}}>{children}</span>;
}
function SCard({title,icon,accent,children,noPad}){
  return(
    <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,marginBottom:16,overflow:"hidden"}}>
      <div style={{background:accent||C.navyMid,padding:"11px 18px",display:"flex",alignItems:"center",gap:8}}>
        <span style={{fontSize:18}}>{icon}</span>
        <span style={{color:"#fff",fontWeight:800,fontSize:14}}>{title}</span>
      </div>
      <div style={noPad?{}:{padding:18}}>{children}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   JOB CARD
═══════════════════════════════════════════════════════ */
// Card helpers: never show a made-up number or broken text
const postsText=(job,t)=>job.posts?`${job.posts.toLocaleString("en-IN")} ${job.posts===1?t("post"):t("posts")}`:t("seeNotice");
// Notices with no fixed last date show what the notice says instead of a date
const NODATE_LABEL={"Rolling advert":{en:"Rolling advert",hi:"रोलिंग विज्ञापन",te:"రోలింగ్ ప్రకటన"},
  "60 days from Employment News advert":{en:"60 days from Employment News advert",hi:"एम्प्लॉयमेंट न्यूज़ विज्ञापन से 60 दिन",te:"ఎంప్లాయ్‌మెంట్ న్యూస్ ప్రకటన నుంచి 60 రోజులు"},
  "Not given in notice":{en:"Last date not given in notice",hi:"अधिसूचना में अंतिम तिथि नहीं दी गई",te:"నోటిఫికేషన్‌లో చివరి తేదీ లేదు"}};
const daysText=(job,t,lang="en")=>job.daysLeft==null?(NODATE_LABEL[job.lastDate]?.[lang]||t("noDate")):job.daysLeft===0?(closeTime(job,lang)||t("lastDay")):job.daysLeft===1?(closeTime(job,lang,true)||({en:"Closes tomorrow",hi:"कल अंतिम दिन",te:"రేపు చివరి రోజు"}[lang]||"Closes tomorrow")):t("daysLeft",job.daysLeft);
const shortText=(v,n=80)=>{const x=String(v||"").replace(/\s+/g," ").trim();if(x.length<=n)return x;const c=x.slice(0,n);return c.slice(0,Math.max(c.lastIndexOf(" "),n-15)).replace(/[,;:(\-]+$/,"")+"…";};

// Readable address of a post, the same as the server's (api/site.js slugOf): /job/151-ircon-graduate-...
const slugOf = t => String(t||'').toLowerCase().normalize('NFKD').replace(/[^\x00-\x7f]/g,'').replace(/&/g,' and ')
  .replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').split('-').filter(Boolean).slice(0,9).join('-').slice(0,70).replace(/-+$/,'');
// guides live at /guide/<words>; api/site.js has the same GUIDE_SLUG
const GUIDE_SLUG={203:"how-to-become-ias-officer"};
// fixed short address of a big post; api/site.js has the same JOB_SLUG
const JOB_SLUG={242:"rrb-group-d-notification-2026"};
const jobPath = (job,l="en") => { const pre=l==="te"||l==="hi"?"/"+l:""; if(GUIDE_SLUG[job.id])return `${pre}/guide/${GUIDE_SLUG[job.id]}`; const s=JOB_SLUG[job.id]||slugOf(job.title); return `${pre}/job/${job.id}${s?"-"+s:""}`; };
// A real link that Google can follow; a plain click stays inside the app (no page reload)
// a tap anywhere on a list row (date, place, days left) opens the post, like a tap on its title
const rowTap = fn => e => { if(e.defaultPrevented||e.button>0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return; if(e.target.closest&&e.target.closest("a,button,input")) return; try{if(String(window.getSelection())) return;}catch(x){} fn(); };
const inApp = fn => e => { if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return; e.preventDefault(); fn(); };
// Pay in a few words: a long bank scale like "48480-2000/7-62480..." becomes "Pay starts ₹48,480"
const PAY_FROM={en:"Pay starts",hi:"वेतन शुरू",te:"జీతం మొదలు"};
const payShort=(s,lang="en",n=42)=>{
  const x=String(s||"").replace(/\s+/g," ").trim();
  if(!x||/as per notif|not specified|see notice|not given|decided by|not mentioned|as per (?:rules|extant|norms|govt|government)|^contract basis$|^backlog vacancies$|नियमों के अनुसार/i.test(x)) return "";
  const sc=x.match(/(\d{1,2},?\d{3})\s*-\s*\d{3,5}\s*\/\s*\d/);
  if(sc) return `${PAY_FROM[lang]||PAY_FROM.en} ₹${Number(sc[1].replace(/,/g,"")).toLocaleString("en-IN")}`;
  const y=x.replace(/\b(Rs|INR)\.?\s*/gi,"₹").replace(/\/-/g,"").replace(/₹\s+/g,"₹").replace(/\s*\((total|consolidated)[^)]*\)/gi,"").replace(/\b(lacs|lac|lakhs)\b/gi,"lakh");
  if(y.length<=n) return y;
  // too long for a card: the first amount (or range) with its unit, else the first short clause; never a cut sentence with …
  const m=y.match(/(?:up to\s*)?₹\d(?:[\d,]*\d)?(?:\.\d+)?(?:\s*(?:-|–|to)\s*₹?\d(?:[\d,]*\d)?(?:\.\d+)?)?(?:\s*(?:lakh|crore|LPA))?(?:\s*(?:per month|per lecture|per day|per annum|per [a-z]+|a year|\/month|\/day|a month|monthly|\+\s*HRA))?/i);
  if(m&&m[0].length<=n) return m[0].trim();
  const c=y.split(/\s*[;(]\s*|,\s+|\.\s+/)[0].trim();
  return c.length<=n&&/\d/.test(c)?c:"";
};
const titleIn=(j,lang)=>lang==="te"&&j.teluguTitle?j.teluguTitle:lang==="hi"&&j.hindiTitle?j.hindiTitle:(j.cardTitle||j.title);
const L3=(o,lang)=>o[lang]||o.en;
// Back button: each in-app step carries its place in history, so Back goes to the page before,
// or to the front page when the visitor came straight from Google or a shared link.
try{const H=window.history,P=H.pushState.bind(H),R=H.replaceState.bind(H),idx=()=>(H.state&&H.state.jgIdx)||0;
  H.pushState=(st,t,u)=>P(Object.assign({},st||{},{jgIdx:idx()+1}),t,u);
  H.replaceState=(st,t,u)=>R(Object.assign({},st||{},{jgIdx:idx()}),t,u);}catch(e){}
const goBack=fallback=>{let same=false;try{same=!!document.referrer&&new URL(document.referrer).host===window.location.host;}catch(e){}
  const n=(window.history.state&&window.history.state.jgIdx)||0;
  if(n>0||(same&&window.history.length>1))window.history.back();else fallback();};
const BACK_LABEL={en:"← Back",hi:"← वापस",te:"← వెనక్కి"};
function BackButton({lang,onClick}){return <button className="jgbackbtn" onClick={onClick} style={{display:"inline-flex",alignItems:"center",minHeight:40,padding:"6px 16px",background:C.navy,color:"#fff",border:"none",borderRadius:8,fontSize:15,fontWeight:800,cursor:"pointer",marginRight:"auto"}}>{L3(BACK_LABEL,lang)}</button>;}
const LASTDATE={en:"Last date",hi:"अंतिम तिथि",te:"చివరి తేదీ"};
const POSTS={en:"posts",hi:"पद",te:"పోస్టులు"};

// One compact row for a job: title link, then organisation · place · posts · pay, and the days left
// "Last date: 29 Dec 2026 · 7 days left", in the reader's language (job rows and the WhatsApp copy)
const LEFT={en:n=>n===0?"last day today":n===1?"1 day left":`${n} days left`,hi:n=>n===0?"आज आखिरी दिन":`${n} दिन बाकी`,te:n=>n===0?"ఈరోజే చివరి రోజు":n===1?"1 రోజు మిగిలింది":`${n} రోజులు మిగిలాయి`};
const WALKIN=/\bwalk[- ]?in\b/i;
const isWalkin=j=>WALKIN.test(`${j.title||""} ${j.teluguTitle||""} ${j.hindiTitle||""}`);
const WALKIN_L={en:"Walk-in",hi:"वॉक-इन",te:"వాక్-ఇన్"};
// walk-in interviews: the date is the interview day, shown with the place
const walkinLine=(job,lang)=>job.lastDate?`${L3(WALKIN_L,lang)}: ${job.lastDate}${job.state&&!job.place?` · ${job.state}`:""}${job.daysLeft!=null?` · ${(LEFT[lang]||LEFT.en)(job.daysLeft)}`:""}`:null;
const lastDateLine=(job,lang)=>isWalkin(job)?walkinLine(job,lang):job.lastDate?`${L3(LASTDATE,lang)}: ${job.lastDate}${job.daysLeft!=null?` · ${(LEFT[lang]||LEFT.en)(job.daysLeft)}`:""}`:null;
// PREVIEW of friendlier rows (her ask, Dec 23): open jobguruworld.com/?newrows=1 to see it,
// ?newrows=0 to go back. Remembered for this browser tab only. Not live for others until she says yes.
// LIVE for everyone since Dec 23 (her yes). ?newrows=0 shows the old rows in this browser tab, for checking.
const NEWROWS=(()=>{try{const q=new URLSearchParams(window.location.search).get("newrows");
  if(q==="0")sessionStorage.setItem("jg_oldrows","1");if(q==="1")sessionStorage.removeItem("jg_oldrows");
  return sessionStorage.getItem("jg_oldrows")!=="1";}catch(e){return true;}})();
// "Install app" button: Android/Chrome uses the browser's own install prompt; iPhone gets a one-line tip.
// Hidden when the site is already open as the installed app.
const INSTALL_L={en:"Install app",hi:"ऐप इंस्टॉल करें",te:"యాప్ ఇన్‌స్టాల్ చేయండి"};
const IOS_TIP={en:"On iPhone: tap Share, then \"Add to Home Screen\".",hi:"iPhone पर: Share दबाएँ, फिर \"Add to Home Screen\" चुनें।",te:"iPhoneలో: Share నొక్కి, \"Add to Home Screen\" ఎంచుకోండి."};
const ANDROID_TIP={en:"Tap the ⋮ menu at the top right of your browser, then \"Install app\" or \"Add to Home screen\".",hi:"ब्राउज़र में ऊपर दाईं ओर ⋮ मेनू दबाएँ, फिर \"Install app\" या \"Add to Home screen\" चुनें।",te:"బ్రౌజర్‌లో పైన కుడివైపు ⋮ మెనూ నొక్కి, \"Install app\" లేదా \"Add to Home screen\" ఎంచుకోండి."};
// Install app buttons are hidden until the app is ready on the Play Store (owner, 25 Dec 2026). Set to true to show them again.
const SHOW_INSTALL=false;
function InstallApp(p){ return SHOW_INSTALL?<InstallAppButton {...p}/>:null; }
function InstallAppButton({lang,big}){
  const standalone=typeof window!=="undefined"&&((window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)||window.navigator.standalone);
  const ios=typeof navigator!=="undefined"&&/iphone|ipad|ipod/i.test(navigator.userAgent);
  const [ev,setEv]=useState(()=>typeof window!=="undefined"?window.__jgInstall||null:null);
  const [tip,setTip]=useState(false);
  useEffect(()=>{const f=()=>setEv(window.__jgInstall||null);window.addEventListener("jg-install",f);return()=>window.removeEventListener("jg-install",f);},[]);
  if(standalone)return null;   // already open as the installed app
  const click=async()=>{
    if(ev){try{ev.prompt();await ev.userChoice;}catch(e){}window.__jgInstall=null;setEv(null);}
    else setTip(x=>!x);
  };
  return(<span style={{position:"relative",flexShrink:0,marginRight:4}}>
    <button onClick={click} style={big?{background:"#16a34a",border:"none",padding:"8px 14px",borderRadius:6,whiteSpace:"nowrap",color:"#fff",fontWeight:700,fontSize:13,cursor:"pointer"}:{background:"#16a34a",border:"1px solid #22c55e",padding:"4px 10px",borderRadius:999,whiteSpace:"nowrap",color:"#fff",fontWeight:800,fontSize:12.5,cursor:"pointer"}}>⤓ {L3(INSTALL_L,lang)}</button>
    {tip&&<span role="status" onClick={()=>setTip(false)} style={{position:"fixed",left:12,right:12,top:12,zIndex:1000,background:"#fff",color:"#0f172a",border:"2px solid #16a34a",borderRadius:10,padding:"12px 14px",fontSize:14.5,fontWeight:700,lineHeight:1.45,boxShadow:"0 10px 30px rgba(0,0,0,.35)",display:"block"}}>📲 {L3(ios?IOS_TIP:ANDROID_TIP,lang)} <span style={{color:"#16a34a",fontWeight:900,marginLeft:6}}>OK</span></span>}
  </span>);
}
// No round badge on job rows (her choice, Dec 23). ?badge=1 shows it again in this tab only, to compare.
const NOBADGE=(()=>{try{const q=new URLSearchParams(window.location.search).get("badge");
  if(q==="1")sessionStorage.setItem("jg_badge","1");if(q==="0")sessionStorage.removeItem("jg_badge");
  return sessionStorage.getItem("jg_badge")!=="1";}catch(e){return true;}})();
// A round badge with the recruiter's short name in its own colour: our own drawing, never a copied logo.
const badgeText=x=>{const code=String(x.orgCode||"").trim();
  if(code&&code.length<=8&&/^[A-Za-z0-9]+$/.test(code))return code.toUpperCase();
  const part=code.split(/[-\s/&()]+/).find(v=>/^[A-Z0-9]{2,6}$/.test(v));if(part)return part;
  const w=String(x.org||code||x.title||"").replace(/[^A-Za-z0-9 ]/g," ").split(/\s+/).filter(v=>v&&!/^(of|and|the|for|in|at)$/i.test(v));
  const one=w.find(v=>/^[A-Z0-9]{2,6}$/.test(v));if(one)return one;
  return (w.map(v=>v[0].toUpperCase()).join("").slice(0,4))||"JOB";};
// One calm colour for every badge (her ask, Dec 23: many colours are irritating)
const badgeColor=()=>"#1e3a8a";
function OrgBadge({item}){const t=badgeText(item),bg=badgeColor(t);
  return <div aria-hidden="true" style={{width:46,height:46,borderRadius:"50%",background:bg,color:"#fff",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:t.length<=3?14:t.length<=4?12:t.length<=6?10.5:9,letterSpacing:"-.02em",boxShadow:`0 0 0 3px ${bg}22`,lineHeight:1,textAlign:"center",padding:2}}>{t}</div>;}
const MONTHS={en:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],hi:["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"],te:["జనవరి","ఫిబ్రవరి","మార్చి","ఏప్రిల్","మే","జూన్","జులై","ఆగస్టు","సెప్టెంబర్","అక్టోబర్","నవంబర్","డిసెంబర్"]};
const dateParts=(d,lang)=>{const m=String(d||"").match(/^(\d{1,2})\s+([A-Za-z]{3})[a-z]*,?\s+(\d{4})$/)||String(d||"").match(/^(\d{4})-(\d{2})-(\d{2})/);if(!m)return null;
  let day,mi,y;if(/^\d{4}$/.test(m[1])){y=m[1];mi=+m[2]-1;day=+m[3];}else{day=+m[1];mi=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"].indexOf(m[2].toLowerCase());y=m[3];}
  if(mi<0)return null;return {day,mon:(MONTHS[lang]||MONTHS.en)[mi],year:y};};
// Highlight pill text: "Mazagon Dock Apprentice · 200 posts · 6 Jan", the title without "Recruitment 2026" or repeated counts
const pillName=(j,lang)=>{let x=String(titleIn(j,lang)||"");
  // "..., 4087 Posts, Apply by 8 Jan": the date and the count have their own place in the box
  x=x.replace(/[\s,:–—-]*\b(?:Last date|Apply(?: online)? by)\b.*$/i,"").replace(/\b(posts?|vacancies)\s+[\d,]+(?![\d,]*\w)/gi,"");
  const tail=(x.match(/[:–—]\s(.*)$/)||[])[1]||"";
  x=x.replace(/\s*[:\-–—]\s.*$/,"").replace(/\b(Recruitment|Notification|Bharti|भर्ती|నియామకాలు|రిక్రూట్‌మెంట్)\b/gi,"").replace(/\b(19|20)\d\d(-\d\d)?\b/g,"")
   .replace(/\b[\d,]+\s*(posts?|vacancies|पद|పోస్టులు)\b/gi,"").replace(/\s*,(?:\s*,)+/g,",").replace(/\s+,/g,",").replace(/\s{2,}/g," ").replace(/[\s,:–—-]+$/,"").replace(/\s+(?:(?:vacancies|vacancy|apply(?: online)?)(?: for| by)?|for)$/i,"").trim();
  // a bare recruiter name ("GSSC", "RRC ER") gets the role from after the colon, without counts
  if(x.split(" ").length<=2&&tail){const r=tail.replace(/\b[\d,]+\b/g,"").replace(/\b(posts?|vacancies|apply.*|no fee|and other|& other)\b/gi,"").replace(/\s{2,}/g," ").replace(/[\s,:&-]+$/,"").trim();if(r)x=`${x} ${r.split(" ").slice(0,4).join(" ").replace(/[\s,]+$/,"")}`;}
  return x||titleIn(j,lang);};
const pillText=(j,lang)=>{const p=dateParts(j.lastDate,lang);
  return [pillName(j,lang),j.posts?`${j.posts.toLocaleString("en-IN")} ${L3({en:j.posts===1?"post":"posts",hi:"पद",te:"పోస్టులు"},lang)}`:null,p?`${p.day} ${p.mon}`:null].filter(Boolean).join(" · ");};
// The last date as a big block on the right: day large, month, year, with days left under it
function DateBlock({date,label,daysLeft,lang,t,job}){const p=dateParts(date,lang);
  const col=daysLeft==null?"#334155":urgColor(daysLeft), bg=daysLeft==null?"#e2e8f0":urgBg(daysLeft), line="1px solid #d5dce6";
  return <div style={{flexShrink:0,width:88,textAlign:"center",background:"#eaeef4",alignSelf:"stretch",display:"flex",flexDirection:"column",justifyContent:"center",borderLeft:"1px solid #dde3ec"}}>
    {label&&<div style={{fontSize:11.5,fontWeight:800,color:"#475569",padding:TIGHT?"3px 2px 1px":"5px 2px 3px",lineHeight:1.2}}>{label}</div>}
    {p?<><div style={{fontSize:23,fontWeight:900,color:"#0f2a5c",lineHeight:1.15,padding:TIGHT?"0 0 1px":"2px 0 3px"}}>{p.day}</div><div style={{fontSize:13.5,fontWeight:800,color:"#1e40af",borderTop:line,padding:TIGHT?"2px":"4px 2px",lineHeight:1.15}}>{p.mon}</div><div style={{fontSize:13.5,fontWeight:800,color:"#334155",borderTop:line,padding:TIGHT?"2px":"4px 2px",lineHeight:1.15}}>{p.year}</div></>
      :<div style={{padding:"8px 4px",fontSize:12.5,fontWeight:700,color:"#475569",lineHeight:1.3}}>{date||L3({en:"Date not out yet",hi:"तारीख अभी नहीं आई",te:"తేదీ ఇంకా రాలేదు"},lang)}</div>}
    {job&&<div style={{margin:TIGHT?"3px 6px 4px":"4px 6px 6px",background:bg,color:col,fontSize:12,fontWeight:800,padding:"2px 2px",borderRadius:5,lineHeight:1.25}}>{daysText(job,t,lang)}</div>}
  </div>;}
// short qualification words for a chip, from the post's own qualification text
const QUAL_WORDS=[["10th","10th"],["matric|sslc","10th"],["12th|intermediate|\\binter\\b|10\\s*\\+\\s*2|hsc|puc","12th"],["\\biti\\b|national trade certificate|\\bntc\\b","ITI"],["diploma","Diploma"],["b\\.?\\s?tech|\\bb\\.\\s?e\\b|engineering degree","B.Tech"],["m\\.?\\s?tech|\\bm\\.\\s?e\\b","M.Tech"],["mbbs","MBBS"],["\\bm\\.?d\\b\\.?|\\bm\\.?s\\b(?![-\\s]*(?:cit|office|excel|word))|\\bdnb\\b","MD/MS"],["\\bdm\\b|mch","DM/MCh"],["b\\.?\\s?ed","B.Ed"],["b\\.?\\s?sc","B.Sc"],["m\\.?\\s?sc","M.Sc"],["\\bmba\\b|pgdm","MBA"],["\\bca\\b|chartered accountant","CA"],["ph\\.?\\s?d","PhD"],["nursing|gnm|anm","Nursing"],["any degree|recogni[sz]ed degree|^\\s*degree\\b|graduat|bachelor","Degree"],["post\\s?graduat|master|\\bpg\\b","PG"]];
const qualChip=q=>{const s=String(q||"").replace(/\b(?:pg|post\s?graduate)\s+diploma/gi,"PG");if(!s||/^as per/i.test(s))return null;const out=[];
  for(const [re,label] of QUAL_WORDS){if(new RegExp(re,"i").test(s)&&!out.includes(label))out.push(label);if(out.length>=3)break;}
  return out.length?out.join(", "):shortText(s,28);};
// tighter job rows (owner, 25 Dec 2026): shown only with ?sharetest=1 until she says yes; then set TIGHT_ON to true
const TIGHT_ON=false, TIGHT=TIGHT_ON||(()=>{try{return /[?&]sharetest=1/.test(window.location.search);}catch(e){return false;}})();
const Chip=({children,strong})=><span style={{display:"inline-block",background:"#e6ebf2",border:"1px solid #c9d2df",color:"#1e293b",fontSize:13.5,fontWeight:strong?800:700,padding:TIGHT?"2px 7px":"3px 8px",borderRadius:3,lineHeight:TIGHT?1.3:1.35,maxWidth:"100%",whiteSpace:"normal",overflowWrap:"anywhere"}}>{children}</span>;
const QUAL_L={en:"Qualification",hi:"योग्यता",te:"అర్హత"};
function JobRowNew({job,open,lang,t}){
  const pay=job.cardPay||payShort(job.salary,lang), q=job.cardQual||qualChip(job.qual), walk=isWalkin(job);
  const posts=job.posts?`${job.posts.toLocaleString("en-IN")} ${job.posts===1?L3({en:"post",hi:"पद",te:"పోస్టు"},lang):L3(POSTS,lang)}`:null;
  return(
    <li className="jgrow jgrow2" onClick={rowTap(()=>open(job))} style={{listStyle:"none",background:C.card,borderBottom:"1px solid #dde3ec",padding:"0 0 0 12px",display:"flex",gap:11,alignItems:"stretch",cursor:"pointer"}}>
      {!NOBADGE&&<div style={{padding:"14px 0"}}><OrgBadge item={job}/></div>}
      <div style={{flex:1,minWidth:0,padding:TIGHT?"10px 0":"13px 0"}}>
        <a href={jobPath(job,lang==="en"||!(lang==="te"?job.teluguTitle:job.hindiTitle)?"en":lang)} onClick={inApp(()=>open(job))} style={{fontSize:16.5,fontWeight:800,color:"#1e40af",lineHeight:TIGHT?1.4:1.38,display:"block"}}>
          {job.hot&&<span style={{background:"#c2410c",color:"#fff",fontSize:11.5,fontWeight:800,padding:"1px 6px",borderRadius:4,marginRight:6,verticalAlign:"2px"}}>HOT</span>}{titleIn(job,lang)}
        </a>
        <div style={{display:"flex",flexWrap:"wrap",gap:TIGHT?4:5,marginTop:TIGHT?3:7}}>
          {job.place&&<Chip strong>{job.place}</Chip>}
          {q&&<Chip>{L3(QUAL_L,lang)}: {q}</Chip>}
          {posts&&<Chip>{posts}</Chip>}
        </div>
        <div style={{fontSize:14,color:"#334155",fontWeight:600,marginTop:TIGHT?3:6,lineHeight:TIGHT?1.4:1.45}}>{[job.org,pay].filter(Boolean).join(" · ")}</div>
      </div>
      <DateBlock date={job.lastDate} label={walk?L3({en:"Walk-in",hi:"वॉक-इन",te:"వాక్-ఇన్"},lang):L3({en:"Last date",hi:"अंतिम तिथि",te:"చివరి తేదీ"},lang)} daysLeft={job.daysLeft} lang={lang} t={t} job={job.lastDate?job:null}/>
    </li>);
}
// Results and hall tickets open the official link straight away (her ask, Dec 23). Answer keys are stored as results or hall tickets.
const linkOf=j=>(j&&(j.category==="result"||j.category==="admit")&&/^https?:\/\//i.test(j.applyUrl||""))?j.applyUrl:null;
const goOut=u=>{try{window.open(u,"_blank","noopener");}catch(e){location.href=u;}};
const ARROW=<span aria-hidden="true" style={{color:"#b91c1c",fontWeight:900,marginRight:6}}>▸</span>;
function NewsRowNew({item,open,note,lang}){
  const out=linkOf(item);
  if(out) return(
    <li onClick={rowTap(()=>goOut(out))} style={{listStyle:"none",background:C.card,borderBottom:`1px solid ${C.border}`,padding:TIGHT?"10px 12px":"12px 12px",cursor:"pointer"}}>
      <a href={out} target="_blank" rel="noopener nofollow" onClick={e=>e.stopPropagation()} style={{fontSize:16.5,fontWeight:800,color:"#1e40af",lineHeight:1.38,display:"block"}}>{ARROW}{titleIn(item,lang)}</a>
      {note&&<div style={{marginTop:5,fontSize:13.5,color:C.muted,fontWeight:700}}>{note}</div>}
    </li>);
  return(
    <li onClick={rowTap(()=>open(item))} style={{listStyle:"none",background:C.card,borderBottom:`1px solid ${C.border}`,padding:TIGHT?"10px 12px":"13px 12px",display:"flex",gap:11,alignItems:"flex-start",cursor:"pointer"}}>
      {!NOBADGE&&<OrgBadge item={item}/>}
      <div style={{flex:1,minWidth:0}}>
        <a href={jobPath(item,item.articleUrl?"te":lang==="en"||!(lang==="te"?item.teluguTitle:item.hindiTitle)?"en":lang)} onClick={inApp(()=>open(item))} style={{fontSize:16.5,fontWeight:800,color:"#1e40af",lineHeight:1.38,display:"block"}}>{titleIn(item,lang)}</a>
        {note&&<div style={{marginTop:6}}><Chip>{note}</Chip></div>}
      </div>
    </li>);
}
const JobRow=memo(function JobRow({job,open}){
  const {lang}=useLang();
  const t=useT();
  if(NEWROWS) return <JobRowNew job={job} open={open} lang={lang} t={t}/>;
  const meta=[job.org,job.place?null:job.state,job.posts?`${job.posts.toLocaleString("en-IN")} ${job.posts===1?L3({en:"post",hi:"पद",te:"పోస్టు"},lang):L3(POSTS,lang)}`:null,payShort(job.salary,lang)].filter(Boolean);
  return(
    <li className="jgrow" onClick={rowTap(()=>open(job))} style={{listStyle:"none",background:C.card,borderBottom:`1px solid ${C.border}`,padding:"10px 12px",display:"flex",gap:10,alignItems:"flex-start",cursor:"pointer"}}>
      <div style={{flex:1,minWidth:0}}>
        <a href={jobPath(job,lang==="en"||!(lang==="te"?job.teluguTitle:job.hindiTitle)?"en":lang)} onClick={inApp(()=>open(job))} style={{fontSize:15,fontWeight:800,color:C.navy,lineHeight:1.35,display:"block"}}>
          {job.hot&&<span style={{background:"#c2410c",color:"#fff",fontSize:10,fontWeight:800,padding:"1px 6px",borderRadius:4,marginRight:6,verticalAlign:"2px"}}>HOT</span>}{titleIn(job,lang)}
        </a>
        {job.lastDate&&<div style={{fontSize:13,color:"#b3122e",fontWeight:800,marginTop:3,lineHeight:1.4}}>{lastDateLine(job,lang)}</div>}
        {job.place&&<div style={{fontSize:13,color:C.navy,fontWeight:700,marginTop:2,lineHeight:1.4}}>{L3(PLACE_L,lang)}: {job.place}</div>}
        <div style={{fontSize:12,color:C.muted,marginTop:2,lineHeight:1.45}}>{meta.join(" · ")}</div>
      </div>
      <div style={{flexShrink:0,textAlign:"right"}}>
        <div style={{background:job.daysLeft==null?"#f1f5f9":urgBg(job.daysLeft),color:job.daysLeft==null?"#475569":urgColor(job.daysLeft),fontSize:11,fontWeight:800,padding:"3px 8px",borderRadius:5,whiteSpace:"nowrap"}}>{daysText(job,t,lang)}</div>
        {job.lastDate&&job.daysLeft!=null&&<div style={{fontSize:11,fontWeight:800,color:"#b3122e",marginTop:3,whiteSpace:"nowrap"}}>{job.lastDate}</div>}
      </div>
    </li>
  );
},(a,b)=>a.job===b.job);
// One line for a result, hall ticket, admission or guide
const NewsRow=memo(function NewsRow({item,open,note}){
  const {lang}=useLang();
  if(NEWROWS||linkOf(item)) return <NewsRowNew item={item} open={open} note={note} lang={lang}/>;
  return(
    <li onClick={rowTap(()=>open(item))} style={{listStyle:"none",background:C.card,borderBottom:`1px solid ${C.border}`,padding:"10px 12px",cursor:"pointer"}}>
      <a href={jobPath(item,item.articleUrl?"te":lang==="en"||!(lang==="te"?item.teluguTitle:item.hindiTitle)?"en":lang)} onClick={inApp(()=>open(item))} style={{fontSize:15,fontWeight:800,color:C.navy,lineHeight:1.35,display:"block"}}>{titleIn(item,lang)}</a>
      {note&&<div style={{fontSize:12,color:C.muted,marginTop:3}}>{note}</div>}
    </li>
  );
},(a,b)=>a.item===b.item&&a.note===b.note);

function JobCard({job,onClick,compact}){
  const {lang}=useLang();
  const t=useT();
  const tt=jobTitles(job,lang);
  return(
    <div onClick={()=>onClick(job)} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:compact?"12px 14px":"16px 18px",cursor:"pointer",position:"relative",overflow:"hidden",transition:"transform 0.12s, box-shadow 0.12s"}}
      onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,0.08)";}}
      onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";}}>
      <div style={{position:"absolute",left:0,top:0,bottom:0,width:4,background:job.color,borderRadius:"12px 0 0 12px"}}/>
      <div style={{paddingLeft:10}}>
        <div style={{display:"flex",gap:6,marginBottom:6,flexWrap:"wrap"}}>
          <Tag bg={job.color+"20"} color={job.color}>{job.org}</Tag>
          <Tag bg={job.type==="Govt"?"#dcfce7":"#dbeafe"} color={job.type==="Govt"?"#166534":"#1e40af"}>{job.type}</Tag>
          {job.state&&<Tag bg="#f1f5f9" color="#475569">{job.state}</Tag>}
          {job.hot&&<Tag bg="#fff7ed" color="#c2410c">🔥 HOT</Tag>}
          {!job.free&&<Tag bg={C.goldLight} color="#92400e">⭐ Premium</Tag>}
        </div>
        <div style={{fontSize:compact?13:15,fontWeight:800,color:C.navy,marginBottom:2,lineHeight:1.3}}>{tt.main}</div>
        <div style={{fontSize:11,color:C.subtle,marginBottom:8}}>{tt.sub||"\u00a0"}</div>
        <div style={{display:"flex",gap:14,flexWrap:"wrap",marginBottom:8}}>
          {[["📌",postsText(job,t)],["🎓",shortText(job.qual)||t("qualNotice")],["💰",shortText(job.salary,compact?40:80)]].map(([ic,v])=>(
            <div key={v}><div style={{fontSize:9,color:C.subtle}}>{ic}</div><div style={{fontSize:11,fontWeight:700,color:C.text}}>{v}</div></div>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"flex-end",gap:8}}>
          <div style={{background:job.daysLeft==null?"#f1f5f9":urgBg(job.daysLeft),color:job.daysLeft==null?"#475569":urgColor(job.daysLeft),fontSize:11,fontWeight:800,padding:"3px 9px",borderRadius:5}}>{daysText(job,t,lang)}</div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   AI CHAT
═══════════════════════════════════════════════════════ */
function AIChat({lang}){
  const [messages,setMessages]=useState([{role:"assistant",text:"నమస్కారం! 🎓 నేను JobGuru AI. మీకు jobs, exams, preparation గురించి Telugu లో లేదా English లో సహాయం చేస్తాను. అడగండి!"}]);
  const [input,setInput]=useState("");
  const [loading,setLoading]=useState(false);
  const chatEndRef=useRef(null);
  useEffect(()=>chatEndRef.current?.scrollIntoView({behavior:"smooth"}),[messages]);

  async function send(){
    if(!input.trim())return;
    const userMsg=input.trim();
    setInput("");
    setMessages(m=>[...m,{role:"user",text:userMsg}]);
    setLoading(true);
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:800,messages:[
          {role:"user",content:`You are JobGuru AI assistant for JobGuruWorld.com - India's best job and education platform. You help Indian students with government jobs, exam preparation, study plans, career guidance, and education.

Rules:
- If the user asks in Telugu, reply in Telugu (తెలుగు)
- If the user asks in Hindi, reply in Hindi
- If in English, reply in English
- Always be friendly, helpful, and encouraging
- Keep answers focused on jobs, education, exams, career guidance
- Include specific useful information like exam names, websites, study tips
- For job questions: mention eligibility, salary, preparation tips
- Always end with an encouraging line

User question: ${userMsg}`}
        ]})
      });
      const data=await res.json();
      setMessages(m=>[...m,{role:"assistant",text:data.content[0].text}]);
    }catch(e){
      setMessages(m=>[...m,{role:"assistant",text:"క్షమించండి, కొంచెం error వచ్చింది. దయచేసి మళ్లీ try చేయండి! 🙏"}]);
    }
    setLoading(false);
  }

  const quickQ=["TSPSC Group-II కు ఎలా prepare చేయాలి?","Which govt jobs can I apply with B.Com degree?","What is the syllabus for SSC CGL?","నాకు 6 month study plan ఇవ్వండి","Best books for UPSC preparation?"];

  return(
    <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,overflow:"hidden",height:600,display:"flex",flexDirection:"column"}}>
      <div style={{background:`linear-gradient(135deg,${C.navyMid},${C.navyLight})`,padding:"14px 18px",display:"flex",alignItems:"center",gap:10}}>
        <div style={{width:40,height:40,background:C.gold,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>🤖</div>
        <div>
          <div style={{color:"#fff",fontWeight:800,fontSize:15}}>JobGuru AI Mentor</div>
          <div style={{color:"#93c5fd",fontSize:11}}>English · Hindi · Telugu</div>
        </div>
        <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:5}}>
          <div style={{width:8,height:8,background:"#22c55e",borderRadius:"50%"}}/>
          <span style={{color:"#22c55e",fontSize:11,fontWeight:700}}>Online</span>
        </div>
      </div>

      <div style={{flex:1,overflowY:"auto",padding:14,display:"flex",flexDirection:"column",gap:10}}>
        {messages.map((m,i)=>(
          <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start"}}>
            <div style={{maxWidth:"80%",padding:"10px 13px",borderRadius:m.role==="user"?"12px 12px 0 12px":"12px 12px 12px 0",background:m.role==="user"?C.navyMid:C.greenBg,color:m.role==="user"?"#fff":C.text,fontSize:13,lineHeight:1.6,whiteSpace:"pre-wrap"}}>
              {m.text}
            </div>
          </div>
        ))}
        {loading&&(
          <div style={{display:"flex",gap:5,padding:"10px 13px",borderRadius:"12px 12px 12px 0",background:C.greenBg,width:"fit-content"}}>
            {[0,1,2].map(i=><div key={i} style={{width:8,height:8,background:C.green,borderRadius:"50%",animation:"bounce 0.8s infinite",animationDelay:`${i*0.15}s`}}/>)}
          </div>
        )}
        <div ref={chatEndRef}/>
      </div>

      <div style={{padding:"10px 14px",borderTop:`1px solid ${C.border}`,background:"#fafaf9"}}>
        <div style={{display:"flex",gap:6,marginBottom:8,overflowX:"auto",paddingBottom:4}}>
          {quickQ.map((q,i)=>(
            <button key={i} onClick={()=>setInput(q)} style={{background:C.navyMid+"15",border:`1px solid ${C.navyMid}30`,borderRadius:20,padding:"4px 10px",fontSize:10,fontWeight:600,color:C.navyMid,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>{q.length>30?q.slice(0,30)+"…":q}</button>
          ))}
        </div>
        <div style={{display:"flex",gap:8}}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&send()} placeholder="Telugu లో లేదా English లో అడగండి..." style={{flex:1,padding:"9px 13px",border:`1px solid ${C.border}`,borderRadius:8,fontSize:13,outline:"none"}}/>
          <button onClick={send} disabled={loading||!input.trim()} style={{background:C.gold,color:"#fff",border:"none",borderRadius:8,padding:"9px 16px",fontSize:13,fontWeight:800,cursor:loading||!input.trim()?"not-allowed":"pointer",opacity:loading||!input.trim()?0.6:1}}>Send →</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   ENGLISH PRACTICE
═══════════════════════════════════════════════════════ */
function EnglishPractice(){
  const [level,setLevel]=useState("beginner");
  const [lesson,setLesson]=useState(0);
  const [testMode,setTestMode]=useState(false);
  const [testScore,setTestScore]=useState(null);
  const [testAnswers,setTestAnswers]=useState({});
  const [aiLoading,setAiLoading]=useState(false);
  const [aiFeedback,setAiFeedback]=useState("");

  const lessons=ENGLISH_LESSONS[level];
  const currentLesson=lessons[lesson];

  const testQuestions=[
    {q:"What is the correct sentence?",options:["I am go to office","I am going to office","I going to office","I goes to office"],ans:1},
    {q:"How do you say 'నేను సంతోషంగా ఉన్నాను' in English?",options:["I am happy","I happy am","Happy I am","I happiness"],ans:0},
    {q:"Fill in the blank: 'The exam ___ on Monday'",options:["are","is","am","be"],ans:1},
    {q:"Which is correct for an interview?",options:["Ya I can do it","Yes, I can certainly do that","Yeah sure","I can do"],ans:1},
    {q:"How do you greet formally in the morning?",options:["Hey!","What's up?","Good morning, Sir/Madam","Hello man"],ans:2},
  ];

  async function getAIFeedback(sentence){
    setAiLoading(true);
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:400,messages:[{role:"user",content:`You are an English language teacher helping a Telugu student improve their English. Analyze this sentence and provide feedback:

Sentence: "${sentence}"

Provide:
1. Is it correct? (Yes/No)
2. If wrong, what is the correct version?
3. Grammar tip in simple language (with Telugu explanation if helpful)
4. Encourage the student

Keep response brief and encouraging.`}]})
      });
      const data=await res.json();
      setAiFeedback(data.content[0].text);
    }catch(e){setAiFeedback("AI feedback unavailable right now. Please try again!");}
    setAiLoading(false);
  }

  const [practiceInput,setPracticeInput]=useState("");

  return(
    <div>
      <div style={{background:`linear-gradient(135deg,${C.navy},${C.teal})`,padding:"24px 20px",textAlign:"center",marginBottom:20,borderRadius:12}}>
        <div style={{fontSize:32,marginBottom:8}}>🗣️</div>
        <h2 style={{color:"#fff",fontSize:20,fontWeight:900,margin:"0 0 4px"}}>English Speaking Practice</h2>
        <p style={{color:"#99f6e4",fontSize:13,margin:0}}>Basic నుండి Fluent వరకు — Step by Step Learning</p>
      </div>

      {!testMode?(
        <>
          <div style={{display:"flex",gap:8,marginBottom:20,flexWrap:"wrap"}}>
            {[["beginner","🟢 Beginner","Basic English"],["intermediate","🟡 Intermediate","Office & Interview"],["advanced","🔴 Advanced","UPSC & Fluent"]].map(([lv,lbl,sub])=>(
              <button key={lv} onClick={()=>{setLevel(lv);setLesson(0);setAiFeedback("");}} style={{flex:1,minWidth:120,background:level===lv?C.teal:"#f1f5f9",color:level===lv?"#fff":C.text,border:`2px solid ${level===lv?C.teal:C.border}`,borderRadius:10,padding:"10px 14px",cursor:"pointer",textAlign:"center"}}>
                <div style={{fontWeight:800,fontSize:13}}>{lbl}</div>
                <div style={{fontSize:10,opacity:0.8,marginTop:2}}>{sub}</div>
              </button>
            ))}
            <button onClick={()=>setTestMode(true)} style={{flex:1,minWidth:120,background:C.gold,color:"#fff",border:"none",borderRadius:10,padding:"10px 14px",cursor:"pointer",textAlign:"center"}}>
              <div style={{fontWeight:800,fontSize:13}}>📊 Level Test</div>
              <div style={{fontSize:10,opacity:0.8,marginTop:2}}>Find your level</div>
            </button>
          </div>

          <SCard title={`${currentLesson.title} — ${currentLesson.telugu}`} icon="📚" accent={C.teal}>
            <div style={{display:"flex",gap:8,marginBottom:16,overflowX:"auto"}}>
              {lessons.map((_,i)=>(
                <button key={i} onClick={()=>{setLesson(i);setAiFeedback("");}} style={{background:lesson===i?C.teal:"#f1f5f9",color:lesson===i?"#fff":C.muted,border:"none",borderRadius:20,padding:"4px 12px",fontSize:11,fontWeight:700,cursor:"pointer",flexShrink:0}}>Lesson {i+1}</button>
              ))}
            </div>
            <div style={{marginBottom:16}}>
              <div style={{fontSize:12,fontWeight:700,color:C.muted,marginBottom:8}}>📝 PHRASES TO LEARN</div>
              {currentLesson.phrases.map((p,i)=>(
                <div key={i} style={{display:"flex",gap:10,padding:"8px 12px",marginBottom:6,background:"#f8f5f0",borderRadius:7,alignItems:"center"}}>
                  <span style={{color:C.teal,fontWeight:900,fontSize:16}}>→</span>
                  <span style={{fontSize:14,color:C.text,flex:1}}>{p}</span>
                  <button onClick={()=>window.speechSynthesis?.speak?.(Object.assign(new SpeechSynthesisUtterance(p),{lang:"en-IN"}))} style={{background:C.tealBg,color:C.teal,border:"none",borderRadius:5,padding:"3px 9px",fontSize:11,cursor:"pointer"}}>🔊 Listen</button>
                </div>
              ))}
            </div>
            <div style={{background:C.tealBg,borderRadius:8,padding:"10px 14px",marginBottom:16,fontSize:13,color:C.teal,lineHeight:1.6}}>
              <strong>📋 Practice:</strong> {currentLesson.practice}
            </div>
            <div>
              <div style={{fontSize:12,fontWeight:700,color:C.muted,marginBottom:6}}>✍️ AI GRAMMAR CHECK — Type a sentence, get instant feedback</div>
              <div style={{display:"flex",gap:8,marginBottom:8}}>
                <input value={practiceInput} onChange={e=>setPracticeInput(e.target.value)} placeholder="Type an English sentence here..." style={{flex:1,padding:"8px 12px",border:`1px solid ${C.border}`,borderRadius:7,fontSize:13,outline:"none"}}/>
                <button onClick={()=>practiceInput&&getAIFeedback(practiceInput)} disabled={aiLoading||!practiceInput} style={{background:C.teal,color:"#fff",border:"none",borderRadius:7,padding:"8px 14px",fontSize:12,fontWeight:700,cursor:"pointer"}}>
                  {aiLoading?"…":"Check ✓"}
                </button>
              </div>
              {aiFeedback&&(
                <div style={{background:"#f0fdfa",border:"1px solid #99f6e4",borderRadius:8,padding:"10px 12px",fontSize:13,color:C.text,lineHeight:1.7,whiteSpace:"pre-wrap"}}>{aiFeedback}</div>
              )}
            </div>
          </SCard>
        </>
      ):(
        <SCard title="English Level Test — Find Your Current Level" icon="📊" accent={C.teal}>
          {testScore===null?(
            <>
              {testQuestions.map((q,i)=>(
                <div key={i} style={{marginBottom:16,paddingBottom:16,borderBottom:i<4?`1px solid ${C.border}`:"none"}}>
                  <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:8}}>Q{i+1}. {q.q}</div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                    {q.options.map((o,j)=>(
                      <button key={j} onClick={()=>setTestAnswers(a=>({...a,[i]:j}))} style={{background:testAnswers[i]===j?C.teal:"#f8f5f0",color:testAnswers[i]===j?"#fff":C.text,border:`1px solid ${testAnswers[i]===j?C.teal:C.border}`,borderRadius:7,padding:"7px 10px",fontSize:12,cursor:"pointer",textAlign:"left"}}>{String.fromCharCode(65+j)}. {o}</button>
                    ))}
                  </div>
                </div>
              ))}
              <button onClick={()=>{
                const score=testQuestions.filter((q,i)=>testAnswers[i]===q.ans).length;
                setTestScore(score);
              }} style={{width:"100%",background:C.gold,color:"#fff",border:"none",borderRadius:8,padding:"11px",fontSize:14,fontWeight:800,cursor:"pointer"}}>Submit Test →</button>
            </>
          ):(
            <div style={{textAlign:"center",padding:20}}>
              <div style={{fontSize:48,marginBottom:12}}>{testScore>=4?"🏆":testScore>=2?"👍":"📚"}</div>
              <div style={{fontSize:32,fontWeight:900,color:C.teal,marginBottom:4}}>{testScore}/5</div>
              <div style={{fontSize:18,fontWeight:700,color:C.navy,marginBottom:8}}>
                {testScore>=4?"Advanced Level — Excellent!":testScore>=2?"Intermediate Level — Good Progress!":"Beginner Level — Great Starting Point!"}
              </div>
              <div style={{fontSize:13,color:C.muted,marginBottom:16,lineHeight:1.7}}>
                {testScore>=4?"You can handle complex English. Focus on UPSC interview preparation and editorial reading.":testScore>=2?"You have basic English skills. Practice office conversations and interview English next.":"Start from Beginner lessons. Daily 15-minute practice will make you fluent in 6 months!"}
              </div>
              <div style={{display:"flex",gap:10,justifyContent:"center"}}>
                <button onClick={()=>{setTestScore(null);setTestAnswers({});}} style={{background:"#f1f5f9",color:C.text,border:"none",borderRadius:7,padding:"9px 18px",fontSize:13,fontWeight:700,cursor:"pointer"}}>Retake Test</button>
                <button onClick={()=>{setTestMode(false);setLevel(testScore>=4?"advanced":testScore>=2?"intermediate":"beginner");}} style={{background:C.teal,color:"#fff",border:"none",borderRadius:7,padding:"9px 18px",fontSize:13,fontWeight:700,cursor:"pointer"}}>Start Learning →</button>
              </div>
            </div>
          )}
        </SCard>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   DETAIL PAGE
═══════════════════════════════════════════════════════ */
// Shared links open the ready-made article page in the reader's language, so WhatsApp and Google can read it
const linkLang = job => {
  let l="en"; try{l=localStorage.getItem("jgw_lang")||"en";}catch(e){}
  if(job.articleUrl) l="te";
  else if(l==="te"&&!job.teluguTitle) l="en"; // posts for other states have no Telugu page
  else if(l==="hi"&&!job.hindiTitle) l="en";
  return l;
};
const jobLink = job => `https://www.jobguruworld.com${jobPath(job,linkLang(job))}`;

// Share and Copy on a job page (her format, Dec 24): title, qualification, salary, last date, then ONE link
// (this job's page, in the language open on the site) on its own line with a blank line before it, so WhatsApp
// shows it blue with the photo preview. No homepage, PDF or apply links; every value comes from the job's own data.
// Short facts (her rules, Dec 24): qualification at most 50 characters, cut at a whole word with no "…";
// pay without notes in brackets such as "(depends on the post)". The short forms come first from the card text,
// then from the English article's own fact box and pay box, and only then from the long database line.
// api/site.js has the same helpers, keep both alike.
const waStrip=h=>String(h||"").replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ").trim();
const waCut=(v,n)=>{let x=waStrip(v);if(x.length<=n)return x;x=x.slice(0,n+1);x=x.slice(0,Math.max(x.lastIndexOf(" "),1));
  if((x.match(/\(/g)||[]).length>(x.match(/\)/g)||[]).length)x=x.slice(0,x.lastIndexOf("("));
  return x.replace(/(\s+(and|or|for|of|in|with|to))+\s*$/i,"").replace(/[\s,;:/(\-–&]+$/,"").trim();};
const waNoNotes=v=>waStrip(v).replace(/\s*\([^)]*\)/g,"").replace(/[,;]\s*(depend|as per|based on|varies)[\s\S]*$/i,"").trim();
const waEnFacts=html=>{const part=(String(html||"").match(/<article[^>]*id="en"[\s\S]*?<\/article>/)||[])[0]||"";let qual="";
  for(const m of part.matchAll(/<small>([\s\S]*?)<\/small>\s*<span>([\s\S]*?)<\/span>/g)){if(/qualif|eligib/i.test(waStrip(m[1]))){qual=waStrip(m[2]);break;}}
  const pay=waStrip((part.match(/<div class="pay"[\s\S]*?<strong>([\s\S]*?)<\/strong>/)||[])[1]);return {qual,pay};};
const waPay=p=>{const x=waNoNotes(p);return !x?"":/\d/.test(x)?"Rs. "+waCut(x.replace(/^(rs\.?|₹|inr)\s*/i,"").replace(/\s+to\s+(?=(rs\.?\s*|₹\s*)?\d)/gi," - "),60):waCut(x,60);};
const waShareText = job => {
  // title in English like the labels (her sample, Dec 24); the link opens the page in the language open on the site
  const title=job.title||"";
  const facts=!["result","admit","guide"].includes(job.category), en=facts?waEnFacts(job.articleHtml):{};
  const posts=facts&&job.posts&&!new RegExp(`\\b${job.posts}\\b`).test(title.replace(/,/g,""))?` - ${job.posts} Posts`:"";
  const qual=facts?waCut(job.cardQual||en.qual||job.qual,50):"";
  const pay=job.category==="job"?waPay(job.cardPay||en.pay||job.salary):"";
  const mid=[qual?`🔹 Qualification: ${qual}`:null,pay?`🔹 Salary: ${pay}`:null,facts&&job.lastDate?`⏰ Last Date: ${job.lastDate}`:null].filter(Boolean);
  const lines=[`📢 ${title}${posts}`,...(mid.length?["",...mid]:[]),"","Full Details:","",jobLink(job),"","Share to friends 🙏"];
  return lines.join("\n");
};
const isMobileDevice = () => { try{ return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform||"")); }catch(e){ return false; } };
// Phones: the phone's own share sheet (WhatsApp is in it). Computers, or if that is not there: WhatsApp's own link.
const shareJob = async job => {
  const text=waShareText(job);
  if(isMobileDevice()&&navigator.share){
    try{ await navigator.share({text}); return; }catch(e){ if(e&&e.name==="AbortError") return; }
  }
  const wa=`https://wa.me/?text=${encodeURIComponent(text)}`;
  const w=window.open(wa,"_blank");
  if(w){ try{ w.opener=null; }catch(e){} } else window.location.href=wa;
};
// One message with everything: title, key facts, full article, official PDF and apply links
const shareText = (job,withLink=true) => job.shareText ? [
  job.shareText,
  ``,
  withLink?`📖 పూర్తి వివరాలు / Full guide:\n${jobLink(job)}`:null,
  ``,
  `🌐 మరిన్ని / More:\nhttps://www.jobguruworld.com/`
].filter(x=>x!==null).join("\n") : [
  `📢 ${job.telugu}`,
  job.title,
  ``,
  job.category==="guide"||!job.lastDate?null:`📅 చివరి తేదీ / Last date: ${job.lastDate}`,
  job.category==="guide"?null:(job.posts?`👥 ఖాళీలు / Vacancies: ${job.posts}`:null),
  ``,
  withLink?`📖 పూర్తి వివరాలు / Full details:\n${jobLink(job)}`:null,
  job.pdfUrl?`📄 అధికారిక ప్రకటన / Official notification (PDF):\n${job.pdfUrl}`:null,
  job.applyUrl?`✅ దరఖాస్తు / Apply online:\n${job.applyUrl}`:null,
  ``,
  `🌐 మరిన్ని ఉద్యోగాలు / More jobs:\nhttps://www.jobguruworld.com/`
].filter(x=>x!==null).join("\n");

// Turn the full article (the language shown on screen) into WhatsApp-ready text:
// *bold* headings and key points, bullet lists, numbered steps, tables as lines.
const articleToText = (doc) => {
  const pages=[...doc.querySelectorAll("article")];
  const art=pages.find(a=>!a.hidden)||pages[0]||doc.body;
  if(!art) return "";
  const clean=s=>s.replace(/[ \t ]+/g," ").replace(/ *\n */g,"\n").trim();
  const bold=s=>{s=clean(s);return s?`*${s}*`:"";};
  const inline=el=>{
    let out="";
    el.childNodes.forEach(n=>{
      if(n.nodeType===3){out+=n.textContent;return;}
      if(n.nodeType!==1) return;
      const t=n.tagName.toLowerCase();
      if(t==="br"){out+="\n";return;}
      if(t==="style"||t==="script"||n.classList.contains("dot")) return;
      const inner=inline(n);
      if(t==="b"||t==="strong"||n.classList.contains("k")||n.classList.contains("b")){const w=clean(inner);out+=w?` *${w}* `:"";}
      else if(n.classList.contains("note")) out+=` (${clean(inner)}) `;
      else out+=inner;
    });
    return out;
  };
  const text=el=>clean(inline(el)).replace(/ +([,.:;)])/g,"$1").replace(/\( +/g,"(");
  const lines=[];
  let orgLine="";const intro=[];
  const add=s=>{if(s!=null) lines.push(s);};
  const table=tb=>{
    const heads=[...tb.querySelectorAll("thead th")].map(text);
    tb.querySelectorAll("tbody tr, tr").forEach(tr=>{
      if(tr.closest("thead")) return;
      const c=[...tr.querySelectorAll("td")].map(td=>text(td).replace(/\n+/g," "));
      if(!c.length) return;
      const total=tr.classList.contains("total");
      if(c.length===2) add(`• ${c[0]}: *${c[1]}*`);
      else if(heads.length===c.length) add(`${total?"➡️":"•"} ${total?`*${c[0]}*`:c[0]}: ${c.slice(1).map((v,i)=>`${heads[i+1]} ${v}`).join(", ")}`);
      else add(`• ${c.join(" | ")}`);
    });
  };
  const walk=el=>{
    [...el.children].forEach(n=>{
      const t=n.tagName.toLowerCase(), cl=n.classList;
      if(["style","script","button"].includes(t)||cl.contains("lang")||cl.contains("crest")||cl.contains("split")) return;
      if(t==="h1"){add(`📢 ${bold(text(n))}`);add("");return;}
      if(t==="h2"){add("");add(`📌 ${bold(text(n).replace(/[:：]\s*$/,""))}:`);return;}
      if(t==="h3"){add(bold(text(n)));return;}
      if(t==="p"){add(cl.contains("note")?`ℹ️ ${text(n)}`:text(n));return;}
      if(t==="table"){table(n);return;}
      if(cl.contains("org")){const box=[...n.children].find(c=>!c.classList.contains("crest"))||n;const st=box.querySelector("strong");const cp=box.cloneNode(true);const cs=cp.querySelector("strong");if(cs)cs.remove();const rest=clean(cp.textContent);orgLine=`🏛️ ${st?bold(text(st)):""}${rest?` · ${rest}`:""}`;return;}
      if(cl.contains("pay")){const sm=n.querySelector("small"),st=n.querySelector("strong"),sp=n.querySelector("span");add("");add(`💰 ${sm?text(sm).replace(/^💰\s*/,""):""}:`);if(st)add(text(st));if(sp)add(text(sp));add("");return;}
      if(cl.contains("intro")){intro.push(...[...n.querySelectorAll("p")].map(text).filter(Boolean));return;}
      if(cl.contains("slip")){add("");[...n.children].forEach(d=>{const sm=d.querySelector("small"),sp=d.querySelector("span");add(`🔹 ${sm?text(sm):""}: ${sp?bold(text(sp)):""}`);});return;}
      if(cl.contains("deadline")){const f=n.querySelector("span");add(`⏰ ${f?text(f):text(n)}`);return;}
      if(cl.contains("alert")){const items=n.querySelectorAll("li");if(items.length) items.forEach(li=>add(`⚠️ ${text(li)}`)); else add(`⚠️ ${text(n)}`);return;}
      if(cl.contains("links")){n.querySelectorAll("a").forEach(a=>{const s=a.querySelector("span");add(`🔗 ${s?text(s):text(a)}:\n${a.href}`);});return;}
      if(cl.contains("timeline")){n.querySelectorAll("li").forEach(li=>{const b=li.querySelector("b"),s=li.querySelector("span");add(`📅 ${b?bold(text(b)):""} – ${s?text(s):""}`);});return;}
      if(t==="ul"){n.querySelectorAll(":scope > li").forEach(li=>add(`• ${text(li)}`));return;}
      if(t==="ol"){n.querySelectorAll(":scope > li").forEach((li,i)=>add(`${i+1}. ${text(li)}`));return;}
      if(cl.contains("foot")){add("");add(text(n));return;}
      if(cl.contains("centres")){[...n.children].forEach(d=>{const h=d.querySelector("h3"),p=d.querySelector("p");add(`📍 ${h?bold(text(h)):""}: ${p?text(p):""}`);});return;}
      const hasBlocks=[...n.children].some(c=>/^(div|p|ul|ol|table|h[1-6]|section|header)$/i.test(c.tagName));
      if(hasBlocks) walk(n); else {const s=text(n); if(s) add(s);}
    });
  };
  walk(art);
  if(intro.length){const h=lines.findIndex(l=>l.startsWith("📢"));lines.splice(h<0?0:h+1,0,...(h<0?[]:[""]),...intro.flatMap(p=>[p,""]));}
  return lines.join("\n").replace(/\n{3,}/g,"\n\n").split("\n").filter(l=>!(/jobguruworld\.com/i.test(l)&&!/https?:\/\//i.test(l))).join("\n").trim();
};

// Full article text for WhatsApp groups (her sample, Dec 25): the article as plain lines (📢 title, 🔹 facts,
// 📌 sections, bullet lists, dates) with no bold stars and no other links, then ONE link to our site at the end.
// COPY_LINK: "home" ends with the home page (her sample); "job" would end with this post's own page.
const COPY_LINK="job"; // Dec 27: her ask, both links (top and bottom) open this exact article
const COPY_MORE={te:"మరిన్ని ఉద్యోగాలు",hi:"और नौकरियाँ",en:"More jobs"};
const COPY_DETAILS={te:"పూర్తి వివరాలు, దరఖాస్తు లింక్",hi:"पूरी जानकारी और आवेदन लिंक",en:"Full details and apply link"};
const fullCopyText = (job, iframeDoc, lang="te") => {
  if(lang==="te"&&!job.teluguTitle&&!job.articleUrl) lang="en"; // no Telugu article on this post
  let body="";
  try{
    const doc=iframeDoc&&iframeDoc.querySelector("article")?iframeDoc:(job.articleHtml?new DOMParser().parseFromString(job.articleHtml,"text/html"):null);
    if(doc) body=articleToText(doc);
  }catch(e){}
  if(!body) return shareText(job);
  const keep=[];
  for(const raw of body.split("\n")){
    let l=raw.replace(/\*([^*\n]+)\*/g,"$1").replace(/\*/g,"").replace(/[ \t]+$/,"");
    if(/^\s*🔗/.test(l)) continue;                       // the article's link list
    if(/^\s*https?:\/\/\S+\s*$/.test(l)) continue;      // a bare link on its own line
    l=l.replace(/\s*https?:\/\/\S+/g,"").trimEnd();
    keep.push(l);
  }
  const text=keep.join("\n").replace(/\n{3,}/g,"\n\n").replace(/(^|\n)📌[^\n]*\n(?=\n|$)/g,"$1").replace(/\n{3,}/g,"\n\n").trim().replace(/\n+📌[^\n]*$/,"").trim(); // a last heading left empty (Official links) goes too (29 Dec 2026)
  const link=COPY_LINK==="job"?jobLink(job):"https://www.jobguruworld.com/";
  // Dec 27 (her report: the link at the end of the long message stays plain text in WhatsApp): put this post's own
  // page right under the title, so WhatsApp makes it blue and builds the photo preview from it (WhatsApp uses the
  // first link). The home page link stays at the end. Invisible spacing characters are taken out; Telugu's own
  // joining characters (U+200C, U+200D) are kept.
  const top=`🔗 ${COPY_DETAILS[lang]||COPY_DETAILS.en}:\n${jobLink(job)}`;
  const ls=text.split("\n"), h=ls.findIndex(l=>l.startsWith("📢"));
  if(h>=0) ls.splice(h+1,0,top,""); else ls.unshift(top,"");
  const out=`${ls.join("\n").replace(/\n{3,}/g,"\n\n")}\n\n🌐 ${COPY_LINK==="job"?(COPY_DETAILS[lang]||COPY_DETAILS.en):(COPY_MORE[lang]||COPY_MORE.en)}:\n${link}`;
  return out.replace(/[\u200B\u2060\uFEFF]/g,"").replace(/\u00A0/g," ");
};

// Short copy for WhatsApp and Telegram groups: only the key facts this post has (its length follows the post),
// then a line that sends readers to the full article on our site. Facts come from the article's own key-facts box,
// in the language on screen; the article itself is not changed.
const SHORT_L={
  en:{vac:"Vacancies",posts:"Posts",venue:"Venue",time:"Time",more_n:n=>`+${n} more`,qual:"Qualification",pay:"Pay",last:"Last date",read:"Eligibility, how to apply and the official link are on our website. Read the full details here 👇",more:"New govt jobs every day"},
  te:{vac:"ఖాళీలు",posts:"పోస్టులు",venue:"వేదిక",time:"సమయం",more_n:n=>`+ మరో ${n}`,qual:"అర్హత",pay:"జీతం",last:"చివరి తేదీ",read:"అర్హతలు, దరఖాస్తు విధానం, అధికారిక లింక్ మా వెబ్‌సైట్‌లో ఉన్నాయి. పూర్తి వివరాలు ఇక్కడ చదవండి 👇",more:"రోజూ కొత్త ప్రభుత్వ ఉద్యోగాలు"},
  hi:{vac:"पद",posts:"पद का नाम",venue:"स्थान",time:"समय",more_n:n=>`+${n} और`,qual:"योग्यता",pay:"वेतन",last:"अंतिम तिथि",read:"पात्रता, आवेदन का तरीका और आधिकारिक लिंक हमारी वेबसाइट पर हैं। पूरी जानकारी यहाँ पढ़ें 👇",more:"रोज़ नई सरकारी नौकरियाँ"},
};
const shortCopyText=(job,iframeDoc,lang="en")=>{
  if(lang==="te"&&!job.teluguTitle&&!job.articleUrl) lang="en"; // no Telugu article on this post
  const L=SHORT_L[lang]||SHORT_L.en, tx=el=>el?el.textContent.replace(/\s+/g," ").trim():"";
  let title="",org="",deadline="",facts=[];const add={};
  try{
    const doc=iframeDoc&&iframeDoc.querySelector("article")?iframeDoc:(job.articleHtml?new DOMParser().parseFromString(job.articleHtml,"text/html"):null);
    if(doc){
      const pages=[...doc.querySelectorAll("article")], art=doc.querySelector(`article[lang="${lang}"]`)||pages.find(x=>!x.hidden)||pages[0]||doc.body;
      title=tx(art.querySelector("h1"));
      org=tx(art.querySelector(".org strong"));
      art.querySelectorAll(".slip > div").forEach(d=>{const k=tx(d.querySelector("small")),v=tx(d.querySelector("span"));if(k&&v)facts.push([k,shortText(v,70)]);});
      deadline=tx(art.querySelector(".deadline span"));
      // the facts people decide on, from this article's own sections: post names, qualification, pay
      const sec=re=>[...art.querySelectorAll("section")].find(x=>re.test(tx(x.querySelector("h2"))));
      const has=re=>facts.some(([k])=>re.test(k));
      const ps=sec(/post|పోస్టు|पद/i), rows=ps?[...ps.querySelectorAll("table tr")].map(r=>tx(r.querySelector("td"))).filter(x=>x&&!/^(total|grand total|మొత్తం|कुल)\b/i.test(x)&&!/^\d+$/.test(x)):[];
      const n=[...new Set(rows)];if(n.length&&n.length<=40){add.posts=n.slice(0,3).join(", ")+(n.length>3?` ${L.more_n(n.length-3)}`:"");}
      const qs=sec(/qualif|eligib|విద్యార్హత|అర్హత|योग्यता|पात्रता/i), q=qs&&(qs.querySelector("li")||qs.querySelector("p"));
      if(q&&!has(/qualif|అర్హత|योग्यता/i)) add.qual=shortText(tx(q),110);
      const pay=tx(art.querySelector(".pay strong"));
      if(pay&&!has(/pay|salary|జీతం|वेतन/i)) add.pay=shortText(pay,60);
      // walk-ins: venue and reporting time, as the notice prints them (taken from the English article; names and times read the same)
      if(isWalkin(job)){const en=doc.querySelector('article[lang="en"]')||art;
        en.querySelectorAll(".lbl, td:first-child").forEach(l=>{const k=tx(l),row=l.closest("tr"),v=row?tx(row.querySelectorAll("td")[1]):tx(l.parentElement).replace(k,"").replace(/^[:\s-]+/,"");
          if(!v) return; if(!add.venue&&/venue|place of interview|interview at/i.test(k)) add.venue=shortText(v,110); if(!add.time&&/reporting time|time of interview|^time\b|registration time/i.test(k)) add.time=shortText(v,60);});}
    }
  }catch(e){}
  if(!title) title=titleIn(job,lang);
  if(!facts.length&&job.posts) facts.push([L.vac,String(job.posts)]);
  if(add.posts) facts.unshift([L.posts,add.posts]);
  const qual=add.qual||(lang==="en"&&!facts.some(([k])=>/qualif/i.test(k))&&job.qual?shortText(job.qual,110):"");
  if(qual) facts.push([L.qual,qual]);
  const pay=add.pay||(!facts.some(([k])=>/pay|salary|జీతం|वेतन/i.test(k))&&job.salary&&job.salary!=="As per notification"?payShort(job.salary,lang,60):"");
  if(pay) facts.push([L.pay,pay]);
  if(job.place&&job.category==="job") facts.push([L3(PLACE_L,lang),job.place]);
  if(add.venue) facts.push([L.venue,add.venue]);
  if(add.time) facts.push([L.time,add.time]);
  const isGuide=job.category==="guide";
  const lines=[
    `📢 *${title}*`,
    org&&!title.includes(org)?`🏛️ ${org}`:null,
    isGuide||!(job.lastDate||deadline)?null:`⏰ *${job.lastDate?lastDateLine(job,lang):deadline}*`,
    "",
    ...facts.map(([k,v])=>`🔹 ${k}: *${v}*`),
    "",
    `👉 ${L.read}`,
    jobLink(job),
    "",
    `🌐 ${L.more}: https://www.jobguruworld.com/`,
  ].filter(x=>x!==null);
  return lines.join("\n").replace(/\n{3,}/g,"\n\n").trim();
};

// Copy the full share message exactly as formatted (with a fallback for older phones)
const copyText = async text => {
  try{ if(navigator.clipboard&&window.isSecureContext){ await navigator.clipboard.writeText(text); return true; } }catch(e){}
  try{
    const t=document.createElement("textarea");
    t.value=text; t.setAttribute("readonly",""); t.style.position="fixed"; t.style.opacity="0";
    document.body.appendChild(t); t.select(); t.setSelectionRange(0,text.length);
    const ok=document.execCommand("copy"); document.body.removeChild(t); return ok;
  }catch(e){ return false; }
};

// If the phone will not copy, show the message in a box with all of it selected, so it can be copied by hand
function CopyByHand({text,lang,onClose}){
  const box=useRef(null);
  useEffect(()=>{try{box.current.focus();box.current.select();box.current.setSelectionRange(0,text.length);}catch(e){}},[text]);
  const L={en:["Copy this message","Press and hold the text, choose Copy, then paste it in WhatsApp.","Close"],hi:["यह संदेश कॉपी करें","टेक्स्ट को दबाकर रखें, Copy चुनें, फिर WhatsApp में पेस्ट करें।","बंद करें"],te:["ఈ సందేశాన్ని కాపీ చేయండి","టెక్స్ట్‌ను నొక్కి పట్టుకుని Copy ఎంచుకోండి, తర్వాత WhatsAppలో పేస్ట్ చేయండి.","మూసివేయండి"]}[lang]||["Copy this message","Press and hold the text, choose Copy, then paste it in WhatsApp.","Close"];
  return(
    <div role="dialog" aria-modal="true" aria-label={L[0]} onClick={e=>{if(e.target===e.currentTarget)onClose();}} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.55)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div style={{background:"#fff",borderRadius:10,padding:16,width:"100%",maxWidth:520}}>
        <div style={{fontWeight:800,fontSize:16,color:C.navy,marginBottom:6}}>{L[0]}</div>
        <div style={{fontSize:13,color:"#444",marginBottom:8}}>{L[1]}</div>
        <textarea ref={box} readOnly value={text} onFocus={e=>e.target.select()} style={{width:"100%",height:220,fontSize:14,padding:8,boxSizing:"border-box",border:"1px solid #ccc",borderRadius:6}}/>
        <button type="button" onClick={onClose} style={{marginTop:10,background:C.navy,color:"#fff",border:"none",borderRadius:6,padding:"8px 16px",fontSize:14,fontWeight:700,cursor:"pointer"}}>{L[2]}</button>
      </div>
    </div>
  );
}

// Dec 30 her ask: a big RRB Group D box on every page of the site (not on post 242 itself, and not on the front page, whose big banner already shows it), until applications close
const RRB_ID=242, RRB_CLOSE=Date.parse("2027-02-03T23:59:00+05:30");
// owner, 31 Dec 2026 ("put original RRB Group D 2026 banner, not this dummy"): the box is the real RRB Group D poster, the same picture as the front page
const RRB_IMG="/images/rrb-group-d-2026-27-aspirants";
function RrbGroupDBox({job,lang}){
  if(job&&job.id===RRB_ID||Date.now()>RRB_CLOSE) return null;
  const T=o=>L3(o,lang);
  return(
    <a href={jobPath({id:RRB_ID},lang)} className="jgrrb" aria-label="RRB Group D 2026" style={{display:"flex",flexDirection:"column",margin:"12px 16px 0",borderRadius:12,overflow:"hidden",background:C.navy,color:"#fff",textDecoration:"none"}}>
      <style>{`.jgrrb .t{padding:12px 16px;display:flex;flex-direction:column;gap:3px}.jgrrb img{display:block;width:100%;height:auto}@media(min-width:721px){.jgrrb .t{flex-direction:row;justify-content:center;align-items:baseline;gap:16px;padding:14px 18px}.jgrrb img{max-width:860px;margin:0 auto}}`}</style>
      <span className="t"><strong style={{fontSize:"clamp(17px,2.3vw,23px)",lineHeight:1.2,color:C.gold}}>{T({en:"RRB Group D 2026: 35,600 Posts",hi:"RRB Group D 2026: 35,600 पद",te:"RRB Group D 2026: 35,600 పోస్టులు"})}</strong><span style={{fontSize:15}}>{T(HN.read)} →</span></span>
      <img src={RRB_IMG+"-700.webp"} srcSet={`${RRB_IMG}-480.webp 480w, ${RRB_IMG}-700.webp 700w, ${RRB_IMG}.webp 900w`} sizes="(max-width:720px) 100vw, 860px" alt="" width="700" height="368" fetchpriority="high" decoding="async"/>
    </a>);
}

function ArticleView({job,onBack,onOpen}){
  const ref=useRef(null);
  const [h,setH]=useState(1200);
  const [copied,setCopied]=useState("");
  const [manual,setManual]=useState("");
  const {lang}=useLang();
  const t=useT();
  // Keep the article's own language buttons in step with the site switch
  useEffect(()=>{try{ref.current&&ref.current.contentWindow&&ref.current.contentWindow.postMessage({jgwLang:lang},"*");}catch(e){}},[lang]);
  const fit=()=>{try{const d=ref.current.contentDocument;setH(d.documentElement.scrollHeight+8);}catch(e){}};
  const watch=useRef(null);
  const loaded=()=>{fit();try{watch.current&&watch.current.disconnect();const w=ref.current.contentWindow,d=ref.current.contentDocument;
    if(w&&w.ResizeObserver){watch.current=new w.ResizeObserver(()=>fit());watch.current.observe(d.body||d.documentElement);}}catch(e){}};
  // fallback for very old phones without ResizeObserver: a slow check
  useEffect(()=>{const t=setInterval(()=>{if(!watch.current)fit();},2500);return()=>{clearInterval(t);try{watch.current&&watch.current.disconnect();}catch(e){}};},[]);
  return(
    <div style={{maxWidth:760,margin:"0 auto",padding:"12px 0 24px"}}>
      <div style={{display:"flex",alignItems:"center",gap:8,padding:"0 16px",flexWrap:"wrap"}}>
        <BackButton lang={lang} onClick={()=>goBack(onBack)}/>
        {/* Dec 27: her ask, WhatsApp share button hidden on the article page; Telegram and Copy full stay */}
        <a href="https://t.me/jobguruworld" target="_blank" rel="noopener noreferrer" style={{background:"#1577ab",color:"#fff",borderRadius:6,padding:"8px 14px",fontSize:13,fontWeight:700}}>Join Telegram</a>
        {job.downloadPdf&&<a href={job.downloadPdf} download target="_blank" rel="noreferrer" style={{background:C.red||"#c62828",color:"#fff",borderRadius:6,padding:"8px 14px",fontSize:13,fontWeight:700}}>{{en:"Download PDF",hi:"PDF डाउनलोड",te:"PDF డౌన్‌లోడ్"}[lang]||"Download PDF"}</a>}
        <InstallApp lang={lang} big/>
        {[["full",fullCopyText,t("copy"),t("copied")]].map(([k,make,label,done])=>(
          <button key={k} onClick={()=>{let d=null;try{d=ref.current&&ref.current.contentDocument;}catch(e){}const text=make(job,d,lang);copyText(text).then(ok=>{if(ok){setCopied(k);setTimeout(()=>setCopied(""),3000);}else setManual(text);});}} style={{background:copied===k?"#1f9e54":"#fff",color:copied===k?"#fff":C.navy,border:`2px solid ${copied===k?"#1f9e54":C.navy}`,borderRadius:6,padding:"6px 12px",fontSize:13,fontWeight:700,cursor:"pointer"}}>{copied===k?done:label}</button>
        ))}
        {manual&&<CopyByHand text={manual} lang={lang} onClose={()=>setManual("")}/>}
      </div>
      {job.category!=="guide"&&jobClosed(job)&&<div role="alert" style={{margin:"12px 16px 0",background:"#fdecea",border:"2px solid #c62828",borderRadius:8,padding:"10px 14px",color:"#8e1c1c",fontSize:14,fontWeight:700,lineHeight:1.5}}><b style={{display:"inline-block",background:"#c62828",color:"#fff",fontWeight:900,padding:"2px 10px",borderRadius:5,marginRight:6}}>{{en:"CLOSED",hi:"बंद",te:"ముగిసింది"}[lang]||"CLOSED"}</b>{{en:`This job is closed. Applications closed on ${job.lastDate}.`,hi:`यह भर्ती बंद हो चुकी है। आवेदन की अंतिम तिथि ${job.lastDate} थी।`,te:`ఈ ఉద్యోగ దరఖాస్తులు ముగిశాయి. చివరి తేదీ ${job.lastDate}.`}[lang]} <a href="/latest" style={{color:C.blue,textDecoration:"underline"}}>{{en:"See the latest jobs",hi:"नई नौकरियाँ देखें",te:"తాజా ఉద్యోగాలు చూడండి"}[lang]}</a></div>}
      {!gtLang()&&needsMt(job,lang)&&<div className="notranslate" style={{margin:"12px 16px 0",background:"#fff8e1",border:"1px solid #f0c36d",borderRadius:8,padding:"8px 12px",fontSize:13,color:"#6b4e00",lineHeight:1.5}}>{lang==="te"?"ఈ గైడ్‌ను Google ఉచిత అనువాదంతో తెలుగులో చూపిస్తున్నాం. కొన్ని పదాలు తప్పుగా ఉండవచ్చు.":"यह गाइड Google के मुफ़्त अनुवाद से हिंदी में दिखाई जा रही है। कुछ शब्द गलत हो सकते हैं।"}</div>}
      <RrbGroupDBox job={job} lang={lang}/>
      <iframe ref={ref} title={job.title} srcDoc={gtLang()&&job.articleHtml?job.articleHtml.replace(/<\/body>/i,GT_SCRIPT+"</body>"):needsMt(job,lang)?job.articleHtml.replace(/<\/body>/i,gtScriptFor(lang)+"</body>"):job.articleHtml} onLoad={loaded} style={{width:"100%",height:h,border:"none",display:"block"}}/>
      {job.category!=="guide"&&<div style={{padding:"16px 16px 0"}}><ToolPromo lang={lang}/></div>}
      {job.category!=="guide"&&<RelatedJobs job={job} onOpen={onOpen}/>}
    </div>
  );
}

// "Related jobs" under an article: open jobs of the same state, or else the same sector
function RelatedJobs({job,onOpen}){
  const jobs=useLiveJobs();
  const {lang}=useLang();
  const same=j=>j.id!==job.id;
  let list=job.state&&job.state!=="All India"?jobs.filter(j=>same(j)&&j.state===job.state):[];
  if(list.length<3) list=list.concat(jobs.filter(j=>same(j)&&j.cat===job.cat&&!list.includes(j)));
  list=list.slice(0,6);
  if(!list.length) return null;
  return(
    <div style={{padding:"8px 16px 0"}}>
      <h2 style={{fontSize:20,fontWeight:800,color:C.navy,margin:"16px 0 8px"}}>{L3({en:"Related jobs",hi:"मिलती-जुलती नौकरियाँ",te:"ఇలాంటి ఉద్యోగాలు"},lang)}</h2>
      <ul style={{margin:0,padding:0,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden"}}>
        {list.map(j=><JobRow key={j.id} job={j} open={x=>{onOpen&&onOpen(x);window.scrollTo(0,0);}}/>)}
      </ul>
    </div>
  );
}

// A result or hall ticket page is only the title, the date and the official link (her ask, Dec 23); the stored write-up stays for later use
function ShortLinkPage({job,onBack}){
  const {lang}=useLang();
  // owner, 2 Jan 2027 ("Copy not working in this page"): results, hall tickets and keys get the same Copy button as articles
  const t=useT();
  const [copied,setCopied]=useState(false), [manual,setManual]=useState("");
  const doCopy=()=>{const text=fullCopyText(job,null,lang);copyText(text).then(ok=>{if(ok){setCopied(true);setTimeout(()=>setCopied(false),3000);}else setManual(text);});};
  const out=linkOf(job), res=job.category==="result";
  const date=res?job.resultDate:job.examDate;
  // a few short lines from the article's own fact strip and opening, in the visitor's language
  const info=useMemo(()=>{try{
    if(!job.articleHtml)return null;
    const d=new DOMParser().parseFromString(job.articleHtml,"text/html");
    const a=d.querySelector(`article#${lang}`)||d.querySelector("article#en")||d.body;
    const facts=[...a.querySelectorAll(".slip > div")].map(x=>[x.querySelector("small")?.textContent.trim(),x.querySelector("span")?.textContent.trim()]).filter(f=>f[0]&&f[1]&&f[1].length<90).slice(0,4);
    let intro=(a.querySelector(".intro")?.textContent||"").replace(/\s+/g," ").trim();
    if(intro.length>420){const c=intro.slice(0,420);intro=c.slice(0,Math.max(c.lastIndexOf(". "),c.lastIndexOf("। "))+1)||c;}
    return {facts,intro};
  }catch(e){return null;}},[job.articleHtml,lang]);
  // owner, 2 Jan 2027: answer key pages say "Click Here for Official Key" (same as api/site.js)
  const isKey=/answer\s*key/i.test(job.title||"");
  const btn=isKey?{en:"Click Here for Official Key",hi:"आधिकारिक उत्तर कुंजी के लिए यहां क्लिक करें",te:"అధికారిక కీ కోసం ఇక్కడ క్లిక్ చేయండి"}:res?{en:"Check Result",hi:"रिजल्ट देखें",te:"ఫలితం చూడండి"}:{en:"Download Admit Card",hi:"एडमिट कार्ड डाउनलोड करें",te:"హాల్ టికెట్ డౌన్‌లోడ్"};
  return(
    <div style={{maxWidth:760,margin:"0 auto",padding:"16px"}}>
      <button className="jgbackbtn" onClick={onBack} style={{background:C.navy,color:"#fff",border:"none",borderRadius:8,padding:"10px 18px",fontWeight:800,fontSize:15,cursor:"pointer"}}>← {L3({en:"Back",hi:"वापस",te:"వెనక్కి"},lang)}</button>
      <button type="button" onClick={doCopy} style={{marginLeft:8,background:copied?"#1f9e54":"#fff",color:copied?"#fff":C.navy,border:`2px solid ${copied?"#1f9e54":C.navy}`,borderRadius:8,padding:"8px 14px",fontSize:15,fontWeight:800,cursor:"pointer"}}>{copied?t("copied"):t("copy")}</button>
      {manual&&<CopyByHand text={manual} lang={lang} onClose={()=>setManual("")}/>}
      <h1 style={{fontSize:24,lineHeight:1.3,color:C.navy,margin:"18px 0 6px"}}>{titleIn(job,lang)}</h1>
      {date&&<div style={{fontSize:14,color:C.muted,fontWeight:700}}>{L3(res?{en:"Released",hi:"जारी",te:"విడుదల"}:{en:"Date",hi:"तारीख",te:"తేదీ"},lang)}: {fmtDate(date)}</div>}
      <a href={out} target="_blank" rel="noopener nofollow" style={{display:"block",textAlign:"center",background:"#15803d",color:"#fff",fontWeight:900,fontSize:20,padding:"16px 12px",borderRadius:10,margin:"20px 0 12px",textDecoration:"none"}}>{L3(btn,lang)} →</a>
      {job.pdfUrl&&job.pdfUrl!==out&&/^https?:\/\//i.test(job.pdfUrl)&&<a href={job.pdfUrl} target="_blank" rel="noopener nofollow" style={{display:"block",textAlign:"center",border:`2px solid ${C.navy}`,color:C.navy,fontWeight:800,fontSize:16,padding:"12px",borderRadius:10,textDecoration:"none"}}>{L3({en:"Official notice (PDF)",hi:"आधिकारिक सूचना (PDF)",te:"అధికారిక నోటీసు (PDF)"},lang)}</a>}
      <div style={{margin:"6px -16px 0"}}><RrbGroupDBox job={job} lang={lang}/></div>
      {info&&info.facts.length>0&&<ul style={{listStyle:"none",padding:0,margin:"14px 0 0",fontSize:15,lineHeight:1.5}}>{info.facts.map((f,i)=><li key={i} style={{padding:"6px 0",borderBottom:`1px solid ${C.border}`}}><b>{f[0]}:</b> {f[1]}</li>)}</ul>}
      {info&&info.intro&&<p style={{fontSize:15.5,lineHeight:1.7,color:"#334155",margin:"12px 0 0"}}>{info.intro}</p>}
    </div>);
}
function JobDetailPage({job,onBack,onOpen}){
  // Long guides are kept as page files on the site (details_json.article_url) and loaded here
  const [html,setHtml]=useState(null);
  const [full,setFull]=useState(null);
  useEffect(()=>{
    setHtml(null); setFull(null);
    if(job?.partial&&job.id&&!job.articleUrl){
      supabase.from('updates').select('*').eq('id',job.id).maybeSingle().then(({data})=>{setFull(data?mapJob(data):{...job,partial:false});});
      return;
    }
    if(job?.articleUrl&&!job.articleHtml){
      fetch(job.articleUrl).then(r=>r.ok?r.text():null).then(t=>{if(t)setHtml(t);}).catch(()=>{});
    }
  },[job]);
  if(linkOf(job)) return <ShortLinkPage job={full||job} onBack={onBack}/>;
  if(job?.partial&&!job.articleUrl){
    if(!full) return <div style={{maxWidth:760,margin:"0 auto",padding:"40px 16px",textAlign:"center",color:C.muted}}>{LOADING.en}</div>;
    return full.articleHtml?<ArticleView job={full} onBack={onBack} onOpen={onOpen}/>:<OldJobDetailPage job={full} onBack={onBack}/>;
  }
  if(job?.articleHtml) return <ArticleView job={job} onBack={onBack} onOpen={onOpen}/>;
  if(job?.articleUrl) return html
    ? <ArticleView job={{...job,articleHtml:html}} onBack={onBack} onOpen={onOpen}/>
    : <div style={{maxWidth:760,margin:"0 auto",padding:"40px 16px",textAlign:"center",color:C.muted}}>{LOADING.en}</div>;
  return <OldJobDetailPage job={job} onBack={onBack}/>;
}

function OldJobDetailPage({job,onBack}){
  const [tab,setTab]=useState("overview");
  const [age,setAge]=useState("");
  const [qual,setQual]=useState("");
  const [cat,setCat]=useState("");
  const [elig,setElig]=useState(null);
  const [secs,setSecs]=useState((job.daysLeft||18)*86400);
  const [lang,setLang]=useState(LANGUAGES[0]);
  const [translation,setTranslation]=useState("");
  const [translating,setTranslating]=useState(false);
  const [showLang,setShowLang]=useState(false);
  useEffect(()=>{const t=setInterval(()=>setSecs(s=>Math.max(0,s-1)),1000);return()=>clearInterval(t);},[]);
  const cd={d:Math.floor(secs/86400),h:Math.floor((secs%86400)/3600),m:Math.floor((secs%3600)/60),s:secs%60};

  async function translate(){
    if(lang.code==="en")return;
    setTranslating(true);
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1500,messages:[{role:"user",content:`Translate this complete job notification into ${lang.name} (${lang.native}). Use simple everyday language. Keep ₹ amounts, exam names, numbers as-is.\n\nJob: ${job.title}\nPosts: ${job.posts}\nQualification: ${job.qual}\nAge: ${job.age}\nSalary: ${job.salary}\nLast Date: ${job.lastDate}\nState: ${job.state}\nThis is a ${job.type} job. Students should apply before the deadline. Full details at jobguruworld.com`}]})});
      const d=await r.json();setTranslation(d.content[0].text);
    }catch(e){setTranslation("Translation failed. Please try again.");}
    setTranslating(false);
  }

  const TABS=[{id:"overview",l:"Overview",ic:"📋"},{id:"syllabus",l:"Syllabus",ic:"📚"},{id:"roadmap",l:"Study Plan",ic:"🗺"},{id:"cutoff",l:"Cut-offs",ic:"🎯"},{id:"papers",l:"Papers",ic:"📝"},{id:"joblife",l:"Job Life",ic:"💼"},{id:"similar",l:"Similar",ic:"🔗"},{id:"language",l:"My Language",ic:"🌐"}];

  return(
    <div>
      <div style={{background:job.color,padding:"16px 20px 0"}}>
        <div style={{maxWidth:1040,margin:"0 auto"}}>
          <button className="jgbackbtn" onClick={()=>goBack(onBack)} style={{background:"rgba(255,255,255,0.2)",border:"none",color:"#fff",borderRadius:8,minHeight:40,padding:"6px 16px",fontSize:15,fontWeight:800,cursor:"pointer",marginBottom:10}}>← Back</button>
          <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8}}>
            <Tag bg="rgba(255,255,255,0.2)" color="#fff">{job.org}</Tag>
            <Tag bg="rgba(255,255,255,0.2)" color="#fff">{job.type}</Tag>
            <Tag bg="rgba(255,255,255,0.2)" color="#fff">{job.state}</Tag>
            {job.hot&&<Tag bg="rgba(255,255,255,0.2)" color="#fff">🔥 HOT</Tag>}
          </div>
          <h1 style={{color:"#fff",fontSize:20,margin:"0 0 2px",fontWeight:900,lineHeight:1.2}}>{job.title}</h1>
          <p style={{color:"rgba(255,255,255,0.7)",fontSize:12,margin:"0 0 14px"}}>{job.telugu}</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:2}}>
            {[["Posts",job.posts?job.posts.toLocaleString("en-IN"):"See notice"],["Salary",job.salary.split("–")[0]+"…"],["Age",job.age],["Edu",job.edu?.slice(0,10)||"Degree"],["Fee","₹200/Free"],["Exam","June 2025"]].map(([l,v])=>(
              <div key={l} style={{background:"rgba(0,0,0,0.25)",padding:"8px 10px",textAlign:"center"}}>
                <div style={{fontSize:8,color:"rgba(255,255,255,0.6)",fontWeight:700,textTransform:"uppercase",marginBottom:2}}>{l}</div>
                <div style={{fontSize:11,fontWeight:800,color:"#fff"}}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{background:"#fff",borderBottom:`1px solid ${C.border}`,padding:"9px 20px"}}>
        <div style={{maxWidth:1040,margin:"0 auto",display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
          <div style={{display:"flex",gap:4,alignItems:"center"}}>
            <span style={{fontSize:10,color:C.red,fontWeight:800}}>⏱ Closes:</span>
            {[["d",cd.d],["h",cd.h],["m",cd.m],["s",cd.s]].map(([u,v])=>(
              <div key={u} style={{background:C.red,color:"#fff",borderRadius:4,padding:"2px 6px",textAlign:"center",minWidth:28}}>
                <div style={{fontSize:12,fontWeight:900}}>{String(v).padStart(2,"0")}</div>
                <div style={{fontSize:7,opacity:0.8}}>{u}</div>
              </div>
            ))}
          </div>
          <div style={{flex:1}}/>
          <button onClick={()=>shareJob(job)} style={{background:"#25D366",color:"#fff",border:"none",borderRadius:6,padding:"6px 12px",fontSize:11,fontWeight:700,cursor:"pointer"}}>📤 WhatsApp</button>
          <a href="https://tspsc.gov.in" target="_blank" rel="noreferrer" style={{background:"#f1f5f9",color:C.blue,borderRadius:6,padding:"6px 12px",fontSize:11,fontWeight:700,textDecoration:"none"}}>📄 Notification</a>
          <a href="https://tspsc.gov.in/apply" target="_blank" rel="noreferrer" style={{background:C.gold,color:"#fff",borderRadius:6,padding:"6px 14px",fontSize:11,fontWeight:900,textDecoration:"none"}}>✅ Apply Now →</a>
        </div>
      </div>

      <div style={{background:"#fff",borderBottom:`1px solid ${C.border}`,position:"sticky",top:54,zIndex:20}}>
        <div style={{maxWidth:1040,margin:"0 auto",display:"flex",overflowX:"auto"}}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{padding:"10px 12px",border:"none",background:"none",cursor:"pointer",whiteSpace:"nowrap",fontSize:11,fontWeight:tab===t.id?800:500,color:tab===t.id?C.navyMid:C.subtle,borderBottom:tab===t.id?`2.5px solid ${C.gold}`:"2.5px solid transparent"}}>
              {t.ic} {t.l}
            </button>
          ))}
        </div>
      </div>

      <div style={{maxWidth:1040,margin:"0 auto",padding:"20px 16px",display:"grid",gridTemplateColumns:"1fr 300px",gap:20}}>
        <div>
          {tab==="overview"&&(
            <div>
              <SCard title="Complete Notification Details — పూర్తి వివరాలు" icon="📋" accent={C.navyMid}>
                <table style={{width:"100%",borderCollapse:"collapse"}}>
                  <tbody>
                    {[["Organisation","TSPSC — Telangana State Public Service Commission"],["Post Names","Deputy Tahsildar, MRO, Sub-Registrar, Municipal Commissioner"],["Total Vacancies","783 Posts"],["Qualification","Any Bachelor's Degree from a recognised university"],["Age Limit","18 to 44 years"],["Age Relaxation","SC/ST/BC: up to 49 years | PH: 10 years extra"],["Last Date","15 February 2025"],["Exam Date","June 2025 (Expected)"],["Fee OC/EWS","₹200"],["Fee SC/ST/PH","FREE — ₹0"],["Salary","₹35,120–₹1,03,740/month"],["In-hand","~₹42,000–₹48,000/month"]].map(([l,v])=>(
                      <tr key={l} style={{borderBottom:`1px solid ${C.border}`}}>
                        <td style={{padding:"7px 10px",color:C.muted,fontWeight:700,width:"38%",background:"#f8f6f2",fontSize:12}}>{l}</td>
                        <td style={{padding:"7px 10px",color:C.text,fontSize:12,lineHeight:1.5}}>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </SCard>
              <SCard title="⚠️ Common Mistakes to Avoid" icon="⚠️" accent={C.red}>
                {["Ignoring Telangana-specific topics — 40% of paper is Telangana only","Starting new books 1 month before exam — stick to your existing material","Skipping previous papers practice — the single biggest mistake","Not revising — reading once is never enough, revise minimum 3 times","Ignoring Current Affairs — 20–25 questions every exam from last 12 months"].map((m,i)=>(
                  <div key={i} style={{display:"flex",gap:9,padding:"6px 0",borderBottom:i<4?`1px solid ${C.redBg}`:"none"}}>
                    <span style={{color:C.red,fontWeight:900,flexShrink:0}}>✗</span>
                    <span style={{fontSize:13,color:C.text,lineHeight:1.6}}>{m}</span>
                  </div>
                ))}
              </SCard>
            </div>
          )}
          {tab==="syllabus"&&(
            <div>
              <div style={{background:"#fff3cd",border:"1px solid #ffc107",borderRadius:8,padding:"9px 13px",marginBottom:14,fontSize:12,color:"#856404"}}>
                📌 2 Papers × 150 marks = 300 total · 2.5 hours per paper · Negative marking ⅓ per wrong answer
              </div>
              {[{p:"Paper I — General Studies",m:150,t:["Telangana History & Culture","Indian History","Indian Polity & Constitution","Geography (Telangana + India)","Indian Economy","Science & Technology","Environment & Ecology","Current Affairs (12 months)","Mental Ability & Reasoning"]},{p:"Paper II — Telangana Movement",m:150,t:["Telangana Movement History","State Formation 2014","Socio-economic Development","Govt Schemes: Rythu Bandhu, Mission Bhagiratha","Tribal Issues & Welfare","Backward Classes Welfare","Women Empowerment Schemes","Urban & Rural Development"]}].map((s,i)=>(
                <SCard key={i} title={`${s.p} — ${s.m} Marks`} icon="📚" accent={i===0?C.navyMid:C.purple}>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"6px 14px",marginBottom:12}}>
                    {s.t.map((t,j)=>(
                      <div key={j} style={{display:"flex",gap:7}}><span style={{color:C.green,fontWeight:900,flexShrink:0}}>✓</span><span style={{fontSize:13,color:C.text,lineHeight:1.5}}>{t}</span></div>
                    ))}
                  </div>
                  <div style={{background:C.greenBg,borderRadius:6,padding:"8px 12px",fontSize:12,color:C.green}}><strong>Best book:</strong> Telugu Academy Material + NCERT 9–12 (free at ncert.nic.in)</div>
                </SCard>
              ))}
            </div>
          )}
          {tab==="roadmap"&&(
            <div>
              {[{m:"Month 1",color:"#16a34a",f:"History & Polity",h:"4 hrs/day",t:["NCERT 9–10 History daily","Telugu Academy Telangana History","Laxmikanth Polity Ch 1–10","A daily newspaper, 30 min"]},{m:"Month 2",color:"#0284c7",f:"Geography & Economy",h:"4 hrs/day",t:["NCERT Geography 9–12","Telangana Budget highlights","Central govt schemes","Ramesh Singh Economy"]},{m:"Month 3",color:"#7c3aed",f:"Telangana Movement",h:"5 hrs/day",t:["Telugu Academy Movement material","State formation timeline","Welfare schemes complete list","Tribal welfare programs"]},{m:"Month 4",color:"#b45309",f:"Science & Current Affairs",h:"5 hrs/day",t:["NCERT Class 10 Science","Science & Tech developments","Last 12 months current affairs","Environment & Ecology"]},{m:"Month 5",color:"#dc2626",f:"Previous Papers",h:"6 hrs/day",t:["Solve all 5 previous year papers","Identify weak areas and revise","Topic-wise mock tests 30/day","Join online test series"]},{m:"Month 6",color:C.navy,f:"Final Revision",h:"6 hrs/day",t:["2 full mock tests per week","Revise notes — no new topics","Time management practice","8 hrs sleep — stay healthy"]}].map((r,i)=>(
                <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:"16px 18px",marginBottom:12,borderLeft:`5px solid ${r.color}`}}>
                  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                    <span style={{background:r.color,color:"#fff",fontSize:10,fontWeight:900,padding:"3px 11px",borderRadius:20}}>{r.m}</span>
                    <span style={{fontSize:14,fontWeight:800,color:C.navy}}>{r.f}</span>
                    <span style={{marginLeft:"auto",fontSize:10,color:C.subtle,background:"#f1f5f9",padding:"2px 8px",borderRadius:5}}>⏱ {r.h}</span>
                  </div>
                  {r.t.map((t,j)=>(
                    <div key={j} style={{display:"flex",gap:8,padding:"4px 0",borderBottom:j<r.t.length-1?`1px solid #f8f5f0`:"none"}}>
                      <span style={{color:r.color,fontWeight:900,flexShrink:0}}>→</span>
                      <span style={{fontSize:13,color:C.text,lineHeight:1.6}}>{t}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
          {tab==="cutoff"&&(
            <SCard title="Last 8 Years Cut-off Marks — కట్-ఆఫ్ మార్కులు" icon="🎯" accent={C.navyMid}>
              <p style={{fontSize:12,color:C.muted,marginBottom:12}}>Out of 900 total marks. Target: <strong style={{color:C.navy}}>420+ (General)</strong> for safe selection.</p>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
                <thead><tr style={{background:C.navyMid}}>{["Year","General","BC","SC","ST","Trend"].map(h=><th key={h} style={{padding:"8px 10px",color:"#fff",textAlign:"left",fontSize:11}}>{h}</th>)}</tr></thead>
                <tbody>
                  {[{y:2023,g:412,b:389,s:358,st:341},{y:2022,g:398,b:375,s:342,st:328},{y:2021,g:421,b:401,s:367,st:352},{y:2020,g:387,b:362,s:331,st:315},{y:2019,g:405,b:381,s:349,st:334},{y:2018,g:378,b:354,s:322,st:308},{y:2017,g:365,b:341,s:309,st:294},{y:2016,g:352,b:328,s:297,st:281}].map((c,i)=>(
                    <tr key={c.y} style={{background:i%2===0?"#fff":"#f8f5f0"}}>
                      <td style={{padding:"7px 10px",fontWeight:800,color:C.navy}}>{c.y}</td>
                      {[[c.g,"#1d4ed8"],[c.b,"#7c3aed"],[c.s,C.red],[c.st,C.gold]].map(([v,col],j)=>(
                        <td key={j} style={{padding:"7px 10px"}}><span style={{fontWeight:700,color:col}}>{v}</span></td>
                      ))}
                      <td style={{padding:"7px 10px",fontSize:11,fontWeight:700,color:i>0&&[412,398,421,387,405,378,365,352][i-1]>c.g?C.green:C.red}}>{i>0?(([412,398,421,387,405,378,365,352][i-1]>c.g)?"▼ Easier":"▲ Tougher"):"—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </SCard>
          )}
          {tab==="papers"&&(
            <SCard title="Previous Year Papers & AI Model Tests" icon="📝" accent={C.navyMid}>
              {[2023,2022,2021,2020,2019,2018].map(yr=>(
                <div key={yr} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:`1px solid ${C.border}`}}>
                  <div>
                    <div style={{fontSize:13,fontWeight:700,color:C.navy}}>TSPSC Group-II {yr} — Paper I & II</div>
                    <div style={{fontSize:11,color:C.subtle,marginTop:2}}>150 Questions · 150 Marks · 2.5 Hours</div>
                  </div>
                  <div style={{display:"flex",gap:6}}>
                    <button style={{background:C.blueBg,color:C.blue,border:"none",borderRadius:5,padding:"4px 10px",fontSize:11,fontWeight:700,cursor:"pointer"}}>View</button>
                    <button style={{background:"#dcfce7",color:C.green,border:"none",borderRadius:5,padding:"4px 10px",fontSize:11,fontWeight:700,cursor:"pointer"}}>PDF</button>
                  </div>
                </div>
              ))}
              <div style={{marginTop:14,background:C.greenBg,borderRadius:8,padding:12}}>
                <div style={{fontSize:12,fontWeight:800,color:C.green,marginBottom:8}}>🤖 AI Model Tests by JobGuru</div>
                {["Full GS Mock — 150 Questions","Telangana History Special — 50 Questions","Polity Quick Test — 40 Questions","Current Affairs Monthly — 40 Questions"].map((p,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",fontSize:12,borderBottom:i<3?`1px solid #dcfce7`:"none"}}>
                    <span>📝 {p}</span><span style={{color:C.green,fontWeight:700,cursor:"pointer"}}>Start →</span>
                  </div>
                ))}
              </div>
            </SCard>
          )}
          {tab==="joblife"&&(
            <div>
              <SCard title="Daily Job Work After Selection" icon="💼" accent={C.navyMid}>
                <p style={{fontSize:13,color:C.text,lineHeight:1.7,marginBottom:10}}>As MRO/Dy. Tahsildar: Land revenue collection, property registrations, issuing caste/income certificates, land surveys, flood/cyclone relief coordination at mandal level.</p>
                <p style={{fontSize:13,color:C.text,lineHeight:1.7}}>As Sub-Registrar: Property document registration, stamp duty collection, maintaining land records, legal document verification.</p>
              </SCard>
              <SCard title="Complete Salary & Allowances" icon="💰" accent={C.green}>
                <table style={{width:"100%",borderCollapse:"collapse"}}>
                  {[["Basic Pay","₹35,120/month"],["DA (12%)","₹4,214/month"],["HRA (24%)","₹8,429/month"],["Travel Allowance","₹2,500–₹5,000/month"],["Gross Salary","₹52,000–₹58,000/month"],["In-hand Take-home","₹42,000–₹48,000/month"]].map(([l,v],i)=>(
                    <tr key={l} style={{borderBottom:`1px solid ${C.border}`,background:i%2===0?"#fff":"#f8f5f0"}}>
                      <td style={{padding:"7px 10px",color:C.muted,fontWeight:700,fontSize:12,width:"45%"}}>{l}</td>
                      <td style={{padding:"7px 10px",color:C.text,fontWeight:600,fontSize:12}}>{v}</td>
                    </tr>
                  ))}
                </table>
              </SCard>
              <SCard title="Career Growth Path — కెరీర్ వృద్ధి" icon="📈" accent={C.purple}>
                {[["Dy. Tahsildar/MRO","Year 0","₹35,120–₹1,03,740"],["Tahsildar","5–10 yrs","₹44,920–₹1,30,290"],["Revenue Divisional Officer","12–18 yrs","₹56,100–₹1,77,500"],["District Revenue Officer","20–25 yrs","₹67,700–₹2,08,700"],["Joint Collector","28+ yrs","₹1,44,200–₹2,18,200"]].map(([r,y,p],i)=>(
                  <div key={i} style={{display:"flex",gap:12,padding:"10px 0",borderBottom:i<4?`1px solid ${C.border}`:"none"}}>
                    <div style={{width:28,height:28,background:i===0?C.navyMid:i===4?C.gold:"#f1f5f9",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:i===0||i===4?"#fff":C.muted,flexShrink:0}}>{i+1}</div>
                    <div>
                      <div style={{fontSize:13,fontWeight:800,color:C.navy}}>{r}</div>
                      <div style={{fontSize:11,color:C.muted}}>{y} · <strong style={{color:C.green}}>{p}</strong></div>
                    </div>
                  </div>
                ))}
              </SCard>
            </div>
          )}
          {tab==="similar"&&(
            <SCard title="Similar Jobs You Can Also Apply For" icon="🔗" accent={C.navyMid}>
              {[{title:"APPSC Group-II 2025",org:"APPSC",posts:312,last:"20 Feb",match:96,days:23},{title:"TSPSC Group-IV 2025",org:"TSPSC",posts:9168,last:"Apr",match:94,days:55},{title:"Telangana DSC Teachers",org:"DEO",posts:11000,last:"Mar",match:87,days:41},{title:"SSC CHSL 2025",org:"SSC",posts:3712,last:"10 Feb",match:79,days:13}].map((s,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 0",borderBottom:i<3?`1px solid ${C.border}`:"none"}}>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:800,color:C.navy}}>{s.title}</div>
                    <div style={{fontSize:11,color:C.muted,marginTop:2}}>{s.org} · {s.posts.toLocaleString()} posts · Last: {s.last}</div>
                  </div>
                  <div style={{textAlign:"center"}}>
                    <div style={{fontSize:17,fontWeight:900,color:C.green}}>{s.match}%</div>
                    <div style={{fontSize:9,color:C.subtle}}>match</div>
                  </div>
                  <div>
                    <div style={{background:urgBg(s.days),color:urgColor(s.days),fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:4,marginBottom:5}}>{s.days}d left</div>
                    <button style={{background:C.gold,color:"#fff",border:"none",borderRadius:5,padding:"4px 11px",fontSize:11,fontWeight:700,cursor:"pointer"}}>View →</button>
                  </div>
                </div>
              ))}
            </SCard>
          )}
          {tab==="language"&&(
            <SCard title="Read in Your Language — మీ భాషలో చదవండి" icon="🌐" accent={C.navyMid}>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(115px,1fr))",gap:7,marginBottom:16}}>
                {LANGUAGES.map(l=>(
                  <button key={l.code} onClick={()=>{setLang(l);setTranslation("");}} style={{background:lang.code===l.code?C.navyMid:"#f8f5f0",border:lang.code===l.code?`2px solid ${C.gold}`:`1px solid ${C.border}`,borderRadius:8,padding:"8px 9px",cursor:"pointer",textAlign:"left"}}>
                    <div style={{display:"flex",gap:5,alignItems:"center"}}>
                      <span style={{fontSize:15}}>{l.flag}</span>
                      <div>
                        <div style={{fontSize:12,fontWeight:800,color:lang.code===l.code?"#fff":C.navy,lineHeight:1.2}}>{l.native}</div>
                        <div style={{fontSize:9,color:lang.code===l.code?"#93c5fd":C.subtle}}>{l.name}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              {lang.code!=="en"&&!translation&&(
                <button onClick={translate} disabled={translating} style={{background:translating?"#94a3b8":C.gold,color:"#fff",border:"none",borderRadius:9,padding:"12px 24px",fontSize:13,fontWeight:900,cursor:translating?"default":"pointer",width:"100%",marginBottom:14}}>
                  {translating?`⏳ Translating into ${lang.native}...`:`🌐 Translate into ${lang.native} →`}
                </button>
              )}
              {translation&&(
                <div style={{background:C.greenBg,border:"1px solid #bbf7d0",borderRadius:10,padding:16}}>
                  <div style={{fontSize:11,color:C.green,fontWeight:800,marginBottom:10}}>✅ {lang.native} Translation</div>
                  <div style={{fontSize:14,color:C.text,lineHeight:2.0,whiteSpace:"pre-wrap"}}>{translation}</div>
                </div>
              )}
              {lang.code==="en"&&<div style={{background:"#f0f9ff",border:"1px solid #bae6fd",borderRadius:8,padding:"10px 14px",fontSize:13,color:"#0369a1"}}>ℹ️ English is the default. Select any language above for translation.</div>}
            </SCard>
          )}
        </div>

        {/* SIDEBAR */}
        <div>
          <div style={{background:C.card,border:`2px solid ${C.gold}`,borderRadius:12,padding:14,marginBottom:14}}>
            <div style={{fontSize:13,fontWeight:900,color:C.navy,marginBottom:11}}>🎯 Am I Eligible?</div>
            {[["YOUR AGE",<input key="age" value={age} onChange={e=>setAge(e.target.value)} placeholder="e.g. 26" type="number" style={{width:"100%",padding:"7px 10px",border:`1px solid ${C.border}`,borderRadius:6,fontSize:12,outline:"none"}}/>],["QUALIFICATION",<select key="qual" value={qual} onChange={e=>setQual(e.target.value)} style={{width:"100%",padding:"7px 10px",border:`1px solid ${C.border}`,borderRadius:6,fontSize:12,outline:"none"}}><option value="">Select degree</option>{["B.A.","B.Com","B.Sc","B.Tech","BCA","Any Degree","12th Pass","10th Pass"].map(o=><option key={o}>{o}</option>)}</select>],["CATEGORY",<select key="cat" value={cat} onChange={e=>setCat(e.target.value)} style={{width:"100%",padding:"7px 10px",border:`1px solid ${C.border}`,borderRadius:6,fontSize:12,outline:"none"}}><option value="">Select</option>{[["oc","OC/General"],["ews","EWS"],["bc","BC"],["sc","SC"],["st","ST"],["ph","PH/Disabled"]].map(([v,l])=><option key={v} value={v}>{l}</option>)}</select>]].map(([l,inp])=>(
              <div key={l} style={{marginBottom:8}}>
                <label style={{fontSize:10,color:C.muted,fontWeight:700,display:"block",marginBottom:3}}>{l}</label>
                {inp}
              </div>
            ))}
            <button onClick={()=>{const a=parseInt(age);const mx=cat==="sc"||cat==="st"?49:cat==="bc"?49:44;setElig({ok:!isNaN(a)&&a>=18&&a<=mx&&qual!=="",ageOk:!isNaN(a)&&a>=18&&a<=mx,qualOk:qual!==""});}} style={{width:"100%",background:C.navyMid,color:"#fff",border:"none",borderRadius:7,padding:"9px",fontSize:12,fontWeight:800,cursor:"pointer"}}>Check My Eligibility →</button>
            {elig&&(
              <div style={{marginTop:9,padding:"9px 11px",borderRadius:7,background:elig.ok?C.greenBg:C.redBg,border:`1px solid ${elig.ok?"#bbf7d0":"#fecaca"}`}}>
                <div style={{fontSize:13,fontWeight:800,color:elig.ok?C.green:C.red,marginBottom:3}}>{elig.ok?"✅ You ARE Eligible!":"❌ Not Eligible"}</div>
                <div style={{fontSize:11,color:C.text,lineHeight:1.6}}>
                  {!elig.ageOk&&"• Age outside allowed range.\n"}
                  {!elig.qualOk&&"• Select your qualification.\n"}
                  {elig.ok&&`Apply before ${job.lastDate}!`}
                </div>
              </div>
            )}
          </div>

          <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:14,marginBottom:14}}>
            <div style={{fontSize:12,fontWeight:900,color:C.navy,marginBottom:11}}>📊 Difficulty Meter</div>
            <div style={{textAlign:"center",marginBottom:9}}>
              <div style={{fontSize:38,fontWeight:900,color:diffColor(job.diff)}}>{job.diff}</div>
              <div style={{fontSize:12,fontWeight:700,color:diffColor(job.diff)}}>{diffLabel(job.diff)}</div>
            </div>
            <div style={{height:9,background:"#f1f5f9",borderRadius:5,overflow:"hidden",marginBottom:9}}>
              <div style={{height:"100%",width:`${job.diff}%`,background:`linear-gradient(90deg,#22c55e 0%,#f59e0b 60%,#dc2626 100%)`,borderRadius:5}}/>
            </div>
            {[].map(([l,v])=>(
              <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",fontSize:11,borderBottom:`1px solid ${C.border}`}}>
                <span style={{color:C.muted}}>{l}</span><span style={{fontWeight:700}}>{v}</span>
              </div>
            ))}
          </div>

          <div style={{background:C.navyMid,borderRadius:12,padding:14,marginBottom:14}}>
            <div style={{fontSize:12,fontWeight:900,color:"#fff",marginBottom:10}}>📅 Important Dates</div>
            {[["Notification",job.noticeDate,"#22c55e"],["Last Date",job.lastDate,"#f97316"],["Exam",job.examDate,"#a78bfa"]].filter(([,d])=>d).map(([l,d,col])=>(
              <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:"1px solid rgba(255,255,255,0.08)"}}>
                <span style={{fontSize:11,color:"#94a3b8"}}>{l}</span>
                <span style={{fontSize:11,fontWeight:800,color:col}}>{d}</span>
              </div>
            ))}
          </div>

          <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:14}}>
            <div style={{fontSize:12,fontWeight:900,color:C.navy,marginBottom:9}}>Quick Actions</div>
            {[["✅ Apply Now →",C.gold,"#fff",job.applyUrl],["📄 Official Notification","#dbeafe",C.blue,job.pdfUrl],["📤 WhatsApp Share","#dcfce7",C.green,null],["🌐 Translate to My Language",C.goldLight,"#92400e",null]].filter(([l,,,h])=>h||l.includes("WhatsApp")||l.includes("Translate")).map(([l,bg,col,href])=>(
              href?<a key={l} href={href} target="_blank" rel="noreferrer" style={{display:"block",background:bg,color:col,borderRadius:7,padding:"8px 12px",fontSize:12,fontWeight:700,marginBottom:6,textDecoration:"none",textAlign:"center"}}>{l}</a>
              :<button key={l} onClick={l.includes("WhatsApp")?()=>shareJob(job):()=>setTab("language")} style={{display:"block",width:"100%",background:bg,color:col,border:"none",borderRadius:7,padding:"8px 12px",fontSize:12,fontWeight:700,marginBottom:6,cursor:"pointer",textAlign:"left"}}>{l}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   PAGES
═══════════════════════════════════════════════════════ */
// Institutes and offices that work in one city: the card shows that place (central bodies elsewhere stay "All India")
const PLACE=[[/\b(University of Hyderabad|UoH|EFLU|NIPER Hyderabad|IIT Hyderabad|IIMR|NIMS|PJTAU|Hyderabad)\b/,"Hyderabad (TG)"],[/\bAIIMS Bibinagar\b/,"Bibinagar (TG)"],[/\bNIT Warangal\b/,"Warangal (TG)"],
  [/\b(Naval Dockyard Visakhapatnam|Visakhapatnam)\b/,"Visakhapatnam (AP)"],[/\bSPA Vijayawada\b/,"Vijayawada (AP)"],[/\bIIIT Sri City\b/,"Sri City (AP)"],[/\bANGRAU\b/,"Guntur (AP)"],
  [/\bCSIR-CBRI\b/,"Roorkee (Uttarakhand)"],[/\bRLBCAU\b/,"Jhansi (UP)"],[/\bESIC Medical College and Hospital Ranchi\b/,"Ranchi (Jharkhand)"]];
// Where the selected person works (same rule as the server's placeOf): the saved place, else the town from the notice, else the state
const placeOfDb=db=>{const d=db.details_json||{},loc=d.job_schema?.locality,reg=d.job_schema?.region,st=d.state;
  return String(d.place||(loc?(reg&&reg!=="All India"&&reg!==loc?`${loc}, ${reg}`:loc):"")||(st&&st!=="All India"?st:"")).trim()||null;};
// the place in the article's own language when every part of it is a known name; "Across Telangana" too; any other place stays as saved (29 Dec 2026)
const PLACE_T={"Anywhere in India":["భారతదేశంలో ఎక్కడైనా","भारत में कहीं भी"],"India":["భారతదేశం","भारत"],"Telangana":["తెలంగాణ","तेलंगाना"],"Andhra Pradesh":["ఆంధ్రప్రదేశ్","आंध्र प्रदेश"],"Delhi":["ఢిల్లీ","दिल्ली"],"New Delhi":["న్యూఢిల్లీ","नई दिल्ली"],"Maharashtra":["మహారాష్ట్ర","महाराष्ट्र"],"Karnataka":["కర్ణాటక","कर्नाटक"],"Tamil Nadu":["తమిళనాడు","तमिलनाडु"],"Kerala":["కేరళ","केरल"],"Uttar Pradesh":["ఉత్తరప్రదేశ్","उत्तर प्रदेश"],"Uttarakhand":["ఉత్తరాఖండ్","उत्तराखंड"],"Madhya Pradesh":["మధ్యప్రదేశ్","मध्य प्रदेश"],"Bihar":["బీహార్","बिहार"],"Jharkhand":["జార్ఖండ్","झारखंड"],"West Bengal":["పశ్చిమ బెంగాల్","पश्चिम बंगाल"],"Odisha":["ఒడిశా","ओडिशा"],"Assam":["అస్సాం","असम"],"Punjab":["పంజాబ్","पंजाब"],"Haryana":["హర్యానా","हरियाणा"],"Rajasthan":["రాజస్థాన్","राजस्थान"],"Gujarat":["గుజరాత్","गुजरात"],"Himachal Pradesh":["హిమాచల్ ప్రదేశ్","हिमाचल प्रदेश"],"Chhattisgarh":["ఛత్తీస్‌గఢ్","छत्तीसगढ़"],"Jammu and Kashmir":["జమ్మూ కశ్మీర్","जम्मू और कश्मीर"],"Hyderabad":["హైదరాబాద్","हैदराबाद"],"Mumbai":["ముంబై","मुंबई"],"Pune":["పుణె","पुणे"],"Chennai":["చెన్నై","चेन्नई"],"Bengaluru":["బెంగళూరు","बेंगलुरु"],"Kolkata":["కోల్‌కతా","कोलकाता"],"Vijayawada":["విజయవాడ","विजयवाड़ा"],"Visakhapatnam":["విశాఖపట్నం","विशाखापत्तनम"],"Lucknow":["లక్నో","लखनऊ"],"Patna":["పాట్నా","पटना"],"Ranchi":["రాంచీ","रांची"],"Prayagraj":["ప్రయాగ్‌రాజ్","प्रयागराज"],"Nagpur":["నాగ్‌పూర్","नागपुर"],"Guwahati":["గువహటి","गुवाहाटी"]};
const placeIn=(p,l)=>{const i=l==="te"?0:l==="hi"?1:-1;if(i<0)return p;const a=/^(?:Across|All over) (.+)$/i.exec(p);if(a&&PLACE_T[a[1]])return i?`पूरे ${PLACE_T[a[1]][1]} में`:`${PLACE_T[a[1]][0]} అంతటా`;const t=String(p).split(/,\s*/).map(x=>PLACE_T[x]);return t.every(Boolean)?t.map(x=>x[i]).join(", "):p;};
const PLACE_L={en:"Place of work",hi:"कार्यस्थल",te:"పని చేసే ప్రదేశం"};
// The same "Place of work" box as the server adds to article pages, for articles opened inside the app
const withPlace=(html,place)=>{if(!html||!place)return html;const e=x=>String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  const box=l=>`<div class="jgplace" style="margin:10px 20px 0;padding:10px 14px;border:2px solid #14336e;border-radius:8px;color:#14336e;font-weight:700;font-size:16px;line-height:1.5">${PLACE_L[l]||PLACE_L.en}: <span style="color:#1c1c1c">${e(placeIn(place,l))}</span></div>`;
  return html.replace(/(<article[^>]*\blang="(\w+)"[^>]*>)([\s\S]*?)(<\/article>)/g,(m,open,l,body,end)=>{if(/class="jgplace"/.test(body))return m;
    const b=/<div class="deadline">[\s\S]*?<\/div>/.test(body)?body.replace(/<div class="deadline">[\s\S]*?<\/div>/,x=>x+box(l)):/<\/header>/.test(body)?body.replace(/<\/header>/,x=>x+box(l)):box(l)+body;return open+b+end;});};
// Where the job is: "All India" only for central bodies, otherwise the state or district from the data
const stateOf = db => {
  if(db.details_json?.state) return db.details_json.state;
  const sub=db.sub_category||"";
  const txt=`${db.title_en||""} ${db.organization||""}`;
  const city=PLACE.find(([re])=>re.test(txt));
  if(city) return city[1];
  if(/^(Central Govt|Banking|Railway|Defence)$/.test(sub)) return "All India";
  const d=txt.match(/\b(Annamayya|Nizamabad|Vikarabad|Kamareddy|Suryapet|Adilabad|Karimnagar|Khammam|Nalgonda|Warangal|Medak|Mahabubnagar|Sangareddy|Siddipet|Jagtial|Guntur|Krishna|Kurnool|Anantapur|Chittoor|Kadapa|Nellore|Prakasam|Srikakulam|Vizianagaram|Visakhapatnam|Tirupati|Eluru|Kakinada)\b(?=[^.]*\b(District|DM&HO|DMHO|DEO|Collectorate|RTA)\b)|\b(DM&HO|DMHO|DEO|RTA)\s+([A-Z][a-z]+)/);
  const dist=d?(d[1]||d[4]):null;
  const ap=/Andhra|\bAP\b|APSRTC|APPSC|ANGRAU|YSR|Annamayya/i.test(txt)||sub==="AP Govt";
  const ts=/Telangana|\bTS\b|\bTG|Hyderabad|Nizamabad|Vikarabad|Kamareddy|Warangal|PJTAU|NIMS/i.test(txt)||/Telangana/.test(sub);
  const st=ap?"Andhra Pradesh":ts?"Telangana":(txt.match(/\b(Karnataka|Tamil Nadu|Kerala|Maharashtra|Odisha|Tripura|Rajasthan|Gujarat|Bihar|Uttar Pradesh|West Bengal|Assam|Punjab|Haryana)\b/)||[])[1];
  if(dist&&st) return `${dist} (${st==="Andhra Pradesh"?"AP":st==="Telangana"?"TG":st})`;
  return st||null;
};

// Full names for short codes that many readers don't know (shown on cards; the code stays searchable)
const ORG_FULL={"CEPI":"Custodian of Enemy Property for India","DGCD & HG":"Fire Services, Civil Defence & Home Guards","DM&HO Annamayya":"Annamayya District Medical & Health Office","DMHO Nizamabad":"Nizamabad District Medical & Health Office","Dr.YSRHU":"Dr. YSR Horticultural University","ICG":"Indian Coast Guard","NESTS":"National Education Society for Tribal Students","PDUNIPPD":"National Institute for Persons with Physical Disabilities","PJTAU":"Prof. Jayashankar Telangana Agricultural University","ANGRAU":"Acharya N.G. Ranga Agricultural University","NIMS":"Nizam's Institute of Medical Sciences","RRC ER":"Railway Recruitment Cell, Eastern Railway","RTA Kamareddy":"Kamareddy Regional Transport Authority","TGPRB":"Telangana Police Recruitment Board","TSLPRB":"Telangana Police Recruitment Board","NTA":"National Testing Agency","KGBV/URS Telangana":"Telangana KGBV & Urban Residential Schools","TGCET":"Telangana Gurukulam Entrance Test","APSRTC":"AP State Road Transport Corporation","SSC NER":"SSC North Eastern Region","APPSC":"Andhra Pradesh PSC","DEO Vikarabad":"Vikarabad District Education Office"};

// Lists load only the fields the cards need; the long article text is fetched when a card is opened.
// End of the last date in India time (23:59:59 IST) for "22 Dec 2026", "2026-12-22" or "22-12-2026"; null when unclear
const MON=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
const istEnd=d=>{const s=String(d||"").trim();let y,m,dd,a;
  if((a=s.match(/^(\d{4})-(\d\d)-(\d\d)$/))){y=+a[1];m=+a[2];dd=+a[3];}
  else if((a=s.match(/^(\d{1,2})\s+([A-Za-z]{3})[a-z]*,?\s+(\d{4})$/))){y=+a[3];m=MON.indexOf(a[2].toLowerCase())+1;dd=+a[1];}
  else if((a=s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/))){y=+a[3];m=+a[2];dd=+a[1];}
  else return null;
  if(!m||!dd) return null;
  return Date.UTC(y,m-1,dd,23,59,59)-5.5*3600000;};
// keep the same as APP_LIST_COLS in api/site.js (the front page sends this list along)
const LIST_COLS='id,category,sub_category,title_en,title_te,organization,qualification,vacancies,salary,last_date,is_hot,apply_url,created_at,'+
  'title_hi:list_json->>title_hi,result_date:list_json->>result_date,notification_pdf:list_json->>notification_pdf,exam_date:list_json->>exam_date,'+
  'notice_date:list_json->>notice_date,article_url:list_json->>article_url,share_text:list_json->>share_text,download_pdf:list_json->>download_pdf,state:list_json->>state,place:list_json->>place,jloc:list_json->job_schema->>locality,jreg:list_json->job_schema->>region,hide:list_json->>hide_from_lists,close_at:list_json->>close_at,card_pay:list_json->>card_pay,card_qual:list_json->>card_qual,card_title:list_json->>card_title,banner_img:list_json->>banner_img';
const listRow = r => { const {title_hi,result_date,notification_pdf,exam_date,notice_date,article_url,share_text,download_pdf,state,place,jloc,jreg,hide,close_at,card_pay,card_qual,card_title,banner_img,...rest}=r;
  return {...rest, hidden:hide==='true', partial:true, details_json:{title_hi,result_date,notification_pdf,exam_date,notice_date,article_url,share_text,download_pdf,state,place,close_at,card_pay,card_qual,card_title,banner_img,job_schema:jloc?{locality:jloc,region:jreg}:undefined}}; };

// The last list is kept on the visitor's phone, so the next visit shows it at once while fresh data loads.
const CACHE_KEY=c=>'jg_list_v1_'+c;
// a first visit has no saved list: the front page brings one along (window.__jgList, api/site.js), shown at once and refreshed after
const readCache=c=>{try{const x=JSON.parse(localStorage.getItem(CACHE_KEY(c))||'null');if(Array.isArray(x))return x;}catch(e){}
  try{const s=window.__jgList&&window.__jgList[c];return Array.isArray(s)?s:null;}catch(e){return null;}};
// Taps stay quick: each list is read, mapped and downloaded once and kept in memory while the visitor moves between pages.
const LIST_MEM={}, LIST_RUN={}, LIST_AGE=5*60000;
const later=f=>{try{(window.requestIdleCallback||(g=>setTimeout(g,200)))(f);}catch(e){setTimeout(f,200);}};
const fetchList=c=>{const m=LIST_MEM[c];if(m&&Date.now()-m.at<LIST_AGE)return Promise.resolve(m.data);
  if(LIST_RUN[c])return LIST_RUN[c];
  return LIST_RUN[c]=supabase.from('updates').select(LIST_COLS).eq('category',c).order('created_at',{ascending:false})
  .then(({data})=>{LIST_RUN[c]=null;if(data){LIST_MEM[c]={at:Date.now(),data};later(()=>{try{localStorage.setItem(CACHE_KEY(c),JSON.stringify(data));}catch(e){}});}return data;},e=>{LIST_RUN[c]=null;return null;});};
// the mapped list for one page: same object while the data is the same, so rows do not redraw
const MAPPED=new Map();
const mapped=(c,data,keep)=>{let m=MAPPED.get(keep);if(!m)MAPPED.set(keep,m=new Map());const hit=m.get(c);if(hit&&hit.data===data)return hit.out;const out=keep(data);m.set(c,{data,out});return out;};
const startData=c=>{const m=LIST_MEM[c];if(m)return m.data;const x=readCache(c);if(x)LIST_MEM[c]={at:0,data:x};return x;};
const LOADING={en:"Loading…",hi:"लोड हो रहा है…",te:"లోడ్ అవుతోంది…"};

const mapJob = db => ({
          partial: !!db.partial,
          hidden: !!db.hidden,
          id: db.id,
          category: db.category || "job",
          title: db.title_en,
          telugu: db.title_te || "తాజా నోటిఫికేషన్",
          teluguTitle: db.title_te || null,
          hindiTitle: db.details_json?.title_hi || null,
          org: ORG_FULL[db.organization] || db.organization || "Govt Board",
          orgCode: db.organization || "",
          state: stateOf(db),
          place: placeOfDb(db),
          cat: db.sub_category || "Central Govt",
          type: /^private/i.test(db.sub_category||"")?"Private":"Govt",
          edu: db.qualification || "",
          posts: (n=>n>0?n:null)(parseInt(String(db.vacancies || "").replace(/,/g, ""))),
          qual: db.qualification || "",
          age: "18–44",
          salary: db.salary || "As per notification",
          lastDate: db.last_date || null,
          // short card text checked against the notice, when the full pay or qualification line would mislead on a card (fix report, Dec 23)
          cardPay: db.details_json?.card_pay || null, cardQual: db.details_json?.card_qual || null, cardTitle: db.details_json?.card_title || null, bannerImg: (u=>/^\/images\/[\w.-]+\.(webp|jpe?g|png)$/i.test(u||"")?u:null)(db.details_json?.banner_img),
          closeAt: (t=>isNaN(t)?null:t)(Date.parse(db.details_json?.close_at||"")),
          resultDate: db.details_json?.result_date || null,
          daysLeft: (()=>{const c=Date.parse(db.details_json?.close_at||"");const e=isNaN(c)?istEnd(db.last_date):c;if(e!=null)return Math.max(0,istDaysUntil(e));const t=Date.parse(db.last_date);return isNaN(t)?null:Math.max(0,Math.ceil((t-Date.now())/86400000));})(),
          diff: null,
          color: "#1a6b3c",
          hot: db.is_hot || false,
          free: true,
          tag: "New Alert",
          applyUrl: db.apply_url || null,
          pdfUrl: db.details_json?.notification_pdf || null,
          examDate: db.details_json?.exam_date || null,
          noticeDate: db.details_json?.notice_date || null,
          articleHtml: (db.category||"job")==="job"?withPlace(db.details_json?.article_html||null,placeOfDb(db)):(db.details_json?.article_html||null),
          articleUrl: db.details_json?.article_url || null,
          shareText: db.details_json?.share_text || null,
          downloadPdf: db.details_json?.download_pdf || null,
          createdAt: db.created_at || null
        });

// A job is hidden from the lists once its last date has fully passed (it stays saved in the database).
// Understands "22 Dec 2026", "2026-12-22" and "22-12-2026" / "22/12/2026". Unclear dates ("Coming Soon") stay visible.
const isExpired = lastDate => {
  if(!lastDate) return false;
  const e=istEnd(lastDate);
  if(e!=null) return Date.now()>e; // closed once the last date has ended in India (11:59 pm IST)
  const s=String(lastDate).trim();
  let t=NaN;
  const m=s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})/);
  if(m) t=new Date(+m[3],+m[2]-1,+m[1]).getTime();
  else if(/\d{4}/.test(s)) t=Date.parse(s.replace(/,/g," "));
  if(isNaN(t)) return false;
  return Date.now() >= t + 86400000; // hide from the day after the last date
};

// Closed once the notice's own closing time has passed (saved as close_at, India time); otherwise at the end of the last date
const jobClosed=j=>j.closeAt!=null?Date.now()>j.closeAt:isExpired(j.lastDate);
// "Closes today, 5:00 PM" when the notice gives a time before midnight on the last day
const closeTime=(job,lang,tom=false)=>{if(job.closeAt==null)return null;const d=new Date(job.closeAt+5.5*3600000),h=d.getUTCHours(),m=d.getUTCMinutes();if(h===23&&m>=59)return null;
  const tm=`${(h%12)||12}:${String(m).padStart(2,"0")} ${h<12?"AM":"PM"}`;
  if(tom)return {en:`Closes tomorrow, ${tm}`,hi:`कल ${tm} तक`,te:`రేపు ${tm} వరకు`}[lang]||`Closes tomorrow, ${tm}`;
  return {en:`Closes today, ${tm}`,hi:`आज ${tm} तक`,te:`ఈరోజు ${tm} వరకు`}[lang]||`Closes today, ${tm}`;};
function keepJobs(data){return [...data.map(listRow).map(mapJob).filter(j=>!j.hidden&&(j.type==="Private"||String(j.lastDate||"").trim())&&!jobClosed(j)),...JOBS];} // no last date = no open form yet: never shown as an open job
function useLiveJobs(){
  const [liveJobs, setLiveJobs] = useState(()=>{const c=startData('job');return c&&c.length?mapped('job',c,keepJobs):JOBS;});
  useEffect(() => {
    let live=true;
    fetchList('job').then(data=>{if(live&&data&&data.length>0){const v=mapped('job',data,keepJobs);setLiveJobs(x=>x===v?x:v);}});
    return()=>{live=false;};
  }, []);
  return liveJobs;
}

// Front page: news first. A thin search line, today's counts, hot links, then short lists of
// jobs, results and hall tickets side by side (one under another on a phone), then topic links.
const H={
  en:{h1:"Government jobs, results and hall tickets",today:"Today",newJobs:"new jobs",newRes:"results",newAdm:"hall tickets",closing:"jobs close this week",jobs:"Latest Jobs",results:"Results",admit:"Hall Tickets",keys:"Answer Keys",admissions:"Admissions",soon:"Closing Soon",prepare:"How to Become",all:"View all",found:"Search results",none:"Nothing found. Try another word.",byState:"Jobs by state",byEdu:"Jobs by education",bySector:"Jobs by sector",released:"Released",examOn:"Date",hot:"Hot",tg:"Join our Telegram channel for every new post"},
  hi:{h1:"सरकारी नौकरियाँ, रिजल्ट और एडमिट कार्ड",today:"आज",newJobs:"नई नौकरियाँ",newRes:"रिजल्ट",newAdm:"एडमिट कार्ड",closing:"नौकरियाँ इस हफ्ते बंद",jobs:"नई नौकरियाँ",results:"रिजल्ट",admit:"एडमिट कार्ड",keys:"उत्तर कुंजी",admissions:"प्रवेश",soon:"जल्द बंद",prepare:"कैसे बनें",all:"सभी देखें",found:"खोज परिणाम",none:"कुछ नहीं मिला। दूसरा शब्द आज़माएँ।",byState:"राज्य के अनुसार",byEdu:"शिक्षा के अनुसार",bySector:"क्षेत्र के अनुसार",released:"जारी",examOn:"तारीख",hot:"खास",tg:"हर नई पोस्ट के लिए हमारा Telegram चैनल जॉइन करें"},
  te:{h1:"ప్రభుత్వ ఉద్యోగాలు, ఫలితాలు, హాల్ టికెట్లు",today:"ఈరోజు",newJobs:"కొత్త ఉద్యోగాలు",newRes:"ఫలితాలు",newAdm:"హాల్ టికెట్లు",closing:"ఉద్యోగాలు ఈ వారం ముగుస్తాయి",jobs:"తాజా ఉద్యోగాలు",results:"ఫలితాలు",admit:"హాల్ టికెట్లు",keys:"ఆన్సర్ కీలు",admissions:"ప్రవేశాలు",soon:"త్వరలో ముగిసేవి",prepare:"ఎలా అవ్వాలి?",all:"అన్నీ చూడండి",found:"వెతికిన ఫలితాలు",none:"ఏమీ దొరకలేదు. మరో పదం ప్రయత్నించండి.",byState:"రాష్ట్రాల వారీగా",byEdu:"విద్యార్హత వారీగా",bySector:"రంగాల వారీగా",released:"విడుదల",examOn:"తేదీ",hot:"ముఖ్యం",tg:"ప్రతి కొత్త పోస్టు కోసం మా Telegram ఛానెల్‌లో చేరండి"},
};
const TOPICS={
  // Central Government first, then every state and union territory in the same order as STATES in api/site.js (keep both alike)
  state:[["central-govt-jobs","Central Govt","కేంద్ర ప్రభుత్వం","केंद्र सरकार"],["andhra-pradesh-govt-jobs","Andhra Pradesh","ఆంధ్రప్రదేశ్","आंध्र प्रदेश"],["arunachal-pradesh-govt-jobs","Arunachal Pradesh","అరుణాచల్ ప్రదేశ్","अरुणाचल प्रदेश"],["assam-govt-jobs","Assam","అస్సాం","असम"],["bihar-govt-jobs","Bihar","బిహార్","बिहार"],["chhattisgarh-govt-jobs","Chhattisgarh","ఛత్తీస్‌గఢ్","छत्तीसगढ़"],["goa-govt-jobs","Goa","గోవా","गोवा"],["gujarat-govt-jobs","Gujarat","గుజరాత్","गुजरात"],["haryana-govt-jobs","Haryana","హర్యానా","हरियाणा"],["himachal-pradesh-govt-jobs","Himachal Pradesh","హిమాచల్ ప్రదేశ్","हिमाचल प्रदेश"],["jharkhand-govt-jobs","Jharkhand","జార్ఖండ్","झारखंड"],["karnataka-govt-jobs","Karnataka","కర్ణాటక","कर्नाटक"],["kerala-govt-jobs","Kerala","కేరళ","केरल"],["madhya-pradesh-govt-jobs","Madhya Pradesh","మధ్యప్రదేశ్","मध्य प्रदेश"],["maharashtra-govt-jobs","Maharashtra","మహారాష్ట్ర","महाराष्ट्र"],["manipur-govt-jobs","Manipur","మణిపూర్","मणिपुर"],["meghalaya-govt-jobs","Meghalaya","మేఘాలయ","मेघालय"],["mizoram-govt-jobs","Mizoram","మిజోరం","मिज़ोरम"],["nagaland-govt-jobs","Nagaland","నాగాలాండ్","नागालैंड"],["odisha-govt-jobs","Odisha","ఒడిశా","ओडिशा"],["punjab-govt-jobs","Punjab","పంజాబ్","पंजाब"],["rajasthan-govt-jobs","Rajasthan","రాజస్థాన్","राजस्थान"],["sikkim-govt-jobs","Sikkim","సిక్కిం","सिक्किम"],["tamil-nadu-govt-jobs","Tamil Nadu","తమిళనాడు","तमिलनाडु"],["telangana-govt-jobs","Telangana","తెలంగాణ","तेलंगाना"],["tripura-govt-jobs","Tripura","త్రిపుర","त्रिपुरा"],["uttar-pradesh-govt-jobs","Uttar Pradesh","ఉత్తరప్రదేశ్","उत्तर प्रदेश"],["uttarakhand-govt-jobs","Uttarakhand","ఉత్తరాఖండ్","उत्तराखंड"],["west-bengal-govt-jobs","West Bengal","పశ్చిమ బెంగాల్","पश्चिम बंगाल"],["andaman-nicobar-govt-jobs","Andaman and Nicobar","అండమాన్ నికోబార్","अंडमान और निकोबार"],["chandigarh-govt-jobs","Chandigarh","చండీగఢ్","चंडीगढ़"],["dadra-nagar-haveli-daman-diu-govt-jobs","Dadra Nagar Haveli and Daman Diu","దాద్రా నగర్ హవేలీ, డామన్ డయ్యూ","दादरा नगर हवेली और दमन दीव"],["delhi-govt-jobs","Delhi","ఢిల్లీ","दिल्ली"],["jammu-kashmir-govt-jobs","Jammu and Kashmir","జమ్మూ కశ్మీర్","जम्मू और कश्मीर"],["ladakh-govt-jobs","Ladakh","లద్దాఖ్","लद्दाख"],["lakshadweep-govt-jobs","Lakshadweep","లక్షద్వీప్","लक्षद्वीप"],["puducherry-govt-jobs","Puducherry","పుదుచ్చేరి","पुडुचेरी"]],
  edu:[["10th-pass-jobs","10th Pass","10వ తరగతి","10वीं पास"],["12th-pass-jobs","12th / Inter","ఇంటర్","12वीं पास"],["iti-jobs","ITI","ఐటీఐ","ITI"],["diploma-jobs","Diploma","డిప్లొమా","डिप्लोमा"],["degree-jobs","Any Degree","డిగ్రీ","डिग्री"],["btech-jobs","B.Tech / B.E.","బీటెక్","B.Tech"],["bed-jobs","B.Ed","బీఈడీ","B.Ed"]],
  sector:[["railway-jobs","Railway","రైల్వే","रेलवे"],["bank-jobs","Bank","బ్యాంకు","बैंक"],["police-jobs","Police","పోలీస్","पुलिस"],["defence-jobs","Defence","రక్షణ","रक्षा"],["teaching-jobs","Teaching","టీచింగ్","शिक्षक"],["psc-jobs","PSC / UPSC","పీఎస్సీ","PSC / UPSC"]],
};
// Which state a post belongs to, for the front-page state strip (same rules as the state pages in api/site.js)
const STATE_WORDS={"arunachal-pradesh-govt-jobs": "Itanagar", "assam-govt-jobs": "Guwahati", "bihar-govt-jobs": "BPSC|BSSC|Patna", "chhattisgarh-govt-jobs": "CGPSC|Raipur", "goa-govt-jobs": "Panaji", "gujarat-govt-jobs": "GPSC|GSSSB|Ahmedabad|Gandhinagar", "haryana-govt-jobs": "HPSC|HSSC|Gurugram", "himachal-pradesh-govt-jobs": "HPPSC|Shimla", "jharkhand-govt-jobs": "JPSC|JSSC|Ranchi", "karnataka-govt-jobs": "Bengaluru|Bangalore|Mysuru", "kerala-govt-jobs": "Thiruvananthapuram|Kochi|Kozhikode", "madhya-pradesh-govt-jobs": "MPPSC|MPESB|Bhopal|Indore", "maharashtra-govt-jobs": "MPSC|Mumbai|Pune|Nagpur", "manipur-govt-jobs": "Imphal", "meghalaya-govt-jobs": "Shillong", "mizoram-govt-jobs": "Aizawl", "nagaland-govt-jobs": "Kohima", "odisha-govt-jobs": "Orissa|OPSC|OSSC|Bhubaneswar", "punjab-govt-jobs": "PSSSB|Ludhiana|Amritsar", "rajasthan-govt-jobs": "RPSC|RSMSSB|RSSB|Jaipur", "sikkim-govt-jobs": "Gangtok", "tamil-nadu-govt-jobs": "Tamilnadu|TNPSC|Chennai|Madurai|Coimbatore", "tripura-govt-jobs": "Agartala", "uttar-pradesh-govt-jobs": "UPPSC|UPSSSC|UPPRPB|Lucknow|Prayagraj", "uttarakhand-govt-jobs": "UKPSC|UKSSSC|Dehradun", "west-bengal-govt-jobs": "WBPSC|WBSSC|Kolkata", "andaman-nicobar-govt-jobs": "Andaman|Nicobar|A&N|Port Blair", "dadra-nagar-haveli-daman-diu-govt-jobs": "Dadra|Daman|Diu|DNH", "delhi-govt-jobs": "DSSSB", "jammu-kashmir-govt-jobs": "Jammu|Kashmir|J&K|JKSSB|Srinagar", "ladakh-govt-jobs": "Leh|Kargil", "lakshadweep-govt-jobs": "Kavaratti", "puducherry-govt-jobs": "Pondicherry"};
const NOT_STATE=/\b(Bank of Maharashtra|Punjab (?:&|and) Sind Bank|Punjab National Bank|Assam Rifles|State Bank of India)\b/gi;
const STATE_RE={};
const inState=(key,name,j)=>{
  const cat=j.cat||"", txt=`${j.title||""} ${j.orgCode||""} ${j.org||""}`.replace(NOT_STATE," ");
  if(key==="central-govt-jobs") return cat==="Central Govt"||(/^(Railway|Banking|Defence)$/.test(cat)&&(!j.state||j.state==="All India"));
  if(j.state===name) return true;
  // a city or district label such as "Hyderabad (TG)" or "Roorkee (Uttarakhand)" belongs to its state
  if(j.state&&j.state.endsWith(`(${({"telangana-govt-jobs":"TG","andhra-pradesh-govt-jobs":"AP","uttar-pradesh-govt-jobs":"UP"})[key]||name})`)) return true;
  if(key==="telangana-govt-jobs"&&/^Telangana/.test(cat)) return true;
  if(key==="andhra-pradesh-govt-jobs"&&(cat==="AP Govt"||/\b(Visakhapatnam|Vizag|Tirupati|Guntur|Nellore|Kakinada|Kurnool|Anantapur|Rajahmundry)\b/i.test(txt))) return true;
  let re=STATE_RE[key];
  if(!re){const w=STATE_WORDS[key];re=STATE_RE[key]=new RegExp(`(?:^|[^A-Za-z&])(?:${name.replace(/ and /," (?:and|&) ")}${w?"|"+w:""})(?![A-Za-z])`,"i");}
  return re.test(txt);
};
const topicName=(x,lang)=>lang==="te"?x[2]:lang==="hi"?x[3]:x[1];
// Topic pages (/telangana-govt-jobs, /10th-pass-jobs, /railway-jobs ...) open inside the front page, in its own style.
// The tests below are the same as LANDING in api/site.js, keep both alike.
const KEYS_TOPIC=["answer-keys","Answer Keys","ఆన్సర్ కీలు","उत्तर कुंजी"];
const ALL_TOPICS=()=>[...TOPICS.state,...TOPICS.edu,...TOPICS.sector,KEYS_TOPIC];
const topicFromPath=()=>{const k=(window.location.pathname||"").replace(/^\/+|\/+$/g,"");return ALL_TOPICS().find(x=>x[0]===k)||null;};
const isTopic=x=>Array.isArray(x);
const topicGroup=x=>TOPICS.state.includes(x)?"state":TOPICS.edu.includes(x)?"edu":TOPICS.sector.includes(x)?"sector":"keys";
const has_=(re,...v)=>v.some(x=>re.test(String(x||"")));
const EDU_TEST={"10th-pass-jobs":/\b(5th|7th|8th|10th|matric|sslc)\b|class\s*(x|10)\b/i,"12th-pass-jobs":/\b(12th|intermediate|inter|hsc|puc)\b|10\s*\+\s*2/i,"iti-jobs":/\bITI\b|trade certificate|\bNTC\b|NCVT|SCVT|NCVET/i,"diploma-jobs":/diploma|\bDMLT\b|\bGNM\b/i,"degree-jobs":/degree|graduat|bachelor|\bB\.?\s?(Sc|Com|A)\b/i,"btech-jobs":/\bB\.?\s?Tech|\bB\.?\s?E\.?\b|engineering/i,"bed-jobs":/\bB\.?\s?Ed\b/i};
const SECTOR_TEST={"railway-jobs":["Railway",/\b(railway|RRB|RRC|IRCON|RITES|IRCTC)\b/i],"bank-jobs":["Banking",/\b(bank|IBPS|SBI|RBI|NABARD)\b/i],"police-jobs":["Police",/\b(police|constable|TGPRB|TSLPRB)\b/i],"defence-jobs":["Defence",/\b(army|navy|air force|coast guard|NDA|BSF|CRPF|CISF|ITBP|SSB|assam rifles|DRDO)\b/i],"teaching-jobs":["Teaching",/\b(teacher|teaching|lecturer|professor|faculty|KGBV|TGT|PGT)\b/i],"psc-jobs":["State PSC",/\b(UPSC|TSPSC|TGPSC|APPSC|PSC)\b/i]};
const inTopic=(x,j)=>{const g=topicGroup(x),w=`${j.title||""} ${j.orgCode||""} ${j.org||""}`;
  if(g==="state") return inState(x[0],x[1],j);
  if(g==="edu") return has_(EDU_TEST[x[0]],j.qual);
  if(g==="sector"){const [cat,re]=SECTOR_TEST[x[0]];if(x[0]==="railway-jobs"&&/IBPS/i.test(w))return false;return j.cat===cat||re.test(w);}
  return /answer\s*key/i.test(j.title||"")||j.category==="key";};

function Box({title,href,onAll,color,children,allLabel,minH,ulClass}){
  return(
    <section style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden",display:"flex",flexDirection:"column"}}>
      <h2 style={{margin:0,background:color,color:"#fff",fontSize:18.5,fontWeight:800,padding:"9px 12px"}}>{href?<a href={href} onClick={onAll?inApp(onAll):undefined} style={{color:"#fff",display:"flex",justifyContent:"space-between",alignItems:"center",gap:8}}>{title}<span aria-hidden="true" style={{fontSize:16,opacity:.85}}>→</span></a>:title}</h2>
      <ul className={ulClass} style={{margin:0,padding:0,flex:1,minHeight:minH||undefined}}>{children}</ul>
      {href&&<a href={href} onClick={onAll?inApp(onAll):undefined} style={{display:"block",textAlign:"center",padding:"9px",fontSize:15.5,fontWeight:800,color:color,borderTop:`1px solid ${C.border}`}}>{allLabel} →</a>}
    </section>
  );
}


// Big picture cards for the two free tools (her ask, Dec 23: big, eye-catching, easy to click)
// "Notifications" list (her yes, Dec 23): 8 kinds with our own simple icons. Four are new lists:
// Internships, Apprenticeships, Freshers and Scholarships, picked from the posts' own titles; empty ones say "coming soon".
const SPECIAL={
  apprentice:{re:/apprentice|apprenticeship|\bNAPS\b|\bNATS\b/i,name:{en:"Apprenticeships",hi:"अप्रेंटिसशिप",te:"అప్రెంటిస్‌షిప్‌లు"},color:"#0f766e"},
  intern:{re:/\bintern(ship)?s?\b/i,name:{en:"Internships",hi:"इंटर्नशिप",te:"ఇంటర్న్‌షిప్‌లు"},color:"#7c3aed"},
  fresher:{re:/fresher|graduate trainee|\bGET\b|management trainee|trainee/i,name:{en:"Freshers",hi:"फ्रेशर्स",te:"ఫ్రెషర్స్"},color:"#c2410c"},
  scholar:{re:/scholarship|fellowship|stipend for students/i,name:{en:"Scholarships",hi:"छात्रवृत्ति",te:"స్కాలర్‌షిప్‌లు"},color:"#a16207"},
};
function ToolPromo({lang}){
  const T=o=>L3(o,lang);
  const card=(href,bg,glow,art,title,sub,cta)=>(
    <a href={href} className="jgtool" style={{position:"relative",display:"flex",flexDirection:"column",justifyContent:"space-between",minHeight:210,borderRadius:16,overflow:"hidden",background:bg,color:"#fff",textDecoration:"none",padding:"14px 14px 14px",boxShadow:`0 8px 22px ${glow}`}}>
      <div style={{position:"absolute",right:-6,top:-4,width:"58%",maxWidth:170,opacity:.97,pointerEvents:"none"}}>{art}</div>
      <span style={{alignSelf:"flex-start",background:"rgba(255,255,255,.22)",border:"1px solid rgba(255,255,255,.35)",borderRadius:999,padding:"3px 9px",fontSize:10.5,fontWeight:900,letterSpacing:".04em"}}>{T({en:"FREE TOOL",hi:"फ़्री टूल",te:"ఉచిత టూల్"})}</span>
      <div style={{position:"relative",marginTop:78}}>
        <div style={{fontSize:19,fontWeight:900,lineHeight:1.15,textShadow:"0 2px 6px rgba(0,0,0,.25)"}}>{title}</div>
        <div style={{fontSize:12.5,lineHeight:1.35,margin:"5px 0 10px",opacity:.95}}>{sub}</div>
        <span className="jgtoolbtn" style={{display:"inline-block",background:"#fff",color:"#0a1f3d",fontWeight:900,fontSize:13,padding:"8px 14px",borderRadius:999}}>{cta} →</span>
      </div>
    </a>);
  const photoArt=(<svg viewBox="0 0 200 150" width="100%" aria-hidden="true">
    <rect x="58" y="10" width="86" height="104" rx="10" fill="#fff" transform="rotate(6 101 62)"/>
    <g transform="rotate(6 101 62)"><rect x="66" y="18" width="70" height="72" rx="4" fill="#dbeafe"/><circle cx="101" cy="46" r="15" fill="#c68642"/><path d="M86 41c2-12 26-14 30 0-4-5-24-6-30 0z" fill="#1f2937"/><path d="M76 90c3-17 47-17 50 0z" fill="#1d4ed8"/>
    <rect x="62" y="14" width="78" height="80" rx="4" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="7 5"/><circle cx="140" cy="94" r="6" fill="#f59e0b" stroke="#fff" strokeWidth="2"/></g>
    <g><rect x="4" y="96" width="74" height="26" rx="13" fill="#0a1f3d"/><text x="41" y="113.5" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fca5a5" fontFamily="Arial">4.8 MB</text></g>
    <path d="M82 109h16" stroke="#fff" strokeWidth="3" strokeLinecap="round"/><path d="M94 104l6 5-6 5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <g><rect x="104" y="118" width="80" height="26" rx="13" fill="#16a34a"/><text x="144" y="135.5" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff" fontFamily="Arial">✓ 42 KB</text></g>
  </svg>);
  const ageArt=(<svg viewBox="0 0 200 150" width="100%" aria-hidden="true">
    <g transform="rotate(-5 110 70)"><rect x="56" y="14" width="104" height="104" rx="12" fill="#fff"/><rect x="56" y="14" width="104" height="30" rx="12" fill="#dc2626"/><rect x="56" y="32" width="104" height="12" fill="#dc2626"/>
    <circle cx="80" cy="14" r="5" fill="#0a1f3d"/><circle cx="136" cy="14" r="5" fill="#0a1f3d"/>
    <text x="108" y="35" textAnchor="middle" fontSize="13" fontWeight="900" fill="#fff" fontFamily="Arial">JUL 2026</text>
    <text x="108" y="94" textAnchor="middle" fontSize="44" fontWeight="900" fill="#0a1f3d" fontFamily="Arial">01</text>
    <text x="108" y="110" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#64748b" fontFamily="Arial">CUT-OFF DATE</text></g>
    <g><rect x="4" y="106" width="96" height="30" rx="15" fill="#0a1f3d"/><text x="52" y="125.5" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#fde047" fontFamily="Arial">24 y 6 m 0 d</text></g>
    <g><circle cx="170" cy="112" r="17" fill="#16a34a" stroke="#fff" strokeWidth="3"/><path d="M162 112l6 6 11-12" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></g>
  </svg>);
  return(<section aria-label={T({en:"Free tools",hi:"फ़्री टूल्स",te:"ఉచిత టూల్స్"})} style={{margin:"0 0 14px"}}>
    <style>{`.jgtool{transition:transform .15s}.jgtool:hover{transform:translateY(-3px)}.jgtoolbtn{animation:jgpulse 2.2s ease-in-out infinite}@keyframes jgpulse{0%,100%{box-shadow:0 0 0 0 rgba(255,255,255,.55)}50%{box-shadow:0 0 0 7px rgba(255,255,255,0)}}@media (prefers-reduced-motion:reduce){.jgtoolbtn{animation:none}}`}</style>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:10}}>
      {card("/photo-resizer","linear-gradient(140deg,#f59e0b 0%,#ea580c 55%,#b45309 100%)","rgba(234,88,12,.35)",photoArt,
        T({en:"Photo & Signature Resizer",hi:"फ़ोटो और सिग्नेचर रीसाइज़र",te:"ఫోటో & సంతకం రీసైజర్"}),
        T({en:"Exact size and KB for any exam form, or your own size.",hi:"किसी भी परीक्षा फ़ॉर्म के लिए सही साइज़ और KB, या अपना साइज़।",te:"ఏ పరీక్ష ఫారమ్‌కైనా సరైన సైజు, KB. లేదా మీకు కావాల్సిన సైజు."}),
        T({en:"Resize free",hi:"फ़्री में रीसाइज़ करें",te:"ఉచితంగా రీసైజ్ చేయండి"}))}
      {card("/age-calculator","linear-gradient(140deg,#3b82f6 0%,#1d4ed8 55%,#1e3a8a 100%)","rgba(29,78,216,.35)",ageArt,
        T({en:"Age Calculator",hi:"आयु कैलकुलेटर",te:"వయసు కాలిక్యులేటర్"}),
        T({en:"Your exact age on the exam cut-off date. Just scroll, no typing.",hi:"परीक्षा की कट-ऑफ़ तारीख पर आपकी सही उम्र। बस स्क्रॉल करें।",te:"పరీక్ష కట్-ఆఫ్ తేదీ నాటికి మీ సరైన వయసు. స్క్రోల్ చేస్తే చాలు."}),
        T({en:"Check my age",hi:"मेरी उम्र देखें",te:"నా వయసు చూడండి"}))}
    </div>
  </section>);
}

const SLIDE_LOOK={
  Railway:{img:"railway",en:"Railway",hi:"रेलवे",te:"రైల్వే"},
  Banking:{img:"bank",en:"Bank",hi:"बैंक",te:"బ్యాంకు"},
  Police:{img:"police",en:"Police",hi:"पुलिस",te:"పోలీస్"},
  Defence:{img:"defence",en:"Defence",hi:"रक्षा",te:"రక్షణ"},
  Teaching:{img:"teaching",en:"Teaching",hi:"शिक्षक",te:"టీచింగ్"},
  "State PSC":{img:"psc",en:"PSC",hi:"PSC",te:"పీఎస్సీ"},
  _:{img:"job",en:"Govt Job",hi:"सरकारी नौकरी",te:"ప్రభుత్వ ఉద్యోగం"},
};
// the sector picture: the words in the title decide it when the sector field is general (e.g. a police post filed as a state job)
const slideLook=j=>{const w=`${j.title||""} ${j.orgCode||""} ${j.org||""}`;
  if(SLIDE_LOOK[j.cat]) return SLIDE_LOOK[j.cat];
  if(/railway|RRB|RRC/i.test(w)&&!/IBPS/i.test(w)) return SLIDE_LOOK.Railway; if(/police|constable/i.test(w)) return SLIDE_LOOK.Police;
  if(/bank|IBPS|SBI|NABARD/i.test(w)) return SLIDE_LOOK.Banking; if(/army|navy|air force|coast guard|BSF|CRPF|CISF/i.test(w)) return SLIDE_LOOK.Defence;
  if(/teacher|lecturer|professor|faculty|TGT|PGT/i.test(w)) return SLIDE_LOOK.Teaching; if(/PSC|UPSC/i.test(w)) return SLIDE_LOOK["State PSC"];
  return SLIDE_LOOK._;};
// Real photos for the banners: free Unsplash licence photos (no logos), loaded from Unsplash's picture service in a
// size cut for the banner; our own drawings in /slides stay as the fallback if a photo does not load.
const PHOTO={
  railway:["photo-1637995735729-c43250f1ef47","center","500,850,2400,1010"],
  police:["photo-1615482316958-4684ed0899a8","center","0,520,3000,1262"],
  defence:["photo-1661113248131-6cea31d0fd8b","faces"],
  bank:["photo-1565373679107-344d38dbf734","center"],
  teaching:["photo-1692269725836-fbd72e98883f","faces"],
  psc:["photo-1583608563020-9772ff491a8c","center"],
  job:["photo-1621857768404-fc6a3babee48","right"],
};
const photoSrc=(k,w=900,r=0.42)=>{const x=PHOTO[k];return x?`https://images.unsplash.com/${x[0]}?${x[2]?`rect=${x[2]}&`:""}w=${w}&h=${Math.round(w*r)}&fit=crop&crop=${x[1]}&q=70&auto=format`:`/slides/${k}.svg`;};
const photoFallback=k=>e=>{const im=e.currentTarget;if(!im.dataset.fb){im.dataset.fb="1";im.src=`/slides/${k}.svg`;}};

// Big header for a topic page (a tab such as Central Govt, 10th, Railway, or a state), so readers see a new page.
const TOPIC_PIC={"railway-jobs":"railway","bank-jobs":"bank","police-jobs":"police","defence-jobs":"defence","teaching-jobs":"teaching","psc-jobs":"psc","bed-jobs":"teaching","answer-keys":"teaching"};
const topicPic=x=>TOPIC_PIC[x[0]]||(topicGroup(x)==="edu"?"teaching":topicGroup(x)==="state"?"psc":"job");
// One message with every open post of a state, for WhatsApp groups (owner, 25 Dec 2026): each post in two short lines,
// a blank line between posts, and ONE link only, the state's page at the end (her rule: many links can get a WhatsApp number banned).
const dateWords=(d,lang)=>{const m=String(d||"").trim().match(/^(\d{1,2})\s+([A-Za-z]{3})[a-z]*,?\s+(\d{4})$/);if(!m)return d;
  const i=MONTHS.en.findIndex(x=>x.toLowerCase()===m[2].toLowerCase());return i<0?d:`${+m[1]} ${(MONTHS[lang]||MONTHS.en)[i]} ${m[3]}`;};
// State page copy for WhatsApp (owner, 25 Dec 2026): "text" = heading, one line per job, then the state page link (one button, her choice);
// "link" = only the state page link, sent as a second message; "all" = each job with its own link (Telegram).
// Every line starts at the left edge: trimmed, no space-only lines.
const shortJobTitle=(t)=>String(t||"").replace(/\s*(ఉద్యోగాలు|రిక్రూట్‌మెంట్|నియామకాలు|Recruitment|भर्ती)\s*20\d\d(-\d\d)?/gi,"")
  .replace(/\s*[:\-–,]\s*[\d,]+\s*(పోస్టులు|పోస్టు|posts?|vacancies|पदों|पद)([\s,].*)?$/i,"").replace(/\s+/g," ").trim()||String(t||"").trim();
const topicShareText=(topic,title,items,lang,mode="text")=>{
  const P={en:"posts",hi:"पद",te:"పోస్టులు"}, P1={en:"post",hi:"पद",te:"పోస్టు"}, MORE={en:"All these jobs in one place",hi:"ये सभी नौकरियाँ एक जगह",te:"ఈ ఉద్యోగాలన్నీ ఒకే చోట"};
  // ?v=3 makes WhatsApp read the new small-logo preview instead of the old one it remembers (25 Dec 2026)
  const link=`🌐 ${L3(MORE,lang)}:\nhttps://www.jobguruworld.com/${topic[0]}?v=3`;
  const clean=x=>x.split("\n").map(l=>l.replace(/\s+/g," ").trim()).join("\n").replace(/\n{3,}/g,"\n\n").trim();
  if(mode==="link") return link;
  const postsOf=j=>{const n=Number(String(j.posts||"").replace(/,/g,""));return j.posts?(n?`${n.toLocaleString("en-IN")} ${L3(n===1?P1:P,lang)}`:`${j.posts} ${L3(P,lang)}`):null;};
  if(mode==="text") return clean([`📢 ${title}`,...items.map((j,i)=>{const po=postsOf(j), w=isWalkin(j);
      const d=j.lastDate?(po&&!w?dateWords(j.lastDate,lang):`${L3(w?WALKIN_L:LASTDATE,lang)}: ${dateWords(j.lastDate,lang)}`):null;
      return [`${i+1}. ${shortJobTitle(titleIn(j,lang))}`,po,d].filter(Boolean).join(" - ");})].join("\n").replace(/\n+/g,"\n")+"\n\n"+link);
  const blocks=items.map((j,i)=>{const facts=[postsOf(j),j.lastDate?`${L3(isWalkin(j)?WALKIN_L:LASTDATE,lang)}: ${dateWords(j.lastDate,lang)}`:null].filter(Boolean).join(" · ");
    return [`${i+1}. ${titleIn(j,lang)}`,facts?`🔹 ${facts}`:null,`👉 https://www.jobguruworld.com${hrefIn(j,lang)}`].filter(Boolean).join("\n");});
  return clean([`📢 ${title}`,"",blocks.join("\n\n"),"",link].join("\n"));
};
// preview first (owner, 25 Dec 2026): the two buttons show only with ?sharetest=1 until she says yes; then set this to true
const STATE_SHARE_ON=true, STATE_SHARE_TEST=(()=>{try{return /[?&]sharetest=1/.test(window.location.search);}catch(e){return false;}})();
function TopicHero({topic,count,items=[],onClose}){
  const [copied,setCopied]=useState(""), narrow=useNarrow();
  const {lang}=useLang(), g=topicGroup(topic), name=topicName(topic,lang), Y=new Date().getFullYear();
  const title=g==="keys"?name:topic[0]==="central-govt-jobs"?L3({en:`Central Government Jobs ${Y}`,hi:`केंद्र सरकार की नौकरियाँ ${Y}`,te:`కేంద్ర ప్రభుత్వ ఉద్యోగాలు ${Y}`},lang)
    :g==="state"?L3({en:`${name} Govt Jobs ${Y}`,hi:`${name} सरकारी नौकरियाँ ${Y}`,te:`${name} ప్రభుత్వ ఉద్యోగాలు ${Y}`},lang)
    :L3({en:`${name} Jobs ${Y}`,hi:`${name} नौकरियाँ ${Y}`,te:`${name} ఉద్యోగాలు ${Y}`},lang);
  const sub=L3({en:`${count} open ${count===1?"post":"posts"} · last date, days left and place of work for each`,hi:`${count} खुली पोस्ट · हर पोस्ट की अंतिम तिथि, बचे दिन और कार्यस्थल`,te:`${count} తెరిచి ఉన్న ప్రకటనలు · ప్రతి దానికి చివరి తేదీ, మిగిలిన రోజులు, పని చేసే ప్రదేశం`},lang);
  return(
    <div className="jgtopichero" style={{background:"#123a7a",color:"#fff",borderRadius:12,padding:"12px 16px",marginBottom:12,display:"flex",flexWrap:"wrap",alignItems:"center",gap:"8px 18px"}}>
      <div style={{flex:"1 1 300px",minWidth:0}}>
        <h1 style={{margin:0,fontSize:"clamp(21px,2.5vw,27px)",fontWeight:800,lineHeight:1.2}}>{title}</h1>
        <div style={{fontSize:15,lineHeight:1.4,marginTop:3,color:"#dbe6f7"}}>{sub}</div>
      </div>
      <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
        {g==="state"&&(STATE_SHARE_ON||STATE_SHARE_TEST)&&items.length>0&&<>{[["text",C.gold,{en:"📋 Copy",hi:"📋 कॉपी",te:"📋 కాపీ"}]].map(([k,bg,label])=><button key={k} type="button" onClick={()=>{const text=topicShareText(topic,title,items,lang,k);copyText(text).then(ok=>{if(ok){setCopied(k);setTimeout(()=>setCopied(""),3000);}else{const wa=`https://wa.me/?text=${encodeURIComponent(text)}`;const w=window.open(wa,"_blank");if(!w)window.location.href=wa;}});}} style={{background:copied===k?"#1f9e54":bg,color:copied===k?"#fff":"#1e1b4b",border:0,borderRadius:999,minHeight:42,padding:"0 15px",fontSize:15.5,fontWeight:800,cursor:"pointer"}}>{copied===k?L3({en:"✓ Copied, now paste it",hi:"✓ कॉपी हुआ, अब पेस्ट करें",te:"✓ కాపీ అయింది, ఇప్పుడు పేస్ట్ చేయండి"},lang):L3(label,lang)}</button>)}
</>}
        {g==="state"&&!narrow&&<button type="button" onClick={openStates} style={{background:"#fff",color:"#123a7a",border:0,borderRadius:999,minHeight:42,padding:"0 15px",fontSize:15.5,fontWeight:800,cursor:"pointer"}}>{L3({en:"Change state",hi:"राज्य बदलें",te:"రాష్ట్రం మార్చండి"},lang)} ▾</button>}
        <button type="button" onClick={onClose} style={{background:"none",color:"#fff",border:"1px solid #7f9ccb",borderRadius:999,minHeight:42,padding:"0 15px",fontSize:15.5,fontWeight:700,cursor:"pointer"}}>← {L3({en:"All jobs",hi:"सभी नौकरियाँ",te:"అన్ని ఉద్యోగాలు"},lang)}</button>
      </div>
    </div>);
}

// ===== Front page, new design (her yes, 25 Dec 2026): search and quick buttons, three cards (Big jobs, Exam calendar, Results),
// one small banner, then Latest Jobs with Hall Tickets, Answer Keys, Closing Soon and Admissions beside it.
// Every box is filled from our own posts; a box with nothing in it is not shown. Old page: branch backup-home-25dec.
const HN={
  big:{en:"Big jobs now",hi:"बड़ी भर्तियाँ",te:"పెద్ద ఉద్యోగాలు"}, cal:{en:"Exam calendar",hi:"परीक्षा कैलेंडर",te:"పరీక్షల క్యాలెండర్"},
  calShort:{en:"Exam dates",hi:"परीक्षा तिथि",te:"పరీక్ష తేదీలు"}, bigShort:{en:"Big jobs",hi:"बड़ी भर्ती",te:"పెద్ద ఉద్యోగాలు"},
  trend:{en:"Trending",hi:"चर्चा में",te:"ట్రెండింగ్"}, search:{en:"Search SSC, Railway, Bank, Police",hi:"खोजें: SSC, रेलवे, बैंक, पुलिस",te:"వెతకండి: SSC, రైల్వే, బ్యాంకు, పోలీస్"},
  allStates:{en:"All states",hi:"सभी राज्य",te:"అన్ని రాష్ట్రాలు"}, states:{en:"State jobs",hi:"राज्य नौकरियाँ",te:"రాష్ట్ర ఉద్యోగాలు"}, allTickets:{en:"All hall tickets",hi:"सभी एडमिट कार्ड",te:"అన్ని హాల్ టికెట్లు"},
  allResults:{en:"All results",hi:"सभी रिजल्ट",te:"అన్ని ఫలితాలు"}, allJobs:{en:"See all jobs",hi:"सभी नौकरियाँ देखें",te:"అన్ని ఉద్యోగాలు చూడండి"}, allE:{en:"All",hi:"सभी",te:"అన్నీ"},
  read:{en:"Read the full details",hi:"पूरी जानकारी पढ़ें",te:"పూర్తి వివరాలు చదవండి"}, tools:{en:"Free tools",hi:"फ़्री टूल्स",te:"ఉచిత టూల్స్"}, walk:{en:"Walk-in interviews",hi:"वॉक-इन इंटरव्यू",te:"వాక్-ఇన్ ఇంటర్వ్యూలు"},
  photo:{en:"Photo Resizer",hi:"फ़ोटो रीसाइज़र",te:"ఫోటో రీసైజర్"}, age:{en:"Age Calculator",hi:"आयु कैलकुलेटर",te:"వయసు కాలిక్యులేటర్"},
  ias:{en:"How to become an IAS officer",hi:"IAS अधिकारी कैसे बनें",te:"IAS అధికారి ఎలా అవ్వాలి"}, iasSub:{en:"Eligibility, exam plan and study methods",hi:"पात्रता, परीक्षा योजना और पढ़ाई के तरीके",te:"అర్హత, పరీక్ష ప్రణాళిక, చదువు విధానం"},
  way:{en:"Find jobs your way",hi:"अपनी पसंद से नौकरी खोजें",te:"మీకు కావాల్సిన ఉద్యోగాలు వెతకండి"}, noEdu:{en:"No open job for this right now.",hi:"अभी इसके लिए कोई खुली नौकरी नहीं है।",te:"ప్రస్తుతం దీనికి ఖాళీలు లేవు."},
};
// the lasting exam pages (api/exams.js): address, name, the topic page that links to it, and how to know the exam from a title
// lists the server builds from our own posts (api/site.js: listParts)
const QUICK=[[{en:"Quick lists",hi:"झटपट सूची",te:"త్వరిత జాబితాలు"},[["job-news",{en:"Job news",hi:"नौकरी समाचार",te:"ఉద్యోగ వార్తలు"}],["last-date-jobs",{en:"Last date soon",hi:"अंतिम तिथि नज़दीक",te:"చివరి తేదీ దగ్గర"}],["no-exam-jobs",{en:"No written exam",hi:"बिना लिखित परीक्षा",te:"రాత పరీక్ష లేనివి"}],["exam-calendar",{en:"Exam calendar",hi:"परीक्षा कैलेंडर",te:"పరీక్షల క్యాలెండర్"}],["upcoming-jobs",{en:"Coming soon",hi:"जल्द आने वाली",te:"త్వరలో"}]]],
  [{en:"Job roles",hi:"पद के अनुसार",te:"ఉద్యోగ రకాలు"},[["nurse-jobs",{en:"Nurse",hi:"नर्स",te:"నర్స్"}],["driver-jobs",{en:"Driver",hi:"ड्राइवर",te:"డ్రైవర్"}],["clerk-jobs",{en:"Clerk, Assistant",hi:"क्लर्क, असिस्टेंट",te:"క్లర్క్, అసిస్టెంట్"}],["engineer-jobs",{en:"Engineer",hi:"इंजीनियर",te:"ఇంజినీర్"}],["doctor-jobs",{en:"Doctor",hi:"डॉक्टर",te:"డాక్టర్"}],["apprentice-jobs",{en:"Apprentice",hi:"अप्रेंटिस",te:"అప్రెంటిస్"}],["technician-jobs",{en:"Technician",hi:"टेक्नीशियन",te:"టెక్నీషియన్"}]]]];
const EXAM_PAGES=[["rrb-group-d","RRB Group D","railway-jobs",/\bgroup[\s-]*d\b/i],["ssc-gd","SSC GD Constable","police-jobs",/\bssc\b[^:]*\bgd\b/i],["ssc-cgl","SSC CGL","degree-jobs",/\bssc\b.*\bcgl\b/i],["upsc-civil-services","UPSC Civil Services","degree-jobs",/\bupsc\b.*\b(civil services?|cse|ias)\b/i],["ibps-po","IBPS PO","bank-jobs",/\bibps\b(?!.*\brrb\b)[^:]*\b(po|probationary)\b/i],["ibps-clerk","IBPS Clerk","bank-jobs",/\bibps\b(?!.*\brrb\b)[^:]*\b(clerk|csa)\b/i],["up-police-constable","UP Police Constable","police-jobs",/\b(up|uttar pradesh)\b[^:]*police[^:]*constable/i]];
// /rrb-group-d now moves to its post (vercel.json), so it gets no link of its own here (owner, 28 Dec 2026); api/site.js EXAM_GONE is the same
const EXAM_LINKS=EXAM_PAGES.filter(x=>x[0]!=="rrb-group-d");
const examPageOf=j=>EXAM_LINKS.find(x=>x[3].test(j.title||""));
const BIG_EX={en:"Big exams",hi:"बड़ी परीक्षाएँ",te:"పెద్ద పరీక్షలు"};
const BIG_INDIA=/\b(UPSC|SSC|RRB|RRC|Railway|IBPS|SBI|State Bank|LIC|RBI|NABARD|Bank of|Agniveer|Indian Army|Indian Navy|Air Force|Coast Guard|BSF|CRPF|CISF|ITBP|SSB|Assam Rifles|NDA|India Post|GDS|ESIC|DRDO|ISRO)\b/i;
const isBig=j=>BIG_INDIA.test(`${j.title||""} ${j.orgCode||""} ${j.org||""}`);
// "SIDBI Grade A & B Admit Card 2026: Phase 1 & 2 Direct Link" -> "SIDBI Grade A & B" (English only; Hindi and Telugu keep their title)
const examName=(j,lang)=>{const own=lang==="te"?j.teluguTitle:lang==="hi"?j.hindiTitle:null;if(own)return shortText(own,58);
  const x=String(j.title||"").replace(/\s*\b(Admit Card|Hall Ticket|Exam City|City (?:Intimation )?Slip|Recruitment|Registration|Admissions?|Notification|Written Test)\b.*$/i,"").replace(/\s*[:–—].*$/,"").replace(/\b20\d\d(-\d\d)?\b/g,"").replace(/\s{2,}/g," ").replace(/[\s,-]+$/,"").trim();
  return x.length>3?x:shortText(j.title,48);};
// real written exams only: interviews, document checks and skill tests have their own dates but are not exams for everyone
const NOT_EXAM=/interview|personality|document verification|\bDV\b|skill test|typing|walk[- ]?in|schedule/i;
const useNarrow=()=>{const get=()=>{try{return window.matchMedia("(max-width:760px)").matches;}catch(e){return false;}};const [n,setN]=useState(get);
  useEffect(()=>{let m;try{m=window.matchMedia("(max-width:760px)");}catch(e){return;}const f=()=>setN(m.matches);if(m.addEventListener)m.addEventListener("change",f);else m.addListener(f);return()=>{if(m.removeEventListener)m.removeEventListener("change",f);else m.removeListener(f);};},[]);return n;};
const hrefIn=(j,lang)=>jobPath(j,j.articleUrl?"te":lang==="en"||!(lang==="te"?j.teluguTitle:j.hindiTitle)?"en":lang);
const FCARD={background:"#fff",border:"1px solid #d5deeb",borderRadius:12,padding:"14px 16px"};
const FH={margin:"0 0 4px",fontSize:19,fontWeight:800,color:C.navy,lineHeight:1.3};
const FMORE={display:"block",paddingTop:10,fontSize:15,fontWeight:800,color:"#9a3412"};
// one line in a small box: name on the left, a number or date on the right. Results and hall tickets open the official link, as in the lists.
function LineRow({item,open,lang,name,right,sub,left}){
  const out=linkOf(item);
  const p=out?{href:out,target:"_blank",rel:"noopener nofollow"}:{href:hrefIn(item,lang),onClick:inApp(()=>open(item))};
  return <a {...p} className="jgline" style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,minHeight:46,padding:"8px 0",borderTop:"1px solid #e5ebf4",color:"#1e40af",fontWeight:700,fontSize:15.5,lineHeight:1.35}}>
    {left}<span style={{flex:1,minWidth:0,overflowWrap:"anywhere"}}>{name}{sub&&<span style={{display:"block",fontSize:13.5,fontWeight:600,color:"#475569"}}>{sub}</span>}</span>
    {right&&<span style={{whiteSpace:"nowrap",color:"#9a3412",fontWeight:800,textAlign:"right"}}>{right}</span>}</a>;}
const dayMon=(d,lang)=>{const p=dateParts(d,lang);return p?`${p.day} ${p.mon}`:"";};
// the short name for a small box: no "walk-in" tail, no repeated count
const boxName=(j,lang)=>pillName(j,lang).replace(/\s*,\s*walk[- ]?in\b.*$/i,"").replace(/\s*,?\s+[\d,]{2,}\s*(?:పోస్టు|పోస్ట్|पद|पोस्ट).*$/,"").trim();
// up to n dated items: the all-India and 100+ post ones first, then the rest, shown in date order
const pickDated=(a,n)=>{const g=j=>isBig(j)||(j.posts||0)>=100;return [...a.filter(g),...a.filter(j=>!g(j))].slice(0,n).sort((x,y)=>x.examDate.localeCompare(y.examDate));};
// the State button on the front page opens the menu's box of states (her choice, 25 Dec 2026: a box, not one long list)
const openStates=()=>window.dispatchEvent(new Event("jgw-states"));
// phones: Central and State side by side with short names, the same on every page (owner, 27 Dec 2026)
function CentralState({lang,goCentral,on}){
  const b={background:C.gold,color:"#1e1b4b",border:`1px solid ${C.gold}`,borderRadius:999,fontWeight:800,fontSize:15,minHeight:42,padding:"0 15px",display:"inline-flex",alignItems:"center",whiteSpace:"nowrap",cursor:"pointer",flex:"none",textDecoration:"none"};
  return(<><a href="/central-govt-jobs" className="jgcs" onClick={goCentral} aria-current={on?"page":undefined} aria-label={L3({en:"Central Govt Jobs",hi:"केंद्र सरकार नौकरी",te:"కేంద్ర ఉద్యోగాలు"},lang)} style={on?{...b,background:"#fff"}:b}>{L3({en:"Central",hi:"केंद्र",te:"కేంద్ర"},lang)}</a>
    <a href="/jobs-by-state" className="jgcs" onClick={inApp(openStates)} aria-label={L3({en:"State Govt Jobs",hi:"राज्य सरकार नौकरी",te:"రాష్ట్ర ఉద్యోగాలు"},lang)} style={b}>{L3({en:"State",hi:"राज्य",te:"రాష్ట్ర"},lang)} ▾</a></>);}
const PRIV_L={en:"Private Jobs",hi:"प्राइवेट नौकरियाँ",te:"ప్రైవేట్ ఉద్యోగాలు"}, POST_L={en:"Post Your Job Here FREE",hi:"अपनी नौकरी यहाँ FREE डालें",te:"మీ ఉద్యోగ ప్రకటన ఇక్కడ FREE గా ఇవ్వండి"};
// Job type strip for the Telangana and Andhra Pradesh pages (owner, 31 Dec 2026): the same kinds as the front page's second row,
// shown above the search box; a tap shows that kind of job in this state only. [key, name, test, jobs only, all-India page]
const STRIP_STATES=["telangana-govt-jobs","andhra-pradesh-govt-jobs"];
const secTest=k=>j=>inTopic(TOPICS.sector.find(x=>x[0]===k),j), eduTest=k=>j=>has_(EDU_TEST[k],j.qual);
const STATE_STRIP=[
  ["railway",{en:"Railway",hi:"रेलवे",te:"రైల్వే"},secTest("railway-jobs"),false,"railway-jobs"],
  ["bank",{en:"Bank",hi:"बैंक",te:"బ్యాంకు"},secTest("bank-jobs"),false,"bank-jobs"],
  ["ssc",{en:"SSC",hi:"SSC",te:"SSC"},j=>/\bSSC\b|Staff Selection/i.test(`${j.title||""} ${j.orgCode||""} ${j.org||""}`),false,null],
  ["police",{en:"Police",hi:"पुलिस",te:"పోలీస్"},secTest("police-jobs"),false,"police-jobs"],
  ["teaching",{en:"Teaching",hi:"शिक्षक",te:"టీచింగ్"},secTest("teaching-jobs"),false,"teaching-jobs"],
  ["defence",{en:"Defence",hi:"रक्षा",te:"రక్షణ"},secTest("defence-jobs"),false,"defence-jobs"],
  ["10th",{en:"10th Pass",hi:"10वीं पास",te:"10వ తరగతి"},eduTest("10th-pass-jobs"),true,"10th-pass-jobs"],
  ["12th",{en:"12th / Inter",hi:"12वीं पास",te:"ఇంటర్"},eduTest("12th-pass-jobs"),true,"12th-pass-jobs"],
  ["degree",{en:"Any Degree",hi:"डिग्री",te:"డిగ్రీ"},eduTest("degree-jobs"),true,"degree-jobs"],
  ["private",{en:"Private Jobs",hi:"प्राइवेट नौकरियाँ",te:"ప్రైవేట్ ఉద్యోగాలు"},j=>j.type==="Private",true,null]
];
function StateStrip({lang,st,jobs,results,admits,sub,setSub,filter,pickState,setSearch}){
  const mine=filter?[...jobs,...results,...admits].filter((j,i,a)=>inState(st[0],st[1],j)&&a.findIndex(y=>y.id===j.id)===i):[];
  const pill={border:"1px solid #7f9ccb",borderRadius:999,color:"#fff",fontWeight:700,fontSize:15,minHeight:40,padding:"0 13px",display:"inline-flex",alignItems:"center",gap:6,background:"none",cursor:"pointer",whiteSpace:"nowrap"};
  const on={...pill,background:C.gold,border:`1px solid ${C.gold}`,color:"#1e1b4b",fontWeight:900};
  const n=x=>mine.filter(j=>(!x[3]||j.category==="job")&&x[2](j)).length;
  return(<nav aria-label={L3({en:"Job types",hi:"नौकरी के प्रकार",te:"ఉద్యోగ రకాలు"},lang)} style={{background:"#123a7a",borderRadius:12,padding:"10px 10px",marginBottom:10}}>
    <div className="jgquick jgbar-p">
      {filter?<button type="button" onClick={()=>setSub(null)} aria-pressed={!sub} style={!sub?on:pill}>{L3({en:"All",hi:"सभी",te:"అన్నీ"},lang)}</button>
:null}
      {filter?STATE_STRIP.map(x=>{const c=n(x);return <button key={x[0]} type="button" onClick={()=>setSub(sub===x[0]?null:x[0])} aria-pressed={sub===x[0]} style={sub===x[0]?on:pill}>{L3(x[1],lang)}<span style={{fontSize:12.5,fontWeight:800,opacity:.8}}>{c}</span></button>;})
      :STATE_STRIP.map(x=>{const t=x[4]&&ALL_TOPICS().find(y=>y[0]===x[4]),cur=t&&st[0]===t[0];
        if(t) return <a key={x[0]} href={"/"+t[0]} onClick={inApp(()=>pickState(t))} aria-current={cur?"page":undefined} style={cur?on:pill}>{L3(x[1],lang)}</a>;
        if(x[0]==="private") return <a key={x[0]} href="/private-jobs" style={pill}>{L3(x[1],lang)}</a>;
        return <button key={x[0]} type="button" onClick={()=>setSearch("SSC")} style={pill}>{L3(x[1],lang)}</button>;})}
    </div>
  </nav>);
}
// phones, front page (owner, 31 Dec 2026): the search box sits between More and Telegram; it shares its words with the front page's own search
function HeadSearch({lang}){
  const [v,setV]=useState("");
  useEffect(()=>{const f=e=>setV(e.detail);window.addEventListener("jgw-found",f);return()=>window.removeEventListener("jgw-found",f);},[]);
  const put=x=>{setV(x);window.dispatchEvent(new CustomEvent("jgw-find",{detail:x}));};
  return(<form className="jgfind" role="search" onSubmit={e=>{e.preventDefault();try{document.activeElement.blur();}catch(x){}}} style={{background:"#fff",minWidth:0}}>
    <input type="search" value={v} onChange={e=>put(e.target.value)} placeholder={L3({en:"Search jobs",hi:"नौकरी खोजें",te:"ఉద్యోగాలు వెతకండి"},lang)} aria-label="Search" style={{flex:1,width:"100%",minWidth:0,border:0,outline:"none",borderRadius:999,padding:"0 8px",fontSize:16,color:C.navy,background:"#fff"}}/>
  </form>);
}
function HomeHero({lang,h,search,setSearch,pickState,trending,open,wait}){
  const T=o=>L3(o,lang), go=x=>inApp(()=>pickState(x)), narrow=useNarrow();
  const pill={border:"1px solid #7f9ccb",borderRadius:999,color:"#fff",fontWeight:700,fontSize:15,minHeight:42,padding:"0 15px",display:"inline-flex",alignItems:"center",background:"none",cursor:"pointer",whiteSpace:"nowrap"};
  const sec=k=>TOPICS.sector.find(x=>x[0]===k);
  return(<section style={{background:"#123a7a",color:"#fff"}}><div style={{maxWidth:1200,margin:"0 auto",padding:"16px 14px 16px",display:"flex",flexDirection:"column",gap:12}}>
    {/* owner, 27 Dec 2026: small search box, with the section buttons beside it on computers; on phones the rows stay as before */}
    <div className="jgbar">
      {/* owner, 27 Dec 2026: this heading is not shown; it stays in the page only for Google and screen readers */}
      <h1 style={{position:"absolute",width:1,height:1,margin:-1,padding:0,overflow:"hidden",clipPath:"inset(50%)",whiteSpace:"nowrap"}}>{h.h1}</h1>
      <div className="jgbar-s">
      <form onSubmit={e=>{e.preventDefault();try{document.activeElement.blur();}catch(x){}}} style={{flex:1,minWidth:0,display:"flex",background:"#fff",borderRadius:999,padding:"0 6px",height:42}}>
        <input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder={T(narrow?{en:"Search",hi:"खोजें",te:"వెతకండి"}:{en:"Search jobs",hi:"नौकरी खोजें",te:"ఉద్యోగాలు వెతకండి"})} aria-label="Search" style={{flex:1,minWidth:0,border:0,borderRadius:999,padding:"0 10px",fontSize:16,color:C.navy,background:"#fff"}}/>
      </form>
      {/* every screen (owner, 31 Dec 2026): search, Telangana, Andhra Pradesh, Central, State in one line */}
      {["telangana-govt-jobs","andhra-pradesh-govt-jobs"].map(k=>TOPICS.state.find(x=>x[0]===k)).filter(Boolean).map(x=><a key={x[0]} href={"/"+x[0]} onClick={go(x)} className="jgtabh" style={{...pill,background:C.gold,border:`1px solid ${C.gold}`,color:"#1e1b4b",fontWeight:900,fontSize:16}}>{x[2]}</a>)}
      {/* owner, 27 Dec 2026: beside the search box, the sections most aspirants use; Central Govt first (open to every state) */}
      {[TOPICS.state.find(x=>x[0]==="central-govt-jobs")].map(x=><a key={x[0]} href={"/"+x[0]} onClick={go(x)} className="jgcsh" aria-label={T({en:"Central Govt Jobs",hi:"केंद्र सरकार नौकरी",te:"కేంద్ర ఉద్యోగాలు"})} style={{...pill,background:C.gold,border:`1px solid ${C.gold}`,color:"#1e1b4b",fontWeight:800}}><span className="jgpc">{T({en:"Central Govt Jobs",hi:"केंद्र सरकार नौकरी",te:"కేంద్ర ఉద్యోగాలు"})}</span><span className="jgph">{T({en:"Central",hi:"केंद्र",te:"కేంద్ర"})}</span></a>)}
      {/* the one State option on the front page, beside Central Govt (owner, 27 Dec 2026, evening); other pages keep it in the menu */}
      <a href="/jobs-by-state" className="jgcsh" onClick={inApp(openStates)} aria-label={T({en:"State Govt Jobs",hi:"राज्य सरकार नौकरी",te:"రాష్ట్ర ఉద్యోగాలు"})} style={{...pill,background:C.gold,border:`1px solid ${C.gold}`,color:"#1e1b4b",fontWeight:800}}><span className="jgpc">{T({en:"State Govt Jobs",hi:"राज्य सरकार नौकरी",te:"రాష్ట్ర ఉద్యోగాలు"})} ▾</span><span className="jgph">{T({en:"State",hi:"राज्य",te:"రాష్ట్ర"})} ▾</span></a>
      </div>
    <div className="jgquick jgbar-p">
      {["railway-jobs","bank-jobs"].map(sec).map(x=><a key={x[0]} href={"/"+x[0]} onClick={go(x)} style={pill}>{topicName(x,lang)}</a>)}
      <button type="button" onClick={()=>setSearch("SSC")} style={pill}>SSC</button>
      {[...["police-jobs","teaching-jobs","defence-jobs"].map(sec),...["10th-pass-jobs","12th-pass-jobs","degree-jobs"].map(k=>TOPICS.edu.find(x=>x[0]===k))].map(x=><a key={x[0]} href={"/"+x[0]} onClick={go(x)} style={pill}>{topicName(x,lang)}</a>)}
      <a href="/private-jobs" style={pill}>{T(PRIV_L)}</a>
      {/* for employers: small, round and green, at the right corner (owner, 27 Dec 2026) */}
      <a href="/post-a-job" className="jgpost" aria-label={T(POST_L)} style={{...pill,background:"#15803d",border:"1px solid #86efac",fontWeight:800,fontSize:13.5,minHeight:34,padding:"0 6px 0 12px",gap:7}}>{T({en:"Post Your Jobs Here",hi:"अपनी नौकरी यहाँ डालें",te:"మీ ఉద్యోగ ప్రకటన ఇక్కడ ఇవ్వండి"})}<b style={{background:"#fde047",color:"#14532d",borderRadius:999,padding:"2px 9px",fontSize:12,fontWeight:900}}>FREE</b></a>
    </div>
    {/* the line keeps its place while the posts load, so the page does not jump */}
    {wait&&!trending.length&&<div className="jgbar-t" style={{height:33}}/>}
    {trending.length>0&&<TrendLine items={trending} open={open} lang={lang}/>}
    </div>
  </div></section>);
}
// Trending in one moving line, like the Job news line under it (owner, 31 Dec 2026); same stop button and same rules
function TrendLine({items,open,lang}){
  const [stop,setStop]=useState(false);
  const row=hid=><div className="jgtick-h" aria-hidden={hid||undefined}>{items.map(j=>{const out=linkOf(j),p=out?{href:out,target:"_blank",rel:"noopener nofollow"}:{href:hrefIn(j,lang),onClick:inApp(()=>open(j))};
    return <a key={j.id} {...p} tabIndex={hid?-1:undefined}>{j.category==="result"?resName(j,lang):boxName(j,lang)}</a>;})}</div>;
  return(<section aria-label="Trending" className={"jgbar-t jgtrw"+(stop?" jgstop":"")}>
    <strong style={{color:C.gold,fontSize:15,flexShrink:0}}>{L3(HN.trend,lang)}</strong>
    <div className="jgtick-w"><div className="jgtick-t" style={{animationDuration:Math.max(12,items.length*5.4)+"s"}}>{row(false)}{row(true)}</div></div>
    <button type="button" onClick={()=>setStop(x=>!x)} aria-label={stop?"Start the moving trending line":"Stop the moving trending line"}>{stop?"▶":"❚❚"}</button>
  </section>);
}
// New Year greeting (owner, 31 Dec 2026): our own 3D letters; it leaves by itself at the end of 2 January 2027 (India time)
const NY_END=Date.parse("2027-01-03T00:00:00+05:30");
function NewYear(){
  if(Date.now()>=NY_END)return null;
  const L=(t,c)=>[...t].map((x,i)=><span key={i} className={"nyl "+c+(i%4)} style={{animationDelay:`${i*.13}s`}}>{x}</span>);
  return(<section className="jgny" role="img" aria-label="Happy New Year 2027">
    {[[8,30],[24,70],[76,28],[92,66]].map(([x,y],i)=><i key={i} className="nyf" style={{left:x+"%",top:y+"%",animationDelay:`${i*.7}s`}}>{Array.from({length:12},(_,k)=><b key={k} style={{transform:`rotate(${k*30}deg)`}}/>)}</i>)}
    {Array.from({length:16},(_,i)=><u key={i} style={{left:`${(i*37)%100}%`,animationDelay:`${-(i*.55)}s`,animationDuration:`${5+i%4}s`,background:["#fde047","#fb7185","#34d399","#60a5fa"][i%4]}}/>)}
    <div className="nyt" aria-hidden="true"><div className="nyw"><span>{L("HAPPY","w")}</span><span>{L("NEW","w")}</span><span>{L("YEAR","w")}</span></div><div className="nyy">{L("2027","y")}</div></div>
    <style>{`.jgny{position:relative;overflow:hidden;border-radius:16px;margin-bottom:12px;padding:12px 10px 16px;text-align:center;color:#fff;background:radial-gradient(circle at 50% 120%,#7c2d92,#2b1a6b 45%,#0b1440)}
      .jgny .nyt{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;gap:4px 26px;perspective:700px;font-weight:900;font-family:Inter,'Arial Black',Arial,sans-serif}
      .jgny .nyw{display:flex;gap:16px;font-size:36px;line-height:1.15}.jgny .nyy{font-size:58px;line-height:1.05;letter-spacing:2px}
      .jgny .nyl{display:inline-block;transform-style:preserve-3d;animation:nyturn 4.4s ease-in-out infinite}
      .jgny .w0,.jgny .w1,.jgny .w2,.jgny .w3{color:#fff;text-shadow:0 1px 0 #c7d2fe,0 2px 0 #a5b4fc,0 3px 0 #818cf8,0 4px 0 #6366f1,0 5px 0 #4338ca,0 9px 12px rgba(0,0,0,.5)}
      .jgny .y0{color:#fde047;text-shadow:0 1px 0 #facc15,0 2px 0 #eab308,0 3px 0 #ca8a04,0 4px 0 #a16207,0 5px 0 #713f12,0 8px 10px rgba(0,0,0,.55)}
      .jgny .y1{color:#fb7185;text-shadow:0 1px 0 #f43f5e,0 2px 0 #e11d48,0 3px 0 #be123c,0 4px 0 #9f1239,0 5px 0 #4c0519,0 8px 10px rgba(0,0,0,.55)}
      .jgny .y2{color:#4ade80;text-shadow:0 1px 0 #22c55e,0 2px 0 #16a34a,0 3px 0 #15803d,0 4px 0 #166534,0 5px 0 #052e16,0 8px 10px rgba(0,0,0,.55)}
      .jgny .y3{color:#7dd3fc;text-shadow:0 1px 0 #38bdf8,0 2px 0 #0ea5e9,0 3px 0 #0284c7,0 4px 0 #0369a1,0 5px 0 #082f49,0 8px 10px rgba(0,0,0,.55)}
      .jgny p{position:relative;z-index:1;margin:6px 0 0;font-size:15px;font-weight:800;color:#fde68a}
      .jgny .nyf{position:absolute;width:0;height:0;animation:nyboom 2.8s ease-out infinite;opacity:0}.jgny .nyf b{position:absolute;left:-1.5px;top:-34px;width:3px;height:34px;transform-origin:50% 100%;background:linear-gradient(#fde047 0 35%,transparent 80%);border-radius:3px}
      .jgny .nyf:nth-of-type(even) b{background:linear-gradient(#f9a8d4 0 35%,transparent 80%)}
      .jgny u{position:absolute;top:-14px;width:7px;height:11px;border-radius:2px;animation:nyfall 6s linear infinite}
      @keyframes nyturn{0%,100%{transform:rotateY(-26deg) translateY(0)}50%{transform:rotateY(26deg) translateY(-5px)}}
      @keyframes nyboom{0%{transform:scale(.1);opacity:0}15%{opacity:1}70%{transform:scale(1.25);opacity:.8}100%{transform:scale(1.4);opacity:0}}
      @keyframes nyfall{to{transform:translateY(260px) rotate(520deg)}}
      @media(max-width:760px){.jgny .nyt{gap:0 12px}.jgny .nyw{font-size:clamp(16px,5vw,24px);gap:7px}.jgny .nyy{font-size:clamp(28px,9vw,42px);letter-spacing:0}.jgny p{font-size:13.5px;margin-top:5px}.jgny .nyf b{height:20px;top:-20px}}
      @media(prefers-reduced-motion:reduce){.jgny .nyl,.jgny .nyf,.jgny u{animation:none}.jgny .nyf{opacity:.8}}`}</style>
  </section>);
}
// Big jobs in one large moving line under the poster, about three times as tall as Job news (owner, 31 Dec 2026)
function BigLine({items,open,lang}){
  const [stop,setStop]=useState(false), T=o=>L3(o,lang);
  const row=hid=><div className="jgtick-h" aria-hidden={hid||undefined}>{items.map(j=><a key={j.id} href={hrefIn(j,lang)} onClick={inApp(()=>open(j))} tabIndex={hid?-1:undefined}>
    <strong>{boxName(j,lang)}</strong><b>{j.posts.toLocaleString("en-IN")} {T(POSTS)}</b>{j.lastDate&&<small>{T(LASTDATE)}: {dayMon(j.lastDate,lang)||j.lastDate}</small>}</a>)}</div>;
  return(<section aria-label={T(HN.big)} className={"jgbigl"+(stop?" jgstop":"")}>
    <h2>{T(HN.big)}</h2>
    <div className="jgtick-w"><div className="jgtick-t" style={{animationDuration:Math.max(20,items.length*6)+"s"}}>{row(false)}{row(true)}</div></div>
    <button type="button" onClick={()=>setStop(x=>!x)} aria-label={stop?"Start the moving big jobs":"Stop the moving big jobs"}>{stop?"▶":"❚❚"}</button>
  </section>);
}
// Job news in one moving line, like the news line on TV (owner, 25 Dec 2026). It stops under the mouse or with the button,
// and does not move for people who turned animations off on their device.
function NewsLine({items,open,lang}){
  const [stop,setStop]=useState(false);
  const row=hid=><div className="jgtick-h" aria-hidden={hid||undefined}>{items.map(j=>{const out=linkOf(j),p=out?{href:out,target:"_blank",rel:"noopener nofollow"}:{href:hrefIn(j,lang),onClick:inApp(()=>open(j))};
    const tag=j.tag==="job"?L3({en:"New",hi:"नई",te:"కొత్త"},lang):j.tag==="adm"?L3({en:"Hall Ticket",hi:"एडमिट कार्ड",te:"హాల్ టికెట్"},lang):j.tag==="news"?L3({en:"News",hi:"समाचार",te:"వార్త"},lang):"";
    const txt=j.tag==="job"?[boxName(j,lang),j.posts?`${j.posts.toLocaleString("en-IN")} ${L3({en:j.posts===1?"post":"posts",hi:"पद",te:"పోస్టులు"},lang)}`:"",dayMon(j.lastDate,lang)?`${L3({en:"apply by",hi:"अंतिम तिथि",te:"చివరి తేదీ"},lang)} ${dayMon(j.lastDate,lang)}`:""].filter(Boolean).join(", "):j.tag==="adm"?resName(j,lang):titleIn(j,lang);
    return <a key={j.id} {...p} tabIndex={hid?-1:undefined}>{tag&&<i>{tag}</i>}{txt}</a>;})}</div>;
  return(<section aria-label="Job news" className={"jgtick"+(stop?" jgstop":"")}>
    <a className="jgtick-l" href="/job-news">{L3({en:"Job news",hi:"नौकरी समाचार",te:"ఉద్యోగ వార్తలు"},lang)}</a>
    <div className="jgtick-w"><div className="jgtick-t" style={{animationDuration:Math.max(22,items.length*11)+"s"}}>{row(false)}{row(true)}</div></div>
    <button type="button" onClick={()=>setStop(x=>!x)} aria-label={stop?"Start the moving news":"Stop the moving news"}>{stop?"▶":"❚❚"}</button>
  </section>);
}
// "SSC GD Constable PET PST Result 2026 Out: Direct Link" -> "SSC GD Constable PET PST Result"
const resName=(j,lang)=>{const own=lang==="te"?j.teluguTitle:lang==="hi"?j.hindiTitle:null;if(own)return shortText(own,64);
  return shortText(String(j.title||"").replace(/\s*[:–—].*$/,"").replace(/\s+(Out|Released)\b.*$/i,"").replace(/\b20\d\d\b/g,"").replace(/\s{2,}/g," ").trim(),64);};
function HomeFront({lang,h,jobs,results,admits,admissions,keys,latest,soon,walkins,loading,open,setPage,pickState}){
  const T=o=>L3(o,lang), narrow=useNarrow();
  const [edu,setEdu]=useState(null);
  const big=jobs.filter(j=>(j.posts||0)>=100).sort((a,b)=>b.posts-a.posts).slice(0,10);
  const today=toISTDateKey(Date.now());
  const examsAll=[...admits,...jobs.filter(j=>(j.posts||0)>=100),...admissions].filter(j=>/^\d{4}-\d\d-\d\d/.test(j.examDate||"")&&j.examDate.slice(0,10)>=today&&!NOT_EXAM.test(j.title||"")).sort((a,b)=>a.examDate.localeCompare(b.examDate)).filter((j,i,a)=>a.findIndex(x=>examName(x,"en")===examName(j,"en"))===i);
  const perDay={}, exams=pickDated([...examsAll.filter(isBig),...examsAll.filter(j=>!isBig(j))].filter(j=>(perDay[j.examDate]=(perDay[j.examDate]||0)+1)<=2),narrow?5:4); // at most two exams of one day, all-India ones first
  const res=[...results.filter(isBig),...results.filter(j=>!isBig(j))].slice(0,5);
  const tickets=pickDated(admits.filter(j=>/^\d{4}-/.test(j.examDate||"")).sort((a,b)=>a.examDate.localeCompare(b.examDate)),6);
  // big recruitments first, each group newest first, so a 10-post notice does not hide an all-India one
  const eduTopic=edu?TOPICS.edu.find(x=>x[0]===edu):null;
  const rank=[...latest.filter(j=>(j.posts||0)>=100||isBig(j)),...latest.filter(j=>!((j.posts||0)>=100||isBig(j)))];
  const list=(eduTopic?rank.filter(j=>inTopic(eduTopic,j)):rank).slice(0,narrow?10:14);
  const posts=j=>`${j.posts.toLocaleString("en-IN")} ${T(POSTS)}`;
  const examRows=exams.map(j=>{const p=dateParts(j.examDate,lang);return <LineRow key={j.id} item={j} open={open} lang={lang} name={examName(j,lang)} left={<span style={{width:lang==="en"?54:72,flexShrink:0,textAlign:"center",background:"#e4ecf8",color:"#123a7a",borderRadius:8,padding:"4px 2px",lineHeight:1.15}}><strong style={{fontSize:19,display:"block"}}>{p.day}</strong><span style={{fontSize:lang==="en"?13:12,fontWeight:700}}>{p.mon}</span></span>}/>;});
  const resRows=res.map(j=><LineRow key={j.id} item={j} open={open} lang={lang} name={resName(j,lang)}/>);
  const ticketRows=tickets.map(j=><LineRow key={j.id} item={j} open={open} lang={lang} name={examName(j,lang)} right={dayMon(j.examDate,lang)}/>);
  const more=(id,href,label)=><a href={href} onClick={inApp(()=>setPage(id))} style={FMORE}>{label} →</a>;
  const b=big[0];
  const tab=on=>({border:`1px solid ${on?"#123a7a":"#9fb2d0"}`,background:on?"#123a7a":"#fff",color:on?"#fff":"#123a7a",borderRadius:999,minHeight:42,padding:"0 15px",fontSize:14.5,fontWeight:700,cursor:"pointer"});
  return(<div style={{display:"flex",flexDirection:"column",gap:14}}>
    <style>{`.jgmain{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:14px;align-items:start}.jglow{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;align-items:start}.jgline:hover{text-decoration:underline}
      @media(max-width:980px){.jgmain{grid-template-columns:minmax(0,1fr) 270px}}@media(max-width:760px){.jgmain{grid-template-columns:minmax(0,1fr)}}@media(max-width:760px){.jgedu{display:grid!important;grid-template-columns:repeat(3,1fr);width:100%}}`}</style>
    {loading?<div style={{...FCARD,minHeight:124,order:1}}/>:big.length>0&&<div style={{order:1,minWidth:0}}><BigLine items={big} open={open} lang={lang}/></div>}
    {loading&&<div style={{height:narrow?300:480,borderRadius:12,background:C.navy}}/>}
    {/* owner, 28 Dec 2026 ("Change the banner"): a post with its own banner picture shows that picture here and opens the post itself */}
    {!loading&&b&&b.bannerImg&&<a href={hrefIn(b,lang)} onClick={inApp(()=>open(b))} className="jgownban" aria-label={`${boxName(b,lang)}: ${posts(b)}`} style={{display:"flex",flexDirection:"column",borderRadius:12,overflow:"hidden",background:C.navy,color:"#fff",textDecoration:"none"}}>
      <style>{`.jgownban .t{padding:12px 16px;display:flex;flex-direction:column;gap:3px}.jgownban img{display:block;width:100%;height:auto}@media(min-width:721px){.jgownban .t{flex-direction:row;justify-content:center;align-items:baseline;gap:16px;padding:14px 18px}.jgownban img{max-width:860px;margin:0 auto}}`}</style>
      <span className="t"><strong style={{fontSize:"clamp(17px,2.3vw,23px)",lineHeight:1.2,color:C.gold}}>{boxName(b,lang)}: {posts(b)}</strong><span style={{fontSize:15}}>{T(HN.read)} →</span></span>
      <img src={narrow?b.bannerImg.replace(/\.(webp|jpe?g|png)$/i,"-700.webp"):b.bannerImg} onError={e=>{const im=e.currentTarget;if(!im.dataset.fb){im.dataset.fb="1";im.src=b.bannerImg;}}} alt="" width="700" height="368" loading="lazy" decoding="async"/></a>}
    {!loading&&b&&!b.bannerImg&&<a {...(examPageOf(b)?{href:"/"+examPageOf(b)[0]}:{href:hrefIn(b,lang),onClick:inApp(()=>open(b))})} style={{position:"relative",display:"block",height:104,borderRadius:12,overflow:"hidden",background:C.navy,color:"#fff"}}>
      <img src={`/slides/${slideLook(b).img}.svg`} alt="" width="800" height="300" loading="lazy" style={{position:"absolute",right:0,top:0,width:"58%",height:"100%",objectFit:"cover",objectPosition:"70% 50%"}}/>
      <span style={{position:"absolute",left:0,top:0,bottom:0,width:"66%",background:C.navy,borderRadius:"0 52px 52px 0",padding:"0 18px",display:"flex",flexDirection:"column",justifyContent:"center",gap:3}}>
        <strong style={{fontSize:"clamp(17px,2.3vw,23px)",lineHeight:1.2,color:C.gold}}>{boxName(b,lang)}: {posts(b)}</strong><span style={{fontSize:15}}>{T(HN.read)}</span></span></a>}
    <div className="jgmain" style={{order:2}}>
      <section style={{...FCARD,padding:0,overflow:"hidden"}}>
        <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:"8px 14px",padding:"14px 14px 12px"}}>
          <h2 style={{...FH,margin:0,fontSize:21}}>{h.jobs}</h2>
          <div className="jgedu" style={{display:"flex",flexWrap:"wrap",gap:7}}>
            <button type="button" aria-pressed={!edu} onClick={()=>setEdu(null)} style={tab(!edu)}>{T(HN.allE)}</button>
            {TOPICS.edu.slice(0,5).map(x=><button key={x[0]} type="button" aria-pressed={edu===x[0]} onClick={()=>startTransition(()=>setEdu(x[0]))} style={tab(edu===x[0])}>{lang==="en"?{"10th-pass-jobs":"10th","12th-pass-jobs":"12th","degree-jobs":"Degree"}[x[0]]||x[1]:topicName(x,lang)}</button>)}
          </div>
        </div>
        <ul style={{margin:0,padding:0,borderTop:"1px solid #dde3ec",minHeight:loading?900:0}}>{list.map(j=><JobRow key={j.id} job={j} open={open}/>)}
          {!loading&&!list.length&&<li style={{listStyle:"none",padding:16,fontSize:15,color:"#334155"}}>{T(HN.noEdu)}</li>}</ul>
        <a href={eduTopic?"/"+eduTopic[0]:"/jobs"} onClick={inApp(()=>eduTopic?pickState(eduTopic):setPage("jobs"))} style={{...FMORE,padding:14,textAlign:"center"}}>{T(HN.allJobs)} →</a>
      </section>
      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        {!narrow&&ticketRows.length>0&&<section style={FCARD}><h2 style={FH}>{h.admit}</h2>{ticketRows}{more("admit","/admit-cards",T(HN.allTickets))}</section>}
        {keys.length>0&&<section style={FCARD}><h2 style={FH}>{h.keys}</h2>{keys.slice(0,5).map(j=><LineRow key={j.id} item={j} open={open} lang={lang} name={resName(j,lang)}/>)}<a href="/answer-keys" style={FMORE}>{h.keys} →</a></section>}
        {soon.length>0&&<section style={{...FCARD,background:"#fff4e0",border:"1px solid #f0cf94"}}><h2 style={FH}>{h.soon}</h2>{soon.slice(0,8).map(j=><LineRow key={j.id} item={j} open={open} lang={lang} name={boxName(j,lang)} right={dayMon(j.lastDate,lang)}/>)}</section>}
        {/* tablets and computers (owner, 31 Dec 2026): after Last date soon, Results, then Exam calendar */}
        {!narrow&&resRows.length>0&&<section style={FCARD}><h2 style={FH}>{h.results}</h2>{resRows}{more("results","/results",T(HN.allResults))}</section>}
        {!narrow&&examRows.length>0&&<section style={FCARD}><h2 style={FH}>{T(HN.cal)}</h2>{examRows}<a href="/exam-calendar" style={FMORE}>{L3({en:"Full calendar",hi:"पूरा कैलेंडर",te:"పూర్తి క్యాలెండర్"},lang)} →</a></section>}
        {admissions.length>0&&<section style={FCARD}><h2 style={FH}>{h.admissions}</h2>{admissions.slice(0,5).map(j=><LineRow key={j.id} item={j} open={open} lang={lang} name={examName(j,lang)} sub={j.lastDate?`${T(LASTDATE)}: ${dayMon(j.lastDate,lang)||j.lastDate}`:null}/>)}{more("admissions","/admissions",h.all)}</section>}
      </div>
    </div>
    <div className="jglow" style={{order:3}}>
      {walkins.length>0&&<section style={FCARD}><h2 style={FH}>{T(HN.walk)}</h2>{walkins.slice(0,4).map(j=><LineRow key={j.id} item={j} open={open} lang={lang} name={boxName(j,lang)} sub={j.place} right={dayMon(j.lastDate,lang)}/>)}<a href="/jobs" onClick={inApp(()=>pickState("walkin"))} style={FMORE}>{h.all} →</a></section>}
      <a href={lang==="hi"?"/hi/guide/how-to-become-ias-officer":"/guide/how-to-become-ias-officer"} style={{...FCARD,background:C.navy,border:0,color:"#fff",fontSize:15.5,lineHeight:1.45}}><strong style={{display:"block",fontSize:19,lineHeight:1.25,color:C.gold,marginBottom:5}}>{T(HN.ias)}</strong>{T(HN.iasSub)}</a>
      <section style={FCARD}><h2 style={FH}>{T(HN.tools)}</h2>{[["/photo-resizer",HN.photo],["/age-calculator",HN.age]].map(([u,n])=><a key={u} href={u} className="jgline" style={{display:"flex",alignItems:"center",minHeight:46,borderTop:"1px solid #e5ebf4",fontSize:15.5,fontWeight:700,color:"#1e40af"}}>{T(n)}</a>)}</section>
    </div>
  </div>);
}

function HomePage({setPage,setSelectedJob}){
  const {lang}=useLang();
  const h=H[lang]||H.en;
  const [search,setSearch]=useState("");
  // State strip: "Jobs by state" opens a row of every state on this page; a tap shows that state's posts right here
  const [st,setSt]=useState(()=>{const x=window.__jgwState||topicFromPath();window.__jgwState=null;return x;});
  // a topic has its own address (/railway-jobs) and title; back and forward move between them
  useEffect(()=>{const b=()=>{if(!TAB_PATHS_VALUES.includes(window.location.pathname)) setSt(topicFromPath());};window.addEventListener("popstate",b);return()=>window.removeEventListener("popstate",b);},[]);
  useEffect(()=>{try{window.dispatchEvent(new CustomEvent("jgw-topic",{detail:isTopic(st)?st[0]:(typeof st==="string"&&SPECIAL[st]?st:null)}));}catch(e){}},[st]);
  useEffect(()=>{try{
    const want=isTopic(st)?"/"+st[0]:"/", here=window.location.pathname;
    if(here!==want&&(isTopic(st)||topicFromPath())) window.history.pushState(null,"",want+window.location.search);
    let c=document.querySelector('link[rel="canonical"]');if(!c){c=document.createElement("link");c.rel="canonical";document.head.appendChild(c);}
    if(isTopic(st)){c.href="https://www.jobguruworld.com/"+st[0];const srv=window.__jgTopic&&window.__jgTopic.path==="/"+st[0]?window.__jgTopic.title:null;document.title=srv||`${st[1]} ${topicGroup(st)==="keys"?"":"Jobs "}${new Date().getFullYear()} | JobGuruWorld`;}
    else if(window.location.pathname==="/"){c.href="https://www.jobguruworld.com/";document.title=HOME_TITLE;}
  }catch(e){}},[st]);
  useEffect(()=>{const f=e=>{startTransition(()=>{setSt(e.detail);setSearch("");});window.__jgwState=null;};window.addEventListener("jgw-state",f);return()=>window.removeEventListener("jgw-state",f);},[]);
  useEffect(()=>{const f=e=>setSearch(e.detail);window.addEventListener("jgw-find",f);return()=>window.removeEventListener("jgw-find",f);},[]);
  useEffect(()=>{window.dispatchEvent(new CustomEvent("jgw-found",{detail:search}));},[search]);
  const pickState=x=>{startTransition(()=>{setSt(x);setSearch("");});try{window.scrollTo({top:0,behavior:"smooth"});}catch(e){}};
  const jobs=useLiveJobs();
  const rawRes=useLiveCategory("result",false);
  const rawAdm=useLiveAdmitCards(), admits=rawAdm||[];
  const admissions=useLiveAdmissions()||[];
  const keysRaw=useLiveCategory("key",false)||[];
  // posts increased, last date extended, exam date changed: the newest few, 45 days at most (page /job-news)
  const rawNews=useLiveCategory("news",false);
  const jobNews=(rawNews||[]).filter(j=>!j.createdAt||Date.now()-Date.parse(j.createdAt)<45*864e5).slice(0,10);
  // a topic page opens on its Jobs tab (her video report, Dec 23: never mix jobs and results in one list)
  const [tTab,setTTab]=useState("jobs");
  // job type strip on the Telangana and Andhra Pradesh pages (owner, 31 Dec 2026): a tap shows that kind of job in this state only
  const [sub,setSub]=useState(null);
  useEffect(()=>{setTTab("jobs");setSub(null);},[st]);
  const results=(rawRes||[]).slice().sort((x,y)=>String(y.resultDate||y.createdAt||"").localeCompare(String(x.resultDate||x.createdAt||"")));
  const open=useCallback(j=>{startTransition(()=>{setSelectedJob(j);setPage("job-detail");});},[setSelectedJob,setPage]);
  const isKey=j=>/answer\s*key/i.test(j.title||"");
  const keys=[...keysRaw,...results.filter(isKey),...admits.filter(isKey)];
  const soon=jobs.filter(j=>j.daysLeft!=null&&j.daysLeft<=7).sort((a,b)=>a.daysLeft-b.daysLeft);
  const walkins=jobs.filter(j=>isWalkin(j)&&(j.daysLeft==null||j.daysLeft>=0)).sort((a,b)=>(a.daysLeft??99)-(b.daysLeft??99));
  // each job shows in one front-page box only: Walk-in Interviews, else Closing Soon (3 days or less), else Latest Jobs
  const soon3=soon.filter(j=>j.daysLeft<=3&&!isWalkin(j));
  const latest=jobs.filter(j=>!isWalkin(j)&&!soon3.includes(j));
  const plain=!isTopic(st)&&!st; // the front page itself: no topic, state or special list open
  // owner, 31 Dec 2026: the same job type strip on every job page, so a student can move between them from anywhere;
  // on Telangana and AP it filters that state's jobs, on the other pages each button opens that kind of job
  const stripOn=isTopic(st)&&topicGroup(st)!=="keys", stripFilter=stripOn&&STRIP_STATES.includes(st[0]);
  // Trending: the biggest all-India recruitments and the newest all-India results, in turn
  const tj=jobs.filter(j=>isBig(j)&&(j.posts||0)>=100).sort((a,b)=>b.posts-a.posts), tr=results.filter(isBig);
  const trending=[tj[0],tr[0],tj[1],tr[1]].filter(Boolean), narrow=useNarrow();
  // Hot posts in the moving news line (owner, 28 Dec 2026, "Put it live"): the newest big open jobs and new all-India hall tickets,
  // with the job news; nothing that Trending, Big jobs now or the Hall Tickets box already shows, so no post appears twice
  const shown=new Set([...trending,...jobs.filter(j=>(j.posts||0)>=100).sort((a,b)=>b.posts-a.posts).slice(0,5),
    ...pickDated(admits.filter(j=>/^\d{4}-/.test(j.examDate||"")).sort((a,b)=>a.examDate.localeCompare(b.examDate)),6)].map(j=>j.id));
  const fresh=j=>j.createdAt&&Date.now()-Date.parse(j.createdAt)<7*864e5, newest=(a,b)=>String(b.createdAt||"").localeCompare(String(a.createdAt||""));
  const hotJobs=jobs.filter(j=>!shown.has(j.id)&&((j.posts||0)>=100||(isBig(j)&&!j.posts))).sort(newest).slice(0,6).map(j=>({...j,tag:"job"}));
  const hotAdm=admits.filter(j=>!shown.has(j.id)&&isBig(j)&&fresh(j)).sort(newest).slice(0,2).map(j=>({...j,tag:"adm"}));
  const hotLine=[...hotAdm,...hotJobs,...jobNews.map(j=>({...j,tag:"news"}))].sort(newest).slice(0,10);
  const specialOf=k=>{const R=SPECIAL[k].re,txt=j=>`${j.title||""} ${j.teluguTitle||""} ${j.hindiTitle||""}`;return [...jobs,...(k==="scholar"||k==="intern"?admissions:[])].filter((j,i,a)=>R.test(txt(j))&&a.findIndex(y=>y.id===j.id)===i);};
  // While the first lists load, keep their space so the page does not jump when they arrive.
  // Wait for jobs, results and hall tickets; after 4 seconds show whatever has come, so one slow list never holds the page.
  const [late,setLate]=useState(false);
  useEffect(()=>{const x=setTimeout(()=>setLate(true),4000);return()=>clearTimeout(x);},[]);
  const loading=late?jobs.length===0&&rawRes===null:jobs.length===0||rawRes===null||rawAdm===null;
  const q=useDeferredValue(search).trim().toLowerCase();
  const match=j=>[j.title,j.org,j.orgCode,j.teluguTitle,j.hindiTitle].some(x=>x&&x.toLowerCase().includes(q));
  const found=q?[...jobs,...results,...admits,...admissions].filter(match):[];
  const resNote=j=>j.resultDate?`${h.released}: ${fmtDate(j.resultDate)}`:null;
  const admNote=j=>j.examDate?`${h.examOn}: ${fmtDate(j.examDate)}`:j.lastDate?`${L3(LASTDATE,lang)}: ${j.lastDate}`:null;
  return(
    <>{plain&&<HomeHero lang={lang} h={h} search={search} setSearch={setSearch} pickState={pickState} trending={trending} open={open} wait={loading}/>}
    <div style={{maxWidth:1200,margin:"0 auto",padding:"14px 12px 24px"}}>
      {plain&&!q&&<NewYear/>}
      {plain&&!q&&hotLine.length>0&&<NewsLine items={hotLine} open={open} lang={lang}/>}
      {plain&&!q&&rawNews===null&&<div className="jgtick"/>}
      {stripOn&&<StateStrip lang={lang} st={st} jobs={jobs} results={results} admits={admits} sub={sub} setSub={setSub} filter={stripFilter} pickState={pickState} setSearch={setSearch}/>}
      {/* phones: search, Central and State in one line at the top, as on the front page (owner, 27 Dec 2026) */}
      {!plain&&narrow&&<div style={{display:"flex",gap:8,background:"#123a7a",borderRadius:12,padding:10,marginBottom:10}}>
        <input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder={L3({en:"Search",hi:"खोजें",te:"వెతకండి"},lang)} aria-label="Search" style={{flex:1,minWidth:0,height:42,border:0,borderRadius:999,padding:"0 16px",fontSize:16,color:C.navy,background:"#fff",outline:"none"}}/>
        <CentralState lang={lang} on={isTopic(st)&&st[0]==="central-govt-jobs"} goCentral={inApp(()=>pickState(TOPICS.state.find(x=>x[0]==="central-govt-jobs")))}/>
      </div>}
      {!q&&isTopic(st)&&(()=>{const g=topicGroup(st);const n=(g==="keys"?0:jobs.filter(j=>inTopic(st,j)).length)+(g==="edu"?0:[...results,...admits,...(g==="keys"?keysRaw:[])].filter((j,i,a)=>inTopic(st,j)&&a.findIndex(y=>y.id===j.id)===i).length);const items=[...(g==="keys"?[]:jobs.filter(j=>inTopic(st,j))),...(g==="edu"?[]:[...results,...admits].filter((j,i,a)=>inTopic(st,j)&&a.findIndex(y=>y.id===j.id)===i))];return <TopicHero topic={st} count={n} items={items} onClose={()=>startTransition(()=>setSt(null))}/>;})()}
      {!plain&&<div style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:"8px 12px",marginBottom:10}}>
        {!isTopic(st)&&<h1 style={{fontSize:20,fontWeight:900,color:C.navy,margin:0,flex:"1 1 260px",lineHeight:1.3}}>{h.h1}</h1>}
        {!narrow&&<input value={search} onChange={e=>setSearch(e.target.value)} placeholder={L3({en:"Search: UPSC, Railway, Bank, TGPSC…",hi:"खोजें: UPSC, Railway, Bank…",te:"వెతకండి: UPSC, Railway, Bank, TGPSC…"},lang)} aria-label="Search" style={{flex:"1 1 260px",padding:"9px 12px",border:`1px solid ${C.border}`,borderRadius:8,fontSize:15,outline:"none",background:"#fff"}}/>}
      </div>}
      {!q&&st==="walkin"?(
        <Box title={`${L3({en:"Walk-in Interviews",hi:"वॉक-इन इंटरव्यू",te:"వాక్-ఇన్ ఇంటర్వ్యూలు"},lang)} (${walkins.length})`} color="#be185d">
          <li style={{listStyle:"none",padding:"6px 12px",textAlign:"right"}}><button onClick={()=>setSt(null)} style={{background:"none",border:"none",color:C.blue,fontWeight:800,fontSize:14,cursor:"pointer"}}>✕ {L3({en:"Close",hi:"बंद करें",te:"మూసివేయి"},lang)}</button></li>
          {walkins.map(j=><JobRow key={j.id} job={j} open={open}/>)}
          {!walkins.length&&<li style={{listStyle:"none",padding:12,fontSize:15,color:C.muted}}>{L3({en:"No open walk-in interviews right now. New ones show here as soon as they are posted.",hi:"अभी कोई खुला वॉक-इन इंटरव्यू नहीं है। नए आते ही यहाँ दिखेंगे।",te:"ప్రస్తుతం తెరిచి ఉన్న వాక్-ఇన్ ఇంటర్వ్యూలు లేవు. కొత్తవి రాగానే ఇక్కడ కనిపిస్తాయి."},lang)}</li>}
        </Box>):!q&&SPECIAL[st]?(()=>{const sp=SPECIAL[st],list=specialOf(st);return(
        <Box title={`${L3(sp.name,lang)} (${list.length})`} color={sp.color}>
          <li style={{listStyle:"none",padding:"6px 12px",textAlign:"right"}}><button onClick={()=>setSt(null)} style={{background:"none",border:"none",color:C.blue,fontWeight:800,fontSize:14,cursor:"pointer"}}>✕ {L3({en:"Close",hi:"बंद करें",te:"మూసివేయి"},lang)}</button></li>
          {list.map(j=>j.category==="job"?<JobRow key={j.id} job={j} open={open}/>:<NewsRow key={"n"+j.id} item={j} open={open}/>)}
          {!list.length&&<li style={{listStyle:"none",padding:12,fontSize:15,color:C.muted}}>{L3({en:"Coming soon. New posts of this kind show here as soon as they are released.",hi:"जल्द आ रहा है। इस तरह की नई पोस्ट आते ही यहाँ दिखेंगी।",te:"త్వరలో. ఈ రకమైన కొత్త ప్రకటనలు రాగానే ఇక్కడ కనిపిస్తాయి."},lang)}</li>}
        </Box>);})():!q&&st==="private"?(()=>{const pj=jobs.filter(j=>j.type==="Private");return(
        <Box title={`${L3({en:"Private Jobs",hi:"प्राइवेट नौकरियाँ",te:"ప్రైవేట్ ఉద్యోగాలు"},lang)} (${pj.length})`} color="#0f766e">
          <li style={{listStyle:"none",padding:"6px 12px",textAlign:"right"}}><button onClick={()=>setSt(null)} style={{background:"none",border:"none",color:C.blue,fontWeight:800,fontSize:14,cursor:"pointer"}}>✕ {L3({en:"Close",hi:"बंद करें",te:"మూసివేయి"},lang)}</button></li>
          {pj.map(j=><JobRow key={j.id} job={j} open={open}/>)}
          {!pj.length&&<li style={{listStyle:"none",padding:12,fontSize:15,color:C.muted}}>{L3({en:"Private company jobs and interviews will show here. We post only from a company's own official careers page, never ads that ask you for money.",hi:"प्राइवेट कंपनियों की नौकरियाँ और इंटरव्यू यहाँ दिखेंगे। हम केवल कंपनी की अपनी आधिकारिक करियर साइट से पोस्ट करते हैं, पैसे माँगने वाले विज्ञापन कभी नहीं।",te:"ప్రైవేట్ కంపెనీ ఉద్యోగాలు, ఇంటర్వ్యూలు ఇక్కడ కనిపిస్తాయి. కంపెనీ సొంత అధికారిక కెరీర్ పేజీ నుండి మాత్రమే పోస్ట్ చేస్తాం, డబ్బులు అడిగే ప్రకటనలు ఎప్పుడూ కాదు."},lang)}</li>}
        </Box>);})():!q&&st?(()=>{const g=topicGroup(st),sp=stripFilter&&sub?STATE_STRIP.find(x=>x[0]===sub):null,sj=(g==="keys"?[]:jobs.filter(j=>inTopic(st,j))).filter(j=>!sp||sp[2](j)),sr=(g==="edu"?[]:[...results,...admits,...(g==="keys"?keysRaw:[])].filter((j,i,a)=>inTopic(st,j)&&a.findIndex(y=>y.id===j.id)===i)).filter(j=>!sp||(!sp[3]&&sp[2](j)));return(<>
          {EXAM_LINKS.filter(x=>x[2]===st[0]).map(x=><a key={x[0]} href={"/"+x[0]} style={{display:"block",background:"#fff4e0",border:"1px solid #f0cf94",borderRadius:12,padding:"13px 16px",marginBottom:12,color:"#7c2d12",fontSize:16.5,fontWeight:800}}>{x[1]}: {L3({en:"form dates, syllabus, result and cut-off on one page",hi:"फॉर्म की तारीख, सिलेबस, रिजल्ट और कट-ऑफ एक ही पेज पर",te:"ఫారమ్ తేదీలు, సిలబస్, ఫలితం, కటాఫ్ ఒకే పేజీలో"},lang)} →</a>)}
        <Box title={`${topicName(st,lang)}${sp?" · "+L3(sp[1],lang):""} (${sj.length+sr.length})`} color={C.navyMid} ulClass={sj.length>1?"jgtwo":undefined}>
          <li style={{listStyle:"none",padding:"6px 12px",textAlign:"right"}}><button onClick={()=>setSt(null)} style={{background:"none",border:"none",color:C.blue,fontWeight:800,fontSize:14,cursor:"pointer"}}>✕ {topicGroup(st)==="state"?L3({en:"Show all states",hi:"सभी राज्य दिखाएँ",te:"అన్ని రాష్ట్రాలు చూపించు"},lang):L3({en:"Show all jobs",hi:"सभी नौकरियाँ दिखाएँ",te:"అన్ని ఉద్యోగాలు చూపించు"},lang)}</button></li>
          {(()=>{const rr=sr.filter(j=>j.category!=="admit"),aa=sr.filter(j=>j.category==="admit");
            const tabs=[["jobs",{en:"Jobs",hi:"नौकरियाँ",te:"ఉద్యోగాలు"},sj.length],["results",{en:"Results",hi:"रिजल्ट",te:"ఫలితాలు"},rr.length],["admit",{en:"Hall Tickets",hi:"हॉल टिकट",te:"హాల్ టికెట్లు"},aa.length]].filter(x=>x[2]>0);
            const cur=tabs.find(x=>x[0]===tTab)?tTab:(tabs[0]||["jobs"])[0];
            return(<>
              {tabs.length>1&&<li style={{listStyle:"none",display:"flex",gap:6,padding:"8px 12px",borderBottom:`1px solid ${C.border}`,flexWrap:"wrap"}}>{tabs.map(([k,l,n])=><button key={k} onClick={()=>setTTab(k)} aria-pressed={cur===k} style={{border:`1px solid ${cur===k?C.navy:C.border}`,background:cur===k?C.navy:"#fff",color:cur===k?"#fff":C.navy,fontWeight:800,fontSize:14,padding:"6px 12px",borderRadius:999,cursor:"pointer"}}>{L3(l,lang)} ({n})</button>)}</li>}
              {cur==="jobs"&&sj.map(j=><JobRow key={j.id} job={j} open={open}/>)}
              {cur==="results"&&rr.map(j=><NewsRow key={"n"+j.id} item={j} open={open}/>)}
              {cur==="admit"&&aa.map(j=><NewsRow key={"n"+j.id} item={j} open={open}/>)}
            </>);})()}
          {!sj.length&&!sr.length&&topicGroup(st)!=="state"&&<li style={{listStyle:"none",padding:12,fontSize:15,color:C.muted}}>{L3({en:"Nothing is open on this topic right now. New posts show here as soon as they are released.",hi:"अभी इस विषय पर कुछ भी खुला नहीं है। नई पोस्ट आते ही यहाँ दिखेंगी।",te:"ప్రస్తుతం ఈ విభాగంలో తెరిచి ఉన్నవి లేవు. కొత్తవి రాగానే ఇక్కడ కనిపిస్తాయి."},lang)}</li>}
          {sp&&!sj.length&&!sr.length&&<li style={{listStyle:"none",padding:12,fontSize:15,color:C.muted}}>{L3({en:`No ${L3(sp[1],"en")} jobs open in ${st[1]} right now.`,hi:`अभी ${st[3]} में ${L3(sp[1],"hi")} की कोई खुली नौकरी नहीं है।`,te:`ప్రస్తుతం ${st[2]}లో ${L3(sp[1],"te")} ఉద్యోగాలు లేవు.`},lang)} {(sp[4]||sp[0]==="private")&&<a href={sp[4]?"/"+sp[4]:"/private-jobs"} onClick={sp[4]?inApp(()=>pickState(ALL_TOPICS().find(x=>x[0]===sp[4]))):undefined} style={{color:C.blue,fontWeight:800}}>{L3({en:`See all-India ${L3(sp[1],"en")} jobs`,hi:`पूरे भारत की ${L3(sp[1],"hi")} नौकरियाँ देखें`,te:`భారతదేశం మొత్తం ${L3(sp[1],"te")} ఉద్యోగాలు చూడండి`},lang)} →</a>}</li>}
          {!sp&&!sj.length&&!sr.length&&topicGroup(st)==="state"&&<li style={{listStyle:"none",padding:12,fontSize:15,color:C.muted}}>{L3({en:`No open jobs in ${st[1]} right now. Central Government jobs are open to candidates from every state.`,hi:`अभी ${st[3]} में कोई खुली नौकरी नहीं है। केंद्र सरकार की नौकरियाँ हर राज्य के उम्मीदवारों के लिए खुली हैं।`,te:`ప్రస్తుతం ${st[2]}లో తెరిచి ఉన్న ఉద్యోగాలు లేవు. కేంద్ర ప్రభుత్వ ఉద్యోగాలు అన్ని రాష్ట్రాల వారికీ ఉంటాయి.`},lang)}{st[0]!=="central-govt-jobs"&&<> <a href="/central-govt-jobs" onClick={inApp(()=>pickState(TOPICS.state[0]))} style={{color:C.blue,fontWeight:700}}>{topicName(TOPICS.state[0],lang)}</a></>}</li>}
        </Box>
        {lang==="en"&&window.__jgTopic&&window.__jgTopic.path==="/"+st[0]&&window.__jgTopic.facts&&<div dangerouslySetInnerHTML={{__html:window.__jgTopic.facts}}/>}</>);})():q?(
        <Box title={`${h.found} (${found.length})`} color={C.navyMid}>
          {found.length?found.slice(0,60).map(j=>j.category==="job"?<JobRow key={j.id} job={j} open={open}/>:<NewsRow key={j.id} item={j} open={open}/>):<li style={{listStyle:"none",padding:12,fontSize:15,color:C.muted}}>{h.none}</li>}
        </Box>
      ):(<>
        <HomeFront lang={lang} h={h} jobs={jobs} results={results} admits={admits} admissions={admissions} keys={keys} latest={latest} soon={soon3} walkins={walkins} loading={loading} open={open} setPage={setPage} pickState={pickState}/>
        <section style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:"12px 16px",margin:"14px 0 12px"}}>
          <h2 style={{...FH,fontSize:21}}>{L3(HN.way,lang)}</h2>
          {/* 37 states and UTs folded into one line that opens to a neat grid (links stay on the page for Google) */}
          <details className="jgstatesbox" style={{margin:"4px 0 8px"}}>
            <summary style={{cursor:"pointer",fontSize:15,padding:"6px 0",color:C.navy,fontWeight:800}}>{h.byState} ({TOPICS.state.length}) <span style={{color:C.blue,fontWeight:700,fontSize:14}}>{L3({en:"Show all",hi:"सभी देखें",te:"అన్నీ చూడండి"},lang)}</span></summary>
            <div className="jgstates" style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:5,margin:"6px 0"}}>
              {TOPICS.state.map(x=><a key={x[0]} href={"/"+x[0]} onClick={inApp(()=>pickState(x))} style={{border:`1px solid ${C.border}`,background:"#f8fafc",color:C.blue,fontWeight:700,fontSize:13.5,padding:"5px 8px",borderRadius:7,lineHeight:1.3,textAlign:"center"}}>{topicName(x,lang)}</a>)}
            </div>
          </details>
          <p style={{margin:"6px 0",fontSize:15,lineHeight:1.9}}>{[["central",TOPICS.state[0]],...["apprentice","fresher","intern","scholar"].filter(k=>specialOf(k).length>0).map(k=>[k,k]),...(jobs.some(j=>j.type==="Private")?[["private","private"]]:[]),...(walkins.length?[["walkin","walkin"]]:[])].map(([k,v],n)=>{
            const name=k==="central"?topicName(v,lang):k==="private"?L3({en:"Private Jobs",hi:"प्राइवेट नौकरियाँ",te:"ప్రైవేట్ ఉద్యోగాలు"},lang):k==="walkin"?L3(HN.walk,lang):L3(SPECIAL[k].name,lang);
            return <span key={k}>{n>0&&" · "}<a href={k==="central"?"/"+v[0]:k==="private"?"/private-jobs":"/jobs"} onClick={k==="private"?undefined:inApp(()=>pickState(v))} style={{color:C.blue,fontWeight:700}}>{name}</a></span>;})}</p>
          {QUICK.map(([label,list])=><p key={label.en} style={{margin:"6px 0",fontSize:15,lineHeight:1.9}}><strong style={{color:C.navy}}>{L3(label,lang)}: </strong>{list.map(([u,n],i)=><span key={u}>{i>0&&" · "}<a href={"/"+u} style={{color:C.blue,fontWeight:700}}>{L3(n,lang)}</a></span>)}</p>)}
          <p style={{margin:"6px 0",fontSize:15,lineHeight:1.9}}><strong style={{color:C.navy}}>{L3(BIG_EX,lang)}: </strong>{EXAM_LINKS.map((x,i)=><span key={x[0]}>{i>0&&" · "}<a href={"/"+x[0]} style={{color:C.blue,fontWeight:700}}>{x[1]}</a></span>)}</p>
          {[[h.byEdu,TOPICS.edu],[h.bySector,TOPICS.sector]].map(([label,list])=>(
            <p key={label} style={{margin:"6px 0",fontSize:15,lineHeight:1.9}}><strong style={{color:C.navy}}>{label}: </strong>
              {list.map((x,i)=><span key={x[0]}>{i>0&&" · "}<a href={"/"+x[0]} onClick={inApp(()=>pickState(x))} style={{color:C.blue,fontWeight:700}}>{topicName(x,lang)}</a></span>)}</p>
          ))}
          <p style={{margin:"6px 0",fontSize:15}}><strong style={{color:C.navy}}>{h.keys}: </strong><a href="/answer-keys" style={{color:C.blue,fontWeight:700}}>{h.keys}</a> · <a href="/how-to-prepare" onClick={inApp(()=>setPage("prepare"))} style={{color:C.blue,fontWeight:700}}>{h.prepare}</a> · <a href="/latest" style={{color:C.blue,fontWeight:700}}>{L3({en:"Everything open now",hi:"अभी खुली सभी पोस्ट",te:"ఇప్పుడు తెరిచి ఉన్నవన్నీ"},lang)}</a></p>
        </section>
        <div style={{textAlign:"center",fontSize:15,color:C.muted,display:"flex",gap:10,justifyContent:"center",alignItems:"center",flexWrap:"wrap"}}>{h.tg} <TelegramLink small/></div>
      </>)}
    </div></>
  );
}

function AllJobsPage({setPage,setSelectedJob}){
  const t=useT();
  const {lang}=useLang();
  const [search,setSearch]=useState("");
  const [cat,setCat]=useState("All");
  const [type,setType]=useState("All");
  const [edu,setEdu]=useState("All");
  const liveJobs=useLiveJobs();
  const filtered=liveJobs.filter(j=>{
    const q=search.toLowerCase();
    return(!q||[j.title,j.org,j.orgCode,j.teluguTitle,j.hindiTitle].some(x=>x&&x.toLowerCase().includes(q)))&&(cat==="All"||j.cat===cat)&&(type==="All"||j.type===type)&&(edu==="All"||j.edu?.toLowerCase().includes(edu.toLowerCase()));
  });
  return(
    <div style={{maxWidth:1000,margin:"0 auto",padding:"24px 16px"}}>
      <h1 style={{fontSize:22,fontWeight:900,color:C.navy,marginBottom:16}}>{t("allJobsTitle")}</h1>
      <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:16}}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t("searchJobs")} style={{flex:1,minWidth:200,padding:"9px 13px",border:`1px solid ${C.border}`,borderRadius:8,fontSize:13,outline:"none"}}/>
        {[["Category",["All","Central Govt","State PSC","Banking","Railway","Teaching","IT/Software","Defence","Police"],cat,setCat],["Type",["All","Govt","Private"],type,setType],["Education",["All","10th Pass","12th Pass","Diploma","Any Degree","B.Tech","B.Ed"],edu,setEdu]].map(([l,opts,val,setter])=>(
          <select key={l} aria-label={L3(ALL_LBL[l],lang)} value={val} onChange={e=>setter(e.target.value)} style={{padding:"9px 12px",border:`1px solid ${C.border}`,borderRadius:8,fontSize:13,background:C.card,cursor:"pointer",outline:"none"}}>
            {opts.map(o=><option key={o} value={o}>{o==="All"?L3(ALL_LBL[l],lang):t(o)}</option>)}
          </select>
        ))}
      </div>
      <div style={{fontSize:12,color:C.muted,marginBottom:14}}>{t("showing",filtered.length)}</div>
      <ul style={{margin:0,padding:0,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden"}}>
        {filtered.map(job=><JobRow key={job.id} job={job} open={j=>{setSelectedJob(j);setPage("job-detail");}}/>)}
      </ul>
    </div>
  );
}

function keepAdmit(data){return data.map(listRow).map(mapJob).filter(j=>!jobClosed(j)&&!isExpired(j.examDate));}
function useLiveAdmitCards(){
  const [items, setItems] = useState(()=>{const c=startData('admit');return c?mapped('admit',c,keepAdmit):null;});
  useEffect(() => {
    let live=true;
    fetchList('admit').then(data => {if(!live)return;
        // A hall ticket is hidden the day after its download last date OR the day after its exam (it stays saved in the database).
        if(data){const v=mapped('admit',data,keepAdmit);setItems(x=>x===v?x:v);}else setItems(x=>x||[]);
      });
    return()=>{live=false;};
  }, []);
  return items;
}

function AdmitCardsPage({setPage,setSelectedJob}){
  const items = useLiveAdmitCards();
  const {lang}=useLang();
  const heading = {en:"Hall Tickets", hi:"हॉल टिकट", te:"హాల్ టికెట్లు"}[lang] || "Hall Tickets";
  const until = {en:"Download till", hi:"डाउनलोड अंतिम तिथि", te:"డౌన్‌లోడ్ గడువు"}[lang] || "Download till";
  return(
    <div style={{maxWidth:900,margin:"0 auto",padding:"24px 16px"}}>
      <h1 style={{fontSize:22,fontWeight:900,color:C.navy,marginBottom:16}}>{heading}</h1>
      {items===null && <p style={{fontSize:14,color:C.muted}}>{LOADING[lang]||LOADING.en}</p>}
      {items&&items.length===0 && <p style={{fontSize:14,color:C.muted}}>{{en:"New hall tickets will appear here.",hi:"नए एडमिट कार्ड यहाँ दिखेंगे।",te:"కొత్త హాల్ టికెట్లు ఇక్కడ కనిపిస్తాయి."}[lang]||"New hall tickets will appear here."}</p>}
      <ul style={{margin:0,padding:0,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden"}}>
        {(items||[]).map(j=><NewsRow key={j.id} item={j} open={x=>{setSelectedJob(x);setPage("job-detail");}} note={j.examDate?`${L3({en:"Date",hi:"तारीख",te:"తేదీ"},lang)}: ${fmtDate(j.examDate)}`:j.lastDate?`${until}: ${j.lastDate}`:null}/>)}
      </ul>
    </div>
  );
}

function keepAll(data){return data.map(listRow).map(mapJob);}
function keepOpen(data){return data.map(listRow).map(mapJob).filter(j=>!jobClosed(j));}
function useLiveCategory(category, dropExpired){
  const keep = dropExpired?keepOpen:keepAll;
  const [items, setItems] = useState(()=>{const c=startData(category);return c?mapped(category,c,keep):null;});
  useEffect(() => {
    let live=true;
    fetchList(category).then(data => {if(!live)return;
        if(data){const v=mapped(category,data,keep);setItems(x=>x===v?x:v);}else setItems(x=>x||[]);
      });
    return()=>{live=false;};
  }, [category, dropExpired]);
  return items;
}

const fmtDate=d=>{const m=String(d).match(/^(\d{4})-(\d{2})-(\d{2})/);if(!m)return d;return `${+m[3]} ${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+m[2]-1]} ${m[1]}`;};

function LiveListPage({setPage,setSelectedJob,category,dropExpired,heading,empty,dateLabel,intro}){
  const raw = useLiveCategory(category, dropExpired);
  const items = raw && category==="result" ? [...raw].sort((x,y)=>String(y.resultDate||"").localeCompare(String(x.resultDate||""))) : raw;
  const {lang}=useLang();
  const pick=o=>o[lang]||o.en;
  return(
    <div style={{maxWidth:900,margin:"0 auto",padding:"24px 16px"}}>
      <h1 style={{fontSize:22,fontWeight:900,color:C.navy,marginBottom:intro?6:16}}>{pick(heading)}</h1>
      {intro && <p style={{fontSize:14,color:C.muted,marginBottom:16}}>{pick(intro)}</p>}
      {items===null && <p style={{fontSize:14,color:C.muted}}>{LOADING[lang]||LOADING.en}</p>}
      {items&&items.length===0 && <p style={{fontSize:14,color:C.muted}}>{pick(empty)}</p>}
      <ul style={{margin:0,padding:0,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden"}}>
        {(items||[]).map(j=><NewsRow key={j.id} item={j} open={x=>{setSelectedJob(x);setPage("job-detail");}}
          note={category==="result"?`${pick({en:"Released",hi:"जारी",te:"విడుదలైంది"})}${j.resultDate?`: ${fmtDate(j.resultDate)}`:""}`:dateLabel&&j.lastDate?`${pick(dateLabel)}: ${j.lastDate}`:null}/>)}
      </ul>
    </div>
  );
}

function ResultsPage({setPage,setSelectedJob}){
  return <LiveListPage setPage={setPage} setSelectedJob={setSelectedJob} category="result" dropExpired={false}
    heading={{en:"Results",hi:"परिणाम",te:"ఫలితాలు"}}
    empty={{en:"New results will appear here.",hi:"नए परिणाम यहाँ दिखेंगे।",te:"కొత్త ఫలితాలు ఇక్కడ కనిపిస్తాయి."}}
    dateLabel={{en:"Date",hi:"तारीख",te:"తేదీ"}}/>;
}

function PreparePage({setPage,setSelectedJob}){
  return <LiveListPage setPage={setPage} setSelectedJob={setSelectedJob} category="guide" dropExpired={false}
    heading={{en:"How to Become",hi:"कैसे बनें",te:"ఎలా అవ్వాలి?"}}
    intro={{en:"Career guides: how to become an officer, with eligibility, syllabus, exam pattern, study plan and tips to get the job.",hi:"करियर गाइड: अधिकारी कैसे बनें, पात्रता, सिलेबस, परीक्षा पैटर्न, स्टडी प्लान और नौकरी पाने के टिप्स।",te:"కెరీర్ గైడ్‌లు: అధికారి ఎలా అవ్వాలి, అర్హత, సిలబస్, పరీక్ష విధానం, స్టడీ ప్లాన్, ఉద్యోగం సాధించే సూచనలు."}}
    empty={{en:"Preparation guides will appear here.",hi:"तैयारी गाइड यहाँ दिखेंगी।",te:"ప్రిపరేషన్ గైడ్‌లు ఇక్కడ కనిపిస్తాయి."}}/>;
}

function AnswerKeysPage(){
  return(
    <div style={{maxWidth:960,margin:"0 auto",padding:"24px 16px"}}>
      <h1 style={{fontSize:22,fontWeight:900,color:C.navy,marginBottom:6}}>🔑 Answer Keys — సమాధాన తాళాలు</h1>
      <p style={{fontSize:13,color:C.muted,marginBottom:20}}>Official answer keys of government exams</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:12,marginBottom:20}}>
        {ANSWER_KEYS.map((a,i)=>(
          <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:16,borderLeft:`4px solid ${a.color}`}}>
            <div style={{fontSize:14,fontWeight:800,color:C.navy,marginBottom:5}}>{a.exam}</div>
            <div style={{fontSize:12,color:C.muted,marginBottom:10}}>📅 {a.date}</div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{fontSize:11,fontWeight:700,padding:"3px 9px",borderRadius:5,background:a.status==="Official Released"?C.greenBg:C.goldLight,color:a.status==="Official Released"?C.green:"#92400e"}}>{a.status}</span>
              <button style={{background:a.status==="Official Released"?a.color:"#94a3b8",color:"#fff",border:"none",borderRadius:6,padding:"5px 12px",fontSize:11,fontWeight:700,cursor:"pointer"}}>
                {a.status==="Official Released"?"⬇ Download":"Awaiting"}
              </button>
            </div>
          </div>
        ))}
      </div>
      <div style={{background:C.blueBg,borderRadius:10,padding:16,border:`1px solid ${C.navyLight}30`}}>
        <div style={{fontSize:14,fontWeight:800,color:C.blue,marginBottom:8}}>🤖 AI Score Estimator</div>
        <div style={{fontSize:13,color:C.text,marginBottom:12}}>After downloading the answer key, use our AI tool to estimate your score and predict your chances of selection based on last year's cut-offs.</div>
        <button style={{background:C.blue,color:"#fff",border:"none",borderRadius:8,padding:"9px 18px",fontSize:13,fontWeight:700,cursor:"pointer"}}>Calculate My Score → (Premium)</button>
      </div>
    </div>
  );
}

function CurrentAffairsPage(){
  return(
    <div style={{maxWidth:860,margin:"0 auto",padding:"24px 16px"}}>
      <h1 style={{fontSize:22,fontWeight:900,color:C.navy,marginBottom:6}}>📰 Daily Current Affairs</h1>
      <p style={{fontSize:13,color:C.muted,marginBottom:20}}>AI-curated current affairs in Telugu & English — every morning by 8 AM · Tagged to relevant exams!</p>
      {["Today","Yesterday","2 days ago"].map(dateGroup=>{
        const items=CURRENT_AFFAIRS.filter(c=>c.date===dateGroup);
        if(!items.length)return null;
        return(
          <div key={dateGroup} style={{marginBottom:20}}>
            <div style={{fontSize:11,fontWeight:800,color:C.muted,letterSpacing:"0.08em",marginBottom:10,textTransform:"uppercase",paddingLeft:4,borderLeft:`3px solid ${C.gold}`}}>&nbsp;{dateGroup.toUpperCase()}</div>
            {items.map((c,i)=>(
              <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:"13px 16px",marginBottom:9}}>
                <div style={{display:"flex",gap:8,marginBottom:7,flexWrap:"wrap"}}>
                  <Tag bg={C.blueBg} color={C.blue}>{c.cat}</Tag>
                  <Tag bg={c.importance==="High"?C.redBg:C.goldLight} color={c.importance==="High"?C.red:"#92400e"}>{"★".repeat(c.importance==="High"?3:2)} {c.importance}</Tag>
                  <Tag bg={C.greenBg} color={C.green}>{c.exam}</Tag>
                </div>
                <div style={{fontSize:14,fontWeight:700,color:C.navy,marginBottom:5}}>{c.title}</div>
                <div style={{fontSize:12,color:C.teal,fontStyle:"italic"}}>{c.telugu}</div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function EditorialPage(){
  const [selected,setSelected]=useState(0);
  const ed=HINDU_EDITORIALS[selected];
  return(
    <div style={{maxWidth:860,margin:"0 auto",padding:"24px 16px"}}>
      <div style={{background:`linear-gradient(135deg,${C.navy},#7c1d1d)`,padding:"20px 20px",borderRadius:12,marginBottom:20,textAlign:"center"}}>
        <div style={{fontSize:13,color:"#fca5a5",fontWeight:700,marginBottom:6}}>THE HINDU — UPSC Editorial Analysis</div>
        <h2 style={{color:"#fff",fontSize:20,fontWeight:900,margin:"0 0 4px"}}>Daily Editorial Simplified</h2>
        <p style={{color:"#fecaca",fontSize:12,margin:0}}>AI simplifies The Hindu editorial for UPSC preparation — in Telugu + English</p>
      </div>
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        {HINDU_EDITORIALS.map((e,i)=>(
          <button key={i} onClick={()=>setSelected(i)} style={{flex:1,background:selected===i?C.red:"#f8f5f0",color:selected===i?"#fff":C.text,border:`1px solid ${selected===i?C.red:C.border}`,borderRadius:8,padding:"8px 12px",cursor:"pointer",fontSize:12,fontWeight:700}}>{e.date} — {e.title.slice(0,30)}…</button>
        ))}
      </div>
      <SCard title={ed.title} icon="📖" accent={C.red}>
        <div style={{background:C.redBg,borderRadius:7,padding:"8px 12px",marginBottom:14,fontSize:12,color:C.red,fontWeight:700}}>📚 UPSC Relevance: {ed.upscPaper}</div>
        <p style={{fontSize:13,color:C.text,lineHeight:1.8,marginBottom:14}}>{ed.summary}</p>
        <div style={{marginBottom:14}}>
          <div style={{fontSize:12,fontWeight:800,color:C.navy,marginBottom:8}}>📌 Key Points for UPSC Notes:</div>
          {ed.keyPoints.map((p,i)=>(
            <div key={i} style={{display:"flex",gap:8,padding:"5px 0",fontSize:13,borderBottom:`1px solid ${C.border}`}}>
              <span style={{color:C.red,fontWeight:900}}>→</span>{p}
            </div>
          ))}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <div style={{background:C.blueBg,borderRadius:8,padding:12}}>
            <div style={{fontSize:12,fontWeight:800,color:C.blue,marginBottom:6}}>📚 Vocabulary</div>
            {ed.vocab.map((v,i)=><div key={i} style={{fontSize:12,color:C.text,padding:"3px 0"}}>{i+1}. {v}</div>)}
          </div>
          <div style={{background:C.goldLight,borderRadius:8,padding:12}}>
            <div style={{fontSize:12,fontWeight:800,color:"#92400e",marginBottom:6}}>❓ Possible UPSC Questions</div>
            {ed.questions.map((q,i)=><div key={i} style={{fontSize:11,color:C.text,padding:"3px 0",lineHeight:1.5}}>{i+1}. {q}</div>)}
          </div>
        </div>
      </SCard>
    </div>
  );
}

function MockTestsPage(){
  const [active,setActive]=useState(null);
  const [answers,setAnswers]=useState({});
  const [submitted,setSubmitted]=useState(false);
  const mockTests=[
    {id:1,name:"TSPSC Group-II Full Mock",questions:5,marks:150,time:"2.5 hrs",diff:"Hard",free:true,color:C.navyMid,
    qs:[{q:"Who was the first Chief Minister of Telangana?",opts:["K. Chandrashekar Rao","N. Chandrababu Naidu","K. Rosaiah","T. Anjaiah"],ans:0},{q:"Telangana state was formed on which date?",opts:["2 June 2014","26 January 2014","15 August 2014","2 June 2013"],ans:0},{q:"Which river is known as the 'Ganges of Telangana'?",opts:["Krishna","Godavari","Manjira","Musi"],ans:1},{q:"TSPSC stands for?",opts:["Telangana State Public Service Commission","Telangana State Police Service Commission","Telangana Service Public Commission","None of these"],ans:0},{q:"Rythu Bandhu scheme provides financial support to?",opts:["Farmers","Students","Women","Unemployed youth"],ans:0}]},
    {id:2,name:"SSC CGL Tier-I Mock",questions:5,marks:200,time:"60 mins",diff:"Hard",free:true,color:C.blue,
    qs:[{q:"The headquarters of ISRO is located in?",opts:["Mumbai","Bengaluru","Hyderabad","Chennai"],ans:1},{q:"Who is known as the 'Father of the Indian Constitution'?",opts:["Jawaharlal Nehru","Mahatma Gandhi","B.R. Ambedkar","Vallabhbhai Patel"],ans:2},{q:"How many fundamental rights are there in the Indian Constitution?",opts:["6","7","8","9"],ans:0},{q:"The chemical formula of water is?",opts:["H2O2","H2O","HO","H3O"],ans:1},{q:"Which planet is known as the Red Planet?",opts:["Venus","Jupiter","Mars","Saturn"],ans:2}]},
  ];

  const currentTest=active!==null?mockTests.find(t=>t.id===active):null;

  if(currentTest&&!submitted){
    return(
      <div style={{maxWidth:760,margin:"0 auto",padding:"24px 16px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <h2 style={{fontSize:18,fontWeight:900,color:C.navy,margin:0}}>{currentTest.name}</h2>
          <button onClick={()=>{setActive(null);setAnswers({});setSubmitted(false);}} style={{background:"#f1f5f9",border:"none",borderRadius:6,padding:"6px 12px",fontSize:12,cursor:"pointer"}}>✕ Exit</button>
        </div>
        {currentTest.qs.map((q,i)=>(
          <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:16,marginBottom:12}}>
            <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:10}}>Q{i+1}. {q.q}</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>
              {q.opts.map((o,j)=>(
                <button key={j} onClick={()=>setAnswers(a=>({...a,[i]:j}))} style={{background:answers[i]===j?C.navyMid:"#f8f5f0",color:answers[i]===j?"#fff":C.text,border:`1px solid ${answers[i]===j?C.navyMid:C.border}`,borderRadius:7,padding:"8px 10px",fontSize:12,cursor:"pointer",textAlign:"left"}}>{String.fromCharCode(65+j)}. {o}</button>
              ))}
            </div>
          </div>
        ))}
        <button onClick={()=>setSubmitted(true)} style={{width:"100%",background:C.gold,color:"#fff",border:"none",borderRadius:8,padding:"12px",fontSize:14,fontWeight:800,cursor:"pointer"}}>Submit Test →</button>
      </div>
    );
  }

  if(currentTest&&submitted){
    const score=currentTest.qs.filter((q,i)=>answers[i]===q.ans).length;
    return(
      <div style={{maxWidth:760,margin:"0 auto",padding:"24px 16px",textAlign:"center"}}>
        <div style={{fontSize:48,marginBottom:12}}>{score>=4?"🏆":score>=2?"👍":"📚"}</div>
        <div style={{fontSize:32,fontWeight:900,color:C.navyMid,marginBottom:4}}>{score}/{currentTest.qs.length}</div>
        <div style={{fontSize:18,fontWeight:700,color:C.navy,marginBottom:8}}>{score>=4?"Excellent!":score>=2?"Good Attempt!":"Keep Practicing!"}</div>
        <div style={{fontSize:13,color:C.muted,marginBottom:20}}>Correct: {score} · Wrong: {currentTest.qs.length-score} · Score: {Math.round((score/currentTest.qs.length)*100)}%</div>
        <div style={{display:"flex",gap:10,justifyContent:"center"}}>
          <button onClick={()=>{setSubmitted(false);setAnswers({});}} style={{background:"#f1f5f9",color:C.text,border:"none",borderRadius:7,padding:"9px 18px",fontSize:13,fontWeight:700,cursor:"pointer"}}>Retry Test</button>
          <button onClick={()=>{setActive(null);setAnswers({});setSubmitted(false);}} style={{background:C.navyMid,color:"#fff",border:"none",borderRadius:7,padding:"9px 18px",fontSize:13,fontWeight:700,cursor:"pointer"}}>All Tests</button>
        </div>
      </div>
    );
  }

  return(
    <div style={{maxWidth:900,margin:"0 auto",padding:"24px 16px"}}>
      <h1 style={{fontSize:22,fontWeight:900,color:C.navy,marginBottom:6}}>📝 Free Mock Tests — మోడల్ పేపర్లు</h1>
      <p style={{fontSize:13,color:C.muted,marginBottom:20}}>AI-generated tests based on latest syllabus and exam patterns. Free tests every month!</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:12}}>
        {mockTests.map(t=>(
          <div key={t.id} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:16,borderTop:`4px solid ${t.color}`}}>
            <div style={{display:"flex",gap:6,marginBottom:8}}>
              <Tag bg={t.free?"#dcfce7":C.goldLight} color={t.free?C.green:"#92400e"}>{t.free?"Free":"Premium"}</Tag>
              <Tag bg={t.diff==="Hard"?C.redBg:C.goldLight} color={t.diff==="Hard"?C.red:"#92400e"}>{t.diff}</Tag>
            </div>
            <div style={{fontSize:14,fontWeight:800,color:C.navy,marginBottom:5}}>{t.name}</div>
            <div style={{fontSize:12,color:C.muted,marginBottom:12}}>{t.questions} Questions · {t.marks} Marks · {t.time}</div>
            <button onClick={()=>setActive(t.id)} style={{width:"100%",background:t.color,color:"#fff",border:"none",borderRadius:7,padding:"8px",fontSize:13,fontWeight:700,cursor:"pointer"}}>Start Test →</button>
          </div>
        ))}
        {[["IBPS PO Prelims Mock","100 Qs · 100 Marks · 60 mins","Hard",C.purple,false],["RRB NTPC Mock","100 Qs · 100 Marks · 90 mins","Medium",C.orange,false],["UPSC Prelims GS-I","100 Qs · 200 Marks · 2 hrs","Very Hard",C.red,false],["Current Affairs Quiz","40 Qs · Latest events · 30 mins","Easy",C.teal,true]].map(([name,desc,diff,col,free])=>(
          <div key={name} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:16,borderTop:`4px solid ${col}`}}>
            <div style={{display:"flex",gap:6,marginBottom:8}}>
              <Tag bg={free?"#dcfce7":C.goldLight} color={free?C.green:"#92400e"}>{free?"Free":"Premium"}</Tag>
              <Tag bg={diff==="Very Hard"?C.redBg:diff==="Hard"?C.redBg:diff==="Medium"?C.goldLight:C.greenBg} color={diff==="Easy"?C.green:diff==="Medium"?"#92400e":C.red}>{diff}</Tag>
            </div>
            <div style={{fontSize:14,fontWeight:800,color:C.navy,marginBottom:5}}>{name}</div>
            <div style={{fontSize:12,color:C.muted,marginBottom:12}}>{desc}</div>
            <button style={{width:"100%",background:free?col:"#94a3b8",color:"#fff",border:"none",borderRadius:7,padding:"8px",fontSize:13,fontWeight:700,cursor:"pointer"}}>{free?"Start Free →":"Unlock Premium"}</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExamCalendarPage(){
  return(
    <div style={{maxWidth:900,margin:"0 auto",padding:"24px 16px"}}>
      <h1 style={{fontSize:22,fontWeight:900,color:C.navy,marginBottom:6}}>📅 Exam Calendar 2025-26</h1>
      <p style={{fontSize:13,color:C.muted,marginBottom:20}}>All important exam dates in one place. Bookmark this page! Updated regularly.</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14}}>
        {EXAM_CALENDAR.map((m,i)=>(
          <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden"}}>
            <div style={{background:C.navyMid,padding:"9px 14px",fontSize:13,fontWeight:800,color:"#fff"}}>{m.month}</div>
            <div style={{padding:"10px 14px"}}>
              {m.exams.map((e,j)=>(
                <div key={j} style={{display:"flex",gap:10,padding:"6px 0",borderBottom:j<m.exams.length-1?`1px solid ${C.border}`:"none",alignItems:"center"}}>
                  <div style={{fontSize:11,fontWeight:700,padding:"2px 7px",borderRadius:4,background:e.type==="Exam"?C.redBg:e.type==="Notification"?C.blueBg:e.type==="Last Date"?C.goldLight:e.type==="Admit Card"?C.purpleBg:C.greenBg,color:e.type==="Exam"?C.red:e.type==="Notification"?C.blue:e.type==="Last Date"?"#92400e":e.type==="Admit Card"?C.purple:C.green,whiteSpace:"nowrap",flexShrink:0}}>{e.type}</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:12,fontWeight:700,color:C.navy}}>{e.name}</div>
                    <div style={{fontSize:10,color:C.subtle}}>{e.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{marginTop:16,background:C.blueBg,borderRadius:10,padding:"12px 16px",fontSize:13,color:C.blue}}>
        📥 <strong>Download Calendar PDF</strong> — Save on your phone and never miss any exam deadline! <button style={{background:C.blue,color:"#fff",border:"none",borderRadius:6,padding:"4px 12px",fontSize:12,fontWeight:700,cursor:"pointer",marginLeft:10}}>Download Free →</button>
      </div>
    </div>
  );
}

function ScholarshipsPage({setPage,setSelectedJob}){
  return <LiveListPage setPage={setPage} setSelectedJob={setSelectedJob} category="scholarship" dropExpired={true}
    heading={{en:"Scholarships",hi:"छात्रवृत्ति",te:"స్కాలర్‌షిప్‌లు"}}
    empty={{en:"New scholarships will appear here.",hi:"नई छात्रवृत्तियाँ यहाँ दिखेंगी।",te:"కొత్త స్కాలర్‌షిప్‌లు ఇక్కడ కనిపిస్తాయి."}}
    dateLabel={{en:"Last date",hi:"अंतिम तिथि",te:"చివరి తేదీ"}}/>;
}

function useLiveAdmissions(){
  const [items, setItems] = useState(()=>{const c=startData('admission');return c?mapped('admission',c,keepOpen):null;});
  useEffect(() => {
    let live=true;
    fetchList('admission').then(data => {if(!live)return;
        if(data){const v=mapped('admission',data,keepOpen);setItems(x=>x===v?x:v);}else setItems(x=>x||[]);
      });
    return()=>{live=false;};
  }, []);
  return items;
}

function AdmissionsPage({setPage,setSelectedJob}){
  const items = useLiveAdmissions();
  const {lang}=useLang();
  const heading = {en:"Admissions", hi:"प्रवेश", te:"ప్రవేశాలు"}[lang] || "Admissions";
  return(
    <div style={{maxWidth:900,margin:"0 auto",padding:"24px 16px"}}>
      <h1 style={{fontSize:22,fontWeight:900,color:C.navy,marginBottom:16}}>{heading}</h1>
      {items===null && <p style={{fontSize:14,color:C.muted}}>{LOADING[lang]||LOADING.en}</p>}
      {items&&items.length===0 && <p style={{fontSize:14,color:C.muted}}>{{en:"New admissions will appear here.",hi:"नए प्रवेश यहाँ दिखेंगे।",te:"కొత్త ప్రవేశాలు ఇక్కడ కనిపిస్తాయి."}[lang]||"New admissions will appear here."}</p>}
      <ul style={{margin:0,padding:0,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden"}}>
        {(items||[]).map(j=><NewsRow key={j.id} item={j} open={x=>{setSelectedJob(x);setPage("job-detail");}} note={j.lastDate?`${L3(LASTDATE,lang)}: ${j.lastDate}`:null}/>)}
      </ul>
    </div>
  );
}

function JobMelaPage(){
  return(
    <div style={{maxWidth:900,margin:"0 auto",padding:"24px 16px"}}>
      <h1 style={{fontSize:22,fontWeight:900,color:C.navy,marginBottom:6}}>💼 Job Mela & Walk-in Drives</h1>
      <p style={{fontSize:13,color:C.muted,marginBottom:20}}>Telangana & AP job fairs, campus drives and walk-in interviews — attend and get placed!</p>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {JOB_MELAS.map((j,i)=>(
          <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:18}}>
            <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
              <div style={{width:50,height:50,background:C.goldLight,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>💼</div>
              <div style={{flex:1}}>
                <div style={{fontSize:16,fontWeight:800,color:C.navy,marginBottom:4}}>{j.name}</div>
                <div style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:8}}>
                  <span style={{fontSize:12,color:C.muted}}>📅 {j.date}</span>
                  <span style={{fontSize:12,color:C.muted}}>📍 {j.venue}</span>
                  <span style={{fontSize:12,color:C.green,fontWeight:700}}>📌 {j.jobs}</span>
                </div>
                <div style={{fontSize:12,color:C.text,marginBottom:8}}>🏢 <strong>Companies:</strong> {j.companies}</div>
                <div style={{fontSize:12,color:C.muted}}>🎓 <strong>Who can attend:</strong> {j.who}</div>
              </div>
              <button style={{background:C.gold,color:"#fff",border:"none",borderRadius:8,padding:"8px 16px",fontSize:12,fontWeight:700,cursor:"pointer",flexShrink:0}}>Register →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


function ContactPage(){
  return(
    <div style={{maxWidth:900,margin:"0 auto",padding:"28px 16px"}}>
      <h1 style={{fontSize:22,fontWeight:900,color:C.navy,marginBottom:14}}>📞 Contact</h1>
      <p style={{fontSize:14,color:C.text,marginBottom:10}}>Found a mistake in a post, or have a question? Please email us:</p>
      <p style={{fontSize:16,fontWeight:800}}><a href="mailto:supportjobguruworld@gmail.com" style={{color:C.blue}}>supportjobguruworld@gmail.com</a></p>
      <p style={{fontSize:13,color:C.muted,marginTop:10}}>We cannot help with your application, hall ticket or result. Please contact the organisation that runs the exam, through its official website.</p>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   ROOT APP
═══════════════════════════════════════════════════════ */
const TG_URL="https://t.me/jobguruworld";
// Telegram button: opens the owner's channel in a new tab
const TelegramLink=({small})=>(
  <a href={TG_URL} target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",alignItems:"center",gap:5,background:"#0a6fa8",color:"#fff",fontSize:small?11:13,fontWeight:700,padding:small?"3px 10px":"6px 14px",borderRadius:999,textDecoration:"none",whiteSpace:"nowrap"}}>
    <svg width={small?12:14} height={small?12:14} viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M21.9 4.3 18.6 19.9c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.2-8.3c.4-.4-.1-.6-.6-.2L6 13.4l-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6l19.2-7.4c.9-.3 1.7.2 1.4 1.4z"/></svg>
    Join Telegram
  </a>
);

// Fix report Dec 23: Telegram is a small text link, not a big button. A WhatsApp channel button shows once WA_CHANNEL holds the channel's address.
const WA_CHANNEL="";
const SocialLinks=()=>(<span style={{display:"inline-flex",gap:10,alignItems:"center"}}>
  {WA_CHANNEL&&<a href={WA_CHANNEL} target="_blank" rel="noopener noreferrer" style={{background:"#16a34a",color:"#fff",fontSize:12,fontWeight:800,padding:"4px 10px",borderRadius:999,whiteSpace:"nowrap"}}>Join WhatsApp Channel</a>}
  <a href={TG_URL} target="_blank" rel="noopener noreferrer" style={{color:"#93c5fd",fontSize:11.5,fontWeight:600,whiteSpace:"nowrap",textDecoration:"underline"}}>Join Telegram</a>
</span>);

// How many open posts each menu list has, so an empty list is hidden from the menu instead of showing "(0)" or "coming soon" (fix report, Dec 23). Unknown while loading: everything shows.
function useMenuCounts(){
  const jobs=useLiveJobs(), res=useLiveCategory("result",false), adm=useLiveAdmitCards(), admissions=useLiveAdmissions(), keysRaw=useLiveCategory("key",false);
  // load the career guides list early too, so How to Become opens without a "Loading" line
  useEffect(()=>{const id=setTimeout(()=>{try{fetchList('guide').catch(()=>{});}catch(e){}},1200);return()=>clearTimeout(id);},[]);
  return useMemo(()=>{
    if(!jobs||jobs===JOBS)return null;
    const txt=j=>`${j.title||""} ${j.teluguTitle||""} ${j.hindiTitle||""}`;
    const sp=k=>[...jobs,...(k==="scholar"||k==="intern"?(admissions||[]):[])].filter(j=>SPECIAL[k].re.test(txt(j))).length;
    const isKey=j=>/answer\s*key/i.test(j.title||"");
    const keys=res&&adm?(keysRaw||[]).length+res.filter(isKey).length+adm.filter(isKey).length:null;
    return {intern:sp("intern"),apprentice:sp("apprentice"),fresher:sp("fresher"),scholar:sp("scholar"),private:jobs.filter(j=>j.type==="Private").length,walkin:jobs.filter(j=>isWalkin(j)&&(j.daysLeft==null||j.daysLeft>=0)).length,keys};
  },[jobs,res,adm,admissions,keysRaw]);
}
// Job alerts (owner, Dec 27 2026): a small box asks once, about 20 seconds after a visitor arrives, whether they want
// phone alerts for big jobs, results and hall tickets. "Not now" asks again after 7 days; a block is never asked again.
// The alert worker (/push-sw.js) has its own small scope, so it never brings back phone-app mode. At most 3 alerts a day.
const PUSH_KEY="BBS6VpZhX3Z6yKD-s4j3jllE1DWUcJmjGAZRCGX6lVvsK7qPwGyhabLjWrB8EWaifr-4jt_x1AUN49c8OuHrWgc";
const ALERT_TXT={
  en:{q:"🔔 Get job alerts on your phone?",s:"Big jobs, results and hall tickets. At most 3 a day.",yes:"Allow",no:"Not now",done:"✅ Job alerts are on",
      nt:"✅ Job alerts are on",nb:"You will get big jobs, results and hall tickets here."},
  hi:{q:"🔔 फोन पर जॉब अलर्ट चाहिए?",s:"बड़ी नौकरियां, रिजल्ट और एडमिट कार्ड। दिन में 3 से ज़्यादा नहीं।",yes:"अनुमति दें",no:"अभी नहीं",done:"✅ जॉब अलर्ट चालू हैं",
      nt:"✅ जॉब अलर्ट चालू हैं",nb:"बड़ी नौकरियां, रिजल्ट और एडमिट कार्ड यहां मिलेंगे।"},
  te:{q:"🔔 మీ ఫోన్‌కు జాబ్ అలర్ట్స్ కావాలా?",s:"పెద్ద ఉద్యోగాలు, ఫలితాలు, హాల్ టికెట్లు. రోజుకు 3 మించవు.",yes:"సరే",no:"ఇప్పుడు కాదు",done:"✅ జాబ్ అలర్ట్స్ ఆన్ అయ్యాయి",
      nt:"✅ జాబ్ అలర్ట్స్ ఆన్ అయ్యాయి",nb:"పెద్ద ఉద్యోగాలు, ఫలితాలు, హాల్ టికెట్లు ఇక్కడ వస్తాయి."}};
const pushKeyBytes=k=>{const b=atob((k+"=".repeat((4-k.length%4)%4)).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(b,c=>c.charCodeAt(0));};
const pushReady=()=>{try{return "serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window&&window.isSecureContext;}catch(e){return false;}};
function AlertsBox(){
  const {lang}=useLang(); const x=ALERT_TXT[lang]||ALERT_TXT.en;
  const [show,setShow]=useState(false), [busy,setBusy]=useState(false), [done,setDone]=useState(false);
  useEffect(()=>{
    if(!pushReady()) return;
    let demo=false; try{demo=new URLSearchParams(window.location.search).get("alertsdemo")==="1";}catch(e){}
    try{ if(Notification.permission!=="default") return;
      if(/bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(navigator.userAgent||"")&&!demo) return;
      if(!demo&&Number(localStorage.getItem("jg_alerts_later")||0)>Date.now()) return; }catch(e){ return; }
    const t=setTimeout(()=>setShow(true),demo?800:20000);
    return()=>clearTimeout(t);
  },[]);
  const later=()=>{ try{localStorage.setItem("jg_alerts_later",String(Date.now()+7*864e5));}catch(e){} setShow(false); };
  const allow=async()=>{
    setBusy(true);
    try{
      const p=await Notification.requestPermission();
      if(p!=="granted"){ setShow(false); return; }
      const reg=await navigator.serviceWorker.register("/push-sw.js",{scope:"/push-alerts/"});
      const w=reg.installing||reg.waiting;
      if(w&&!reg.active) await new Promise(ok=>{ w.addEventListener("statechange",()=>{ if(w.state==="activated") ok(); }); setTimeout(ok,4000); });
      const sub=(await reg.pushManager.getSubscription())||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:pushKeyBytes(PUSH_KEY)});
      await savePushSub(sub.toJSON(),lang);
      try{ await reg.showNotification(x.nt,{body:x.nb,icon:"/icon-192.png",tag:"jg-alerts-on",data:{url:"https://www.jobguruworld.com/"}}); }catch(e){}
      setDone(true); setTimeout(()=>setShow(false),2500);
    }catch(e){ setShow(false); }
    finally{ setBusy(false); }
  };
  if(!show) return null;
  // phones (owner, 28 Dec 2026): one thin line, so the box does not cover the list while people scroll
  const small=typeof window!=="undefined"&&window.innerWidth<600;
  if(small) return <div role="dialog" aria-label={x.q} style={{position:"fixed",left:8,right:8,bottom:8,zIndex:900,background:"#fff",color:"#0f172a",border:`2px solid ${C.gold}`,borderRadius:10,padding:"6px 8px 6px 12px",boxShadow:"0 6px 18px rgba(0,0,0,.25)",display:"flex",alignItems:"center",gap:8}}>
    {done?<div style={{fontWeight:800,fontSize:14,flex:1,textAlign:"center",padding:"6px 0"}}>{x.done}</div>:<>
      <div style={{fontWeight:800,fontSize:14,lineHeight:1.3,flex:1,minWidth:0}}>{x.q}</div>
      <button onClick={later} style={{background:"#eef2f8",color:C.navy,border:"none",borderRadius:7,padding:"8px 10px",fontSize:14,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap"}}>{x.no}</button>
      <button onClick={allow} disabled={busy} style={{background:C.navy,color:"#fff",border:"none",borderRadius:7,padding:"8px 12px",fontSize:14,fontWeight:800,cursor:"pointer",whiteSpace:"nowrap",opacity:busy?0.7:1}}>{x.yes}</button></>}
  </div>;
  return <div role="dialog" aria-label={x.q} style={{position:"fixed",left:10,right:10,bottom:12,zIndex:900,maxWidth:440,margin:"0 auto",background:"#fff",color:"#0f172a",border:`2px solid ${C.gold}`,borderRadius:12,padding:"12px 14px",boxShadow:"0 10px 30px rgba(0,0,0,.3)",fontSize:15}}>
    {done?<div style={{fontWeight:800,textAlign:"center"}}>{x.done}</div>:<>
      <div style={{fontWeight:800,fontSize:16,lineHeight:1.35}}>{x.q}</div>
      <div style={{color:"#475569",marginTop:4,lineHeight:1.4}}>{x.s}</div>
      <div style={{display:"flex",gap:10,marginTop:10,justifyContent:"flex-end"}}>
        <button onClick={later} style={{background:"#eef2f8",color:C.navy,border:"none",borderRadius:8,padding:"9px 14px",fontSize:15,fontWeight:700,cursor:"pointer"}}>{x.no}</button>
        <button onClick={allow} disabled={busy} style={{background:C.navy,color:"#fff",border:"none",borderRadius:8,padding:"9px 18px",fontSize:15,fontWeight:800,cursor:"pointer",opacity:busy?0.7:1}}>{x.yes}</button>
      </div></>}
  </div>;
}

export default function App(){
  const [lang,setLangState]=useState(startLang);
  const setLang=l=>{ if(!isSiteLang(l)) return; startTransition(()=>setLangState(l)); try{localStorage.setItem("jgw_lang",l);}catch(e){} };
  useEffect(()=>{ document.documentElement.lang=lang; },[lang]);
  // First visit with no language chosen yet (owner, 25 Dec 2026): Telangana and Andhra Pradesh open in Telugu, everyone else
  // in English (owner's change: Hindi only when the visitor picks it). Only for real visitors (never search bots), once; the language buttons still switch it.
  useEffect(()=>{
    try{ if(localStorage.getItem("jgw_lang")||localStorage.getItem("jg_auto_lang")) return;
      if(/bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(navigator.userAgent||"")) return; }catch(e){ return; }
    const TE=["TG","TS","AP"];
    fetch("/api/site?p=region",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(x=>{
      try{ localStorage.setItem("jg_auto_lang","1"); if(!x||x.c!=="IN"||localStorage.getItem("jgw_lang")) return;
        const r=String(x.r||"").toUpperCase(), l=TE.includes(r)?"te":null;
        if(l) setLang(l); }catch(e){}
    }).catch(()=>{});
  },[]);
  // A tap on an article's own language buttons switches the whole site too
  useEffect(()=>{
    const on=e=>{ const l=e.data&&e.data.jgwLang; if(isSiteLang(l)) startTransition(()=>setLangState(l)); };
    window.addEventListener("message",on);
    return()=>window.removeEventListener("message",on);
  },[]);
  return <LangCtx.Provider value={{lang,setLang}}><Site/><AlertsBox/></LangCtx.Provider>;
}

// Each main tab has its own address, so it can be shared, bookmarked and found by Google
const TAB_PATHS={jobs:"/jobs",admissions:"/admissions",admit:"/admit-cards",results:"/results",prepare:"/how-to-prepare",scholarships:"/scholarships"};
const TAB_PATHS_VALUES=Object.values(TAB_PATHS);
const HOME_TITLE="JobGuru World: Latest Govt Jobs 2026-27 in Telangana, AP and India, Results, Hall Tickets";
// same titles as the server's menu pages (api/site.js TABS), keep both alike
const YR=new Date().getFullYear();
const TAB_TITLES={jobs:`Latest Government Jobs ${YR}: Open Notifications with Last Dates`,results:`Government Exam Results ${YR}: Latest Results and Merit Lists`,admit:`Admit Cards ${YR}: Hall Ticket Download Links and Exam Dates`,admissions:`Admissions ${YR}: Schools, Gurukul and College Admission Notices`,prepare:"How to Become: Career Guides, Syllabus and Study Plans",scholarships:`Scholarships ${YR}: Open Scholarships with Last Dates`};
// The menu: real links. Answer Keys is a server page (/answer-keys), the rest open inside the app.
// clear names for the Jobs page filters instead of three plain "All" boxes (her video report, Dec 23)
const ALL_LBL={Category:{en:"All Sectors",hi:"सभी क्षेत्र",te:"అన్ని రంగాలు"},Type:{en:"Govt and Private",hi:"सरकारी और प्राइवेट",te:"ప్రభుత్వ, ప్రైవేట్"},Education:{en:"All Education",hi:"सभी शिक्षा",te:"అన్ని విద్యార్హతలు"}};
const MAIN_NAV=[["home","/"],["jobs","/jobs"],["results","/results"],["admit","/admit-cards"],["answer-keys","/answer-keys"],["admissions","/admissions"],["scholarships","/scholarships"],["prepare","/how-to-prepare"]];
const pageFromPath=()=>{const p=window.location.pathname.replace(/\/+$/,"");const hit=Object.entries(TAB_PATHS).find(([,v])=>v===p);return hit?hit[0]:"home";};

// a tap on a menu (State, Language, More) redraws only the menu, not the whole page behind it: quicker taps on phones
const HomeStill=memo(HomePage), JobsStill=memo(AllJobsPage), AdmitStill=memo(AdmitCardsPage), AdmissionsStill=memo(AdmissionsPage), ResultsStill=memo(ResultsPage), PrepareStill=memo(PreparePage);

function Site(){
  const t=useT();
  const {lang,setLang}=useLang();
  const [page,setPageNow]=useState(pageFromPath);
  // menu taps show at once; the new page is drawn just after
  const setPage=useCallback(v=>startTransition(()=>setPageNow(v)),[]);
  // "Language" button: English, Hindi and Telugu are ours; any other Indian language reloads the page in Google's free translation
  const [lgMenu,setLgMenu]=useState(false);
  useGoogleTranslate();
  const chooseLang=code=>{setLgMenu(false);if(["en","hi","te"].includes(code)){setGt("");setLang(code);}else{setGt(code);setLang("en");}window.location.reload();};
  // "State" button in the second menu row: a list of every state opens just below it; a tap shows that state's posts on the front page
  const [stMenu,setStMenu]=useState(()=>{try{return new URLSearchParams(window.location.search).has("states");}catch(e){return false;}});
  const [moreMenu,setMoreMenu]=useState(false);
  useEffect(()=>{const f=()=>{setStMenu(o=>!o);setMoreMenu(false);setLgMenu(false);};window.addEventListener("jgw-states",f);return()=>window.removeEventListener("jgw-states",f);},[]);
  const menuCounts=useMenuCounts();
  // the topic links of the second menu row; in the phone panel they show as tiles
  const has=k=>!menuCounts||menuCounts[k]==null||menuCounts[k]>0;
  const menuLinks=(tile)=>{const go=f=>()=>{setMoreMenu(false);f();};
    const tileSt=on=>({display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",minHeight:40,padding:"6px",background:on?C.gold:"#eef2f8",borderRadius:7,color:C.navy,fontSize:15,fontWeight:700,border:"none",cursor:"pointer"});
    const items=[...[TOPICS.state[0],TOPICS.edu[0],TOPICS.edu[1],TOPICS.edu[4],TOPICS.sector[0],TOPICS.sector[1],TOPICS.sector[2],TOPICS.sector[4]].map(x=>{const on=page==="home"&&curTopic===x[0];
        return <a key={x[0]} href={"/"+x[0]} onClick={inApp(go(()=>chooseState(x)))} aria-current={on?"page":undefined} style={tile?tileSt(on):on?{color:"#1e1b4b",background:C.gold,fontWeight:900,fontSize:14,whiteSpace:"nowrap",padding:"6px 8px",borderRadius:4}:{color:"#e2e8f0",fontSize:14,whiteSpace:"nowrap",padding:"6px 6px",borderRadius:3}}>{topicName(x,lang)}</a>;}),
      ...["intern","apprentice","fresher"].filter(has).map(k=>{const on=page==="home"&&curTopic===k;
        return <button key={k} onClick={go(()=>chooseState(k))} aria-pressed={on} style={tile?tileSt(on):on?{background:C.gold,color:"#1e1b4b",border:"none",fontWeight:900,fontSize:14,whiteSpace:"nowrap",padding:"6px 8px",borderRadius:4,cursor:"pointer",flexShrink:0}:{background:"none",color:"#e2e8f0",border:"none",fontWeight:700,fontSize:14,whiteSpace:"nowrap",padding:"6px 6px",borderRadius:4,cursor:"pointer",flexShrink:0}}>{L3(SPECIAL[k].name,lang)}</button>;}),
      has("walkin")&&<button key="walkin" onClick={go(()=>chooseState("walkin"))} style={tile?{...tileSt(false),background:"#be185d",color:"#fff"}:{background:"#be185d",color:"#fff",border:"none",fontWeight:800,fontSize:14,whiteSpace:"nowrap",padding:"6px 10px",borderRadius:4,cursor:"pointer",flexShrink:0}}>{L3({en:"Walk-in Interviews",hi:"वॉक-इन इंटरव्यू",te:"వాక్-ఇన్ ఇంటర్వ్యూలు"},lang)}</button>,
      <a key="private" href="/private-jobs" style={tile?{...tileSt(false),background:"#0f766e",color:"#fff"}:{background:"#0f766e",color:"#fff",border:"none",fontWeight:800,fontSize:14,whiteSpace:"nowrap",padding:"6px 10px",borderRadius:4,cursor:"pointer",flexShrink:0}}>{L3({en:"Private Jobs",hi:"प्राइवेट नौकरियाँ",te:"ప్రైవేట్ ఉద్యోగాలు"},lang)}</a>];
    return items.filter(Boolean);};

  const [curTopic,setCurTopic]=useState(()=>{const x=topicFromPath();return x?x[0]:null;});
  useEffect(()=>{const f=e=>startTransition(()=>setCurTopic(e.detail));window.addEventListener("jgw-topic",f);return()=>window.removeEventListener("jgw-topic",f);},[]);
  const chooseState=x=>{window.__jgwState=x;setStMenu(false);setPage("home");window.dispatchEvent(new CustomEvent("jgw-state",{detail:x}));try{window.scrollTo(0,0);}catch(e){}};
  // Two big state buttons beside Telegram (owner's ask, 27 Dec 2026): Telugu readers reach their state's jobs in one tap
  const stateBtns=["telangana-govt-jobs","andhra-pradesh-govt-jobs"].map(k=>TOPICS.state.find(x=>x[0]===k)).filter(Boolean).map(x=>{const on=page==="home"&&curTopic===x[0];
    return <a key={x[0]} href={"/"+x[0]} onClick={inApp(()=>{setMoreMenu(false);chooseState(x);})} aria-current={on?"page":undefined} className="jgstbtn" style={{background:on?"#fff":C.gold,color:"#1e1b4b",fontSize:17,fontWeight:900,padding:"5px 13px",borderRadius:999,whiteSpace:"nowrap",textDecoration:"none",lineHeight:1.35,boxShadow:"0 1px 3px rgba(0,0,0,0.25)"}}>{x[2]}</a>;});
  const narrowTop=useNarrow();
  // the one State option, beside the two state buttons (owner, 27 Dec 2026)
  const allStates=<button type="button" className="jgstbtn" onClick={()=>{setStMenu(o=>!o);setLgMenu(false);setMoreMenu(false);}} aria-expanded={stMenu} style={{background:stMenu?"#fff":C.gold,color:"#1e1b4b",border:0,fontFamily:"inherit",fontSize:17,fontWeight:900,padding:"5px 13px",borderRadius:999,whiteSpace:"nowrap",lineHeight:1.35,boxShadow:"0 1px 3px rgba(0,0,0,0.25)",cursor:"pointer"}}>{L3({en:"State Jobs",hi:"राज्य की नौकरियाँ",te:"రాష్ట్ర ఉద్యోగాలు"},lang)} {stMenu?"▴":"▾"}</button>;
  useEffect(()=>{const back=()=>setPageNow(pageFromPath());window.addEventListener("popstate",back);return()=>window.removeEventListener("popstate",back);},[]);
  const [selectedJob,setSelectedJob]=useState(JOBS[0]);
  const [mobileMenu,setMobileMenu]=useState(false);

  useEffect(()=>{window.scrollTo(0,0);setMobileMenu(false);},[page]);

  // Direct links: jobguruworld.com/?job=31 opens that job's article
  useEffect(()=>{
    const id=new URLSearchParams(window.location.search).get("job");
    if(!id) return;
    supabase.from('updates').select('*').eq('id',id).maybeSingle().then(({data})=>{
      if(data){setSelectedJob(mapJob(data));setPage("job-detail");}
    });
  },[]);
  useEffect(()=>{
    try{
      const u=new URL(window.location.href);
      if(page==="job-detail"&&selectedJob?.id) u.searchParams.set("job",selectedJob.id);
      else u.searchParams.delete("job");
      u.searchParams.delete("preview");
      u.searchParams.delete("copy");
      const onTopic=page==="home"&&!!topicFromPath();
      const path=TAB_PATHS[page]||(onTopic?u.pathname:"/");
      const curJob=new URL(window.location.href).searchParams.get("job");
      if(page!=="job-detail"&&u.pathname!==path){u.pathname=path;window.history.pushState(null,"",u.toString());}
      else if(page==="job-detail"&&selectedJob?.id&&curJob!==String(selectedJob.id)) window.history.pushState(null,"",u.toString()); // opening a job is its own step, so Back returns to the list
      else window.history.replaceState(null,"",u.toString());
      if(onTopic) return; // the front page sets a topic's title and main address itself
      // Tell search engines which address is the main one for this article
      const art=page==="job-detail"&&selectedJob?.id;
      let c=document.querySelector('link[rel="canonical"]');
      if(!c){c=document.createElement("link");c.rel="canonical";document.head.appendChild(c);}
      c.href="https://www.jobguruworld.com"+(art?jobPath(selectedJob,selectedJob.articleUrl?"te":"en"):(TAB_PATHS[page]||"/"));
      if(!window.__jgTitle) window.__jgTitle=document.title;
      document.title=art?`${selectedJob.title} | JobGuruWorld`:TAB_PATHS[page]?`${TAB_TITLES[page]||t(page)} | JobGuruWorld`:HOME_TITLE;
    }catch(e){}
  },[page,selectedJob]);

  const PAGES={
    "home":<HomeStill setPage={setPage} setSelectedJob={setSelectedJob}/>,
    "jobs":<JobsStill setPage={setPage} setSelectedJob={setSelectedJob}/>,
    "admit":<AdmitStill setPage={setPage} setSelectedJob={setSelectedJob}/>,
    "admissions":<AdmissionsStill setPage={setPage} setSelectedJob={setSelectedJob}/>,
    "results":<ResultsStill setPage={setPage} setSelectedJob={setSelectedJob}/>,
    "prepare":<PrepareStill setPage={setPage} setSelectedJob={setSelectedJob}/>,
    "answer-keys":<AnswerKeysPage/>,
    "current-affairs":<CurrentAffairsPage/>,
    "editorial":<EditorialPage/>,
    "mock-tests":<MockTestsPage/>,
    "exam-calendar":<ExamCalendarPage/>,
    "english":<EnglishPractice/>,
    "scholarships":<ScholarshipsPage setPage={setPage} setSelectedJob={setSelectedJob}/>,
    "job-mela":<JobMelaPage/>,
    "ai-chat":<div style={{maxWidth:860,margin:"0 auto",padding:"24px 16px"}}><h1 style={{fontSize:22,fontWeight:900,color:C.navy,marginBottom:16}}>🤖 AI Guru — Telugu లో అడగండి</h1><AIChat lang="te"/></div>,
    "contact":<ContactPage/>,
    "job-detail":<JobDetailPage job={selectedJob} onOpen={setSelectedJob} onBack={()=>setPage(selectedJob?.category==="guide"?"prepare":"jobs")}/>,
  };

  return(
    <div style={{fontFamily:"'Segoe UI','Noto Sans Telugu',system-ui,sans-serif",background:C.bg,minHeight:"100vh",color:C.text}}>
      <style>{`
        .jgrow{content-visibility:auto;contain-intrinsic-size:auto 130px}
        @media (min-width:900px){.jgbackbtn,.jgbackwrap{display:none!important}}
        @keyframes ticker{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        @media (max-width:720px){.jgmenu2{display:none!important}.jgmobrow>*{flex:1 1 auto;display:inline-flex!important;align-items:center;justify-content:center;min-height:38px;border-radius:999px!important;white-space:nowrap;font-size:clamp(11px,3.5vw,16px)!important;padding:0 5px!important;line-height:1.3}.jgmobrow>.jgstbtn{font-size:clamp(12.5px,4.1vw,19px)!important;flex-grow:3}.jgmobrow>.jgtg{font-size:clamp(10.5px,3vw,13.5px)!important;flex-grow:0;padding:0 7px!important}.jgtabst{display:none!important}.jgmobrow{display:flex!important}.jgnavbar{flex-wrap:wrap;height:auto!important;padding-top:6px!important;padding-bottom:4px!important;row-gap:4px}.jgtabs{order:3;flex:1 1 100%!important;flex-wrap:nowrap!important;overflow-x:auto;gap:2px!important}.jgtabs a{font-size:15px!important;padding:6px 8px!important}.jglogo{flex:1}.jghot{flex-wrap:nowrap!important;overflow-x:auto;padding-bottom:4px}.jghotload{min-height:38px!important}}
        @keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        @media(min-width:900px){.jgtwo{display:grid;grid-template-columns:1fr 1fr;align-content:start}.jgtwo>li{grid-column:1/-1}.jgtwo>li.jgrow{grid-column:auto;border-right:1px solid #dde3ec}}.jgquick{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none}.jgquick::-webkit-scrollbar{display:none}.jgquick>*{flex-shrink:0}.jgbar{display:flex;flex-wrap:wrap;align-items:center;gap:12px 8px}.jgbar-s{flex:1 1 100%;min-width:0;display:flex;gap:8px;align-items:stretch}.jgbar-s>a{flex:0 0 auto}.jgbrk{display:none}@media(min-width:721px){.jgbrk{display:block;flex:0 0 100%;height:0}}.jgph{display:none}@media(max-width:560px){.jgpc{display:none}.jgph{display:inline}}.jgbar-p,.jgbar-t{flex:1 1 100%;min-width:0;display:flex;align-items:center;gap:8px}@media(min-width:900px){.jgbar-s form{flex:0 1 420px!important}.jgbar-p{flex-wrap:wrap!important;overflow-x:visible!important}.jgpost{margin-left:auto}}
        *{box-sizing:border-box}
        .jgtick{display:flex;align-items:stretch;background:#fff;border:1px solid #d5deeb;border-radius:10px;overflow:hidden;margin-bottom:12px;height:36px}
        .jgtick-l{background:#b3122e;color:#fff;font-weight:800;font-size:14.5px;padding:0 12px;display:flex;align-items:center;white-space:nowrap;flex-shrink:0}
        .jgtick-w{flex:1;min-width:0;overflow:hidden;display:flex;align-items:center}
        .jgtick-t{display:flex;flex:none;width:max-content;min-width:200%;animation:jgtick 30s linear infinite}
        .jgtick-h{display:flex;flex:1 0 50%;justify-content:space-around}
        .jgtick-h a{color:#14336e;font-weight:700;font-size:15px;line-height:20px;white-space:nowrap;padding:8px 24px;position:relative}
        .jgtick-h a i{font-style:normal;background:#fde68a;color:#7a2e00;border-radius:4px;font-size:12px;font-weight:800;padding:1px 6px;margin-right:6px}
        .jgtick-h a:before{content:"";position:absolute;left:4px;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:#f59e0b}
        .jgtick-w:hover .jgtick-t,.jgtick-w:focus-within .jgtick-t,.jgstop .jgtick-t{animation-play-state:paused}
        .jgtick button{border:0;border-left:1px solid #d5deeb;background:#f1f5fb;color:#14336e;width:38px;font-size:12px;cursor:pointer;flex-shrink:0}
        .jgtrw .jgtick-h{gap:8px;padding-right:8px}.jgtrw .jgtick-h a{background:#fff;color:#123a7a;border-radius:7px;font-size:14.5px;padding:7px 11px;line-height:1.3}.jgtrw .jgtick-h a:before{display:none}.jgtrw button{border:1px solid #7f9ccb;border-radius:7px;background:none;color:#fff;width:34px;height:33px;font-size:11px;cursor:pointer;flex-shrink:0}
        .jgbigl{display:flex;align-items:center;background:linear-gradient(90deg,#fbbf24,#fde68a 55%,#fbbf24);border-radius:22px;overflow:hidden;height:124px;box-shadow:0 3px 10px rgba(146,64,14,.22)}
        .jgbigl h2{margin:0;align-self:stretch;background:#0b2040;color:#fde047;font-size:25px;line-height:1.25;font-weight:900;-webkit-text-stroke:.7px #fde047;padding:0 18px;display:flex;align-items:center;flex:none;max-width:186px;text-align:center;border-radius:22px 60px 60px 22px}
        .jgbigl .jgtick-w{align-self:stretch}.jgbigl .jgtick-h{align-items:center}
        .jgbigl .jgtick-h a{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:4px;height:100px;padding:0 20px;margin:0 7px;border-radius:18px;color:#fff;background:#1d4ed8;box-shadow:0 2px 5px rgba(0,0,0,.25)}
        .jgbigl .jgtick-h a:nth-child(5n+2){background:#b3122e}.jgbigl .jgtick-h a:nth-child(5n+3){background:#166534}.jgbigl .jgtick-h a:nth-child(5n+4){background:#6d28d9}.jgbigl .jgtick-h a:nth-child(5n){background:#0f5f73}
        .jgbigl .jgtick-h a:before{display:none}.jgbigl .jgtick-h strong{font-size:18px;line-height:1.3;color:#fff}.jgbigl .jgtick-h b{font-size:16px;line-height:1.3;font-weight:900;color:#1e1b4b;background:#fde047;border-radius:999px;padding:2px 12px}.jgbigl .jgtick-h small{font-size:14px;line-height:1.35;font-weight:700;color:#fff}
        .jgbigl button{border:0;background:#0b2040;color:#fff;width:34px;height:34px;border-radius:50%;margin:0 12px 0 8px;font-size:11px;cursor:pointer;flex:none}
        @media(max-width:600px){.jgbigl h2{font-size:19px;padding:0 12px 0 9px;max-width:118px;border-radius:22px 44px 44px 22px}.jgbigl .jgtick-h a{padding:0 16px}.jgbigl button{width:30px;height:30px;margin:0 8px 0 6px}}
        @keyframes jgtick{to{transform:translateX(-50%)}}
        @media(prefers-reduced-motion:reduce){.jgtick-t{animation:none;min-width:0}.jgtick-h[aria-hidden]{display:none}.jgtick-w{overflow-x:auto}}
        @media(max-width:600px){.jgtick-l{padding:0 9px;font-size:13.5px}}
        ::-webkit-scrollbar{width:5px;height:5px}
        ::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:3px}
        /* the page's own drag bar: thick, with big up and down arrows (owner, 25 Dec 2026) */
        @media(hover:hover) and (pointer:fine){html::-webkit-scrollbar,body::-webkit-scrollbar{width:22px}html::-webkit-scrollbar-track,body::-webkit-scrollbar-track{background:#dbe4f0}html::-webkit-scrollbar-thumb,body::-webkit-scrollbar-thumb{background:#123a7a;border:3px solid #dbe4f0;border-radius:11px;min-height:70px}html::-webkit-scrollbar-thumb:hover,body::-webkit-scrollbar-thumb:hover{background:#f59e0b}html::-webkit-scrollbar-button:single-button,body::-webkit-scrollbar-button:single-button{display:block;height:28px;background-color:#123a7a;background-repeat:no-repeat;background-position:center;background-size:16px}html::-webkit-scrollbar-button:single-button:hover,body::-webkit-scrollbar-button:single-button:hover{background-color:#f59e0b}html::-webkit-scrollbar-button:single-button:vertical:decrement,body::-webkit-scrollbar-button:single-button:vertical:decrement{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M10 5l7 9H3z' fill='%23fff'/%3E%3C/svg%3E")}html::-webkit-scrollbar-button:single-button:vertical:increment,body::-webkit-scrollbar-button:single-button:vertical:increment{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M10 15L3 6h14z' fill='%23fff'/%3E%3C/svg%3E")}}
        a{text-decoration:none}
        /* tablets and computers (wider than 720px): the top menu goes onto a second line when it does not fit, so Photo Resizer and Age Calculator
           are never hidden behind the language buttons (owner, 25 Dec 2026); phones keep the sliding row */
        @media(min-width:721px){.jgtabst-home{display:none!important}}@media(min-width:721px){.jgtabs-home{gap:5px!important}.jgtabs-home a{padding:5px 8px!important;font-size:13px!important}.jgtabs-home a[href="/photo-resizer"],.jgtabs-home a[href="/age-calculator"]{padding:4px 8px!important;font-size:12.5px!important;margin-left:2px!important}}
        /* phones (owner, 31 Dec 2026): every menu name is visible in two small rows, no sliding */
        .jgtabs a{background:#1b3a6b!important;border:1px solid #5f82b8!important;border-radius:999px!important;color:#fff!important;font-weight:700!important}.jgtabs a[aria-current]{background:#f59e0b!important;border-color:#f59e0b!important;color:#1e1b4b!important}.jgtabs a[href="/photo-resizer"],.jgtabs a[href="/age-calculator"]{color:#fde68a!important;border-color:#f59e0b!important}.jgtabs .jgtabst a{background:#f59e0b!important;border-color:#f59e0b!important;color:#1e1b4b!important}
        @media(max-width:720px){.jgtabs{flex-wrap:wrap!important;overflow-x:visible!important;gap:5px 4px!important;justify-content:space-between}.jgtabs .jgbrk{display:none}.jgtabs a{flex:1 1 auto;display:inline-flex;align-items:center;justify-content:center;min-height:32px;font-size:clamp(11.5px,3.2vw,15px)!important;padding:2px 8px!important;margin-left:0!important}}
        /* tablets, front page (owner, 31 Dec 2026): logo and languages on top, then the whole menu in one line of its own, nothing hidden */
        @media(min-width:721px) and (max-width:1239px){.jgnavhome{flex-wrap:wrap}.jgnavhome .jglogo{flex:1}.jgnavhome .jgtabs{order:3;flex:1 1 100%!important;justify-content:space-between}}
        @media(min-width:1240px){.jgnavbar .jgtabs-home{gap:3px!important}.jgnavbar .jgtabs-home a,.jgnavbar .jgtabs-home a[href="/photo-resizer"],.jgnavbar .jgtabs-home a[href="/age-calculator"]{padding:5px 5.5px!important;font-size:12px!important;margin-left:0!important;letter-spacing:-.01em}}@media(min-width:721px) and (max-width:900px){.jgtabs-home{gap:3px 2px!important}.jgtabs-home a,.jgtabs-home a[href="/photo-resizer"],.jgtabs-home a[href="/age-calculator"]{padding:5px 5px!important;font-size:11.8px!important;margin-left:0!important;letter-spacing:-.01em}}@media(max-width:720px){.jgbar-s form{display:none!important}.jgbar-s{gap:5px!important}.jgbar-s>a{flex:1 1 auto!important;justify-content:center;padding:0 5px!important;font-size:clamp(12.5px,3.9vw,18px)!important;font-weight:900!important}.jgbar-s .jgpc{display:none}.jgbar-s .jgph{display:inline}.jgmobrow>.jgfind{flex:30 1 0!important;padding:0 4px!important}.jgmobrow>.jgm4:first-child{padding:0 10px!important}.jgtabs a[href="/exam-calendar"]{order:1}.jgtabs a[href="/photo-resizer"],.jgtabs a[href="/age-calculator"]{order:3}.jgtabs-2l::before{content:"";order:2;flex:0 0 100%;height:0}.jgtabs-2l a[href="/photo-resizer"],.jgtabs-2l a[href="/age-calculator"]{margin-top:-5px}.jgnavhome .jglogo{flex:1 1 0!important;min-width:0}}
        @media(min-width:721px){.jgnavbar{height:auto!important;min-height:52px;padding-top:4px!important;padding-bottom:4px!important}.jgtabs{flex-wrap:wrap;overflow-x:visible!important;row-gap:4px;align-items:center}}
      `}</style>

      {/* NAVIGATION */}
      <nav style={{background:C.navy,borderBottom:`3px solid ${C.gold}`,position:"sticky",top:0,zIndex:100}}>
        <div className={"jgnavbar"+(page==="home"&&!curTopic?" jgnavhome":"")} style={{maxWidth:1280,margin:"0 auto",padding:"0 12px",display:"flex",alignItems:"center",height:52,gap:6}}>
          {/* LOGO */}
          <a href="/" className="jglogo" onClick={inApp(()=>chooseState(null))} style={{display:"flex",alignItems:"center",gap:7,cursor:"pointer",marginRight:8,flexShrink:0}}>
            <div style={{width:32,height:32,background:C.gold,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:900,color:C.navy}}>JG</div>
            <div>
              <div style={{color:"#fff",fontWeight:900,fontSize:17,letterSpacing:"-0.04em",lineHeight:1}}>Job<span style={{color:C.gold}}>Guru</span></div>
              <div style={{color:"#93c5fd",fontSize:8,letterSpacing:"0.08em"}}>WORLD.COM</div>
            </div>
          </a>

          {/* DESKTOP NAV */}
          <div className={"jgtabs"+(page==="home"&&!curTopic?" jgtabs-home":"")+(lang!=="en"?" jgtabs-2l":"")} style={{display:"flex",flex:1,gap:1,overflowX:"auto"}}>
            {MAIN_NAV.filter(([id])=>id!=="answer-keys"||!menuCounts||menuCounts.keys==null||menuCounts.keys>0).map(([id,href])=>(<Fragment key={id}>
              <a href={href} onClick={id==="home"?inApp(()=>chooseState(null)):TAB_PATHS[id]?inApp(()=>setPage(id)):undefined} aria-current={page===id?"page":undefined} style={{background:page===id?"rgba(245,158,11,0.15)":"none",padding:"6px 9px",borderRadius:5,whiteSpace:"nowrap",color:page===id?C.gold:"#dbeafe",fontWeight:page===id?800:600,fontSize:14,flexShrink:0}}>
                {t(id)}
              </a>
            </Fragment>
            ))}
            {/* computers: Photo Resizer, Age Calculator and the state buttons start the second row together (owner, 27 Dec 2026) */}
            {/* front page (owner, 31 Dec 2026): all in the first row, as the state buttons are beside the search box there */}
            {!(page==="home"&&!curTopic)&&<span className="jgbrk" aria-hidden="true"/>}
            {NEWROWS&&[["/photo-resizer",{en:"Photo Resizer",hi:"फ़ोटो रीसाइज़र",te:"ఫోటో రీసైజర్"}],["/age-calculator",{en:"Age Calculator",hi:"आयु कैलकुलेटर",te:"వయసు కాలిక్యులేటర్"}]].map(([href,l])=>(
              <a key={href} href={href} style={{background:"rgba(245,158,11,0.18)",border:`1px solid ${C.gold}`,padding:"5px 10px",borderRadius:999,whiteSpace:"nowrap",color:"#fde68a",fontWeight:800,fontSize:13.5,flexShrink:0,marginLeft:4}}>{L3(l,lang)}</a>))}
            {/* Exam Calendar comes last (owner, 31 Dec 2026) */}
            <a href="/exam-calendar" className="jgexcal" style={{padding:"6px 9px",borderRadius:5,whiteSpace:"nowrap",color:"#dbeafe",fontWeight:600,fontSize:14,flexShrink:0}}>{t("exam-calendar")}</a>
            {/* computers: the two state buttons beside Age Calculator (owner, 27 Dec 2026); phones keep them in the More row */}
            <span className={"jgtabst"+(page==="home"&&!curTopic?" jgtabst-home":"")} style={{display:"inline-flex",gap:6,marginLeft:8,alignItems:"center",flexShrink:0}}>{stateBtns}{!(page==="home"&&(!curTopic||narrowTop))&&allStates}</span>
          </div>

          <div style={{display:"flex",alignItems:"center",flexShrink:0}}>
            {/* One language control: our own English/Hindi/Telugu, then a "More" segment for the 20 translated languages */}
            <LangSwitch more={{open:lgMenu,onClick:()=>{setLgMenu(o=>!o);setStMenu(false);},aria:L3({en:"More languages",hi:"और भाषाएँ",te:"మరిన్ని భాషలు"},lang),label:<>{(MORE_LANGS.find(x=>x[0]===gtLang())||[])[1]||"🌐"} {lgMenu?"▴":"▾"}</>}}/>
          </div>
        </div>

        {/* SECOND MENU ROW (Dec 23 fix report): one row on computers, with the four new lists before Walk-in and Private Jobs; About and Contact live in the footer.
            On phones this row is folded into the ☰ More panel so the jobs start higher up. */}
        {!(page==="home"&&!curTopic)&&<div className="jgmenu2" style={{background:"rgba(0,0,0,0.2)",padding:"3px 12px",display:"flex",gap:3,flexWrap:"wrap",alignItems:"center"}}>
          {menuLinks(false)}
          <span style={{marginLeft:"auto",display:"flex",gap:6,alignItems:"center"}}><SocialLinks/></span>
        </div>}
        {/* PHONES: a ☰ More button and Install app; the rest opens in a panel */}
        {/* only these four on phones, in one line, on every page (owner, 27 Dec 2026) */}
        <div className="jgmobrow" style={{background:"rgba(0,0,0,0.28)",padding:"6px 10px",display:"none",gap:4,alignItems:"stretch"}}>
          <button className="jgm4" onClick={()=>{setMoreMenu(o=>!o);setStMenu(false);setLgMenu(false);}} aria-expanded={moreMenu} style={{background:moreMenu?C.gold:"rgba(255,255,255,0.14)",color:moreMenu?"#1e1b4b":"#fff",border:"none",fontFamily:"inherit",fontWeight:800,cursor:"pointer"}}>☰ {L3({en:"More",hi:"और",te:"మరిన్ని"},lang)}</button>
          {/* front page (owner, 31 Dec 2026): the search box here; Telangana, Andhra Pradesh, Central and State are in one line below */}
          {page==="home"&&!curTopic?<HeadSearch lang={lang}/>:stateBtns}
          <a className="jgm4 jgtg" href={TG_URL} target="_blank" rel="noopener noreferrer" style={{background:"#1577ab",color:"#fff",fontWeight:800,textDecoration:"none"}}>Telegram</a>
        </div>
        {moreMenu&&<div aria-label="More" style={{background:"#fff",borderTop:`1px solid ${C.border}`,maxHeight:"70vh",overflowY:"auto",boxShadow:"0 8px 18px rgba(0,0,0,0.18)",padding:"10px 10px 12px"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:6}}>
            <button onClick={()=>{setStMenu(true);setMoreMenu(false);}} style={{minHeight:40,background:C.navy,color:"#fff",border:"none",borderRadius:7,fontSize:15,fontWeight:800,cursor:"pointer"}}>{L3({en:"State",hi:"राज्य",te:"రాష్ట్రం"},lang)} ▾</button>
            {menuLinks(true)}
            <div style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:40}}><InstallApp lang={lang}/></div>
            <a href="/about" style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:40,background:"#eef2f8",borderRadius:7,color:C.navy,fontSize:15,fontWeight:700}}>{t("about")}</a>
            <a href="/contact" style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:40,background:"#eef2f8",borderRadius:7,color:C.navy,fontSize:15,fontWeight:700}}>{t("contact")}</a>
          </div>
        </div>}
        {lgMenu&&<div aria-label="Languages" className="notranslate" style={{background:"#fff",borderTop:`1px solid ${C.border}`,maxHeight:"70vh",overflowY:"auto",boxShadow:"0 8px 18px rgba(0,0,0,0.18)",padding:"10px 10px 12px"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:6}}>
            {MORE_LANGS.map(x=>{const on=(gtLang()||lang)===x[0];return(<button key={x[0]} onClick={()=>chooseLang(x[0])} style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:44,padding:"5px 6px",background:on?C.navy:"#eef2f8",color:on?"#fff":C.navy,border:"none",borderRadius:7,cursor:"pointer",lineHeight:1.2}}><span style={{fontSize:14,fontWeight:800}}>{x[1]}</span><span style={{fontSize:11,opacity:0.8}}>{x[2]}</span></button>);})}
          </div>
          <p style={{margin:"8px 2px 0",fontSize:13.5,color:C.muted,lineHeight:1.45}}>{L3({en:"English, Hindi and Telugu are written by us. Other languages are a free Google translation and may have mistakes.",hi:"अंग्रेज़ी, हिंदी और तेलुगु हमारी लिखी हैं। बाकी भाषाएँ Google का मुफ़्त अनुवाद हैं, इनमें गलतियाँ हो सकती हैं।",te:"ఇంగ్లీష్, హిందీ, తెలుగు మేమే రాస్తాము. మిగతా భాషలు Google ఉచిత అనువాదం, తప్పులు ఉండవచ్చు."},lang)}</p>
        </div>}
  {stMenu&&<div aria-label="States" style={{background:"#fff",borderTop:`1px solid ${C.border}`,maxHeight:"min(400px,70vh)",overflowY:"auto",boxShadow:"0 8px 18px rgba(0,0,0,0.18)",padding:"10px 10px 12px"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:6}}>
            {TOPICS.state.map(x=>(<a key={x[0]} href={"/"+x[0]} onClick={inApp(()=>chooseState(x))} style={{display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",minHeight:38,padding:"6px 6px",background:"#eef2f8",borderRadius:7,color:C.navy,fontSize:13.5,fontWeight:700,lineHeight:1.25}}>{topicName(x,lang)}</a>))}
          </div>
        </div>}
      </nav>

      {/* PAGE CONTENT */}
      <main key={page} style={{animation:"fadeIn 0.2s ease",minHeight:"100vh"}}>
        {page!=="home"&&page!=="job-detail"&&canSee(page)&&PAGES[page]&&<div className="jgbackwrap" style={{maxWidth:1000,margin:"0 auto",padding:"12px 16px 0"}}><BackButton lang={lang} onClick={()=>goBack(()=>setPage("home"))}/></div>}
        {canSee(page)&&PAGES[page]&&page!=="job-detail"&&(page!=="home"||curTopic)&&<div style={{maxWidth:1000,margin:"0 auto"}}><RrbGroupDBox lang={lang}/></div>}
        {(canSee(page)&&PAGES[page])||PAGES["home"]}
      </main>

      {/* FOOTER */}
      <footer style={{background:C.navy,borderTop:`3px solid ${C.gold}`,padding:"28px 20px",marginTop:20}}>
        <div style={{maxWidth:1000,margin:"0 auto"}}>
          <div style={{display:"flex",gap:20,flexWrap:"wrap",marginBottom:18}}>
            <div style={{flex:2,minWidth:180}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                <div style={{width:28,height:28,background:C.gold,borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:900,color:C.navy}}>JG</div>
                <span style={{color:"#fff",fontWeight:900,fontSize:16}}>Job<span style={{color:C.gold}}>Guru</span>World.com</span>
              </div>
              <div style={{display:"flex",gap:12,alignItems:"center",flexWrap:"wrap",marginTop:6}}><InstallApp lang={lang}/><SocialLinks/></div>
            </div>
            {[[t("quickLinks"),[t("home"),t("allJobs"),t("admit"),t("results"),t("answer-keys"),t("current-affairs")],["home","jobs","admit","results","answer-keys","current-affairs"]],[t("learn"),[t("editorial"),t("mock-tests"),t("exam-calendar"),t("english"),t("scholarships"),t("job-mela")],["editorial","mock-tests","exam-calendar","english","scholarships","job-mela"]],[t("aboutCol"),[t("about"),t("contact"),t("premium"),t("ai-chat")],["about","contact","premium","ai-chat"]]].filter(([,,ids])=>ids.some(canSee)&&!ids.includes("about")).map(([title,links,ids])=>(
              <div key={title} style={{minWidth:110}}>
                <div style={{color:C.gold,fontWeight:800,fontSize:10,marginBottom:8,letterSpacing:"0.06em"}}>{title.toUpperCase()}</div>
                {links.map((l,i)=>(canSee(ids[i])||ids[i]==="answer-keys")&&<a key={l} href={ids[i]==="home"?"/":TAB_PATHS[ids[i]]||"/"+ids[i]} onClick={TAB_PATHS[ids[i]]||ids[i]==="home"?inApp(()=>setPage(ids[i])):undefined} style={{display:"block",color:"#cbd5e1",fontSize:13,padding:"7px 0",lineHeight:"18px"}}>{l}</a>)}
              </div>
            ))}
            <div style={{minWidth:110}}>
              <div style={{color:C.gold,fontWeight:800,fontSize:10,marginBottom:8,letterSpacing:"0.06em"}}>{L3({en:"ABOUT",hi:"हमारे बारे में",te:"మా గురించి"},lang)}</div>
              {[["/about","About Us"],["/contact","Contact Us"],["/privacy","Privacy Policy"],["/disclaimer","Disclaimer"],["/terms","Terms of Use"],["/sitemap.xml","Sitemap"]].map(([h,l])=><a key={h} href={h} style={{display:"block",color:"#cbd5e1",fontSize:13,padding:"7px 0",lineHeight:"18px"}}>{l}</a>)}
            </div>
            {PREVIEW&&<div style={{minWidth:140}}>
              <div style={{color:C.gold,fontWeight:800,fontSize:10,marginBottom:8,letterSpacing:"0.06em"}}>JOIN US FREE</div>
              {[["📱 WhatsApp Channel","#25D366"],["✈️ Telegram Channel","#2CA5E0"],["▶️ YouTube","#ff0000"],["📘 Facebook","#1877f2"]].map(([l,bg])=>(
                <button key={l} style={{display:"block",background:bg,color:"#fff",border:"none",borderRadius:5,padding:"4px 10px",fontSize:11,fontWeight:700,cursor:"pointer",marginBottom:5}}>{l}</button>
              ))}
            </div>}
          </div>
          <div style={{borderTop:"1px solid rgba(255,255,255,0.08)",paddingTop:12,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:6}}>
            <div style={{fontSize:11,color:"#94a3b8"}}>© {new Date().getFullYear()} JobGuruWorld.com</div>
            <a href="/latest" style={{fontSize:12,color:"#cbd5e1"}}>{L3({en:"Latest jobs list",hi:"नई नौकरियों की सूची",te:"తాజా ప్రకటనలు"},lang)}</a>
          </div>
        </div>
      </footer>

      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
}
