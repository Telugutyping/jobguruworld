// Pages that Google, WhatsApp and readers can open directly, as complete HTML:
//   /job/62  /te/job/62  /hi/job/62   one article (English, Telugu, Hindi)
//   /latest                           list of everything open now
//   /sitemap.xml                      address list for search engines
// The same article is shown to people and to search engines. Nothing is written to the database here.
import { PAGES, FOOT } from './pages.js';
import { EXAMS, examBody } from './exams.js';
import { postJobPage, approvePage, privateList } from './company.js';
const SITE = 'https://www.jobguruworld.com';
const LANGS = ['en', 'te', 'hi'];
const KIND = {
  job: { name: 'Jobs', te: 'ఉద్యోగాలు' },
  admit: { name: 'Hall Tickets', te: 'హాల్ టికెట్లు' },
  result: { name: 'Results', te: 'ఫలితాలు' },
  admission: { name: 'Admissions', te: 'ప్రవేశాలు' },
  news: { name: 'Job News', te: 'ఉద్యోగ వార్తలు' },
  scholarship: { name: 'Scholarships', te: 'స్కాలర్‌షిప్‌లు' },
  guide: { name: 'How to Become', te: 'ఎలా అవ్వాలి?' },
};

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
// Readable addresses: /job/151-ircon-graduate-and-technician-apprentice-recruitment-2026 (the number still decides the page;
// the words only help readers and Google). App.jsx has the same slugOf, keep both alike.
export const slugOf = t => String(t || '').toLowerCase().normalize('NFKD').replace(/[^\x00-\x7f]/g, '').replace(/&/g, ' and ')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').split('-').filter(Boolean).slice(0, 9).join('-').slice(0, 70).replace(/-+$/, '');
// A fixed short address for a big post, so its address stays the same when its title is changed (28 Dec 2026, Google fixes).
// App.jsx has the same JOB_SLUG, keep both alike. Older addresses of the post move here by themselves (301).
export const JOB_SLUG = { 242: 'rrb-group-d-notification-2026' };
const tail = r => { const s = (r && JOB_SLUG[r.id]) || slugOf(r && r.title_en); return s ? '-' + s : ''; };
// Guides live at /guide/<words> (fix report, Dec 23): a guide is not a job. App.jsx has the same GUIDE_SLUG, keep both alike.
export const GUIDE_SLUG = { 203: 'how-to-become-ias-officer' };
const GUIDE_ID = Object.fromEntries(Object.entries(GUIDE_SLUG).map(([k, v]) => [v, k]));
const pathOf = (r, l) => (l === 'en' ? '' : '/' + l) + (GUIDE_SLUG[r.id] ? '/guide/' + GUIDE_SLUG[r.id] : '/job/' + r.id + tail(r));
const titleOf = (r, l) => (l === 'te' && r.title_te) || (l === 'hi' && r.details_json?.title_hi) || r.title_en || 'JobGuruWorld';

// "23 Dec 2026" or "2026-12-23" -> "2026-12-23"
export function iso(d) {
  const s = String(d || '').trim();
  if (/^\d{4}-\d\d-\d\d$/.test(s)) return s;
  const m = s.match(/^(\d{1,2}) ([A-Za-z]{3})[a-z]* (\d{4})$/);
  if (!m) return '';
  const n = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(m[2].toLowerCase()) + 1;
  return n ? `${m[3]}-${String(n).padStart(2, '0')}-${m[1].padStart(2, '0')}` : '';
}
const over = d => { const i = iso(d); return !!i && Date.parse(i + 'T23:59:59+05:30') < Date.now(); };
// same rule as the site: closed after the last date, hall tickets also after the exam day
// A post marked hide_from_lists keeps its page but is left out of /latest and the sitemap
// A job with no last date has no open form (only approved posts or an advance notice): never listed as an open job (owner, 25 Dec 2026).
const notOpenYet = r => r.category === 'job' && !/^private/i.test(r.sub_category || '') && !String(r.last_date || '').trim();
const shown = r => r.hide !== 'true' && !notOpenYet(r);
// a post whose notice gives a closing time (close_at, India time) closes at that time, not at midnight
const shut = r => { const c = Date.parse(r.close_at ?? r.details_json?.close_at ?? ''); return isNaN(c) ? over(r.last_date) : c < Date.now(); };
export const isClosed = r => shut(r) || (r.category === 'admit' && over(r.exam_date ?? r.details_json?.exam_date));

