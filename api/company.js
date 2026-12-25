// Free job listing by companies and offices, and the private jobs page (owner's ask, 25 Dec 2026).
// /post-a-job    the form. Everything sent waits in a private table; nothing is shown until the owner approves it.
// /approve-jobs  the owner's page (password chosen by her). Not linked anywhere and not in Google.
// /private-jobs  private jobs with search and filters.
const STATES = ['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Delhi','Goa','Gujarat','Haryana','Himachal Pradesh','Jammu and Kashmir','Jharkhand','Karnataka','Kerala','Ladakh','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Puducherry','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Andaman and Nicobar','Chandigarh','Dadra Nagar Haveli and Daman Diu','Lakshadweep','All India'];
export const EXPS = ['Fresher', 'Up to 1 year', '1 to 3 years', '3 to 5 years', '5 to 10 years', 'More than 10 years'];
// owner, 25 Dec 2026: full list of qualifications, clear work places, IT skills, and AI tools named by purpose
const EDU_GROUPS = [
  ['School', ['No study needed', '10th pass', '12th pass']],
  ['Technical', ['ITI', 'Diploma', 'Computer course (DCA, PGDCA)']],
  ['Computer and engineering degrees', ['B.Tech. or B.E. (Computer Science, IT, AI)', 'B.Tech. or B.E. (any branch)', 'BCA', 'B.Sc. Computer Science or IT', 'MCA', 'M.Tech. or M.E.']],
  ['Other degrees', ['Any degree', 'B.A.', 'B.Com.', 'B.Sc.', 'BBA', 'Any postgraduate degree', 'M.A.', 'M.Com.', 'M.Sc.', 'MBA', 'Ph.D.']],
  ['Professional', ['B.Ed. or D.El.Ed.', 'Nursing (GNM, B.Sc. Nursing)', 'Pharmacy (D.Pharm., B.Pharm.)', 'Medical (MBBS, BDS, AYUSH)', 'Law (LLB)', 'CA, CMA or CS', 'Design or animation course', 'Hotel management', 'Other professional degree']],
];
export const EDUS = EDU_GROUPS.flatMap(g => g[1]);
const TYPES = ['Full time', 'Part time', 'Contract', 'Internship', 'Freelance', 'Walk-in interview'], MODES = ['Office only', 'Home only (work from home)', 'Hybrid (some days office, some days home)', 'Field work (travel)'];
// kind of work, with skills that can be added with one tap
const AREAS = {
  'IT and software': ['Python', 'Java', 'JavaScript', 'React', 'Node.js', 'SQL', '.NET', 'PHP', 'Android', 'Flutter', 'Git', 'Software testing', 'AWS', 'Azure', 'DevOps', 'Cyber security', 'SAP', 'Salesforce'],
  'AI, data and analytics': ['Python', 'SQL', 'Machine learning', 'Deep learning', 'Generative AI', 'Prompt writing', 'AI agents', 'RAG', 'MCP', 'AI governance', 'Data analysis', 'Power BI', 'Tableau', 'Excel', 'Statistics'],
  'Design, DTP and video': ['Photoshop', 'Illustrator', 'InDesign', 'CorelDRAW', 'PageMaker', 'Canva', 'Figma', 'Premiere Pro', 'After Effects', 'Telugu typing', 'Hindi typing', 'English typing'],
  'Digital marketing and content': ['SEO', 'Google Ads', 'Meta Ads', 'Social media', 'Content writing', 'Email marketing', 'WordPress', 'Google Analytics'],
  'Office, admin and data entry': ['MS Word', 'Excel', 'PowerPoint', 'Computer typing', 'Data entry', 'Email writing', 'Filing'],
  'Accounts and finance': ['Tally', 'GST', 'Excel', 'Accounts', 'Income tax', 'Payroll', 'Billing'],
  'Sales, customer care and BPO': ['Good speaking', 'Telecalling', 'Customer support', 'Field sales', 'English', 'Hindi', 'Telugu'],
  'Teaching and training': ['Classroom teaching', 'Online teaching', 'Lesson planning', 'Spoken English', 'Smart board'],
  'Hospital and health': ['Patient care', 'Nursing', 'Lab work', 'Pharmacy', 'Medical billing', 'First aid'],
  'Engineering and factory': ['AutoCAD', 'SolidWorks', 'CNC machine', 'Machine operation', 'Quality check', 'Site supervision', 'Safety'],
  'Driving, delivery and security': ['Two-wheeler licence', 'Car licence', 'Heavy vehicle licence', 'Own bike', 'Local routes', 'Smartphone use'],
  'Hotel, shop and house work': ['Cooking', 'Serving', 'Housekeeping', 'Billing', 'Store work'],
  'Other work': [],
};
// owner, 25 Dec 2026: the tools companies use most, by purpose (chat, coding and video tools checked in 2026 surveys)
const AI = [
  ['Everyday office work', ['ChatGPT', 'Microsoft Copilot', 'Claude', 'Gemini', 'Grammarly', 'Notion AI']],
  ['Research and study', ['Perplexity', 'NotebookLM']],
  ['Coding', ['Claude Code', 'GitHub Copilot', 'Codex', 'Cursor', 'Gemini Code Assist']],
  ['Images and design', ['Canva AI', 'Adobe Firefly', 'Midjourney', 'Figma AI']],
  ['Video', ['HeyGen', 'Synthesia', 'Runway', 'Google Veo']],
  ['Voice', ['ElevenLabs']],
  ['Data and reports', ['Power BI Copilot', 'Copilot in Excel', 'Tableau AI']],
  ['Sales and customer care', ['Salesforce Agentforce', 'HubSpot AI', 'Zendesk AI']],
  ['Meeting notes', ['Zoom AI Companion', 'Otter', 'Fireflies']],
  ['Automation', ['Zapier', 'Make', 'n8n', 'Power Automate', 'UiPath']],
  ['Building AI apps and agents', ['OpenAI API', 'Claude API', 'Gemini API', 'AWS Bedrock', 'Azure AI', 'Google Vertex AI', 'LangChain', 'LangGraph', 'CrewAI', 'Hugging Face', 'PyTorch', 'TensorFlow']],
];
// the groups shown first for each kind of work; "Show all AI tools" opens the rest
const AI_FOR = {
  'IT and software': [0, 2, 9, 10], 'AI, data and analytics': [0, 2, 6, 9, 10], 'Design, DTP and video': [0, 3, 4, 5], 'Digital marketing and content': [0, 1, 3, 4, 5, 7],
  'Office, admin and data entry': [0, 6, 8, 9], 'Accounts and finance': [0, 6, 9], 'Sales, customer care and BPO': [0, 7, 8], 'Teaching and training': [0, 1, 3, 4], 'Hospital and health': [0, 1], 'Engineering and factory': [0, 1, 6],
};
const AI_NEED = ['Not needed', 'Good to have', 'Must have'];
const groupOpts = g => g.map(([n, a]) => `<optgroup label="${n}">${a.map(x => `<option>${x}</option>`).join('')}</optgroup>`).join('');
const opts = a => a.map(x => `<option>${x}</option>`).join('');
const CSS = `<style>.pf{font-size:17px;color:#14213d}.pf h2{margin:28px 0 6px}.pf label{display:block;font-weight:700;margin:14px 0 0}.pf label small{font-weight:400;color:#475569;font-size:15px}.pf input,.pf select,.pf textarea{display:block;width:100%;box-sizing:border-box;margin-top:5px;padding:11px 12px;font:400 17px/1.4 system-ui,sans-serif;border:1px solid #94a3b8;border-radius:8px;background:#fff;color:#14213d}.pf textarea{min-height:150px}.pf input:focus,.pf select:focus,.pf textarea:focus,.pf button:focus-visible{outline:3px solid #f59e0b;outline-offset:1px}.pf .two{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}.pf .tick{display:flex;gap:10px;font-weight:400;align-items:flex-start}.pf .tick input{width:22px;height:22px;flex:none;margin:2px 0 0}.pf .chips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0}.pf .chips button{border:1px solid #94a3b8;background:#fff;color:#123a7a;border-radius:999px;padding:8px 14px;font:600 15px/1.2 system-ui,sans-serif;cursor:pointer}.pf .chips button[aria-pressed=true]{background:#123a7a;border-color:#123a7a;color:#fff}.pf .ai{border:1px solid #cfd8e6;border-radius:12px;padding:4px 16px 16px;margin-top:14px;background:#f8fafc}.pf .ai h3{margin:14px 0 0;font-size:16px;color:#14213d}.pf .help{margin:6px 0 0;font-size:15px;color:#475569}.pf .bad{border:2px solid #b3122e}.pf .msg{margin:14px 0;padding:12px 14px;border-radius:8px;background:#fdecee;color:#8f1024;font-weight:700}.pf .msg.ok{background:#e8f7ee;color:#14532d}.btn{display:inline-block;border:0;border-radius:8px;padding:13px 22px;font:800 17px/1.2 system-ui,sans-serif;background:#15803d;color:#fff;cursor:pointer;text-decoration:none;margin:14px 10px 0 0}.btn.b2{background:#e4ecf8;color:#123a7a}.btn.red{background:#b3122e}.btn[disabled]{opacity:.6}.box{border:1px solid #cfd8e6;border-radius:12px;padding:14px 16px;margin:14px 0}.box h3{margin:0 0 4px;font-size:20px;color:#0a1f3d}.box p{margin:6px 0;overflow-wrap:anywhere}.box dl{display:grid;grid-template-columns:minmax(110px,auto) 1fr;gap:4px 14px;margin:10px 0;font-size:16px}.box dt{color:#475569}.box dd{margin:0;font-weight:600;overflow-wrap:anywhere}.warn{color:#8f1024;font-weight:700}.good{color:#14532d;font-weight:700}[hidden]{display:none!important}@media(max-width:560px){.pf .two{grid-template-columns:1fr}}</style>`;
const RPC = (u, k) => `var RPC=function(f,b){return fetch(${JSON.stringify(u + '/rest/v1/rpc/')}+f,{method:"POST",headers:{"Content-Type":"application/json",apikey:${JSON.stringify(k)},Authorization:"Bearer "+${JSON.stringify(k)}},body:JSON.stringify(b)}).then(function(r){return r.json().then(function(j){if(!r.ok)throw 0;return j;});});};`;
const L = (name, label, input, hint = '') => `<label>${label}${hint ? ` <small>${hint}</small>` : ''}${input.replace(/^<(\w+)/, `<$1 name="${name}"`)}</label>`;

