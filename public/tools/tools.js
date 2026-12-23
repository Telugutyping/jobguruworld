/* Shared bits of the free tools pages: the language buttons (same saved choice as the main site, "jgw_lang")
   and filling every [data-i] element from the page's word list. Everything runs in the visitor's browser. */
(function(){
  var COMMON={
    en:{home:"Home",jobs:"Jobs",results:"Results",admit:"Admit Cards",tools:"Free Tools",resizer:"Photo & Signature Resizer",age:"Age Calculator",
        about:"About",contact:"Contact",privacy:"Privacy Policy",disclaimer:"Disclaimer",copy:"© 2026 JobGuruWorld.com · Free tools for job applicants. Always check the official notification before you apply."},
    te:{home:"హోమ్",jobs:"ఉద్యోగాలు",results:"ఫలితాలు",admit:"హాల్ టికెట్లు",tools:"ఉచిత టూల్స్",resizer:"ఫోటో & సంతకం రీసైజర్",age:"వయసు కాలిక్యులేటర్",
        about:"మా గురించి",contact:"సంప్రదించండి",privacy:"గోప్యతా విధానం",disclaimer:"నిరాకరణ",copy:"© 2026 JobGuruWorld.com · ఉద్యోగార్థులకు ఉచిత టూల్స్. దరఖాస్తు చేసే ముందు అధికారిక నోటిఫికేషన్ తప్పక చూడండి."},
    hi:{home:"होम",jobs:"नौकरियाँ",results:"रिज़ल्ट",admit:"एडमिट कार्ड",tools:"फ़्री टूल्स",resizer:"फ़ोटो और सिग्नेचर रीसाइज़र",age:"आयु कैलकुलेटर",
        about:"हमारे बारे में",contact:"संपर्क",privacy:"प्राइवेसी पॉलिसी",disclaimer:"अस्वीकरण",copy:"© 2026 JobGuruWorld.com · नौकरी के आवेदकों के लिए फ़्री टूल्स। आवेदन से पहले आधिकारिक नोटिफ़िकेशन ज़रूर देखें।"}
  };
  var lang="en";
  try{var s=localStorage.getItem("jgw_lang");if(s==="te"||s==="hi")lang=s;}catch(e){}
  var words={},hook=null;
  function t(k){return (words[lang]&&words[lang][k])||(COMMON[lang]&&COMMON[lang][k])||(words.en&&words.en[k])||COMMON.en[k]||k;}
  function paint(){
    document.documentElement.lang=lang;
    document.querySelectorAll("[data-i]").forEach(function(el){el.textContent=t(el.getAttribute("data-i"));});
    document.querySelectorAll("[data-ih]").forEach(function(el){el.innerHTML=t(el.getAttribute("data-ih"));});
    document.querySelectorAll("[data-ip]").forEach(function(el){el.placeholder=t(el.getAttribute("data-ip"));});
    document.querySelectorAll(".lg button").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-l")===lang?"true":"false");});
    if(hook)hook(lang);
  }
  window.JGT={
    t:t,
    lang:function(){return lang;},
    init:function(w,onChange){words=w||{};hook=onChange||null;
      document.querySelectorAll(".lg button").forEach(function(b){b.addEventListener("click",function(){lang=b.getAttribute("data-l");try{localStorage.setItem("jgw_lang",lang);}catch(e){}paint();});});
      paint();}
  };
})();
/* the photo resizer's picture: the file size on the phone counts down from 4.8 MB to 42 KB with the 7 s animation */
(function(){
  var el=document.getElementById("kb");if(!el)return;
  if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){el.textContent="42 KB";return;}
  var t0=performance.now();
  (function tick(now){var p=((now-t0)%7000)/7000,v;
    if(p<0.38)v=4.8*1024;else if(p<0.62){var k=(p-0.38)/0.24;k=k*k*(3-2*k);v=4.8*1024*Math.pow(42/(4.8*1024),k);}else v=42;
    el.textContent=v>=1024?(v/1024).toFixed(1)+" MB":Math.round(v)+" KB";requestAnimationFrame(tick);})(t0);
})();