async function rows(query) {
  const url = process.env.REACT_APP_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = process.env.REACT_APP_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error('missing settings');
  const r = await fetch(`${url}/rest/v1/updates?${query}`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
  if (!r.ok) throw new Error('database ' + r.status);
  return r.json();
}
// the list of posts is the same for every page: kept for a minute, so a page does not wait for it again (Google visits more pages when they answer fast)
let listAt = 0, listRun = null;
const allRows = () => { if (!listRun || Date.now() - listAt > 60000) { listAt = Date.now(); listRun = rows(LIST).catch(e => { listRun = null; throw e; }); } return listRun; };
// the app's list columns (src/App.jsx LIST_COLS): keep both the same
const APP_LIST_COLS = 'id,category,sub_category,title_en,title_te,organization,qualification,vacancies,salary,last_date,is_hot,apply_url,created_at,title_hi:list_json->>title_hi,result_date:list_json->>result_date,notification_pdf:list_json->>notification_pdf,exam_date:list_json->>exam_date,notice_date:list_json->>notice_date,article_url:list_json->>article_url,share_text:list_json->>share_text,download_pdf:list_json->>download_pdf,state:list_json->>state,place:list_json->>place,jloc:list_json->job_schema->>locality,jreg:list_json->job_schema->>region,hide:list_json->>hide_from_lists,close_at:list_json->>close_at,card_pay:list_json->>card_pay,card_qual:list_json->>card_qual,card_title:list_json->>card_title,banner_img:list_json->>banner_img';
const LIST = 'select=id,category,sub_category,title_en,title_te,organization,qualification,salary,last_date,vacancies,is_hot,created_at,state:list_json->>state,place:list_json->>place,jloc:list_json->job_schema->>locality,jreg:list_json->job_schema->>region,title_hi:list_json->>title_hi,exam_date:list_json->>exam_date,notice_date:list_json->>notice_date,article_url:list_json->>article_url,hide:list_json->>hide_from_lists,close_at:list_json->>close_at,exp:list_json->>experience,jtype:list_json->>job_type,mode:list_json->>work_mode,skills:list_json->>skills,ai:list_json->>ai_tools&order=created_at.desc&limit=1000';

const textOf = html => html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
// shorten at the last full sentence that fits; if none fits well, at a word, with …
const cut = (s, n) => { if (s.length <= n) return s; const h = s.slice(0, n), e = Math.max(h.lastIndexOf('. '), h.lastIndexOf('। '), h.endsWith('.') ? n - 1 : -1); return e >= n * 0.4 ? h.slice(0, e + 1) : h.replace(/\s+\S*$/, '') + '…'; };

const LOGO = '<a class="home" href="/" aria-label="JobGuru World home"><i>JG</i><span>Job<b>Guru</b><small>WORLD.COM</small></span></a>';
const MENU = '<span class="jgl"><a href="/">Home</a><a href="/jobs">Jobs</a><a href="/jobs-by-state">State Jobs</a><a href="/results">Results</a><a href="/admit-cards">Hall Tickets</a><a href="/admissions">Admissions</a><a href="/how-to-prepare">How to Become</a><a href="/job-news">Job News</a><a href="/exam-calendar">Exam Calendar</a><a href="/private-jobs">Private Jobs</a><a class="tl" href="/photo-resizer">Photo Resizer</a><a class="tl" href="/age-calculator">Age Calculator</a></span>';
// the page's drag bar is thick, with big up and down arrows (owner, 25 Dec 2026); the same rule is in App.jsx and tools.css
// phones: the same four buttons in the same order as on the front page: More, Telangana, Andhra Pradesh, Telegram (owner, 27 Dec 2026)
const FOUR = l => `<div class="jg4"><details><summary data-more>☰ ${{ te: 'మరిన్ని', hi: 'और' }[l] || 'More'}</summary><div class="jg4p">${MENU}</div></details><a class="g" href="/telangana-govt-jobs">తెలంగాణ</a><a class="g" href="/andhra-pradesh-govt-jobs">ఆంధ్రప్రదేశ్</a><a class="t" href="https://t.me/jobguruworld" target="_blank" rel="noopener">Telegram</a></div><script>(function(){var l;try{l=localStorage.getItem("jgw_lang")}catch(e){}var m={te:"మరిన్ని",hi:"और",en:"More"}[l],s=document.querySelector("[data-more]");if(m&&s)s.textContent="☰ "+m})()</script>`;
const FOUR_CSS = `.jg4{display:none}@media(max-width:720px){.jgbar.jgbar{border-bottom:0}.jg4{display:flex;gap:4px;position:relative;background:#07162c;padding:6px 10px;border-bottom:3px solid #f59e0b;font-family:system-ui,"Noto Sans Telugu","Noto Sans Devanagari",sans-serif}.jg4>*{flex:1 1 auto;min-height:38px}.jg4>a,.jg4 summary{display:flex;align-items:center;justify-content:center;min-height:38px;border-radius:999px;white-space:nowrap;font-size:clamp(11px,3.5vw,16px);font-weight:900;padding:0 5px;line-height:1.3;text-decoration:none;cursor:pointer;list-style:none;box-sizing:border-box}.jg4 summary::-webkit-details-marker{display:none}.jg4 summary{background:#2b384b;color:#fff;font-weight:800}.jg4 a.g{background:#f59e0b;color:#1e1b4b;font-size:clamp(12.5px,4.1vw,19px);flex-grow:3}.jg4 a.t{background:#1577ab;color:#fff;font-weight:800;font-size:clamp(10.5px,3vw,13.5px);flex-grow:0;padding:0 7px}.jg4p{position:absolute;left:0;right:0;top:100%;z-index:50;background:#fff;padding:10px;box-shadow:0 8px 18px rgba(0,0,0,.2)}.jg4p .jgl{display:grid;grid-template-columns:1fr 1fr;gap:6px}.jg4p a{display:flex;align-items:center;justify-content:center;min-height:42px;background:#eef2f8;border-radius:7px;color:#0a1f3d;font-size:15px;font-weight:700;text-decoration:none}}`;
const BAR_CSS = `<style>${FOUR_CSS}@media(hover:hover) and (pointer:fine){html::-webkit-scrollbar,body::-webkit-scrollbar{width:22px}html::-webkit-scrollbar-track,body::-webkit-scrollbar-track{background:#dbe4f0}html::-webkit-scrollbar-thumb,body::-webkit-scrollbar-thumb{background:#123a7a;border:3px solid #dbe4f0;border-radius:11px;min-height:70px}html::-webkit-scrollbar-thumb:hover,body::-webkit-scrollbar-thumb:hover{background:#f59e0b}html::-webkit-scrollbar-button:single-button,body::-webkit-scrollbar-button:single-button{display:block;height:28px;background-color:#123a7a;background-repeat:no-repeat;background-position:center;background-size:16px}html::-webkit-scrollbar-button:single-button:hover,body::-webkit-scrollbar-button:single-button:hover{background-color:#f59e0b}html::-webkit-scrollbar-button:single-button:vertical:decrement,body::-webkit-scrollbar-button:single-button:vertical:decrement{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M10 5l7 9H3z' fill='%23fff'/%3E%3C/svg%3E")}html::-webkit-scrollbar-button:single-button:vertical:increment,body::-webkit-scrollbar-button:single-button:vertical:increment{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M10 15L3 6h14z' fill='%23fff'/%3E%3C/svg%3E")}}.jgbar{background:#0a1f3d;color:#fff;font:600 16px/1.4 system-ui,"Noto Sans Telugu","Noto Sans Devanagari",sans-serif;padding:8px 16px;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;border-bottom:3px solid #f59e0b}.jgbar a{color:#fff;text-decoration:none;padding:8px 9px;border-radius:7px;white-space:nowrap}.jgbar a:hover{background:#1b3358}.jgbar .jgl{display:flex;gap:2px;align-items:center;overflow-x:auto;flex:1 1 0;min-width:0;scrollbar-width:none}.jgbar .jgl::-webkit-scrollbar{display:none}.jgbar a.tl{border:1px solid #f59e0b;border-radius:999px;color:#fde68a;padding:6px 12px;margin-left:5px}.jgbar a.home{display:flex;align-items:center;gap:9px;padding:0;margin-right:auto}.jgbar a.home:hover{background:none}.jgbar .home i{width:38px;height:38px;border-radius:9px;background:#f59e0b;color:#0a1f3d;font:900 16px/38px system-ui,sans-serif;text-align:center}.jgbar .home span{font-weight:900;font-size:19px;line-height:1.05}.jgbar .home b{color:#f59e0b}.jgbar .home small{display:block;font-size:10px;font-weight:600;letter-spacing:.08em;color:#93c5fd;margin-top:2px}@media(max-width:1000px){.jgbar .jgl{order:9;flex:1 0 100%}}@media(min-width:721px){.jgbar .jgl{order:9;flex:1 0 100%;flex-wrap:wrap;overflow:visible}}.jgbar a.wa{background:#1f7a45;border-radius:6px;padding:6px 12px}.jgbar a:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}.jgupd{max-width:720px;margin:10px auto 0;padding:0 16px;font:700 13px/1.4 system-ui,sans-serif;color:#475569}.jgcl{display:inline-block;background:#c62828;color:#fff;font-weight:900;letter-spacing:.5px;padding:2px 10px;border-radius:5px;margin-right:6px}.jgclosed{max-width:720px;margin:12px auto 0;background:#fdecea;border:2px solid #c62828;border-radius:8px;padding:10px 14px;color:#8e1c1c;font:700 15px/1.5 system-ui,"Noto Sans Telugu","Noto Sans Devanagari",sans-serif}.jgclosed a{color:#0b57d0}.jgend{max-width:720px;margin:0 auto;padding:8px 20px 32px;font:600 16px/1.7 system-ui,"Noto Sans Telugu",sans-serif}</style>`;
// Back button under the top bar: goes to the page before on this site, else to the front page
const BACKL = { en: '← Back', hi: '← वापस', te: '← వెనక్కి' };
const BACK_CSS = `<style>.org .crest.crest{color:#fff}.links a.primary.primary{background:#1c7a3d;border-color:#1c7a3d;color:#fff}.links a.primary.primary small{color:#fff}@media(min-width:900px){.jgback>a{display:none}}.jgback{max-width:760px;margin:0 auto;padding:12px 16px 0;display:flex;flex-wrap:wrap;gap:8px;align-items:center}.jginst{min-height:40px;padding:6px 14px;background:#16a34a;color:#fff;border:0;border-radius:8px;font:800 15px/1.2 system-ui,"Noto Sans Telugu","Noto Sans Devanagari",sans-serif;cursor:pointer}.jgback a{display:inline-flex;align-items:center;min-height:40px;padding:6px 16px;background:#14336e;color:#fff;border-radius:8px;font:800 15px/1.2 system-ui,"Noto Sans Telugu","Noto Sans Devanagari",sans-serif;text-decoration:none}.jgback a:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}</style>`;
const BACK_JS = `<script>(function(){var a=document.querySelector(".jgback a");if(!a)return;if(a.hasAttribute("data-auto")){try{var l=localStorage.getItem("jgw_lang");var m=${JSON.stringify(BACKL)};if(m[l])a.textContent=m[l];}catch(e){}}a.addEventListener("click",function(e){var same=false;try{same=!!document.referrer&&new URL(document.referrer).host===location.host;}catch(t){}if(same&&history.length>1){e.preventDefault();history.back();}});})();</script>`;
const INSTL = {"en": "⤓ Install app", "hi": "⤓ ऐप इंस्टॉल करें", "te": "⤓ యాప్ ఇన్‌స్టాల్ చేయండి"};
const backBar = l => `<div class="jgback"><a href="/"${l ? '' : ' data-auto'}>${BACKL[l] || BACKL.en}</a><button type="button" class="jginst" hidden>${INSTL[l] || INSTL.en}</button></div>`;
// owner, 30 Dec 2026: a big RRB Group D box on every page (not on post 242 itself, not on the front page with its own banner), until applications close. App.jsx RrbGroupDBox is the same box.
const RRB_CLOSE = Date.parse('2027-02-03T23:59:00+05:30');
const RRB_T = {
  en: ['🔥 NEW', 'Railway jobs', '35,600 Railway Jobs for 10th Pass', 'Apply online: 5 January to 3 February 2027', 'See full details', '/job/242-rrb-group-d-notification-2026'],
  te: ['🔥 కొత్త', 'రైల్వే ఉద్యోగాలు', '10వ తరగతితో రైల్వేలో 35,600 ఉద్యోగాలు', 'ఆన్‌లైన్ దరఖాస్తు: 5 జనవరి నుంచి 3 ఫిబ్రవరి 2027', 'పూర్తి వివరాలు చూడండి', '/te/job/242-rrb-group-d-notification-2026'],
  hi: ['🔥 नई', 'रेलवे नौकरियाँ', '10वीं पास के लिए रेलवे में 35,600 पद', 'ऑनलाइन आवेदन: 5 जनवरी से 3 फरवरी 2027', 'पूरी जानकारी देखें', '/hi/job/242-rrb-group-d-notification-2026'],
};
const RRB_CSS = `<style>.jgrrb{display:block;max-width:728px;margin:12px auto 0;box-sizing:border-box;border-radius:14px;background:linear-gradient(135deg,#b71c1c 0%,#e65100 100%);color:#fff!important;text-decoration:none!important;padding:14px 16px 16px;box-shadow:0 6px 18px rgba(183,28,28,.35);border:3px solid #ffca28;font-family:system-ui,"Noto Sans Telugu","Noto Sans Devanagari",sans-serif}@media(max-width:760px){.jgrrb{margin:12px 16px 0}}.jgrrb .t{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.jgrrb .n{background:#ffca28;color:#7f1d1d;font-weight:900;font-size:13px;padding:3px 10px;border-radius:999px;letter-spacing:.04em;animation:jgrrbglow 1.6s ease-in-out infinite}@keyframes jgrrbglow{0%,100%{box-shadow:0 0 0 0 rgba(255,202,40,.9);transform:scale(1)}50%{box-shadow:0 0 0 8px rgba(255,202,40,0);transform:scale(1.06)}}@media (prefers-reduced-motion:reduce){.jgrrb .n{animation:none}}.jgrrb .k{font-size:13px;font-weight:800;color:#fff!important}.jgrrb .b{display:block;color:#fff!important;font-size:clamp(24px,6.5vw,34px);font-weight:900;line-height:1.12;margin:8px 0 4px;text-shadow:0 2px 6px rgba(0,0,0,.3)}.jgrrb .m{display:block;color:#fff!important;font-size:clamp(17px,4.6vw,22px);font-weight:900;line-height:1.3}.jgrrb .d{display:block;color:#fff!important;font-size:14.5px;font-weight:700;margin:4px 0 12px}.jgrrb .c{display:inline-block;background:#fff;color:#b71c1c;font-weight:900;font-size:16px;padding:10px 18px;border-radius:999px}</style>`;
// l = '' on pages without a language of their own: the visitor's saved language is used
export function rrbBox(l, id) {
  if (id === 242 || Date.now() > RRB_CLOSE) return '';
  const auto = !RRB_T[l], x = RRB_T[l] || RRB_T.en;
  const sw = auto ? `<script>(function(){try{var l=localStorage.getItem("jgw_lang"),T=${JSON.stringify(RRB_T)}[l],a=document.querySelector(".jgrrb");if(!T||!a||l==="en")return;a.href=T[5];a.querySelector(".n").textContent=T[0];a.querySelector(".k").textContent=T[1];a.querySelector(".m").textContent=T[2];a.querySelector(".d").textContent=T[3];a.querySelector(".c").textContent=T[4]+" →";}catch(e){}})();</script>` : '';
  return `${RRB_CSS}<a class="jgrrb" href="${x[5]}" aria-label="RRB Group D 2026"><span class="t"><span class="n">${x[0]}</span><span class="k">${x[1]}</span></span><span class="b">🚆 RRB Group D 2026</span><span class="m">${x[2]}</span><span class="d">${x[3]}</span><span class="c">${x[4]} →</span></a>${sw}`;
}
// Install app button on server pages: shown unless already inside the installed app; uses the browser's prompt, else short steps
// owner, 25 Dec 2026: the install button stays hidden until the app is on the Play Store (remove 'return;' below to show it)
const INST_JS = `<script>(function(){return;var b=document.querySelector('.jginst');if(!b)return;var st=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone;if(st)return;b.hidden=false;var l=document.documentElement.lang||'en';try{l=localStorage.getItem('jgw_lang')||l;}catch(e){}var A={"en": "Tap the ⋮ menu at the top right of your browser, then \\"Install app\\" or \\"Add to Home screen\\".", "hi": "ब्राउज़र में ऊपर दाईं ओर ⋮ मेनू दबाएँ, फिर \\"Install app\\" या \\"Add to Home screen\\" चुनें।", "te": "బ్రౌజర్‌లో పైన కుడివైపు ⋮ మెనూ నొక్కి, \\"Install app\\" లేదా \\"Add to Home screen\\" ఎంచుకోండి."},I={"en": "On iPhone: tap Share, then \\"Add to Home Screen\\".", "hi": "iPhone पर: Share दबाएँ, फिर \\"Add to Home Screen\\" चुनें।", "te": "iPhoneలో: Share నొక్కి, \\"Add to Home Screen\\" ఎంచుకోండి."};b.addEventListener('click',function(){var e=window.__jgInstall;if(e){e.prompt();window.__jgInstall=null;return;}var ios=/iphone|ipad|ipod/i.test(navigator.userAgent);var m=ios?I:A;alert(m[l]||m.en);});})();</script>`;

// The WhatsApp message and preview text for a job (her format, Dec 24). App.jsx waShareText builds the same message, keep both alike.
const waStrip = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
// qualification at most 50 characters, cut at a whole word with no "…"; pay without notes in brackets (her rules, Dec 24)
const waCut = (v, n) => { let x = waStrip(v); if (x.length <= n) return x; x = x.slice(0, n + 1); x = x.slice(0, Math.max(x.lastIndexOf(' '), 1));
  if ((x.match(/\(/g) || []).length > (x.match(/\)/g) || []).length) x = x.slice(0, x.lastIndexOf('('));
  return x.replace(/(\s+(and|or|for|of|in|with|to))+\s*$/i, '').replace(/[\s,;:/(\-–&]+$/, '').trim(); };
const waNoNotes = v => waStrip(v).replace(/\s*\(([^)]*)\)/g, (t, inner) => /\d{3,}|\d,\d/.test(inner) ? t : '').replace(/[,;]\s*(depend|as per|based on|varies)[\s\S]*$/i, '').trim();
const waEnFacts = html => { const part = (String(html || '').match(/<article[^>]*id="en"[\s\S]*?<\/article>/) || [])[0] || ''; let qual = '';
  for (const m of part.matchAll(/<small>([\s\S]*?)<\/small>\s*<span>([\s\S]*?)<\/span>/g)) { if (/qualif|eligib/i.test(waStrip(m[1]))) { qual = waStrip(m[2]); break; } }
  return { qual, pay: waStrip((part.match(/<div class="pay"[\s\S]*?<strong>([\s\S]*?)<\/strong>/) || [])[1]) }; };
const waPay = p => { let x = waNoNotes(p).replace(/₹\s*/g, 'Rs. ').replace(/\binr\s*/gi, 'Rs. ').trim(); if (!x || /as per notif|not specified|see notice|not given|decided by|not mentioned|as per (?:rules|extant|norms|govt|government)|^contract basis$|^backlog vacancies$|नियमों के अनुसार/i.test(x)) return '';
  if (!/\d{3,}|\d,\d|\brs\.?\s*\d|lakh|lac\b/i.test(x)) return waCut(x, 60); // "Level 1 and 2" is not an amount
  if (!/^(up\s*to\s+)?(rs\.?\s*)?\d/i.test(x)) return waCut(x, 60); // "Level 7 (44900-142400)" stays as written
  const up = /^up\s*to\s+/i.test(x); x = x.replace(/^up\s*to\s+/i, '').replace(/^rs\.?\s*/i, '').replace(/\s+to\s+(?=(rs\.?\s*)?\d)/gi, ' - ');
  return (up ? 'Up to ' : '') + 'Rs. ' + waCut(x, 60); };
const factsOf = (r, html) => {
  const d = r.details_json || {}, facts = !['result', 'admit', 'guide'].includes(r.category), en = facts ? waEnFacts(html) : {};
  return { qual: facts ? waCut(d.card_qual || en.qual || r.qualification, 50) : '', pay: r.category === 'job' ? waPay(d.card_pay || en.pay || r.salary) : '', last: facts ? String(r.last_date || '').trim() : '' };
};
export function waText(r, l, url, html) {
  // title in English like the labels (her sample, Dec 24); the link opens the page in the reader's language
  const f = factsOf(r, html), title = r.title_en || titleOf(r, l), n = parseInt(String(r.vacancies || '').replace(/,/g, ''), 10);
  const posts = !['result', 'admit', 'guide'].includes(r.category) && n > 0 && !new RegExp(`\\b${n}\\b`).test(title.replace(/,/g, '')) ? ` - ${n} Posts` : '';
  const mid = [f.qual && `🔹 Qualification: ${f.qual}`, f.pay && `🔹 Salary: ${f.pay}`, f.last && `⏰ Last Date: ${f.last}`].filter(Boolean);
  return [`📢 ${title}${posts}`, ...(mid.length ? ['', ...mid] : []), '', 'Full Details:', '', url, '', 'Share to friends 🙏'].join('\n');
}
const ogDesc = (r, html) => { const f = factsOf(r, html); return [f.qual && `Qualification: ${f.qual}`, f.pay && `Salary: ${f.pay}`, f.last && `Last Date: ${f.last}`].filter(Boolean).join(' | '); };
// Phones open their own share sheet with the same message; computers (or no share sheet) use the WhatsApp link
const WA_JS = `<script>(function(){var a=document.querySelector(".jgbar a.wa");if(!a||!navigator.share)return;var m=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform||""));if(!m)return;a.addEventListener("click",function(e){e.preventDefault();navigator.share({text:a.getAttribute("data-text")}).catch(function(x){if(!x||x.name!=="AbortError")location.href=a.href;});});})();</script>`;

const CLOSED = { en: 'This job is closed. Applications closed on {d}.', hi: 'यह भर्ती बंद हो चुकी है। आवेदन की अंतिम तिथि {d} थी।', te: 'ఈ ఉద్యోగ దరఖాస్తులు ముగిశాయి. చివరి తేదీ {d}.' };
const LATEST = { en: 'See the latest jobs', hi: 'नई नौकरियाँ देखें', te: 'తాజా ఉద్యోగాలు చూడండి' };
export function jobPage(r, html, l) {
  const d = r.details_json || {};
  const title = titleOf(r, l), url = SITE + pathOf(r, l), closed = isClosed(r);
  const langs = r.category === 'guide' && d.article_url ? ['te'] : LANGS.filter(x => html.includes(`id="${x}"`));
  const part = (html.match(new RegExp(`<article[^>]*id="${l}"[\\s\\S]*?</article>`)) || [])[0] || html;
  const intro = (part.match(/<div class="intro[^>]*>([\s\S]*?)<\/div>/) || [])[1] || '';
  // what people look for first, under the title in Google: last date and pay (English pages of open jobs)
  const pay = String(r.salary || '').trim(), facts = r.category === 'job' && l === 'en' && !closed ? (iso(r.last_date) ? `Last date: ${r.last_date}. ` : '') + (/\d/.test(pay) && pay.length <= 45 ? `Salary: ${pay}. ` : '') : '';
  const desc = cut(facts + textOf(intro || part.replace(/^[\s\S]*?<\/h1>/, '')), 155);
  // a hand-written Google title and description for a page (details_json.seo[lang]), checked against the notice;
  // a closed post uses its closed wording, so the link never says "apply" after the last date
  const seo = d.seo?.[l] || {};
  const gTitle = (closed && seo.closed_title) || (!closed && seo.title) || '';
  const gDesc = (closed && seo.closed_desc) || (!closed && seo.desc) || desc;
  const alt = langs.length > 1 ? langs.map(x => `<link rel="alternate" hreflang="${x}" href="${SITE}${pathOf(r, x)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${SITE}${pathOf(r, 'en')}">` : '';
  const data = [{
    '@context': 'https://schema.org', '@type': 'Article', headline: cut(title, 110), description: desc, inLanguage: langs.length > 1 ? l : 'te',
    datePublished: r.created_at, dateModified: d.updated_at || r.created_at, mainEntityOfPage: url, publisher: { '@type': 'Organization', name: 'JobGuruWorld', url: SITE + '/' },
  }, {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: (KIND[r.category] || KIND.job).name, item: `${SITE}/latest#${r.category}` },
      { '@type': 'ListItem', position: 3, name: cut(title, 110) }],
  }];
  const job = jobPosting(r, part, closed);
  if (job) data.push(job);

  const draft = !KIND[r.category];
  // the site's name is added only to a short title: a long one was cut off in Google, which already shows the site's name above it (25 Dec 2026)
  const ogTitle = /jobguruworld/i.test(gTitle || title) ? (gTitle || title) : `${gTitle || title} - JobGuruWorld`;
  const ogD = (r.category === 'job' && ogDesc(r, html)) || gDesc;
  const head = `${draft ? '<meta name="robots" content="noindex,nofollow">' : ''}<title>${esc(gTitle || (title.length <= 45 ? title + ' | JobGuruWorld' : title))}</title>
<meta name="description" content="${esc(gDesc)}"><link rel="canonical" href="${langs.includes(l) ? url : SITE + pathOf(r, langs[0] || 'en')}">${alt}
<meta property="og:type" content="article"><meta property="og:site_name" content="JobGuruWorld"><meta property="og:title" content="${esc(ogTitle)}"><meta property="og:description" content="${esc(ogD)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/og-logo-200.jpg"><meta property="og:image:width" content="200"><meta property="og:image:height" content="200"><meta name="twitter:card" content="summary"><link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="48x48" href="/icon-48.png"><link rel="icon" type="image/png" sizes="96x96" href="/icon-96.png"><link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest">
${data.map(ld).join('\n')}
${heroPreload(html, l)}${BAR_CSS}${BACK_CSS}
<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};</script><script defer src="/_vercel/insights/script.js"></script>
${CLARITY}</head>`;
  const msg = waText(r, l, url, html), share = `https://wa.me/?text=${encodeURIComponent(msg)}`;
  const bar = `<nav class="jgbar" aria-label="Site">${LOGO}${MENU}<a href="/?job=${r.id}&copy=1">Copy / PDF</a></nav>` + FOUR(l) + backBar(LANGS.includes(l) ? l : 'en') + BACK_JS + INST_JS + rrbBox(LANGS.includes(l) ? l : 'en', Number(r.id))
    // owner, 25 Dec 2026: every post shows when it was checked against its official notice (the robot's last check runs before posting)
    // owner, 29 Dec 2026: not on a post written from a news report, where the official notice itself was not read (details_json.from_news)
    + (r.details_json?.company_listing ? `<p class="jgupd">${l === 'te' ? 'ఈ ఉద్యోగాన్ని కంపెనీ లేదా కార్యాలయం పంపింది. ఉద్యోగం కోసం ఎవరికీ డబ్బు చెల్లించకండి.' : l === 'hi' ? 'यह नौकरी कंपनी या कार्यालय ने भेजी है। नौकरी के लिए किसी को पैसे न दें।' : 'Listed by the company or office. Do not pay anyone for a job.'}</p>` : r.category !== 'guide' && r.created_at && !r.details_json?.from_news ? (dt => `<p class="jgupd">${l === 'te' ? 'అధికారిక నోటిఫికేషన్‌తో సరిచూసిన తేదీ' : l === 'hi' ? 'आधिकारिक अधिसूचना से जाँचा गया' : 'Checked against the official notice on'}${l === 'en' ? '' : ':'} ${esc(dt)}</p>`)(new Date(r.created_at).toLocaleDateString(l === 'te' ? 'te-IN' : l === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' })) : '')
    + (r.category === 'guide' && r.details_json?.last_updated ? `<p class="jgupd">${l === 'te' ? 'చివరిసారి నవీకరించబడింది' : l === 'hi' ? 'अंतिम अपडेट' : 'Last updated'}: ${esc(r.details_json.last_updated)}</p>` : '')
    + (closed && r.category !== 'guide' ? `<div class="jgclosed" role="alert"><b class="jgcl">${l === 'te' ? 'ముగిసింది' : l === 'hi' ? 'बंद' : 'CLOSED'}</b> ${esc(CLOSED[l] || CLOSED.en).replace('{d}', esc(r.last_date || r.details_json?.exam_date || ''))} <a href="/latest">${esc(LATEST[l] || LATEST.en)}</a></div>` : '');
  let out = html.replace(/<title>[\s\S]*?<\/title>/i, '').replace(/<\/head>/i, () => head).replace(/<body([^>]*)>/i, (m) => m + '\n' + bar);
  // Results and hall tickets show only the title, the date and the official link (her ask, Dec 23); the stored write-up is kept in the data
  const link = /^https?:\/\//i.test(r.apply_url || '') && (r.category === 'result' || r.category === 'admit') ? r.apply_url : '';
  if (link) {
    const res = r.category === 'result', dt = res ? d.result_date : d.exam_date;
    const T = { en: r.title_en, hi: d.title_hi || r.title_en, te: r.title_te || r.title_en };
    // owner, 2 Jan 2027: answer key pages say "Click Here for Official Key" and also link the official website
    const isKey = /answer\s*key/i.test(r.title_en || '');
    const B = isKey ? { en: 'Click Here for Official Key', hi: 'आधिकारिक उत्तर कुंजी के लिए यहां क्लिक करें', te: 'అధికారిక కీ కోసం ఇక్కడ క్లిక్ చేయండి' } : res ? { en: 'Check Result', hi: 'रिजल्ट देखें', te: 'ఫలితం చూడండి' } : { en: 'Download Admit Card', hi: 'एडमिट कार्ड डाउनलोड करें', te: 'హాల్ టికెట్ డౌన్‌లోడ్' };
    const site = isKey && /^https?:\/\//i.test(d.official_page || '') && d.official_page !== link ? d.official_page : '';
    const SITE = { en: 'Official Website', hi: 'आधिकारिक वेबसाइट', te: 'అధికారిక వెబ్‌సైట్' };
    // owner, 2 Jan 2027: a post can point to its preparation guide (details_json.guide_link = {path, en, te, hi}), shown under the buttons
    const g = d.guide_link, guide = g && /^\/(job\/\d+[a-z0-9-]*|how-to-prepare\?job=\d+)$/.test(g.path || '') ? g : null;
    const DL = res ? { en: 'Released', hi: 'जारी', te: 'విడుదల' } : { en: 'Date', hi: 'तारीख', te: 'తేదీ' };
    const PDF = { en: 'Official notice (PDF)', hi: 'आधिकारिक सूचना (PDF)', te: 'అధికారిక నోటీసు (PDF)' };
    const pdf = /^https?:\/\//i.test(d.notification_pdf || '') && d.notification_pdf !== link ? d.notification_pdf : '';
    // a few short lines under the button, from the article's own fact strip and opening (her yes, Dec 23: Google needs some text)
    const lines = m => {
      const t = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/\s+([.,;:।])/g, '$1').trim();
      const slip = ((m.match(/<div class="slip">([\s\S]*?)<\/div>\s*<div class="deadline"/) || [])[1] || '');
      const facts = [...slip.matchAll(/<small>([\s\S]*?)<\/small>\s*<span>([\s\S]*?)<\/span>/g)].map(f => [t(f[1]), t(f[2])]).filter(f => f[0] && f[1] && f[1].length < 90).slice(0, 4);
      // the opening, whole paragraphs (her Dec 25 choice "Add useful lines": the next stage and its date are usually in the second one)
      const paras = [...((m.match(/<div class="intro[^"]*"[^>]*>([\s\S]*?)<\/div>/) || [])[1] || '').matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(x => t(x[1])).filter(Boolean);
      let used = 0; const keep = paras.filter(x => (used += x.length) <= 900 || used === x.length);
      // "How to check / download" steps from the same write-up, at most 4, each a short line
      const sec = (m.match(/<section class="prose">\s*<h2>([^<]{2,60})<\/h2>\s*<ol class="steps">([\s\S]*?)<\/ol>/) || []);
      const steps = sec[2] ? [...sec[2].matchAll(/<li>([\s\S]*?)<\/li>/g)].map(x => t(x[1])).filter(x => x && x.length < 200).slice(0, 4) : [];
      return (facts.length ? `<ul style="list-style:none;padding:0;margin:14px 0 0;font-size:15px;line-height:1.5">${facts.map(f => `<li style="padding:6px 0;border-bottom:1px solid #e2e8f0"><b>${esc(f[0])}:</b> ${esc(f[1])}</li>`).join('')}</ul>` : '')
        + keep.map(x => `<p style="font-size:15.5px;line-height:1.7;color:#334155;margin:12px 0 0">${esc(x)}</p>`).join('')
        + (steps.length ? `<h2 style="font-size:18px;line-height:1.3;color:#0b1f3a;margin:18px 0 6px">${esc(t(sec[1]))}</h2><ol style="margin:0;padding-left:22px;font-size:15.5px;line-height:1.7;color:#334155">${steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : '');
    };
    // owner, 2 Jan 2027 ("There is no copy button in this"): a Copy button on these pages too, for WhatsApp groups
    const copyOf = (x, m) => {
      const t = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
      const slip = ((m.match(/<div class="slip">([\s\S]*?)<\/div>\s*<div class="deadline"/) || [])[1] || '');
      const facts = [...slip.matchAll(/<small>([\s\S]*?)<\/small>\s*<span>([\s\S]*?)<\/span>/g)].map(f => `🔹 ${t(f[1])}: ${t(f[2])}`).slice(0, 4);
      const gl = guide && guide[x] ? ['', `📘 ${guide[x]}:`, SITE + guide.path] : [];
      return [`📢 ${T[x] || T.en}`, ...(facts.length ? ['', ...facts] : []), '', `👉 ${{ en: 'Full Details', hi: 'पूरी जानकारी', te: 'పూర్తి వివరాలు' }[x] || 'Full Details'}:`, SITE + pathOf(r, x), ...gl, '', 'Share to friends 🙏'].join('\n');
    };
    const COPY = { en: ['Copy', 'Copied ✓'], hi: ['कॉपी करें', 'कॉपी हो गया ✓'], te: ['కాపీ చేయండి', 'కాపీ అయింది ✓'] };
    const copyBtn = (x, m) => `<button type="button" class="jgcopy" data-t="${esc(copyOf(x, m))}" data-done="${esc((COPY[x] || COPY.en)[1])}" style="display:inline-block;background:#fff;color:#0b1f3a;border:2px solid #0b1f3a;border-radius:8px;padding:8px 16px;font-size:15px;font-weight:800;cursor:pointer;margin:10px 0 0">📋 ${esc((COPY[x] || COPY.en)[0])}</button>`;
    const short = (x, m = '') => `<article class="jgshort" id="${x}" style="max-width:720px;margin:16px auto;padding:0 16px;font-family:system-ui,sans-serif"><h1 style="font-size:26px;line-height:1.3;color:#0b1f3a;margin:8px 0 6px">${esc(T[x] || T.en)}</h1>${copyBtn(x, m)}${dt ? `<p style="font-size:14px;font-weight:700;color:#475569;margin:0">${DL[x]}: ${esc(String(dt).replace(/^(\d{4})-(\d{2})-(\d{2}).*$/, (m, y, mo, da) => +da + ' ' + 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[mo - 1] + ' ' + y))}</p>` : ''}<a href="${esc(link)}" target="_blank" rel="noopener nofollow" style="display:block;text-align:center;background:#15803d;color:#fff;font-weight:900;font-size:20px;padding:16px 12px;border-radius:10px;margin:20px 0 12px;text-decoration:none">${B[x]} →</a>${pdf ? `<a href="${esc(pdf)}" target="_blank" rel="noopener nofollow" style="display:block;text-align:center;border:2px solid #0b1f3a;color:#0b1f3a;font-weight:800;font-size:16px;padding:12px;border-radius:10px;text-decoration:none">${PDF[x]}</a>` : ''}${site ? `<a href="${esc(site)}" target="_blank" rel="noopener nofollow" style="display:block;text-align:center;border:2px solid #0b1f3a;color:#0b1f3a;font-weight:800;font-size:16px;padding:12px;border-radius:10px;text-decoration:none;margin-top:10px">${SITE[x]}</a>` : ''}${guide && guide[x] ? `<a href="${esc(guide.path)}" style="display:block;background:#fff7e0;border:2px solid #c9a43a;color:#0b1f3a;font-weight:800;font-size:16px;padding:12px 14px;border-radius:10px;text-decoration:none;margin-top:10px">📘 ${esc(guide[x])} →</a>` : ''}${lines(m)}</article>`;
    let seen = false;
    out = out.replace(/<article[^>]*id="(en|hi|te)"[\s\S]*?<\/article>/g, (m, x) => { seen = true; return short(x, m); });
    if (!seen) out = out.replace(/<body([^>]*)>([\s\S]*?)<\/body>/i, (m, a) => `<body${a}>\n${bar}${short(LANGS.includes(l) ? l : 'en')}</body>`);
    out = out.replace(/<\/body>/i, () => `<script>document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".jgcopy");if(!b)return;var t=b.getAttribute("data-t"),old=b.textContent;function ok(){b.textContent=b.getAttribute("data-done");b.style.background="#1f9e54";b.style.color="#fff";setTimeout(function(){b.textContent=old;b.style.background="#fff";b.style.color="#0b1f3a";},3000);}function by(){var a=document.createElement("textarea");a.value=t;a.setAttribute("readonly","");a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);var r=false;try{r=document.execCommand("copy");}catch(x){}document.body.removeChild(a);if(r)ok();else window.prompt("Copy",t);}if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(ok,by);}else by();});</script></body>`);
  }
  // one hidden 'main part' label for Google and screen readers on the job's article (owner approved, 26 Dec 2026)
  if (!/<main[\s>]|role="main"/.test(out)) { const own = new RegExp(`<article(?![^>]*role=)(?=[^>]*id="${l}")`); out = own.test(out) ? out.replace(own, '<article role="main"') : out.replace(/<article(?![^>]*role=)/, '<article role="main"'); }
  // show the language of this address from the start, without waiting for any script
  if (langs.length > 1) {
    // Each address carries only its own language, so Google sees three different pages, not one page three times.
    // The language buttons at the top of the article open the other language's own address.
    for (const x of LANGS) if (x !== l) out = out.replace(new RegExp(`<article[^>]*id="${x}"[\\s\\S]*?</article>`), '');
    const to = Object.fromEntries(langs.map(x => [x, pathOf(r, x)]));
    const go = `<script>(function(){var u=${JSON.stringify(to)},c=${JSON.stringify(l)};document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest(".lang button[data-l]");if(!b)return;var x=b.getAttribute("data-l");if(x===c)return;e.preventDefault();e.stopImmediatePropagation();if(!u[x])return;try{localStorage.setItem("jgw_lang",x);}catch(t){}location.href=u[x];},true);})();</script>`;
    out = out.replace(/<\/body>/i, () => go + '</body>');
    out = out.replace(/<html[^>]*>/i, `<html lang="${l}">`)
      .replace(/<article([^>]*)>/g, (m, a) => { const id = (a.match(/id="(en|te|hi)"/) || [])[1]; return id ? `<article${a.replace(/\s+hidden(="")?/g, '')}${id === l ? '' : ' hidden'}>` : m; })
      .replace(/(data-l="(\w+)" aria-pressed=")(true|false)"/g, (m, a, x) => `${a}${x === l}"`)
      .replace(/show\(saved===[^;]*;/, `show("${l}");`);
  }
  return out.replace(/<\/body>/i, () => `<p class="jgend"><a href="/latest">${{ en: 'More open jobs, hall tickets and admissions', hi: 'और खुली नौकरियाँ, एडमिट कार्ड और प्रवेश', te: 'మరిన్ని తాజా ఉద్యోగాలు, హాల్ టికెట్లు, ప్రవేశాలు' }[l] || 'More open jobs, hall tickets and admissions'}</a></p>\n<div class="jgend" style="font-weight:400">${BROWSE}</div>\n<p class="jgend" style="font-weight:400;font-size:14px"><a href="/about">About</a> · <a href="/contact">Contact</a> · <a href="/privacy">Privacy</a> · <a href="/disclaimer">Disclaimer</a> · <a href="/terms">Terms</a></p>\n</body>`);
}

// Google's job format. Added only when the facts are complete and confirmed (details_json.job_schema),
// the notice date is known and applications are still open. One post per notice, as Google asks.
// Where a post has no confirmed facts block, a basic one is built from the post itself (title, organisation,
// state, last date); nothing is guessed: the city is left out and the posting date is the notice date or the day it was posted.
const REGION = { 'Telangana Govt': 'Telangana', 'AP Govt': 'Andhra Pradesh' };
const regionOf = r => r.details_json?.state || r.state || REGION[r.sub_category] || (/\b(Telangana|Hyderabad|Warangal|Nizamabad|Vikarabad|Narayanpet)\b/.test(`${r.title_en} ${r.organization}`) ? 'Telangana' : /\b(Andhra|Vijayawada|APSRTC|APPSC|ANGRAU)\b/.test(`${r.title_en} ${r.organization}`) ? 'Andhra Pradesh' : '');
// Google asks for the job title alone in "title": no organisation, year, number of posts or words like "Recruitment"
export function jobTitle(t, org) {
  const clean = x => String(x || '').trim().replace(new RegExp('^' + String(org || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i'), ' ')
    .replace(/\([^)]*\)/g, ' ').replace(/\b(apply\s+)?(by|till|until|before)\s+\d{1,2}(st|nd|rd|th)?\s+[A-Za-z]{3,9}\b/gi, ' ').replace(/\b(19|20)\d\d(-\d\d)?\b/g, ' ').replace(/\b(recruitment|notification|apply online|apply|online|vacanc(y|ies)|posts?|jobs?|out|released|for|walk[- ]?in[- ]?interview|walk[- ]?in)\b/gi, ' ')
    .replace(/\b\d[\d,]*\b/g, ' ').replace(/^[\s,:;\-–—&]+|[\s,:;\-–—&]+$/g, '').replace(/\s*,\s*,/g, ',').replace(/\s{2,}/g, ' ').trim();
  const [a, ...b] = String(t || '').split(':');
  for (const c of [b.join(':'), a].filter(c => !/(\brs\b\.?|₹|per month|\bsalary\b|\bpay\b)/i.test(c))) {
    // "Technician ... : 28 Posts, 10th and ITI" or "...: 200 Posts, No Fee": what follows the colon is not a job, so the part before it is read
    const x = clean(c).replace(/^\s*\+\s*/, '').replace(/[\s,]+(and|&)?\s*(others?|more)\s*$/i, '').replace(/\s+(and|&)\s*$/i, '').trim(); if (/^(seats?|openings?|vacancies)\b/i.test(x)) continue; if (/^(no fee|10th|12th|iti|diploma|degree|any degree|graduates?|other|others|technical|vacancy update)\b(\s*(and|&|,|\/)\s*(iti|diploma|degree|10th|12th))*$/i.test(x) || /\b(sciences|university|institute|college|school|bank|department|camp|commission)$/i.test(x)) continue; // an organisation's name alone is not a job
    if ((x.match(/[A-Za-z]/g) || []).length >= 3 && !/^(other|others|various|different|and other)$/i.test(x)) return x; }
  return '';
}
// a title without any post name ("Alagappa University Recruitment 2026 – 4 Posts"): the names come from the article's own table of posts
export function rolesOf(part) {
  const sec = (String(part || '').match(/<h2[^>]*>[^<]*\b(?:posts?|vacanc(?:y|ies))\b[^<]*<\/h2>[\s\S]*?<table[\s\S]*?<\/table>/i) || [])[0]; if (!sec) return '';
  const tb = sec.slice(sec.lastIndexOf('<table')), seen = [];
  for (const row of tb.match(/<tr[\s\S]*?<\/tr>/gi) || []) { if (/<th/i.test(row) && !/<td/i.test(row)) continue;
    const c = textOf((row.match(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/i) || [])[1] || '').replace(/\s*\([^)]*\)/g, '').replace(/\s+[-–—]\s+.*$/, '').trim();
    if (/[A-Za-z]{3}/.test(c) && c.length <= 60 && !/^(total|posts?|name of|general|ur|obc|sc|st|ews)\b/i.test(c) && !seen.includes(c)) seen.push(c); }
  return seen.slice(0, 4).join(', ');
}
// Place, job type and pay for Google's job format, read only from what the post already says (nothing is guessed)
const STATE_NAMES = ['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Andaman and Nicobar Islands','Andaman and Nicobar','Chandigarh','Dadra and Nagar Haveli and Daman and Diu','Delhi','Jammu and Kashmir','Ladakh','Lakshadweep','Puducherry'];
const ABBR = { TG: 'Telangana', AP: 'Andhra Pradesh', UP: 'Uttar Pradesh', MP: 'Madhya Pradesh', TN: 'Tamil Nadu', WB: 'West Bengal' };
const stateName = t => { const x = String(t || '').trim(); return STATE_NAMES.find(n => n.toLowerCase() === x.toLowerCase()) || ABBR[x] || ''; };
export function jobPlaces(r) {
  const d = r.details_json || {}, s = d.job_schema || {}, place = String(d.place || '').trim();
  const fallbackRegion = stateName(d.state) || stateName(s.region) || stateName(regionOf(r));
  const loc = (c, rg) => { const region = rg || (/^(new )?delhi$/i.test(c || '') ? 'Delhi' : ''), city = c || region; return locOf(city, region); };
  const locOf = (city, region) => ({ '@type': 'Place', address: { '@type': 'PostalAddress', ...(city ? { addressLocality: city } : {}), ...(region ? { addressRegion: region } : {}), ...(s.postal_code ? { postalCode: s.postal_code } : {}), ...((s.street || r.organization) ? { streetAddress: s.street || (o => [o, ...[...new Set([city, region].filter(Boolean))].filter(x => !new RegExp('\\b' + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i').test(o))].filter(Boolean).join(', '))(String(r.organization || '').trim()) } : {}), addressCountry: 'IN' } });
  if (/\b(anywhere in india|all india|across india|all over india)\b/i.test(place) || (!place && /^all india$/i.test(s.region || ''))) return { allIndia: true, places: [loc(s.locality && !/all india/i.test(s.locality) ? s.locality : 'India', 'India')] }; // her Dec 25 rule: "Anywhere in India" -> India
  const across = place.match(/^across\s+(.+)$/i);
  if (across) return { places: [loc('', stateName(across[1]) || fallbackRegion)] };
  if (!place) return { places: [loc(s.locality || '', fallbackRegion)] };
  // "Gopanpally, Hyderabad (TG)", "Sambalpur, Odisha", "Delhi, Mumbai, Kolkata, Lucknow", "Krishna district, Andhra Pradesh"
  const hq = (place.match(/headquarters\s+([A-Za-z .'-]{3,40}?)\s*[,)]/i) || [])[1];
  const parts = place.replace(/\(([A-Z]{2})\)/g, ', $1').replace(/\([^)]*\)/g, '').split(',').map(x => x.trim()).filter(Boolean);
  if (parts.length > 1 && parts.every(stateName)) return { places: parts.slice(0, 6).map(x => loc('', stateName(x))) }; // several states or union territories
  const last = stateName(parts[parts.length - 1]), region = last || fallbackRegion;
  const cities = (hq ? [hq] : (last ? parts.slice(0, -1) : parts).map(x => x.replace(/\s+district$/i, ''))).filter(x => !/\b(units?|headquarters|sites?|across|railway|district|islands?)\b/i.test(x)).filter(x => /^[A-Za-z .'-]{3,40}$/.test(x));
  if (!last && cities.length > 1) return { places: cities.slice(0, 6).map(c => loc(c, /^(new )?delhi$/i.test(c) ? 'Delhi' : '')) }; // several cities in one notice
  // "Town, City, State": the city (the last name before the state) is what Google knows best
  return { places: [loc(cities[cities.length - 1] || s.locality || '', region)] };
}
export function jobType(r) {
  const s = r.details_json?.job_schema || {}; if (s.employment_type) return s.employment_type;
  const t = `${r.title_en || ''} ${r.salary || ''}`;
  if (/\b(apprentice|apprentices|apprenticeship|trainee stipend)\b/i.test(t)) return 'INTERN';
  if (/\b(guest|temporary)\b/i.test(r.title_en || '')) return 'CONTRACTOR';
  if (/\b(per lecture|part[- ]time)\b/i.test(t)) return 'PART_TIME';
  const sal = String(r.salary || '');
  if (/\b(contract|contractual|project (staff|associate|assistant|scientist|engineer|technical)|young professional|research associate|junior research fellow|jrf|post-doctoral|fellow|deputation|walk-in|outsourc)/i.test(r.title_en || '') || (/\b(consolidated|contract)\b/i.test(sal) && !/\blevel\b|scale/i.test(sal))) return 'CONTRACTOR';
  return 'FULL_TIME';
}
export function jobPay(r) {
  const s = r.details_json?.job_schema || {};
  if (+s.monthly_pay > 0) return { '@type': 'MonetaryAmount', currency: 'INR', value: { '@type': 'QuantitativeValue', value: +s.monthly_pay, unitText: 'MONTH' } };
  let t = String(r.salary || '');
  // a yearly package in lakh, e.g. "Annual CTC up to Rs 25 lacs": read as a yearly amount (only when the post says it is yearly)
  const lk = t.match(/(\d+(?:\.\d+)?)\s*(?:-|–|to)?\s*(\d+(?:\.\d+)?)?\s*(?:lakhs?|lacs?|lpa)\b/i);
  if (lk && /per annum|per year|annual|yearly|\bctc\b|\blpa\b/i.test(t)) { const a = Math.round(+lk[1] * 100000), b = lk[2] ? Math.round(+lk[2] * 100000) : 0;
    if (a >= 100000 && a <= 50000000) return { '@type': 'MonetaryAmount', currency: 'INR', value: { '@type': 'QuantitativeValue', ...(b > a ? { minValue: a, maxValue: b } : { value: a }), unitText: 'YEAR' } }; }
  // pay per day (e.g. "Rs. 1200 to Rs. 1800 per day"): read as a daily amount
  if (/\b(per day|a day|daily)\b|\/day/i.test(t) && !/per month|\/month/i.test(t.split(/[;,]|\bmaximum\b/i)[0])) { const dn = (t.split(/\bmaximum\b/i)[0].replace(/\b(19|20)\d\d\b/g, ' ').match(/\d[\d,]*/g) || []).map(x => +x.replace(/,/g, '')).filter(x => x >= 100 && x <= 20000);
    if (dn.length) { const lo = Math.min(...dn), hi = Math.max(...dn); return { '@type': 'MonetaryAmount', currency: 'INR', value: { '@type': 'QuantitativeValue', ...(lo === hi ? { value: lo } : { minValue: lo, maxValue: hi }), unitText: 'DAY' } }; } }
  if (!t || /lakh|lpa|per lecture|pay band|grade pay|pre-revised|not specified|decided by|as per|honorarium/i.test(t)) return null;
  t = t.split(/\+|\bplus\b/i)[0];
  const n = (t.match(/\d[\d,]*\d|\d/g) || []).map(x => +x.replace(/,/g, '')).filter(x => x >= 5000 && x <= 1000000);
  if (!n.length) return null;
  const lo = Math.min(...n), hi = Math.max(...n), unit = /per annum|per year|annual|yearly|\bctc\b/i.test(t) ? 'YEAR' : 'MONTH';
  return { '@type': 'MonetaryAmount', currency: 'INR', value: { '@type': 'QuantitativeValue', ...(lo === hi ? { value: lo } : { minValue: lo, maxValue: hi }), unitText: unit } };
}
export function jobPosting(r, part, closed) {
  const d = r.details_json || {}, end = iso(r.last_date);
  const s = (d.job_schema && d.job_schema.title && d.job_schema.locality && d.job_schema.region) ? d.job_schema
    : { title: r.title_en, region: (rg => rg === 'All India' ? '' : rg)(regionOf(r)), organization: r.organization };
  const posted = iso(d.notice_date) || String(r.created_at || '').slice(0, 10);
  if (r.category !== 'job' || closed || !s.title || !end || !/^\d{4}-\d\d-\d\d$/.test(posted) || !r.organization) return null;
  const o = {
    '@context': 'https://schema.org', '@type': 'JobPosting', title: d.job_schema?.title || jobTitle(r.title_en, r.organization) || rolesOf((String(d.article_html || '').match(/<article[^>]*id="en"[\s\S]*?<\/article>/) || [])[0] || part) || r.title_en,
    description: part.replace(/<header[\s\S]*?<\/header>/, '').replace(/<(?!\/?(p|ul|ol|li|br|h2)\b)[^>]+>/gi, ' ').replace(/<(\w+)[^>]*>/g, '<$1>').replace(/\s+/g, ' ').trim(),
    datePosted: posted, validThrough: `${end}T${/^\d\d:\d\d$/.test(s.last_time || '') ? s.last_time : '23:59'}:00+05:30`,
    hiringOrganization: { '@type': 'Organization', name: (part.match(/class="org[^"]*"[^>]*>[\s\S]*?<strong>([^<]{3,150})<\/strong>/) || [])[1]?.trim() || s.organization || r.organization, ...((s.website || /^https:\/\//.test(d.official_page || '')) ? { sameAs: s.website || d.official_page } : {}) },
    directApply: false,
  };
  const where = jobPlaces(r);
  o.jobLocation = where.places.length === 1 ? where.places[0] : where.places;
  if (where.allIndia) o.applicantLocationRequirements = { '@type': 'Country', name: 'India' };
  if (d.notice_no) o.identifier = { '@type': 'PropertyValue', name: r.organization, value: d.notice_no };
  o.employmentType = jobType(r);
  const pay = jobPay(r); if (pay) o.baseSalary = pay;
  return o;
}

const CLARITY = `<script type="text/javascript">
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        var go=function(){t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);};
        var idle=function(){(c.requestIdleCallback||function(f){setTimeout(f,1500)})(go,{timeout:4000});};
        if(l.readyState==="complete")idle();else c.addEventListener("load",idle);
    })(window, document, "clarity", "script", "zwvqgbe804");
</script><script>/* daily visitor count: one tiny note per page after load; no names, numbers or emails (Dec 27) */(function(w,d){if(w.__jgCount)return;w.__jgCount=1;var L=window.localStorage,last="",first=1;try{if(/[?&]nocount=1/.test(location.search))L.setItem("jg_nocount","1");}catch(e){}function s(){try{if(L.getItem("jg_nocount"))return;}catch(e){}var p=location.pathname;if(p===last)return;last=p;try{var S=w.sessionStorage,k=S.getItem("jg_last")||"",n=Date.now(),i=k.lastIndexOf("|");if(k.slice(0,i)===p&&n-(+k.slice(i+1))<3000)return;S.setItem("jg_last",p+"|"+n);}catch(e){}var r="";if(first){first=0;try{r=d.referrer?new URL(d.referrer).hostname:"";}catch(e){}}var b=JSON.stringify({p:p,r:r});try{if(navigator.sendBeacon&&navigator.sendBeacon("/api/hit",new Blob([b],{type:"application/json"})))return;}catch(e){}try{fetch("/api/hit",{method:"POST",body:b,keepalive:true,headers:{"Content-Type":"application/json"}});}catch(e){}}function go(){s();var H=w.history,P=H.pushState;H.pushState=function(){var x=P.apply(this,arguments);setTimeout(s,0);return x;};w.addEventListener("popstate",function(){setTimeout(s,0);});}if(d.readyState==="complete")setTimeout(go,800);else w.addEventListener("load",function(){setTimeout(go,800);});})(window,document);</script><meta name="theme-color" content="#0f172a" /><meta name="mobile-web-app-capable" content="yes" /><meta name="apple-mobile-web-app-capable" content="yes" /><meta name="apple-mobile-web-app-title" content="JobGuru" /><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" /><script>(function(w){w.addEventListener("beforeinstallprompt",function(e){e.preventDefault();w.__jgInstall=e;w.dispatchEvent(new Event("jg-install"));});w.addEventListener("appinstalled",function(){w.__jgInstall=null;w.__jgInstalled=1;w.dispatchEvent(new Event("jg-install"));});if("serviceWorker" in navigator){var reg=function(){navigator.serviceWorker.register("/sw.js").catch(function(){});};if(document.readyState==="complete")setTimeout(reg,1500);else w.addEventListener("load",function(){setTimeout(reg,1500);});}})(window);</script>`;
const shell = (title, desc, url, body, robots = '') => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="48x48" href="/icon-48.png"><link rel="icon" type="image/png" sizes="96x96" href="/icon-96.png"><link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest"><meta property="og:image" content="${SITE}/og-logo-200.jpg"><meta property="og:image:width" content="200"><meta property="og:image:height" content="200"><meta name="twitter:card" content="summary"><meta name="description" content="${esc(desc)}">${robots}${url ? `<link rel="canonical" href="${url}">` : ''}${BAR_CSS}${BACK_CSS}<style>body{margin:0;font:400 17px/1.6 system-ui,"Noto Sans Telugu",sans-serif;color:#1c1c1c;background:#fff}main{max-width:760px;margin:0 auto;padding:20px}h1{font-size:28px;line-height:1.25}h2{font-size:21px;margin:32px 0 8px;color:#0a1f3d}ul{list-style:none;margin:0;padding:0}li{padding:14px 0;border-bottom:1px solid #e3e1dc}li a{color:#14336e;font-weight:700;text-decoration:none}li a:hover{text-decoration:underline}li span{display:block;color:#5b5f66;font-size:15px}li .d{color:#b3122e;font-weight:600}ul.pl li{padding:8px 0}.jgfoot{max-width:760px;margin:24px auto 0;padding:16px 20px 32px;border-top:1px solid #e3e1dc;display:flex;flex-wrap:wrap;gap:8px 18px;font-size:15px}.jgfoot a{color:#14336e}</style><script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};</script><script defer src="/_vercel/insights/script.js"></script>${CLARITY}</head><body><nav class="jgbar" aria-label="Site">${LOGO}${MENU}</nav>${FOUR('')}${backBar('')}${url === SITE + '/' ? '' : rrbBox('', 0)}<main>${body}</main>${FOOT}${LANG_SWAP}${BACK_JS}</body></html>`;

// Where the selected person works: the place saved with the post, else the town from the notice's facts, else the state
// the article's first big photo is asked for at once, so phones show it sooner (29 Dec 2026)
const heroPreload = (html, l) => { const art = html.split(`id="${l}"`)[1] || html, m = art.slice(0, 6000).match(/<img[^>]*fetchpriority="high"[^>]*>/); if (!m) return ''; const g = k => (m[0].match(new RegExp(`\\b${k}="([^"]*)"`)) || [])[1]; return `<link rel="preload" as="image" href="${g('src')}"${g('srcset') ? ` imagesrcset="${g('srcset')}" imagesizes="${g('sizes') || '100vw'}"` : ''} fetchpriority="high">`; };
export const placeOf = r => { const d = r.details_json || {}, loc = d.job_schema?.locality || r.jloc, reg = d.job_schema?.region || r.jreg, st = d.state || r.state;
  return String(d.place || r.place || (loc ? (reg && reg !== 'All India' && reg !== loc ? `${loc}, ${reg}` : loc) : '') || (st && st !== 'All India' ? st : '')).trim(); };
// the place in the article's own language when every part of it is a known name; "Across Telangana" too; any other place stays as saved (29 Dec 2026)
const PLACE_T={"Anywhere in India":["భారతదేశంలో ఎక్కడైనా","भारत में कहीं भी"],"India":["భారతదేశం","भारत"],"Telangana":["తెలంగాణ","तेलंगाना"],"Andhra Pradesh":["ఆంధ్రప్రదేశ్","आंध्र प्रदेश"],"Delhi":["ఢిల్లీ","दिल्ली"],"New Delhi":["న్యూఢిల్లీ","नई दिल्ली"],"Maharashtra":["మహారాష్ట్ర","महाराष्ट्र"],"Karnataka":["కర్ణాటక","कर्नाटक"],"Tamil Nadu":["తమిళనాడు","तमिलनाडु"],"Kerala":["కేరళ","केरल"],"Uttar Pradesh":["ఉత్తరప్రదేశ్","उत्तर प्रदेश"],"Uttarakhand":["ఉత్తరాఖండ్","उत्तराखंड"],"Madhya Pradesh":["మధ్యప్రదేశ్","मध्य प्रदेश"],"Bihar":["బీహార్","बिहार"],"Jharkhand":["జార్ఖండ్","झारखंड"],"West Bengal":["పశ్చిమ బెంగాల్","पश्चिम बंगाल"],"Odisha":["ఒడిశా","ओडिशा"],"Assam":["అస్సాం","असम"],"Punjab":["పంజాబ్","पंजाब"],"Haryana":["హర్యానా","हरियाणा"],"Rajasthan":["రాజస్థాన్","राजस्थान"],"Gujarat":["గుజరాత్","गुजरात"],"Himachal Pradesh":["హిమాచల్ ప్రదేశ్","हिमाचल प्रदेश"],"Chhattisgarh":["ఛత్తీస్‌గఢ్","छत्तीसगढ़"],"Jammu and Kashmir":["జమ్మూ కశ్మీర్","जम्मू और कश्मीर"],"Hyderabad":["హైదరాబాద్","हैदराबाद"],"Mumbai":["ముంబై","मुंबई"],"Pune":["పుణె","पुणे"],"Chennai":["చెన్నై","चेन्नई"],"Bengaluru":["బెంగళూరు","बेंगलुरु"],"Kolkata":["కోల్‌కతా","कोलकाता"],"Vijayawada":["విజయవాడ","विजयवाड़ा"],"Visakhapatnam":["విశాఖపట్నం","विशाखापत्तनम"],"Lucknow":["లక్నో","लखनऊ"],"Patna":["పాట్నా","पटना"],"Ranchi":["రాంచీ","रांची"],"Prayagraj":["ప్రయాగ్‌రాజ్","प्रयागराज"],"Nagpur":["నాగ్‌పూర్","नागपुर"],"Guwahati":["గువహటి","गुवाहाटी"]};
export const placeIn=(p,l)=>{const i=l==="te"?0:l==="hi"?1:-1;if(i<0)return p;const a=/^(?:Across|All over) (.+)$/i.exec(p);if(a&&PLACE_T[a[1]])return i?`पूरे ${PLACE_T[a[1]][1]} में`:`${PLACE_T[a[1]][0]} అంతటా`;const t=String(p).split(/,\s*/).map(x=>PLACE_T[x]);return t.every(Boolean)?t.map(x=>x[i]).join(", "):p;};
const PLACE_L = { en: 'Place of work', hi: 'कार्यस्थल', te: 'పని చేసే ప్రదేశం' };
// a "Place of work" box under the last-date bar of each article (or under its heading when there is no bar)
// Google reads the "Official links" buttons as one run of words ("Apply by emailname@gmail.comOfficial..."):
// add hidden ": " between a button's label and its small line, and ". " at its end. Nothing changes on screen.
const SRSEP = t => `<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">${t}</span>`;
export const readableLinks = art => art.replace(/<div class="links">[\s\S]*?<\/div>/g, b => b
  .replace(/<\/span><small>/g, '</span>' + SRSEP(': ') + '<small>')
  .replace(/<\/(small|span)><\/a>/g, (m, t) => `</${t}>${SRSEP('. ')}</a>`));

export function withPlace(html, place) {
  if (!place) return html;
  const box = l => `<div class="jgplace" style="margin:10px 20px 0;padding:10px 14px;border:2px solid #14336e;border-radius:8px;color:#14336e;font-weight:700;font-size:16px;line-height:1.5">${esc(PLACE_L[l] || PLACE_L.en)}: <span style="color:#1c1c1c">${esc(placeIn(place, l))}</span></div>`;
  return html.replace(/(<article[^>]*\blang="(\w+)"[^>]*>)([\s\S]*?)(<\/article>)/g, (m, open, l, body, end) => {
    if (/class="jgplace"/.test(body)) return m;
    const b = /<div class="deadline">[\s\S]*?<\/div>/.test(body) ? body.replace(/<div class="deadline">[\s\S]*?<\/div>/, x => x + box(l)) : /<\/header>/.test(body) ? body.replace(/<\/header>/, x => x + box(l)) : box(l) + body;
    return open + b + end;
  });
}
// One line per post, in one language: English in the page (for Google and new visitors); the small script below
// switches each title and its link to Hindi or Telugu when the visitor picked that language (posts without it stay English)
const li = r => { const tl = (l, t) => t ? ` data-t-${l}="${esc(t)}" data-h-${l}="${pathOf(r, l)}"` : '';
  const main = r.article_url ? `<a href="${pathOf(r, 'te')}">${esc(r.title_te || r.title_en)}</a>` : `<a href="${pathOf(r, 'en')}"${tl('te', r.title_te)}${tl('hi', r.title_hi)}>${esc(r.title_en)}</a>`;
  return `<li>${main}${r.last_date ? `<span class="d" data-k="last">Last date: ${esc(r.last_date)}</span>` : ''}${r.category === 'job' && placeOf(r) ? `<span data-k="place">Place of work: ${esc(placeOf(r))}</span>` : ''}</li>`; };
const LANG_SWAP = `<script>(function(){var l;try{l=localStorage.getItem("jgw_lang");}catch(e){}if(l!=="te"&&l!=="hi")return;var K={te:{last:"చివరి తేదీ",place:"పని చేసే ప్రదేశం"},hi:{last:"अंतिम तिथि",place:"कार्यस्थल"}}[l];
document.querySelectorAll("a[data-t-"+l+"]").forEach(function(a){a.textContent=a.getAttribute("data-t-"+l);a.setAttribute("href",a.getAttribute("data-h-"+l));a.setAttribute("lang",l);});
document.querySelectorAll("[data-k]").forEach(function(s){var k=K[s.getAttribute("data-k")];if(k)s.textContent=s.textContent.replace(/^[^:]+:/,k+":");});})();</script>`;

export function latestPage(list) {
  const open = list.filter(r => shown(r) && !isClosed(r));
  const groups = Object.keys(KIND).map(k => [k, open.filter(r => r.category === k)]).filter(([, a]) => a.length);
  return shell('Latest Government Jobs, Hall Tickets and Admissions | JobGuruWorld', 'Government jobs, hall tickets, admissions and preparation guides open now, in English, Telugu and Hindi, with last dates and official links.', SITE + '/latest',
    `<h1>Latest government jobs, hall tickets and admissions</h1>${groups.map(([k, a]) => `<h2 id="${k}">${KIND[k].name} / ${KIND[k].te}</h2><ul>${a.map(li).join('')}</ul>`).join('')}${BROWSE}`, '<meta name="robots" content="noindex,follow">');
}

// Topic pages: each one lists the open posts on one topic, with its own address, so Google can show it
// for searches like "Telangana govt jobs" or "10th pass jobs". Nothing is written here; the lists fill from the posts.
const has = (re, ...v) => v.some(x => re.test(String(x || '')));
const where = r => `${r.title_en} ${r.organization}`;
const JOBS_ONLY = ['job'], NEWS = ['job', 'admit', 'result'];
export const LANDING = {
  'telangana-govt-jobs': { group: 'State', label: 'Telangana', te: 'తెలంగాణ', hi: 'तेलंगाना', h1: 'Telangana Government Jobs, Results and Hall Tickets', kinds: ['job', 'admit', 'result', 'admission'], test: r => regionOf(r) === 'Telangana' || /^Telangana/.test(r.sub_category || ''), intro: 'Open government jobs in Telangana, with Telangana results, hall tickets and admissions. Each post gives the last date and the official website, so you can check the details.' },
  'andhra-pradesh-govt-jobs': { group: 'State', label: 'Andhra Pradesh', te: 'ఆంధ్రప్రదేశ్', hi: 'आंध्र प्रदेश', h1: 'Andhra Pradesh Government Jobs, Results and Hall Tickets', kinds: ['job', 'admit', 'result', 'admission'], test: r => regionOf(r) === 'Andhra Pradesh' || r.sub_category === 'AP Govt' || has(/\b(Visakhapatnam|Vizag|Tirupati|Guntur|Nellore|Kakinada|Kurnool|Anantapur|Rajahmundry)\b/i, where(r)), intro: 'Open government jobs in Andhra Pradesh, with AP results, hall tickets and admissions. Each post gives the last date and the official website, so you can check the details.' },
  'central-govt-jobs': { group: 'State', label: 'Central Government', te: 'కేంద్ర ప్రభుత్వం', hi: 'केंद्र सरकार', h1: 'Central Government Jobs', kinds: JOBS_ONLY, test: r => r.sub_category === 'Central Govt' || (/^(Railway|Banking|Defence)$/.test(r.sub_category || '') && !regionOf(r)), intro: 'Open jobs in central government offices, institutes and public sector companies, for candidates from all over India.' },
  'answer-keys': { group: 'Exams', label: 'Answer Keys', te: 'ఆన్సర్ కీలు', h1: 'Answer Keys', kinds: ['key', 'result', 'admit', 'job'], test: r => r.category === 'key' || has(/answer\s*key/i, r.title_en), intro: 'Official answer keys of government exams, with the date to raise objections. Answer keys appear here as soon as the exam boards release them.' },
  '10th-pass-jobs': { group: 'Education', label: '10th Pass', te: '10వ తరగతి', h1: '10th Pass Government Jobs', kinds: JOBS_ONLY, test: r => has(/\b(5th|7th|8th|10th|matric|sslc)\b|class\s*(x|10)\b/i, r.qualification), intro: 'Open government jobs where the notice asks for 10th class (or less) as the qualification. Check each notice for any extra trade or certificate.' },
  '12th-pass-jobs': { group: 'Education', label: '12th / Inter', te: 'ఇంటర్', h1: '12th Pass (Intermediate) Government Jobs', kinds: JOBS_ONLY, test: r => has(/\b(12th|intermediate|inter|hsc|puc)\b|10\s*\+\s*2/i, r.qualification), intro: 'Open government jobs that accept 12th class or Intermediate pass candidates.' },
  'iti-jobs': { group: 'Education', label: 'ITI', te: 'ఐటీఐ', h1: 'ITI Government Jobs and Apprentices', kinds: JOBS_ONLY, test: r => has(/\bITI\b|trade certificate|\bNTC\b|NCVT|SCVT|NCVET/i, r.qualification), intro: 'Open government jobs and apprentice posts for ITI holders.' },
  'diploma-jobs': { group: 'Education', label: 'Diploma', te: 'డిప్లొమా', h1: 'Diploma Government Jobs', kinds: JOBS_ONLY, test: r => has(/diploma|\bDMLT\b|\bGNM\b/i, r.qualification), intro: 'Open government jobs that accept a diploma.' },
  'degree-jobs': { group: 'Education', label: 'Any Degree', te: 'డిగ్రీ', h1: 'Degree (Graduate) Government Jobs', kinds: JOBS_ONLY, test: r => has(/degree|graduat|bachelor|\bB\.?\s?(Sc|Com|A)\b/i, r.qualification), intro: 'Open government jobs for graduates.' },
  'btech-jobs': { group: 'Education', label: 'B.Tech / B.E.', te: 'బీటెక్', h1: 'B.Tech and B.E. Government Jobs', kinds: JOBS_ONLY, test: r => has(/\bB\.?\s?Tech|\bB\.?\s?E\.?\b|engineering/i, r.qualification), intro: 'Open government jobs for engineering graduates.' },
  'bed-jobs': { group: 'Education', label: 'B.Ed', te: 'బీఈడీ', h1: 'B.Ed Teaching Jobs', kinds: JOBS_ONLY, test: r => has(/\bB\.?\s?Ed\b/i, r.qualification), intro: 'Open teaching jobs that ask for a B.Ed.' },
  'railway-jobs': { group: 'Sector', label: 'Railway', te: 'రైల్వే', h1: 'Railway Jobs, Results and Hall Tickets', kinds: NEWS, test: r => r.sub_category === 'Railway' || (has(/\b(railway|RRB|RRC|IRCON|RITES|IRCTC)\b/i, where(r)) && !has(/IBPS/i, where(r))), intro: 'Railway recruitment: open jobs, apprentices, results and hall tickets.' },
  'bank-jobs': { group: 'Sector', label: 'Bank', te: 'బ్యాంకు', h1: 'Bank Jobs, Results and Hall Tickets', kinds: NEWS, test: r => r.sub_category === 'Banking' || has(/\b(bank|IBPS|SBI|RBI|NABARD)\b/i, where(r)), intro: 'Bank recruitment: open jobs, results and hall tickets.' },
  'police-jobs': { group: 'Sector', label: 'Police', te: 'పోలీస్', h1: 'Police Jobs, Results and Hall Tickets', kinds: NEWS, test: r => r.sub_category === 'Police' || has(/\b(police|constable|TGPRB|TSLPRB)\b/i, where(r)), intro: 'Police recruitment: open jobs, results and hall tickets.' },
  'defence-jobs': { group: 'Sector', label: 'Defence', te: 'రక్షణ', h1: 'Defence Jobs, Results and Hall Tickets', kinds: NEWS, test: r => r.sub_category === 'Defence' || has(/\b(army|navy|air force|coast guard|NDA|BSF|CRPF|CISF|ITBP|SSB|assam rifles|DRDO)\b/i, where(r)), intro: 'Army, Navy, Air Force, Coast Guard and armed police recruitment: open jobs, results and hall tickets.' },
  'teaching-jobs': { group: 'Sector', label: 'Teaching', te: 'టీచింగ్', h1: 'Teaching Jobs, Results and Hall Tickets', kinds: NEWS, test: r => r.sub_category === 'Teaching' || has(/\b(teacher|teaching|lecturer|professor|faculty|KGBV|TGT|PGT)\b/i, where(r)), intro: 'Teacher, lecturer and professor recruitment: open jobs, results and hall tickets.' },
  'psc-jobs': { group: 'Sector', label: 'PSC / UPSC', te: 'పీఎస్సీ', h1: 'Public Service Commission Jobs (UPSC, TGPSC, APPSC)', kinds: NEWS, test: r => r.sub_category === 'State PSC' || has(/\b(UPSC|TSPSC|TGPSC|APPSC|PSC)\b/i, where(r)), intro: 'UPSC and State Public Service Commission recruitment: open jobs, results and hall tickets.' },
};
// Every state and union territory gets its own page, all treated the same (Telangana and Andhra Pradesh keep their own rules above).
// App.jsx has the same list (STATE_LIST), keep both alike.
// [address, English, Telugu, Hindi, extra words that point to the state]
export const STATES = [
  ['andhra-pradesh-govt-jobs', 'Andhra Pradesh', 'ఆంధ్రప్రదేశ్', 'आंध्र प्रदेश'],
  ['arunachal-pradesh-govt-jobs', 'Arunachal Pradesh', 'అరుణాచల్ ప్రదేశ్', 'अरुणाचल प्रदेश', 'Itanagar'],
  ['assam-govt-jobs', 'Assam', 'అస్సాం', 'असम', 'Guwahati'],
  ['bihar-govt-jobs', 'Bihar', 'బిహార్', 'बिहार', 'BPSC|BSSC|Patna'],
  ['chhattisgarh-govt-jobs', 'Chhattisgarh', 'ఛత్తీస్‌గఢ్', 'छत्तीसगढ़', 'CGPSC|Raipur'],
  ['goa-govt-jobs', 'Goa', 'గోవా', 'गोवा', 'Panaji'],
  ['gujarat-govt-jobs', 'Gujarat', 'గుజరాత్', 'गुजरात', 'GPSC|GSSSB|Ahmedabad|Gandhinagar'],
  ['haryana-govt-jobs', 'Haryana', 'హర్యానా', 'हरियाणा', 'HPSC|HSSC|Gurugram'],
  ['himachal-pradesh-govt-jobs', 'Himachal Pradesh', 'హిమాచల్ ప్రదేశ్', 'हिमाचल प्रदेश', 'HPPSC|Shimla'],
  ['jharkhand-govt-jobs', 'Jharkhand', 'జార్ఖండ్', 'झारखंड', 'JPSC|JSSC|Ranchi'],
  ['karnataka-govt-jobs', 'Karnataka', 'కర్ణాటక', 'कर्नाटक', 'Bengaluru|Bangalore|Mysuru'],
  ['kerala-govt-jobs', 'Kerala', 'కేరళ', 'केरल', 'Thiruvananthapuram|Kochi|Kozhikode'],
  ['madhya-pradesh-govt-jobs', 'Madhya Pradesh', 'మధ్యప్రదేశ్', 'मध्य प्रदेश', 'MPPSC|MPESB|Bhopal|Indore'],
  ['maharashtra-govt-jobs', 'Maharashtra', 'మహారాష్ట్ర', 'महाराष्ट्र', 'MPSC|Mumbai|Pune|Nagpur'],
  ['manipur-govt-jobs', 'Manipur', 'మణిపూర్', 'मणिपुर', 'Imphal'],
  ['meghalaya-govt-jobs', 'Meghalaya', 'మేఘాలయ', 'मेघालय', 'Shillong'],
  ['mizoram-govt-jobs', 'Mizoram', 'మిజోరం', 'मिज़ोरम', 'Aizawl'],
  ['nagaland-govt-jobs', 'Nagaland', 'నాగాలాండ్', 'नागालैंड', 'Kohima'],
  ['odisha-govt-jobs', 'Odisha', 'ఒడిశా', 'ओडिशा', 'Orissa|OPSC|OSSC|Bhubaneswar'],
  ['punjab-govt-jobs', 'Punjab', 'పంజాబ్', 'पंजाब', 'PSSSB|Ludhiana|Amritsar'],
  ['rajasthan-govt-jobs', 'Rajasthan', 'రాజస్థాన్', 'राजस्थान', 'RPSC|RSMSSB|RSSB|Jaipur'],
  ['sikkim-govt-jobs', 'Sikkim', 'సిక్కిం', 'सिक्किम', 'Gangtok'],
  ['tamil-nadu-govt-jobs', 'Tamil Nadu', 'తమిళనాడు', 'तमिलनाडु', 'Tamilnadu|TNPSC|Chennai|Madurai|Coimbatore'],
  ['telangana-govt-jobs', 'Telangana', 'తెలంగాణ', 'तेलंगाना'],
  ['tripura-govt-jobs', 'Tripura', 'త్రిపుర', 'त्रिपुरा', 'Agartala'],
  ['uttar-pradesh-govt-jobs', 'Uttar Pradesh', 'ఉత్తరప్రదేశ్', 'उत्तर प्रदेश', 'UPPSC|UPSSSC|UPPRPB|Lucknow|Prayagraj'],
  ['uttarakhand-govt-jobs', 'Uttarakhand', 'ఉత్తరాఖండ్', 'उत्तराखंड', 'UKPSC|UKSSSC|Dehradun'],
  ['west-bengal-govt-jobs', 'West Bengal', 'పశ్చిమ బెంగాల్', 'पश्चिम बंगाल', 'WBPSC|WBSSC|Kolkata'],
  ['andaman-nicobar-govt-jobs', 'Andaman and Nicobar', 'అండమాన్ నికోబార్', 'अंडमान और निकोबार', 'Andaman|Nicobar|A&N|Port Blair'],
  ['chandigarh-govt-jobs', 'Chandigarh', 'చండీగఢ్', 'चंडीगढ़'],
  ['dadra-nagar-haveli-daman-diu-govt-jobs', 'Dadra Nagar Haveli and Daman Diu', 'దాద్రా నగర్ హవేలీ, డామన్ డయ్యూ', 'दादरा नगर हवेली और दमन दीव', 'Dadra|Daman|Diu|DNH'],
  ['delhi-govt-jobs', 'Delhi', 'ఢిల్లీ', 'दिल्ली', 'DSSSB'],
  ['jammu-kashmir-govt-jobs', 'Jammu and Kashmir', 'జమ్మూ కశ్మీర్', 'जम्मू और कश्मीर', 'Jammu|Kashmir|J&K|JKSSB|Srinagar'],
  ['ladakh-govt-jobs', 'Ladakh', 'లద్దాఖ్', 'लद्दाख', 'Leh|Kargil'],
  ['lakshadweep-govt-jobs', 'Lakshadweep', 'లక్షద్వీప్', 'लक्षद्वीप', 'Kavaratti'],
  ['puducherry-govt-jobs', 'Puducherry', 'పుదుచ్చేరి', 'पुडुचेरी', 'Pondicherry'],
];
// All-India banks and forces named after a state are not that state's jobs.
const NOT_STATE = /\b(Bank of Maharashtra|Punjab (?:&|and) Sind Bank|Punjab National Bank|Assam Rifles|State Bank of India)\b/gi;
for (const [key, name, te, hi, extra] of STATES) {
  if (LANDING[key]) continue;
  const re = new RegExp(`(?:^|[^A-Za-z&])(?:${name.replace(/ and /, ' (?:and|&) ')}${extra ? '|' + extra : ''})(?![A-Za-z])`, 'i');
  LANDING[key] = { group: 'State', label: name, te, hi, h1: `${name} Government Jobs, Results and Hall Tickets`, kinds: ['job', 'admit', 'result', 'admission'],
    test: r => regionOf(r) === name || re.test(where(r).replace(NOT_STATE, ' ')),
    intro: `Open government jobs in ${name}, with ${name} results, hall tickets and admissions. Each post gives the last date and the official website, so you can check the details.` };
}
// Order of the state group: Central Government first, then every state and union territory in the list's order.
{
  const all = { ...LANDING }, order = ['central-govt-jobs', ...STATES.map(x => x[0])];
  for (const k of Object.keys(LANDING)) delete LANDING[k];
  for (const k of order) if (all[k]) LANDING[k] = all[k];
  for (const [k, x] of Object.entries(all)) if (!LANDING[k]) LANDING[k] = x;
}
const GROUPS = { State: 'Jobs by state', Education: 'Jobs by education', Sector: 'Jobs by sector', Exams: 'Exams' };
const WALK = /walk[\s-]*in/i;
const role = (re, qual) => (r) => re.test(r.title_en || '') || (qual ? qual.test(r.qualification || '') : false);
const ROLES = {
  'nurse-jobs': ['Nurse Jobs', role(/\b(nurse|nursing|GNM|ANM)\b/i, /\b(GNM|ANM|B\.?Sc\.? Nursing)\b/i), 'Open government jobs for nurses.'],
  'driver-jobs': ['Driver Jobs', role(/\bdrivers?\b/i), 'Open government jobs for drivers.'],
  'clerk-jobs': ['Clerk, Assistant and Steno Jobs', role(/\b(clerk|LDC|UDC|steno(grapher)?|typist|DEO|data entry|junior assistant|(?<!medical |project |technical |research |assistant )assistant(?! (professor|engineer|manager|commandant|forest|legislative|director|officer|teacher)))\b/i), 'Open government office jobs: clerk, assistant, typist and stenographer.'],
  'engineer-jobs': ['Engineer Jobs', role(/\b(engineers?|AE|JE)\b/i), 'Open government jobs for engineers.'],
  'doctor-jobs': ['Doctor and Medical Officer Jobs', role(/\b(doctors?|medical officers?|senior residents?)\b/i, /\b(MBBS|MD|DNB)\b/), 'Open government jobs for doctors.'],
  'apprentice-jobs': ['Apprentice Jobs', role(/\bapprentices?(hip)?s?\b/i), 'Open apprentice posts in railways, public sector companies and government offices. Apprentices are paid a stipend.'],
  'technician-jobs': ['Technician and Lab Jobs', role(/\b(technicians?|lab(oratory)? (assistant|attendant)|radiographer)\b/i), 'Open government jobs for technicians and laboratory staff.'],
};
const LIST_NAMES = { 'job-news': 'Job news', 'last-date-jobs': 'Last date soon', 'no-exam-jobs': 'No written exam', 'exam-calendar': 'Exam calendar', 'upcoming-jobs': 'Coming soon' };
const BROWSE_LISTS = `<p><strong>Quick lists:</strong> ${Object.entries(LIST_NAMES).map(([k, n]) => `<a href="/${k}">${n}</a>`).join(' · ')}</p><p><strong>Job roles:</strong> ${Object.entries(ROLES).map(([k, x]) => `<a href="/${k}">${x[0].replace(/ Jobs$/, '')}</a>`).join(' · ')} · <a href="/teaching-jobs">Teacher</a></p>`;
// exam pages that now move to their post (vercel.json): no link to the old address, so a page has one link per name (owner, 28 Dec 2026)
const EXAM_GONE = ['rrb-group-d'];
const examLinks = () => Object.entries(EXAMS).filter(([k]) => !EXAM_GONE.includes(k));
export const BROWSE = `<h2>Browse</h2><p><strong>Big exams:</strong> ${examLinks().map(([k, x]) => `<a href="/${k}">${esc(x.name)}</a>`).join(' · ')}</p>${BROWSE_LISTS}<p><strong>Sections:</strong> <a href="/">Home</a> · <a href="/jobs">Jobs</a> · <a href="/results">Results</a> · <a href="/admit-cards">Hall Tickets</a> · <a href="/answer-keys">Answer Keys</a> · <a href="/admissions">Admissions</a> · <a href="/scholarships">Scholarships</a> · <a href="/how-to-prepare">How to Become</a> · <a href="/latest">Latest</a> · <a href="/jobs-by-state">Jobs by State</a> · <a href="/photo-resizer">Photo Resizer</a> · <a href="/age-calculator">Age Calculator</a></p>${Object.entries(GROUPS).map(([g, name]) => `<p><strong>${name}:</strong> ${Object.entries(LANDING).filter(([, x]) => x.group === g).map(([k, x]) => `<a href="/${k}">${esc(x.label)}</a>`).join(' · ')}</p>`).join('')}`;
const PART = { job: 'Jobs', admit: 'Hall Tickets', result: 'Results', admission: 'Admissions', key: 'Answer Keys' };

// ---- Lists built from the site's own posts (her website study, 25 Dec 2026): last dates, no written exam, exam calendar, job roles.
// Nothing is written by hand here: each list fills and empties by itself. A list with fewer than 3 posts is hidden from Google.
const IST = 5.5 * 3600000, DAY = 86400000;
const todayIso = () => new Date(Date.now() + IST).toISOString().slice(0, 10);
const isoOf = d => { const t = String(d || ''); if (/^\d{4}-\d\d-\d\d/.test(t)) return t.slice(0, 10); const m = Date.parse(t + ' UTC'); return isNaN(m) ? '' : new Date(m).toISOString().slice(0, 10); };
const daysTo = i => Math.round((Date.parse(i) - Date.parse(todayIso())) / DAY);
const nice = i => new Date(i + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const openJobs = list => list.filter(r => shown(r) && r.category === 'job' && !isClosed(r));
const byLast = (a, b) => (isoOf(a.last_date) || '9999').localeCompare(isoOf(b.last_date) || '9999');
export const isListPage = k => !!(LIST_NAMES[k] || ROLES[k]);
const days = n => n === 0 ? 'Closes today' : n === 1 ? 'Closes tomorrow' : `${n} days left`;
const jobRows = a => `<ul>${a.map(r => { const i = isoOf(r.last_date), d = i ? daysTo(i) : null; return li(r).replace('</li>', `${d != null && d >= 0 && d <= 10 ? `<span class="d">${days(d)}</span>` : ''}</li>`); }).join('')}</ul>`;
const NOTX = /interview|personality|document verification|\bDV\b|skill test|typing|walk[- ]?in|schedule/i;
export function listParts(key, list, noExam = []) {
  const Y = new Date().getFullYear(), jobs = openJobs(list).sort(byLast);
  if (key === 'job-news') { // posts increased, last dates extended, exams postponed: short news of the last 45 days
    const a = list.filter(r => r.category === 'news' && r.hide !== 'true' && Date.now() - Date.parse(r.created_at) < 45 * DAY).sort((x, y) => String(y.created_at).localeCompare(String(x.created_at)));
    const day = r => nice(new Date(Date.parse(r.created_at) + IST).toISOString().slice(0, 10));
    return { n: a.length, h1: 'Job news: posts increased and dates changed', title: `Job News ${Y}: Posts Increased, Last Date Extended`, desc: 'Short news on government jobs: number of posts increased, last date extended and exam date changed. Each is from the official paper.',
      intro: 'When an office adds posts, gives more days to apply or changes an exam date, the news is here. Each one is from the official paper.', body: a.length ? `<ul>${a.map(r => li(r).replace('</li>', `<span>${day(r)}</span></li>`)).join('')}</ul>` : '<p><strong>No change is announced right now.</strong></p>' };
  }
  if (key === 'last-date-jobs') {
    const a = jobs.filter(r => { const i = isoOf(r.last_date); return i && daysTo(i) >= 0 && daysTo(i) <= 10; }), g = {};
    a.forEach(r => (g[isoOf(r.last_date)] ||= []).push(r));
    return { n: a.length, h1: 'Government jobs closing soon', title: 'Government Jobs Closing Soon: Last Date in 10 Days', desc: `${a.length} government jobs close in the next 10 days. See each last date and apply before it ends.`,
      intro: `<strong>${a.length} jobs</strong> close in the next 10 days. The nearest last date is first.`, body: Object.entries(g).map(([i, x]) => `<h2>${nice(i)} <small>(${days(daysTo(i)).toLowerCase()})</small></h2>${jobRowsPlain(x)}`).join('') };
  }
  if (key === 'no-exam-jobs') {
    const w = jobs.filter(r => WALK.test(r.title_en)), m = jobs.filter(r => !WALK.test(r.title_en) && noExam.includes(r.id));
    return { n: w.length + m.length, h1: 'Government jobs without a written exam', title: `Govt Jobs Without Written Exam ${Y}`, desc: `${w.length + m.length} open government jobs with no written exam: selection by marks, or by walk-in interview. See last dates and official links.`,
      intro: 'The notices of these jobs have no written exam. Selection is by marks, papers or interview. Please check the official notification of each job.',
      body: (m.length ? `<h2>Selection without a written exam</h2>${jobRows(m)}` : '') + (w.length ? `<h2>Walk-in interviews</h2>${jobRows(w)}` : '') };
  }
  if (key === 'upcoming-jobs') {
    const a = list.filter(r => r.hide !== 'true' && notOpenYet(r));
    return { n: a.length, h1: 'Government jobs coming soon', title: `Upcoming Govt Jobs ${Y}: Notifications Coming Soon`, desc: 'Government jobs whose application form has not opened yet. Check the status of each.',
      intro: '<strong>You cannot apply for these jobs yet.</strong> The form is not open. Do not pay anyone who says it is.', body: a.length ? jobRows(a) : '<p>Nothing is listed here right now.</p>' };
  }
  if (key === 'exam-calendar') {
    const seen = new Set(), t = todayIso();
    const a = list.filter(r => shown(r) && ['job', 'admit', 'admission'].includes(r.category) && isoOf(r.exam_date) >= t && isoOf(r.exam_date) && !WALK.test(r.title_en)).sort((x, y) => isoOf(x.exam_date).localeCompare(isoOf(y.exam_date)))
      .filter(r => { const k = isoOf(r.exam_date) + r.organization; if (seen.has(k)) return false; seen.add(k); return true; });
    // a date within two weeks of a form's last date is an interview, counselling or paper check, not a written exam
    const near = r => r.category !== 'admit' && isoOf(r.last_date) && Date.parse(isoOf(r.exam_date)) - Date.parse(isoOf(r.last_date)) <= 14 * DAY;
    const other = r => NOTX.test(r.title_en) || near(r), ex = a.filter(r => !other(r)), iv = a.filter(other), g = {};
    ex.forEach(r => { const i = isoOf(r.exam_date); (g[new Date(i + 'T00:00:00Z').toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })] ||= []).push(r); });
    const tb = x => `<table class="cal"><thead><tr><th>Date</th><th>Exam</th></tr></thead><tbody>${x.map(r => `<tr><td>${nice(isoOf(r.exam_date)).replace(/ \d{4}$/, '')}</td><td><a href="${pathOf(r, 'en')}">${esc(r.title_en.replace(/( 2026)? Out(: (Direct )?Link)?$|: (Download Hall Ticket|Phase 1 & 2 Direct Link)$/, ''))}</a></td></tr>`).join('')}</tbody></table>`;
    return { n: a.length, h1: `Government exam calendar ${Y === 2026 ? '2026-27' : Y}`, title: `Government Exam Calendar ${Y === 2026 ? '2026-27' : Y}: Exam Dates by Month`, desc: `Dates of ${ex.length} coming government exams and entrance tests, month by month, with links to the hall ticket or notification.`,
      intro: 'When an exam runs for many days, the first day is shown. Please check the date on your hall ticket or the official notice before you travel.', body: Object.entries(g).map(([m, x]) => `<h2>${m}</h2>${tb(x)}`).join('') + (iv.length ? `<h2>Interviews, counselling and document checks</h2>${tb(iv)}` : '') };
  }
  const [h, test, intro] = ROLES[key], a = jobs.filter(test);
  return { n: a.length, h1: `${h} in government`, title: `${h} ${Y}: Govt Notifications, Last Dates`, desc: `${a.length ? a.length + ' open now. ' : ''}${intro} See the last date, place of work and official link of each.`, intro: `${intro}${a.length ? ` <strong>${a.length} open now.</strong>` : ''}`,
    body: a.length ? jobRows(a) : '<p><strong>Nothing is open right now.</strong> New posts appear here by themselves. <a href="/latest">See everything open now</a>.</p>' };
}
const jobRowsPlain = a => `<ul>${a.map(r => li(r).replace(/<span class="d" data-k="last">[^<]*<\/span>/, '')).join('')}</ul>`;
export function listPage(key, list, noExam) {
  const x = listParts(key, list, noExam), url = SITE + '/' + key;
  const crumbs = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: x.h1, item: url }] }).replace(/</g, '\\u003c')}</script>`;
  return shell(`${x.title} | JobGuruWorld`, x.desc, url, `${LIST_CSS}${crumbs}<h1>${esc(x.h1)}</h1><p>${x.intro}</p>${x.body}${BROWSE}`, x.n < 3 ? '<meta name="robots" content="noindex,follow">' : '');
}
const LIST_CSS = '<style>table.cal{border-collapse:collapse;width:100%;margin:8px 0;font-size:16.5px}.cal th,.cal td{border:1px solid #cfd8e6;padding:10px;text-align:left;vertical-align:top}.cal th{background:#123a7a;color:#fff}.cal td:first-child{white-space:nowrap;font-weight:700}.cal a{color:#14336e;font-weight:700;text-decoration:none}h2 small{font-size:16px;font-weight:600;color:#b3122e}</style>';
// posts whose own article says there is no written exam
const NOEX = '(is|are|be) no written (exam|test)|without any written (exam|test)|No written test is conducted';
let noAt = 0, noRun = null;
const noExamIds = () => { if (!noRun || Date.now() - noAt > 600000) { noAt = Date.now(); noRun = rows(`select=id&category=eq.job&details_json->>article_html=imatch.${encodeURIComponent(NOEX)}`).then(a => a.map(r => r.id)).catch(e => { noRun = null; console.error(e); return []; }); } return noRun; };
// the pay of a job in a short form for a table, only when the notice gives an amount or a pay level
const payShort = t => { const s = String(t || '').replace(/[\u2010-\u2015]/g, '-').replace(/\bRs\.?\s*|₹\s*/gi, '₹').replace(/\/-/g, '').replace(/\s+/g, ' ').trim(); return s.length >= 4 && s.length <= 75 && (/₹\s?\d/.test(s) || /level[\s-]*\d/i.test(s)) ? s : ''; };
// Extra facts under the list of a state, education or sector page: closing in 7 days, jobs by education, who is hiring
export function topicFacts(key, open) {
  const g = LANDING[key], jobs = open.filter(r => r.category === 'job').sort(byLast);
  if (jobs.length < 3) return '';
  const lk = r => `<a href="${pathOf(r, 'en')}">${esc(r.title_en)}</a>`;
  const soon = jobs.filter(r => { const i = isoOf(r.last_date); return i && daysTo(i) >= 0 && daysTo(i) <= 7; });
  const edu = g.group === 'Education' ? [] : Object.entries(LANDING).filter(([, x]) => x.group === 'Education').map(([k, x]) => [k, x.label, jobs.filter(x.test).length]).filter(x => x[2]);
  const posts = jobs.reduce((t, r) => t + (/^\d+$/.test(String(r.vacancies || '')) ? +r.vacancies : 0), 0);
  const orgs = [...new Set(jobs.map(r => String(r.organization || '').trim()).filter(Boolean))];
  const name = g.h1.replace(/, Results and Hall Tickets$/, '');
  const newest = open.map(r => String(r.created_at || '')).sort().pop(), upd = newest ? nice(new Date(Date.parse(newest) + IST).toISOString().slice(0, 10)) : '';
  const pay = jobs.map(r => [r, payShort(r.salary)]).filter(x => x[1]).slice(0, 15);
  return `<section class="jgfacts"><h2>${esc(name)}: key facts</h2>${upd ? `<p class="upd">Last updated: <b>${upd}</b></p>` : ''}<table><tbody><tr><td>Open notices</td><td><b>${jobs.length}</b></td></tr>${posts ? `<tr><td>Posts in these notices</td><td><b>${posts.toLocaleString('en-IN')}</b></td></tr>` : ''}<tr><td>Closing in the next 7 days</td><td><b>${soon.length}</b></td></tr></tbody></table>`
    + (soon.length ? `<h3>Closing in the next 7 days</h3><table><thead><tr><th>Job</th><th>Last date</th></tr></thead><tbody>${soon.map(r => `<tr><td>${lk(r)}</td><td>${esc(r.last_date)}</td></tr>`).join('')}</tbody></table>` : '')
    + (pay.length > 1 ? `<h3>Pay in current notices</h3><table class="pay"><thead><tr><th>Job</th><th>Pay in the notice</th></tr></thead><tbody>${pay.map(([r, p]) => `<tr><td>${lk(r)}</td><td>${esc(p)}</td></tr>`).join('')}</tbody></table>` : '')
    + (edu.length ? `<h3>Jobs by education</h3><table><thead><tr><th>Education</th><th>Open notices here</th></tr></thead><tbody>${edu.map(([k, n, c]) => `<tr><td><a href="/${k}">${esc(n)}</a></td><td>${c}</td></tr>`).join('')}</tbody></table>` : '')
    + (orgs.length > 2 ? `<h3>Who is hiring now</h3><p>${orgs.map(esc).join(', ')}</p>` : '') + '</section>';
}
const FACT_CSS = '<style>.jgfacts{background:#fff;border:1px solid #d5deeb;border-radius:12px;padding:6px 16px 14px;margin:14px 0;color:#14213d;font-size:16px;line-height:1.5}.jgfacts h2{font-size:20px;color:#0a1f3d;margin:12px 0 8px}.jgfacts h3{font-size:17px;color:#0a1f3d;margin:18px 0 6px}.jgfacts table{border-collapse:collapse;width:100%}.jgfacts th,.jgfacts td{border:1px solid #cfd8e6;padding:8px 10px;text-align:left;vertical-align:top}.jgfacts th{background:#123a7a;color:#fff}.jgfacts td:last-child{white-space:nowrap}.jgfacts .pay td:last-child{white-space:normal}.jgfacts .pay td{width:50%;overflow-wrap:anywhere}.jgfacts .upd{margin:0 0 8px;color:#44536b}.jgfacts a{color:#1d4ed8;font-weight:600;text-decoration:none}</style>';

export function landingPage(key, list) { const x = landingParts(key, list); return shell(x.title, x.desc, x.url, x.crumbs + x.body, x.robots); }
export function landingParts(key, list) {
  const g = LANDING[key];
  const open = list.filter(r => shown(r) && g.kinds.includes(r.category) && (r.category === 'result' || r.category === 'key' || !isClosed(r)) && g.test(r));
  const parts = g.kinds.map(k => [k, open.filter(r => r.category === k).slice(0, k === 'result' ? 30 : 200)]).filter(([, a]) => a.length);
  const exams = examLinks().filter(([, x]) => x.topic === key).map(([k, x]) => `<p><a href="/${k}"><strong>${esc(x.h1)}</strong></a></p>`).join('');
  const fx = topicFacts(key, open), facts = fx ? FACT_CSS + fx : '', nJobs = open.filter(r => r.category === 'job').length;
  const body = `<h1>${esc(g.h1)}</h1><p>${esc(g.intro)}</p>${exams}${parts.length ? parts.map(([k, a]) => `<h2>${PART[k] || 'Posts'}</h2><ul>${a.map(li).join('')}</ul>`).join('')
    : g.group === 'State' && key !== 'central-govt-jobs'
      ? `<p><strong>No open jobs in ${esc(g.label)} right now.</strong> New posts appear here as soon as they are released. <a href="/central-govt-jobs">Central Government jobs</a> are open to candidates from every state, and <a href="/latest">everything open now</a> is on one page.</p>`
      : '<p><strong>Nothing is open on this topic right now.</strong> New posts appear here as soon as they are released. <a href="/latest">See everything open now</a>.</p>'}${facts}${BROWSE}`;
  // the words students type: "Telangana govt jobs 2026", "10th pass jobs 2026"; the page heading stays as it is
  const Y = new Date().getFullYear(), n = parts.reduce((t, [, a]) => t + a.length, 0);
  const title = g.group === 'State' && key !== 'central-govt-jobs' ? `${g.label} Govt Jobs ${Y}: ${nJobs >= 5 ? nJobs + ' Open' : 'Latest'} Jobs, Results, Hall Tickets` : nJobs >= 5 ? `${g.h1.replace(/, Results and Hall Tickets$/, '')} ${Y}: ${nJobs} Open Notifications, Last Dates` : `${g.h1} ${Y}: Latest Notifications`;
  // the same count as the title: open jobs first, then results and hall tickets (owner saw 16 vs 19 in WhatsApp, 25 Dec 2026)
  const nOther = n - nJobs;
  const desc = `${nJobs ? nJobs + (nJobs === 1 ? ' open job' : ' open jobs') + (nOther ? `, ${nOther} ${nOther === 1 ? 'result or hall ticket' : 'results and hall tickets'}. ` : '. ') : n ? n + (n === 1 ? ' open post. ' : ' open posts. ') : ''}${g.intro}`;
  const crumbs = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: GROUPS[g.group] || 'Topics', item: SITE + (g.group === 'State' ? '/jobs-by-state' : '/latest') }, { '@type': 'ListItem', position: 3, name: g.h1, item: SITE + '/' + key }] }).replace(/</g, '\\u003c')}</script>`;
  return { title: `${title} | JobGuruWorld`, desc, url: SITE + '/' + key, crumbs, facts, body, robots: parts.length ? '' : '<meta name="robots" content="noindex">' };
}
// topic pages (/telangana-govt-jobs, /10th-pass-jobs ...) open the app in the front page's style; the first HTML
// still has the page's own title, main address and post list for Google, and tells the app the page's title
export function topicPage(key, list, base) {
  const x = landingParts(key, list);
  const meta = `${x.robots}${x.crumbs}<script>window.__jgTopic=${JSON.stringify({ path: '/' + key, title: x.title, facts: x.facts }).replace(/</g, '\\u003c')}</script>`;
  // the first view, before the app takes over, uses the front page's look (owner saw a plain page from WhatsApp, 26 Dec 2026)
  return injectShell(base, x.title, x.desc, x.url, HOME_CSS + `<header class="jgs-top"><a href="/">JobGuru<b>World</b></a></header>${rrbFirst()}<main class="jgs">${x.body}</main>`, meta);
}

// /jobs-by-state: one page that links to Central Government and every state and union territory, all alike
export function statesPage() {
  const links = Object.entries(LANDING).filter(([, x]) => x.group === 'State')
    .map(([k, x]) => `<li style="padding:8px 0"><a href="/${k}">${esc(x.label)}</a> <span style="display:inline;font-size:14px">${esc(x.te)} · ${esc(x.hi || '')}</span></li>`).join('');
  const intro = 'Government jobs, results and hall tickets for every state and union territory of India, and Central Government jobs open to all.';
  return shell('Government Jobs by State | JobGuruWorld', intro, SITE + '/jobs-by-state', `<h1>Government Jobs by State</h1><p>${intro}</p><ul>${links}</ul>`);
}

// "Related jobs" under each job page: open jobs of the same state, or else the same sector
// a link from each job to its state's page ("More Telangana jobs"), so Google and readers find the state list
const MORE = { en: n => `More ${n} jobs`, hi: n => `${n} की और नौकरियाँ`, te: n => `మరిన్ని ${n} ఉద్యోగాలు` };
export function stateLink(r, l) {
  const states = Object.entries(LANDING).filter(([k, x]) => x.group === 'State' && k !== 'central-govt-jobs'), rg = regionOf(r);
  const hit = states.find(([, x]) => x.label === rg) || states.find(([, x]) => x.test(r));
  const [k, x] = hit || (r.sub_category === 'Central Govt' || rg === 'All India' || LANDING['central-govt-jobs'].test(r) ? ['central-govt-jobs', LANDING['central-govt-jobs']] : []);
  if (!k) return '';
  const name = l === 'te' ? x.te : l === 'hi' ? (x.hi || x.label) : x.label;
  return `<p class="jgend"><a href="/${k}">${esc((MORE[l] || MORE.en)(name))} →</a></p>`;
}
export function related(r, list) {
  // a result or hall ticket page links to the newest other results and hall tickets, so readers come back for the next one
  if (r.category === 'result' || r.category === 'admit') return list.filter(x => x.id !== r.id && (x.category === 'result' || x.category === 'admit') && shown(x)).sort((a, b) => b.id - a.id).slice(0, 4);
  const rg = regionOf(r), same = x => x.id !== r.id && x.category === 'job' && shown(x) && !isClosed(x);
  let a = rg && rg !== 'All India' ? list.filter(x => same(x) && regionOf(x) === rg) : [];
  if (a.length < 3) a = a.concat(list.filter(x => same(x) && x.sub_category === r.sub_category && !a.includes(x)));
  return a.slice(0, 6);
}
const RELATED = { en: 'Related jobs', hi: 'मिलती-जुलती नौकरियाँ', te: 'ఇలాంటి ఉద్యోగాలు' };
// Two big picture cards for the free tools, after the article and before related jobs (her ask, Dec 23)
const TOOLW = {
  en: ['FREE TOOL', 'Free tools', 'Photo &amp; Signature Resizer', 'Exact size and KB for any exam form, or your own size.', 'Resize free', 'Age Calculator', 'Your exact age on the exam cut-off date. Just scroll, no typing.', 'Check my age'],
  hi: ['फ़्री टूल', 'फ़्री टूल्स', 'फ़ोटो और सिग्नेचर रीसाइज़र', 'किसी भी परीक्षा फ़ॉर्म के लिए सही साइज़ और KB, या अपना साइज़।', 'फ़्री में रीसाइज़ करें', 'आयु कैलकुलेटर', 'परीक्षा की कट-ऑफ़ तारीख पर आपकी सही उम्र। बस स्क्रॉल करें।', 'मेरी उम्र देखें'],
  te: ['ఉచిత టూల్', 'ఉచిత టూల్స్', 'ఫోటో &amp; సంతకం రీసైజర్', 'ఏ పరీక్ష ఫారమ్‌కైనా సరైన సైజు, KB. లేదా మీకు కావాల్సిన సైజు.', 'ఉచితంగా రీసైజ్ చేయండి', 'వయసు కాలిక్యులేటర్', 'పరీక్ష కట్-ఆఫ్ తేదీ నాటికి మీ సరైన వయసు. స్క్రోల్ చేస్తే చాలు.', 'నా వయసు చూడండి'],
};
const PHOTO_ART = '<svg viewBox="0 0 200 150" width="100%" aria-hidden="true"><g transform="rotate(6 101 62)"><rect x="58" y="10" width="86" height="104" rx="10" fill="#fff"/><rect x="66" y="18" width="70" height="72" rx="4" fill="#dbeafe"/><circle cx="101" cy="46" r="15" fill="#c68642"/><path d="M86 41c2-12 26-14 30 0-4-5-24-6-30 0z" fill="#1f2937"/><path d="M76 90c3-17 47-17 50 0z" fill="#1d4ed8"/><rect x="62" y="14" width="78" height="80" rx="4" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="7 5"/><circle cx="140" cy="94" r="6" fill="#f59e0b" stroke="#fff" stroke-width="2"/></g><rect x="4" y="96" width="74" height="26" rx="13" fill="#0a1f3d"/><text x="41" y="113.5" text-anchor="middle" font-size="12" font-weight="800" fill="#fca5a5" font-family="Arial">4.8 MB</text><path d="M82 109h16" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M94 104l6 5-6 5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="104" y="118" width="80" height="26" rx="13" fill="#16a34a"/><text x="144" y="135.5" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="Arial">&#10003; 42 KB</text></svg>';
const AGE_ART = '<svg viewBox="0 0 200 150" width="100%" aria-hidden="true"><g transform="rotate(-5 110 70)"><rect x="56" y="14" width="104" height="104" rx="12" fill="#fff"/><rect x="56" y="14" width="104" height="30" rx="12" fill="#dc2626"/><rect x="56" y="32" width="104" height="12" fill="#dc2626"/><circle cx="80" cy="14" r="5" fill="#0a1f3d"/><circle cx="136" cy="14" r="5" fill="#0a1f3d"/><text x="108" y="35" text-anchor="middle" font-size="13" font-weight="900" fill="#fff" font-family="Arial">JUL 2026</text><text x="108" y="94" text-anchor="middle" font-size="44" font-weight="900" fill="#0a1f3d" font-family="Arial">01</text><text x="108" y="110" text-anchor="middle" font-size="9.5" font-weight="800" fill="#64748b" font-family="Arial">CUT-OFF DATE</text></g><rect x="4" y="106" width="96" height="30" rx="15" fill="#0a1f3d"/><text x="52" y="125.5" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fde047" font-family="Arial">24 y 6 m 0 d</text><circle cx="170" cy="112" r="17" fill="#16a34a" stroke="#fff" stroke-width="3"/><path d="M162 112l6 6 11-12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const toolCards = l => {
  const w = TOOLW[l] || TOOLW.en;
  const card = (href, bg, glow, art, title, sub, cta) => `<a class="jgtc" href="${href}" style="background:${bg};box-shadow:0 8px 22px ${glow}"><span class="jgtc-art">${art}</span><span class="jgtc-b">${w[0]}</span><span class="jgtc-t">${title}</span><span class="jgtc-s">${sub}</span><span class="jgtc-c">${cta} &rarr;</span></a>`;
  return `<style>.jgtools{max-width:760px;margin:18px auto 4px;padding:0 16px;display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;font-family:system-ui,"Noto Sans Telugu","Noto Sans Devanagari",sans-serif}.jgtc{position:relative;display:flex;flex-direction:column;justify-content:flex-start;min-height:210px;border-radius:16px;overflow:hidden;color:#fff;text-decoration:none;padding:104px 14px 14px;transition:transform .15s}.jgtc:hover{transform:translateY(-3px)}.jgtc-art{position:absolute;right:-6px;top:-4px;width:58%;max-width:170px;pointer-events:none}.jgtc-b{position:absolute;left:14px;top:14px;background:rgba(255,255,255,.22);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:3px 9px;font-size:10.5px;font-weight:900;letter-spacing:.04em}.jgtc-t{position:relative;font-size:19px;font-weight:900;line-height:1.15;text-shadow:0 2px 6px rgba(0,0,0,.25)}.jgtc-s{position:relative;font-size:12.5px;line-height:1.35;margin:5px 0 10px;opacity:.95}.jgtc-c{position:relative;align-self:flex-start;background:#fff;color:#0a1f3d;font-weight:900;font-size:13px;padding:8px 14px;border-radius:999px;animation:jgpulse 2.2s ease-in-out infinite}@keyframes jgpulse{0%,100%{box-shadow:0 0 0 0 rgba(255,255,255,.55)}50%{box-shadow:0 0 0 7px rgba(255,255,255,0)}}@media (prefers-reduced-motion:reduce){.jgtc-c{animation:none}}</style>`
    + `<section class="jgtools" aria-label="${w[1]}">`
    + card('/photo-resizer', 'linear-gradient(140deg,#f59e0b 0%,#ea580c 55%,#b45309 100%)', 'rgba(234,88,12,.35)', PHOTO_ART, w[2], w[3], w[4])
    + card('/age-calculator', 'linear-gradient(140deg,#3b82f6 0%,#1d4ed8 55%,#1e3a8a 100%)', 'rgba(29,78,216,.35)', AGE_ART, w[5], w[6], w[7])
    + `</section>`;
};
const RELATED_RES = { en: 'Latest results and hall tickets', hi: 'ताज़ा रिजल्ट और एडमिट कार्ड', te: 'తాజా ఫలితాలు, హాల్ టికెట్లు' };
// plain links to the same page in the other languages: the buttons at the top are not links, so Google could not follow them
const READ_IN = { en: 'Read this page in', hi: 'यह पेज पढ़ें', te: 'ఈ పేజీని చదవండి' }, LANG_NAME = { en: 'English', hi: 'हिन्दी', te: 'తెలుగు' };
const langLinks = (r, art, l) => { const o = LANGS.filter(x => x !== l && art.includes(`id="${x}"`)); return o.length && !(r.category === 'guide' && r.details_json?.article_url) ? `<p class="jgend" style="font-weight:400">${READ_IN[l] || READ_IN.en}: ${o.map(x => `<a href="${pathOf(r, x)}" hreflang="${x}" lang="${x}">${LANG_NAME[x]}</a>`).join(' · ')}</p>` : ''; };
const relatedBlock = (r, a, l) => a.length ? `<div class="jgend"><h2 style="font-size:20px;margin:16px 0 6px">${(r.category === 'result' || r.category === 'admit' ? RELATED_RES : RELATED)[l] || RELATED.en}</h2><ul style="padding-left:20px;margin:0">${a.map(x => `<li style="margin:6px 0"><a href="${pathOf(x, l === 'en' || !(l === 'te' ? x.title_te : x.title_hi) ? 'en' : l)}">${esc(titleOf(x, l))}</a>${x.last_date ? ` <span style="color:#b3122e;font-weight:600;font-size:14px">(${esc(x.last_date)})</span>` : ''}</li>`).join('')}</ul></div>` : '';

// The five menu pages (/jobs, /results, /admit-cards, /admissions, /how-to-prepare) open the app as before, but the
// first HTML already has the page's own title, description, main address and a plain list of its posts with links.
// The app draws over it when it starts, so readers see the same page; Google no longer sees a copy of the home page.
export const TABS = {
  jobs: { kind: 'job', title: Y => `Latest Government Jobs ${Y}: Open Notifications with Last Dates`, h1: 'Latest government jobs', desc: 'Open government job notifications from all over India, with posts, qualification, pay, last date and the official link. In English, Telugu and Hindi.' },
  results: { kind: 'result', title: Y => `Government Exam Results ${Y}: Latest Results and Merit Lists`, h1: 'Latest government exam results', desc: 'Latest results, merit lists and selection lists of government exams, with the date released and the official link.' },
  'admit-cards': { kind: 'admit', title: Y => `Admit Cards ${Y}: Hall Ticket Download Links and Exam Dates`, h1: 'Admit cards and hall tickets', desc: 'Admit cards (hall tickets) of government exams, with the exam date and the official download link.' },
  admissions: { kind: 'admission', title: Y => `Admissions ${Y}: Schools, Gurukul and College Admission Notices`, h1: 'Admissions open now', desc: 'Open admission notices for government schools, gurukuls and colleges, with eligibility, last date and the official link.' },
  scholarships: { kind: 'scholarship', title: Y => `Scholarships ${Y}: Open Scholarships with Last Dates`, h1: 'Scholarships open now', desc: 'Open scholarships for school, college and university students, with eligibility, amount, last date and the official link.' },
  'how-to-prepare': { kind: 'guide', title: () => 'How to Become: Career Guides, Syllabus and Study Plans', h1: 'How to become a government officer', desc: 'Career guides for government jobs, such as how to become an IAS officer: eligibility, syllabus, exam pattern and study plans.' },
};
let shellHtml = null;
export function tabPage(name, list, base) {
  const g = TABS[name], Y = new Date().getFullYear(), url = SITE + '/' + name;
  const a = list.filter(r => shown(r) && r.category === g.kind && (g.kind === 'result' || g.kind === 'guide' || !isClosed(r))).slice(0, g.kind === 'result' ? 40 : 200);
  const title = `${g.title(Y)} | JobGuruWorld`;
  const body = HOME_CSS + `<header class="jgs-top"><a href="/">JobGuru<b>World</b></a></header><main class="jgs"><h1>${esc(g.h1)}</h1><p style="margin:12px 0">${esc(g.desc)}</p>${a.length ? `<ul style="list-style:none">${a.map(li).join('')}</ul>` : '<p>Nothing is open here right now. <a href="/latest">See everything open now</a>.</p>'}${BROWSE}</main>`;
  return injectShell(base, title, g.desc, url, body);
}
function injectShell(base, title, desc, url, body, head = '') {
  const set = (h, re, v) => re.test(h) ? h.replace(re, v) : h.replace(/<\/head>/i, v + '</head>');
  let h = base;
  h = set(h, /<title>[\s\S]*?<\/title>/i, `<title>${esc(title)}</title>`);
  h = set(h, /<meta name="description"[^>]*>/i, `<meta name="description" content="${esc(desc)}">`);
  h = set(h, /<link rel="canonical"[^>]*>/i, `<link rel="canonical" href="${url}">`);
  h = h.replace(/<meta property="og:url"[^>]*>/i, `<meta property="og:url" content="${url}">`).replace(/<meta property="og:title"[^>]*>/i, `<meta property="og:title" content="${esc(title)}">`).replace(/<meta property="og:description"[^>]*>/i, `<meta property="og:description" content="${esc(desc)}">`);
  if (head) h = h.replace(/<\/head>/i, head + '</head>');
  return h.replace(/<div id="root">[\s\S]*<\/div>(\s*<\/body>)/i, (m, end) => `<div id="root">${body}</div>${end}`);
}
// owner, 1 Jan 2027 ("Make it faster"): on the app's pages the RRB Group D poster (the same original poster, RRB_IMG in App.jsx)
// starts loading with the page instead of waiting for the app; only until RRB applications close
const RRB_POSTER = '/images/rrb-group-d-2026-27-aspirants', RRB_POSTER_END = Date.parse('2027-02-03T23:59:00+05:30');
const rrbPreload = h => typeof h !== 'string' || Date.now() > RRB_POSTER_END ? h : h.replace(/<\/head>/i, `<link rel="preload" as="image" href="${RRB_POSTER}-700.webp" imagesrcset="${RRB_POSTER}-480.webp 480w, ${RRB_POSTER}-700.webp 700w, ${RRB_POSTER}.webp 900w" imagesizes="(max-width:720px) 100vw, 860px" fetchpriority="high"></head>`);
// owner, 1 Jan 2027 ("Show it sooner"): the same original RRB Group D poster also shows in the first view of topic pages,
// so it appears with the job list instead of waiting for the app; the app's own box replaces it when the app starts
const rrbFirst = () => Date.now() > RRB_POSTER_END ? '' : `<a href="/job/242-rrb-group-d-notification-2026" style="display:block;max-width:860px;margin:12px auto 0;border-radius:12px;overflow:hidden;background:#0a1f3d;color:#fff;text-decoration:none"><span style="display:block;padding:12px 16px;font-size:18px;font-weight:800;color:#f59e0b">RRB Group D 2026: 35,600 Posts <span style="color:#fff;font-size:15px;font-weight:400">Read full details →</span></span><img src="${RRB_POSTER}-700.webp" srcset="${RRB_POSTER}-480.webp 480w, ${RRB_POSTER}-700.webp 700w, ${RRB_POSTER}.webp 900w" sizes="(max-width:720px) 100vw, 860px" alt="RRB Group D 2026-27: 35,600 posts" width="700" height="368" fetchpriority="high" decoding="async" style="display:block;width:100%;height:auto"></a>`;
async function appShell(req) {
  // a test copy (*.vercel.app) reads its own app page; the live site reads www.jobguruworld.com
  const h = String(req?.headers?.host || ''), from = /(^|\.)vercel\.app$/.test(h) ? 'https://' + h : SITE;
  // a test copy is locked behind the owner's Vercel sign-in: pass her own sign-in cookie along, so the copy can read its own app page
  if (!shellHtml) { try { const b = await fetch(from + '/index.html', from === SITE ? {} : { headers: { cookie: String(req?.headers?.cookie || '') } }); const t = b.ok ? await b.text() : ''; if (/<div id="root">/.test(t) && /<script/.test(t)) shellHtml = t; } catch (e) { console.error(e); } }
  return shellHtml;
}

// The front page (Dec 25 fix): the first HTML already lists the newest jobs, results, hall tickets and admissions,
// so Google finds new posts on the page it visits most. The app draws the same page over it when it starts.
// the first view of the front page, before the app takes over: in the site's colours, one job per row
const HOME_CSS = `<style>
.jgs-top{background:#0a1f3d;padding:14px 18px;border-bottom:3px solid #f59e0b}
.jgs-top a{color:#fff;font-size:20px;font-weight:800;text-decoration:none}.jgs-top b{color:#f59e0b}
.jgs{max-width:760px;margin:0 auto;padding:18px 14px 40px;line-height:1.5;color:#0a1f3d;background:#f8fafc}
.jgs h1{font-size:22px;line-height:1.3;margin-bottom:8px}.jgs>p{color:#475569;font-size:14px;margin-bottom:6px}
.jgs h2{font-size:18px;margin:24px 0 10px;padding:8px 12px;background:#1a3c6e;color:#fff;border-radius:8px}
.jgs ul{list-style:none}.jgs li{background:#fff;border:1px solid #e2e8f0;border-left:4px solid #f59e0b;border-radius:8px;padding:10px 12px;margin-bottom:8px}
.jgs li a{display:block;font-size:15px;font-weight:700;color:#0a1f3d;text-decoration:none;line-height:1.35}
.jgs li span{display:block;font-size:13px;margin-top:3px;color:#334155}.jgs li .d{color:#dc2626;font-weight:600}
.jgs .more{margin:4px 0 8px}.jgs .more a{color:#2563eb;font-weight:700;text-decoration:none}
.jgs a{color:#2563eb}
</style>`;
export function homePage(list, base) {
  const open = list.filter(r => shown(r) && !isClosed(r)), Y = new Date().getFullYear();
  const part = (h, a, more) => a.length ? `<h2>${h}</h2><ul>${a.map(li).join('')}</ul><p class="more"><a href="${more}">See all ${h.toLowerCase()} →</a></p>` : '';
  const res = list.filter(r => shown(r) && r.category === 'result').slice(0, 15);
  // open jobs with 100 or more posts stay listed here until their last date, biggest first, so Google always finds them (27 Dec 2026)
  const posts = r => parseInt(String(r.vacancies || '').replace(/,/g, ''), 10) || 0;
  const jobs = open.filter(r => r.category === 'job'), big = jobs.filter(r => posts(r) >= 100).sort((x, y) => posts(y) - posts(x)).slice(0, 30);
  const body = HOME_CSS + `<header class="jgs-top"><a href="/">JobGuru<b>World</b></a></header><main class="jgs"><h1>Latest Government Jobs ${Y}, Results and Hall Tickets</h1><p style="margin:12px 0">Central government and state government jobs from all over India, in English, Hindi and Telugu, with last dates and official links.</p>`
    + part('Big jobs', big, '/jobs')
    + part('Latest jobs', jobs.filter(r => !big.includes(r)).slice(0, 40), '/jobs')
    + part('Job news', list.filter(r => r.category === 'news' && r.hide !== 'true' && Date.now() - Date.parse(r.created_at) < 45 * DAY).slice(0, 6), '/job-news')
    + part('Results', res, '/results')
    + part('Hall tickets', open.filter(r => r.category === 'admit').slice(0, 15), '/admit-cards')
    + part('Admissions', open.filter(r => r.category === 'admission').slice(0, 10), '/admissions')
    + `${BROWSE}</main>`;
  return injectShell(base, 'JobGuru World: Latest Govt Jobs 2026-27 in Telangana, AP and India, Results, Hall Tickets', 'JobGuru World (jobguruworld.com): latest central and state government jobs 2026, results, hall tickets and admissions in Telugu, Hindi and English, with last dates.', SITE + '/', body);
}

// one lasting page for each big exam, e.g. /rrb-group-d (facts in api/exams.js; the site's own posts on it are added by themselves)
export function examPage(key, list) {
  const x = EXAMS[key], url = SITE + '/' + key;
  const posts = list.filter(r => KIND[r.category] && shown(r) && x.match.test(r.title_en || '')).slice(0, 8).map(r => ({ href: pathOf(r, 'en'), title: r.title_en }));
  const crumbs = ld({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: LANDING[x.topic].label, item: SITE + '/' + x.topic }, { '@type': 'ListItem', position: 3, name: x.name, item: url }] });
  return shell(x.title, x.desc, url, crumbs + examBody(key, esc, posts), `<meta property="og:title" content="${esc(x.title)}"><meta property="og:description" content="${esc(x.desc)}"><meta property="og:url" content="${url}">`);
}
// Short list for Google (owner's yes, 28 Dec 2026): job, admission, scholarship and guide pages only, English, plus Telugu for
// Telangana and AP posts; results, hall tickets and other language copies stay open on the site but are left out here.
// Big jobs (1,000 or more posts) come first, biggest first; then the guides; the rest follow, newest first.
const SM_KINDS = ['job', 'admission', 'scholarship', 'guide'];
const postsOf = r => +String(r.vacancies ?? '').replace(/[^0-9]/g, '') || 0;
function mapPosts(open) {
  const keep = open.filter(r => SM_KINDS.includes(r.category));
  const isBig = r => r.category !== 'guide' && postsOf(r) >= 1000;
  const big = keep.filter(isBig).sort((a, b) => postsOf(b) - postsOf(a));
  const guides = keep.filter(r => r.category === 'guide');
  const rest = keep.filter(r => !isBig(r) && r.category !== 'guide').sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
  const tgap = r => /telangana|andhra/i.test(`${r.state || ''} ${r.jreg || ''}`);
  // very big all-India posts (10,000 or more) are searched in every language: their Telugu and Hindi pages are listed too (28 Dec 2026)
  const huge = r => r.category !== 'guide' && postsOf(r) >= 10000 && r.title_te && r.title_hi;
  return [...big, ...guides, ...rest].flatMap(r => r.article_url ? [[r, 'te']] : [[r, 'en'], ...((r.category === 'guide' || tgap(r) || huge(r)) && r.title_te ? [[r, 'te']] : []), ...(huge(r) ? [[r, 'hi']] : [])]);
}
export function sitemap(list) {
  const u = (loc, mod) => `<url><loc>${loc}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ''}</url>`;
  const open = list.filter(r => KIND[r.category] && shown(r) && !isClosed(r)); // drafts (category "preview") are never listed
  const topics = Object.keys(LANDING).filter(k => list.some(r => shown(r) && LANDING[k].kinds.includes(r.category) && (r.category === 'result' || r.category === 'key' || !isClosed(r)) && LANDING[k].test(r)));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${u(SITE + '/')}${u(SITE + '/jobs-by-state')}${['jobs', 'admissions', 'scholarships', 'admit-cards', 'results', 'how-to-prepare', 'about', 'contact', 'privacy', 'disclaimer', 'terms', 'photo-resizer', 'age-calculator', 'post-a-job', ...(open.filter(r => /^private/i.test(r.sub_category || '')).length >= 3 ? ['private-jobs'] : [])].map(n => u(SITE + '/' + n)).join('')}${Object.keys(EXAMS).filter(k => k !== 'rrb-group-d').map(k => u(SITE + '/' + k, new Date(EXAMS[k].updated + ' UTC').toISOString().slice(0, 10))).join('')}${topics.map(k => u(SITE + '/' + k)).join('')}${[...Object.keys(LIST_NAMES), ...Object.keys(ROLES)].filter(k => k === 'no-exam-jobs' || listParts(k, list).n >= 3).map(k => u(SITE + '/' + k)).join('')}${mapPosts(open).map(([r, l]) => u(SITE + pathOf(r, l), r.created_at)).join('')}</urlset>`;
}

export default async function handler(req, res) {
  const { p, l } = req.query;
  // test address (?sharetest=1) on any page: the small square JG logo in WhatsApp previews, before the owner's yes (25 Dec 2026)
  // test link (?og=wide): the wide 1200x630 picture with a small logo, to compare in WhatsApp with the small square one (25 Dec 2026)
  const ogTest = h => req.query.og !== 'wide' || typeof h !== 'string' ? h : h.replace(/og-logo-200\.jpg/g, 'og-image-1200x630.jpg').replace(/(og:image:width" content=")200/g, '$11200').replace(/(og:image:height" content=")200/g, '$1630');
  // phones: the font sheet in stored articles no longer holds up the first view; text shows at once, fonts follow (owner's yes, 26 Dec 2026)
  const fontsLate = h => typeof h !== 'string' ? h : h.replace(/<link (?![^>]*\bmedia=)([^>]*href="https:\/\/fonts\.googleapis\.com\/css2[^"]*"[^>]*?)\s*\/?>/g, (m, a) => `<link ${a} media="print" onload="this.media='all'"><noscript>${m}</noscript>`);
  const html = (code, body, age = 300, swr = 3600) => { body = fontsLate(ogTest(body)); res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.setHeader('Cache-Control', code === 200 ? `public, s-maxage=${age}, stale-while-revalidate=${swr}` : 'no-store'); res.status(code).send(body); };
  try {
    if (p === 'sitemap') {
      const x = sitemap(await allRows());
      res.setHeader('Content-Type', 'application/xml; charset=utf-8'); res.setHeader('Cache-Control', 'public, s-maxage=600');
      return res.status(200).send(x);
    }
    // owner, 25 Dec 2026: a first-time visitor sees their state's language. Only the visitor's region code from Vercel, nothing stored here.
    if (p === 'region') {
      res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'private, no-store');
      return res.status(200).send(JSON.stringify({ c: String(req.headers['x-vercel-ip-country'] || ''), r: String(req.headers['x-vercel-ip-country-region'] || '') }));
    }
    if (p === 'home') {
      // never fails: without the list or the app page, the front page still opens as before
      // speed (26 Dec 2026): the app page, the list and the app's lists are asked for at the same time, not one after another
      // speed (30 Dec 2026): only open jobs and admissions ride along, since the front page shows nothing else; closed posts,
      // results and hall tickets load on their own tabs. This keeps the front page light on phones.
      const seedRun = rows('select=' + APP_LIST_COLS + '&category=in.(job,admission)&order=created_at.desc&limit=1000').then(a => a.filter(r => !isClosed(r))); seedRun.catch(() => {});
      const listRun0 = allRows(); listRun0.catch(() => {});
      const base = await appShell(req);
      let list = []; try { list = await listRun0; } catch (e) { console.error(e); if (base) return html(200, base, 60); }
      // without the app page, a plain page with the same lists (never another copy's app page, whose scripts would not load here)
      if (!base) { const x = homePage(list, '<head></head><body><div id="root"></div></body>'); const body = (x.match(/<div id="root">([\s\S]*)<\/div>\s*<\/body>/) || [])[1] || ''; return html(200, shell('JobGuru World: Latest Govt Jobs 2026-27 in Telangana, AP and India, Results, Hall Tickets', 'Latest central and state government jobs, results, hall tickets and admissions from all over India, with last dates.', SITE + '/', body.replace(/^<main[^>]*>|<\/main>$/g, '')), 60); }
      let page = homePage(list, base);
      // speed (owner's yes, 25 Dec 2026): the app's own lists ride along in the page, so a first-time visitor (from WhatsApp)
      // sees jobs at once instead of waiting for a second trip to the database. The app still refreshes them in the background.
      try {
        const seed = await seedRun;
        const by = {}; for (const r of seed) (by[r.category] = by[r.category] || []).push(r);
        page = page.replace(/<\/body>(?![\s\S]*<\/body>)/i, `<script>window.__jgList=${JSON.stringify(by).replace(/</g, '\\u003c')}</script></body>`); // at the end, so the page shows before the list is read (26 Dec 2026)
      } catch (e) { console.error(e); }
      // speed (26 Dec 2026): a visitor gets the saved front page at once, even when nobody opened it for a while; Vercel makes
      // a fresh copy in the background, and the app itself brings the newest lists a moment after it opens
      return html(200, page, 300, 86400);
    }
    if (p === 'postjob' || p === 'approve') {
      const u = process.env.REACT_APP_SUPABASE_URL || process.env.SUPABASE_URL, k = process.env.REACT_APP_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
      if (p === 'approve') { res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.setHeader('Cache-Control', 'no-store'); return res.status(200).send(shell('Approve jobs | JobGuruWorld', '', '', approvePage(u, k), '<meta name="robots" content="noindex,nofollow">')); }
      return html(200, shell('Post Your Job Free | JobGuruWorld', 'Private companies and government offices can list their jobs free on JobGuruWorld. Every job is checked before it is shown.', SITE + '/post-a-job', postJobPage(u, k)));
    }
    if (p === 'private') {
      const a = (await allRows()).filter(r => /^private/i.test(r.sub_category || '') && r.category === 'job' && shown(r) && !isClosed(r));
      return html(200, shell('Private Jobs: Latest Openings with Apply Links | JobGuruWorld', 'Private company jobs with place, experience, salary and the company\'s own apply link. Search and filter by state, experience, salary and education.', SITE + '/private-jobs', '<h1>Private jobs</h1><p>Jobs in private companies all over India. The Apply button opens the company\'s own website or email.</p>' + privateList(a, esc, pathOf), a.length < 3 ? '<meta name="robots" content="noindex,follow">' : ''), 60);
    }
    if (p === 'latest') return html(200, latestPage(await allRows()));
    if (p === 'states') return html(200, statesPage());
    if (p === 'list' && isListPage(req.query.key)) { const list = await allRows(); return html(200, listPage(req.query.key, list, req.query.key === 'no-exam-jobs' ? await noExamIds() : [])); }
    if (p === 'exam' && EXAMS[req.query.key]) { let list = []; try { list = await allRows(); } catch (e) { console.error(e); } return html(200, examPage(req.query.key, list), list.length ? 300 : 30); }
    if (p === 'tab' && TABS[req.query.name]) {
      // speed for WhatsApp links (27 Dec 2026): the same as the topic pages. Everything is asked for at the same time and the app's list rides along
      const seedRun = rows('select=' + APP_LIST_COLS + '&category=eq.' + TABS[req.query.name].kind + '&order=created_at.desc&limit=1000'); seedRun.catch(() => {});
      const listRun = allRows(); listRun.catch(() => {});
      await appShell(req);
      const list = await listRun;
      // if the app's page could not be read, the same list is served as a plain page, so the address never fails
      if (!shellHtml) { const g = TABS[req.query.name]; return html(200, shell(`${g.title(new Date().getFullYear())} | JobGuruWorld`, g.desc, SITE + '/' + req.query.name, tabPage(req.query.name, list, '<div id="root"></div></body>').replace(/^<div id="root">|<\/div><\/body>$/g, '')), 60); }
      let page = rrbPreload(tabPage(req.query.name, list, shellHtml));
      try {
        const by = { [TABS[req.query.name].kind]: await seedRun };
        page = page.replace(/<\/body>(?![\s\S]*<\/body>)/i, () => `<script>window.__jgList=${JSON.stringify(by).replace(/</g, '\\u003c')}</script></body>`);
      } catch (e) { console.error(e); }
      return html(200, page, 300, 86400);
    }
    if (p === 'topic' && LANDING[req.query.key]) {
      // speed for WhatsApp links (owner, 26 Dec 2026): the page, its list and the app's lists are asked for at the same time;
      // the app's lists ride along so the jobs show at once, and visitors get the saved copy while a fresh one is made
      const seedRun = rows('select=' + APP_LIST_COLS + '&category=in.(job,result,admit,admission)&order=created_at.desc&limit=1000').then(a => a.filter(r => r.category === 'result' || !isClosed(r))); seedRun.catch(() => {});
      const listRun = allRows(); listRun.catch(() => {});
      const base = await appShell(req), list = await listRun;
      // if the app's page could not be read, the plain topic page is served, so the address never fails
      if (!base) return html(200, landingPage(req.query.key, list), 60);
      let page = rrbPreload(topicPage(req.query.key, list, base));
      try {
        // speed (1 Jan 2027, owner's WhatsApp status link): only this page's own posts ride along (about 20 KB, not 390 KB);
        // the app still loads the full lists by itself a moment later, as before
        const g = LANDING[req.query.key], mine = r => { try { return g.kinds.includes(r.category) && g.test(r); } catch (e) { return true; } };
        const seed = (await seedRun).filter(mine), by = {}; for (const r of seed) (by[r.category] = by[r.category] || []).push(r);
        page = page.replace(/<\/body>(?![\s\S]*<\/body>)/i, `<script>window.__jgList=${JSON.stringify(by).replace(/</g, '\\u003c')}</script></body>`); // at the end, so the page shows before the list is read (26 Dec 2026)
      } catch (e) { console.error(e); }
      return html(200, page, 300, 86400);
    }
    if (p === 'page') { const g = PAGES[req.query.name]; if (g) return html(200, shell(g.title, g.desc, SITE + '/' + req.query.name, g.body), 3600); }
    const lang = LANGS.includes(l) ? l : 'en';
    // /job/151 and /job/151-any-words both open post 151; old or short addresses move to the full readable one
    const gd = String(req.query.guide || ''), asked = gd ? String(GUIDE_ID[gd] || '') : String(req.query.slug || req.query.id || ''), id = (asked.match(/^(\d{1,9})(?:-|$)/) || [])[1];
    // a duplicate post that was removed sends its readers and Google to the post that was kept (her Dec 25 ask: delete duplicates)
    const MOVED = { 238: 187, 330: 228, 35: 259, 509: 314, 515: 313, 393: 217, 510: 317, 548: 318 }; // 509 and 515: same notices as 314 and 313 (Google fixes, 30 Dec 2026); 393, 510, 548: doubles removed 1 Jan 2027, their old addresses go to the kept copies
    if (id && MOVED[id]) { const k = (await rows(`select=*&id=eq.${MOVED[id]}`))[0]; if (k) { res.setHeader('Location', pathOf(k, lang)); res.setHeader('Cache-Control', 'public, s-maxage=3600'); return res.status(301).end(); } }
    if (id) allRows().catch(() => {}); // asked for at the same time as the post
    const r = id ? (await rows(`select=*&id=eq.${id}`))[0] : null;
    if (r && KIND[r.category]) {
      const want = pathOf(r, lang);
      if ((gd ? '/guide/' + gd : '/job/' + asked) !== want.replace(/^\/(te|hi)/, '')) { res.setHeader('Location', want); res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400'); /* an old shared address answers at once from the saved copy */ return res.status(301).end(); }
    }
    let art = r?.details_json?.article_html || '';
    if (r && !art && /^\/guides\/[\w-]+\.html$/.test(r.details_json?.article_url || '')) {
      const g = await fetch(SITE + r.details_json.article_url); if (g.ok) art = await g.text();
    }
    if (!art) return html(404, shell('Page not found | JobGuruWorld', '', '', '<h1>This page is not available</h1><p>The notice may have been removed. <a href="/latest">See what is open now</a>.</p>', '<meta name="robots" content="noindex">'));
    // a post written without Telugu (other states' jobs, since 23 Dec 2026) has no Telugu page: /te/ opens the English one
    if (r && KIND[r.category] && r.category !== 'guide' && lang !== 'en' && !art.includes(`id="${lang}"`)) { res.setHeader('Location', pathOf(r, 'en')); res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400'); return res.status(301).end(); }
    // the article never waits more than a quarter second for the related-jobs list; a page saved without it is made again after 30 seconds (27 Dec 2026)
    let more = [], late = false;
    if (KIND[r.category] && r.category !== 'guide') {
      let timer;
      try {
        const list = await Promise.race([allRows(), new Promise(ok => { timer = setTimeout(() => ok(null), 250); })]);
        if (list) more = related(r, list); else late = true;
      } catch (e) { late = true; } finally { clearTimeout(timer); }
    }
    if (r.category === 'job') art = withPlace(art, placeOf(r));
    art = readableLinks(art);
    // the article's Google Fonts stylesheet no longer holds up the page: the text shows at once in the phone's own font and the Telugu/Hindi font swaps in when it arrives (WhatsApp links opened slowly, 31 Dec 2026)
    art = art.replace(/<link\s+href="(https:\/\/fonts\.googleapis\.com\/css2\?[^"]+)"\s+rel="stylesheet"\s*\/?>/g, (m, u) => `<link rel="stylesheet" href="${u}" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="${u}"></noscript>`);
    art = art.replace(/sizes="\(max-width: 720px\) 100vw, 680px"/g, 'sizes="(max-width: 720px) 60vw, 680px"'); // phones take the small picture (26 KB, not 62 KB)
    const page = jobPage(r, art, lang).replace(/<p class="jgend"><a href="\/latest">/, m => (r.category === 'guide' ? '' : toolCards(lang)) + langLinks(r, art, lang) + relatedBlock(r, more, lang) + stateLink(r, lang) + m);
    return html(200, page, KIND[r.category] ? (late ? 30 : 300) : 1, KIND[r.category] ? 86400 : 600); // job pages: the saved copy at once, a fresh one made in the background (26 Dec 2026)
  } catch (e) {
    console.error(e);
    return html(503, shell('Please try again | JobGuruWorld', '', '', '<h1>The page did not load</h1><p>Please try again in a minute, or <a href="/">open the home page</a>.</p>', '<meta name="robots" content="noindex">'));
  }
}