export const postJobPage = (u, k) => `${CSS}<h1>Post Your Job Here FREE</h1>
<p>Private companies and government offices can list their jobs free. We check every job before it is shown on the website.</p>
<form class="pf" id="f" novalidate><h2>About the job</h2>
${L('kind', 'Who are you? *', '<select required><option value="">Choose</option><option>Private company</option><option>Government office</option></select>')}
${L('title', 'Job title *', '<input required maxlength="90" autocomplete="off">', 'Example: DTP Operator, Python Developer')}
${L('category', 'Kind of work *', `<select required><option value="">Choose</option>${opts(Object.keys(AREAS))}</select>`)}
<div class="two">${L('job_type', 'Job type *', `<select required><option value="">Choose</option>${opts(TYPES)}</select>`)}${L('work_mode', 'Where is the work done? *', `<select required><option value="">Choose</option>${opts(MODES)}</select>`)}
${L('place', 'City or town *', '<input required maxlength="100">')}${L('state', 'State *', `<select required><option value="">Choose</option>${opts(STATES)}</select>`)}
${L('experience', 'Experience *', `<select required><option value="">Choose</option>${opts(EXPS)}</select>`)}${L('education', 'Lowest qualification *', `<select required><option value="">Choose</option>${groupOpts(EDU_GROUPS)}</select>`)}</div>
${L('branch', 'Branch, subject or certificate', '<input maxlength="160">', 'Example: CSE or IT, AWS certificate, typing certificate')}
<div class="two">${L('salary', 'Salary', '<input maxlength="90">', 'Example: Rs. 15,000 to 20,000 a month')}${L('vacancies', 'Number of posts', '<input inputmode="numeric" maxlength="5">')}</div>
${L('skills', 'Key skills *', '<input required maxlength="400">', 'Write them, or tap the ones below')}
<div class="chips" id="sk" role="group" aria-label="Skills to add"></div>
${L('ai_need', 'AI skills *', `<select required><option value="">Choose</option>${opts(AI_NEED)}</select>`, 'Does the person need to use AI tools?')}
<div class="ai" id="ai"><p class="help">Tap the AI tools the person will use.</p>${AI.map(([n, a], i) => `<div class="g" data-i="${i}"><h3>${n}</h3><div class="chips" role="group" aria-label="${n}">${a.map(x => `<button type="button" aria-pressed="false" data-g="${n}">${x}</button>`).join('')}</div></div>`).join('')}<button type="button" class="btn b2" id="all">Show all AI tools</button>${L('ai_other', 'Other AI tool', '<input maxlength="100">')}</div>
${L('details', 'About the work *', '<textarea required maxlength="4000"></textarea>', 'Write what the person will do, work timings and who can apply')}
<h2>How to apply</h2><p>Give a link, an email, or both.</p>
<div class="two">${L('apply_url', 'Apply link', '<input type="url" maxlength="400" placeholder="https://">')}${L('apply_email', 'Apply email', '<input type="email" maxlength="120">', 'Shown on the website')}
${L('last_date', 'Last date to apply *', '<input type="date" required>', 'Within 90 days')}</div>
<h2>About the company or office</h2>
<div class="two">${L('company', 'Name *', '<input required maxlength="120" autocomplete="organization">')}${L('website', 'Official website *', '<input type="url" required maxlength="200" placeholder="https://">')}</div>
${L('about', 'A few lines about you', '<textarea maxlength="1000" style="min-height:90px"></textarea>')}
<h2>Contact person</h2><p>We use this only to check the job. It is not shown on the website.</p>
<div class="two">${L('contact_name', 'Your name *', '<input required maxlength="80" autocomplete="name">')}${L('contact_email', 'Your office email *', '<input type="email" required maxlength="120" autocomplete="email">')}
${L('contact_phone', 'Phone', '<input type="tel" maxlength="20" autocomplete="tel">')}</div>
<div hidden aria-hidden="true"><input name="fax" tabindex="-1" autocomplete="off"></div>
<label class="tick"><input type="checkbox" name="agree" value="yes"><span>This is a real job. We do not take any money from candidates. I am allowed to post it, and I agree to the <a href="/privacy">Privacy Policy</a>. *</span></label>
<div class="msg" id="m" role="alert" hidden></div><button class="btn" type="submit">See preview</button></form>
<div id="pv" hidden><h2>Check your job</h2><div class="box" id="pb"></div><div class="msg" id="m2" role="alert" hidden></div><button class="btn" id="go">Send for checking</button><button class="btn b2" id="ed">Change something</button></div>
<div class="pf" id="done" hidden><div class="msg ok" id="dm"></div><p>If the job is genuine, it will be shown on our <a href="/private-jobs">Private Jobs</a> page. For any question, write to supportjobguruworld@gmail.com.</p></div>
<script>(function(){${RPC(u, k)}var f=document.getElementById("f"),$=function(i){return document.getElementById(i)},p={};
var d=new Date(Date.now()+2*864e5),e=new Date(Date.now()+90*864e5),s=function(x){return new Date(x.getTime()+198e5).toISOString().slice(0,10)};f.last_date.min=s(d);f.last_date.max=s(e);
var A=${JSON.stringify(AREAS)},has=function(x){return f.skills.value.split(",").some(function(v){return v.trim().toLowerCase()===x.toLowerCase()})},sync=function(){Array.prototype.forEach.call($("sk").children,function(b){b.setAttribute("aria-pressed",String(has(b.textContent)))})};
f.category.onchange=function(){var c=$("sk");c.textContent="";(A[f.category.value]||[]).forEach(function(x){var b=document.createElement("button");b.type="button";b.textContent=x;b.onclick=function(){var v=f.skills.value.split(",").map(function(t){return t.trim()}).filter(Boolean);v=has(x)?v.filter(function(t){return t.toLowerCase()!==x.toLowerCase()}):v.concat(x);v=v.join(", ");if(v.length<=400)f.skills.value=v;sync()};c.appendChild(b)});sync()};f.skills.oninput=sync;
f.ai_need.onchange=function(){$("ai").hidden=f.ai_need.value==="Not needed"};
var T=$("ai").querySelectorAll(".chips button");Array.prototype.forEach.call(T,function(b){b.onclick=function(){b.setAttribute("aria-pressed",String(b.getAttribute("aria-pressed")!=="true"));if(!f.ai_need.value)f.ai_need.value="Good to have"}});
var tools=function(){if($("ai").hidden)return"";var g={},o=[];Array.prototype.forEach.call(T,function(b){if(b.getAttribute("aria-pressed")==="true")(g[b.dataset.g]=g[b.dataset.g]||[]).push(b.textContent)});for(var k in g)o.push(k+": "+g[k].join(", "));var x=f.ai_other.value.replace(/[;]/g,",").trim();if(x)o.push("Other: "+x);return o.join("; ")};
var W=${JSON.stringify(AI_FOR)},open=false,groups=function(){var w=W[f.category.value]||[0],more=false;Array.prototype.forEach.call($("ai").querySelectorAll(".g"),function(g){var show=open||w.indexOf(+g.dataset.i)>-1||!!g.querySelector("[aria-pressed=true]");g.hidden=!show;if(!show)more=true});$("all").hidden=!more};
$("all").onclick=function(){open=true;groups()};f.category.addEventListener("change",function(){open=false;groups()});
f.category.onchange();f.ai_need.onchange();groups();
var bad=function(n,t){Array.prototype.forEach.call(f.elements,function(x){x.classList.remove("bad")});$("m").textContent=t;$("m").hidden=false;var x=n&&f.elements[n];if(x){x.classList.add("bad");x.focus();}};
f.addEventListener("submit",function(ev){ev.preventDefault();$("m").hidden=true;p={};new FormData(f).forEach(function(v,n){p[n]=String(v).trim()});p.ai_tools=tools();delete p.ai_other;
for(var i=0;i<f.elements.length;i++){var x=f.elements[i];if(x.name&&x.required&&!x.value.trim())return bad(x.name,"Please fill every box marked *.");if(x.name&&x.value&&!x.checkValidity())return bad(x.name,x.type==="url"?"Please write the full address, starting with https://":x.name==="last_date"?"The last date should be 2 to 90 days from today.":"Please check this box.");}
if(p.ai_need!=="Not needed"&&!p.ai_tools)return bad("ai_other","Please tap at least one AI tool, or choose Not needed.");
if(p.details.length<60)return bad("details","Please write a little more about the work (60 letters or more).");if(!p.apply_url&&!p.apply_email)return bad("apply_url","Please give an apply link or an apply email.");if(p.agree!=="yes")return bad("agree","Please tick the box to agree.");
var b=$("pb");b.textContent="";var a=function(t,x,c){var n=document.createElement(t);n.textContent=x;if(c)n.className=c;b.appendChild(n);return n};a("h3",p.title);a("p",p.company+", "+p.place+", "+p.state);var l=a("dl","");[["Kind of work",p.category],["Job type",p.job_type],["Work place",p.work_mode],["Experience",p.experience],["Qualification",[p.education,p.branch].filter(Boolean).join(", ")],["Salary",p.salary],["Posts",p.vacancies],["Key skills",p.skills],["AI skills",p.ai_tools?p.ai_need+". "+p.ai_tools:""],["Last date",p.last_date.split("-").reverse().join("-")],["Apply",[p.apply_url,p.apply_email].filter(Boolean).join(" or ")],["Website",p.website]].forEach(function(r){if(!r[1])return;var t=document.createElement("dt"),v=document.createElement("dd");t.textContent=r[0];v.textContent=r[1];l.appendChild(t);l.appendChild(v)});p.details.split(/\\n+/).forEach(function(x){a("p",x)});if(p.about)a("p",p.about);
f.hidden=true;$("pv").hidden=false;$("m2").hidden=true;scrollTo(0,0)});
$("ed").onclick=function(){$("pv").hidden=true;f.hidden=false};
$("go").onclick=function(){var g=this;g.disabled=true;g.textContent="Sending";RPC("company_job_submit",{p:p}).then(function(r){g.disabled=false;g.textContent="Send for checking";if(r.error){$("pv").hidden=true;f.hidden=false;return bad(r.field,r.error)}$("pv").hidden=true;$("done").hidden=false;$("dm").textContent="Thank you. We received your job"+(r.number?" (number "+r.number+")":"")+". We will check it before it is shown.";scrollTo(0,0)}).catch(function(){g.disabled=false;g.textContent="Send for checking";$("m2").textContent="It was not sent. Please check your internet and try again.";$("m2").hidden=false})};
})();</script>`;

export const approvePage = (u, k) => `${CSS}<h1>Approve jobs</h1><div class="pf"><form id="l" hidden><p id="lt"></p><label>Password<input type="password" id="pw" autocomplete="current-password" maxlength="72"></label><label id="p2" hidden>Type the password again<input type="password" id="pw2" autocomplete="new-password" maxlength="72"></label><button class="btn" id="lb">Open</button></form><div class="msg" id="m" role="alert" hidden></div></div><div id="o"></div>
<script>(function(){${RPC(u, k)}var $=function(i){return document.getElementById(i)},P="",setup=false,say=function(t,ok){$("m").textContent=t;$("m").className="msg"+(ok?" ok":"");$("m").hidden=!t},fail=function(){say("Something went wrong. Please try again.")};
var call=function(a,i){return RPC("company_admin_call",{pw:P,act:a,jid:i||null})};
call("state").then(function(s){setup=s.setup;if(!s.setup&&!s.ready)return say("The password is not set yet. Please ask Claude to open the setup.");$("l").hidden=false;if(setup){$("lt").textContent="Choose your own password for this page: 8 letters or more. Do not share it with anyone.";$("p2").hidden=false;$("pw").autocomplete="new-password";$("lb").textContent="Save password"}}).catch(fail);
$("l").addEventListener("submit",function(e){e.preventDefault();P=$("pw").value;if(setup){if(P!==$("pw2").value)return say("The two passwords are not the same.");return call("setup").then(function(r){if(r.error)return say(r.error);setup=false;$("p2").hidden=true;show()}).catch(fail)}show()});
var el=function(b,t,x,c){var n=document.createElement(t);if(x!=null)n.textContent=x;if(c)n.className=c;b.appendChild(n);return n};
function show(){return call("list").then(function(r){if(r.error)return say(r.error);$("l").hidden=true;$("pw").value="";var o=$("o");o.textContent="";var w=r.jobs.filter(function(j){return j.status==="waiting"}).length;say(w?w+(w===1?" job is":" jobs are")+" waiting for you.":"No job is waiting.",true);
r.jobs.forEach(function(j){var b=el(o,"div",null,"box");el(b,"h3",j.title);el(b,"p",j.company+", "+j.place+", "+j.state+" ("+j.kind+")");el(b,"p",j.status==="waiting"?"Waiting":j.status==="approved"?"Approved, live on the website":"Rejected",j.status==="approved"?"good":"warn");
el(b,"p",j.same_site?"The contact email matches the company website.":"The contact email does not match the company website. Please check this company carefully.",j.same_site?"good":"warn");
var d=el(b,"dl");[["Kind of work",j.category],["Job type",j.job_type],["Work place",j.work_mode],["Experience",j.experience],["Qualification",[j.education,j.branch].filter(Boolean).join(", ")],["Salary",j.salary],["Posts",j.vacancies],["Key skills",j.skills],["AI skills",j.ai_tools?j.ai_need+". "+j.ai_tools:""],["Last date",j.last_date],["Apply link",j.apply_url],["Apply email",j.apply_email],["Website",j.website],["Contact",[j.contact_name,j.contact_email,j.contact_phone].filter(Boolean).join(", ")]].forEach(function(x){if(x[1]){el(d,"dt",x[0]);el(d,"dd",x[1])}});
String(j.details).split(/\\n+/).forEach(function(x){el(b,"p",x)});if(j.about)el(b,"p",j.about);
var btn=function(t,c,a,q){var n=el(b,"button",t,"btn "+c);n.onclick=function(){if(q&&n.dataset.y!=="1"){n.dataset.y="1";n.textContent=q;return}n.disabled=true;call(a,j.id).then(function(r){if(r.error){n.disabled=false;return say(r.error)}show()}).catch(function(){n.disabled=false;fail()})}};
if(j.status!=="approved")btn("Approve","","approve");if(j.status!=="rejected")btn(j.status==="approved"?"Remove from website":"Reject","red","reject","Press again to confirm");})}).catch(fail)}
})();</script>`;

const CARD = `<style>.fl{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:16px 0}.fl input,.fl select{width:100%;box-sizing:border-box;padding:11px 12px;font:400 16.5px/1.3 system-ui,sans-serif;border:1px solid #94a3b8;border-radius:8px;background:#fff;color:#14213d}.fl input{grid-column:1/-1}.pj{border:1px solid #cfd8e6;border-radius:12px;padding:14px 16px;margin:12px 0}.pj h2{margin:0;font-size:19px}.pj h2 a{color:#14336e;text-decoration:none}.pj p{margin:5px 0;color:#334155}.pj .tg{display:flex;flex-wrap:wrap;gap:7px;margin:9px 0 6px}.pj .tg span{background:#eef2f8;border-radius:7px;padding:4px 10px;font-size:15px;color:#14213d}.pj .tg .pay{background:#fff4e0;color:#7c2d12;font-weight:700}.pj .ld{color:#b3122e;font-weight:700}.post{background:#eef2f8;border-radius:12px;padding:14px 16px;margin:16px 0}.post a{display:inline-block;background:#15803d;color:#fff;text-decoration:none;font-weight:800;border-radius:8px;padding:11px 18px;margin-top:8px}[hidden]{display:none!important}</style>`;
// the highest monthly pay a line gives, for the salary filter
export const payOf = t => { const s = String(t || ''), n = (s.match(/\d[\d,.]*\s*(lakhs?|lacs?|lpa)?/gi) || []).map(x => { const v = parseFloat(x.replace(/,/g, '')); return /la|lpa/i.test(x) ? v * 100000 : v; }).filter(v => v >= 5000); if (!n.length) return 0; const m = Math.max(...n); return /year|annum|lpa|ctc|lakh|lac/i.test(s) ? m / 12 : m; };
export function privateList(jobs, esc, pathOf) {
  const place = r => r.place || r.state || '', sts = [...new Set(jobs.map(r => r.state).filter(Boolean))].sort(), exps = EXPS.filter(e => jobs.some(r => r.exp === e)), edus = [...new Set(jobs.map(r => r.qualification).filter(Boolean))].sort();
  const sel = (id, label, a) => a.length > 1 ? `<select id="${id}" aria-label="${label}"><option value="">${label}</option>${a.map(x => Array.isArray(x) ? `<option value="${x[0]}">${x[1]}</option>` : `<option>${esc(x)}</option>`).join('')}</select>` : '';
  const pays = [[15000, 'Rs. 15,000 a month or more'], [25000, 'Rs. 25,000 a month or more'], [50000, 'Rs. 50,000 a month or more']];
  return `${CARD}${jobs.length ? `<div class="fl"><input id="q" type="search" placeholder="Search job, skill or company" aria-label="Search job, skill or company">${sel('s', 'Any state', sts)}${sel('x', 'Any experience', exps)}${jobs.some(r => payOf(r.salary)) ? sel('m', 'Any salary', pays) : ''}${sel('e', 'Any education', edus)}${sel('w', 'Office or home', [...new Set(jobs.map(r => r.mode).filter(Boolean))])}</div><p id="c" aria-live="polite">${jobs.length} ${jobs.length === 1 ? 'job' : 'jobs'} open now</p>
${jobs.map(r => `<div class="pj" data-q="${esc([r.title_en, r.organization, r.skills, r.ai, place(r)].join(' ').toLowerCase())}" data-s="${esc(r.state || '')}" data-x="${esc(r.exp || '')}" data-m="${Math.round(payOf(r.salary))}" data-e="${esc(r.qualification || '')}" data-w="${esc(r.mode || '')}"><h2><a href="${pathOf(r, 'en')}">${esc(r.title_en)}</a></h2><p>${esc(r.organization || '')}</p><div class="tg">${[place(r), r.exp, r.jtype, r.mode, r.qualification].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join('')}${r.salary ? `<span class="pay">${esc(r.salary)}</span>` : ''}</div>${r.skills ? `<p>Skills: ${esc(r.skills)}</p>` : ''}${r.ai ? `<p>AI skills: ${esc(r.ai)}</p>` : ''}${r.last_date ? `<p class="ld">Last date: ${esc(r.last_date)}</p>` : '<p>No last date given. The job can close at any time.</p>'}</div>`).join('')}<p id="n" hidden>No job matches. Please change the search or the filters.</p>
<script>(function(){var g=function(i){var e=document.getElementById(i);return e?e.value:""},c=document.querySelectorAll(".pj");function f(){var w=g("q").toLowerCase().split(/\\s+/).filter(Boolean),n=0;c.forEach(function(j){var d=j.dataset,ok=w.every(function(x){return d.q.indexOf(x)>-1})&&(!g("s")||d.s===g("s")||d.s==="All India")&&(!g("x")||d.x===g("x"))&&(!g("m")||+d.m>=+g("m"))&&(!g("e")||d.e===g("e"))&&(!g("w")||d.w===g("w"));j.hidden=!ok;if(ok)n++});document.getElementById("c").textContent=n+(n===1?" job":" jobs")+" open now";document.getElementById("n").hidden=n>0}["q","s","x","m","e","w"].forEach(function(i){var e=document.getElementById(i);if(e)e.addEventListener("input",f)})})();</script>` : '<p>No private job is open right now. New jobs appear here as soon as they are approved.</p>'}
<div class="post"><strong>Are you hiring?</strong><br>Companies and offices can list their jobs free.<br><a href="/post-a-job">Post Your Job Here FREE</a></div><p>Never pay anyone for a job. A genuine company does not ask candidates for money.</p>`;
}
