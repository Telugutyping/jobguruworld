// One lasting page for each big exam (her plan, 25 Dec 2026): the same address, /rrb-group-d, carries the notice, form, hall ticket,
// answer key, result and cut-off, one after another, year after year. Facts come only from the exam body's own papers.
// A fact of the last recruitment is always marked as such. What is not announced is said to be not announced: never write a guessed date.
// When something new is published: change "updated", "now", the stage list and the part it belongs to.
export const EXAMS = {
  'rrb-group-d': {
    name: 'RRB Group D', topic: 'railway-jobs', updated: '25 December 2026', photo: true,
    match: /\bgroup[\s-]*d\b|\b(RRB|railway)\b[^:]*\blevel[\s-]*(1|i)\b/i,
    title: 'RRB Group D 2027: 35,600 Posts, Form Date, Syllabus, Cut Off',
    h1: 'RRB Group D 2027: notification, syllabus, result and cut-off',
    desc: '35,600 RRB Group D posts approved. Form dates are not announced yet. See zone-wise posts, exam pattern, physical test, last result and cut-off marks.',
    now: '<strong>The form has not started.</strong> The Railway Board approved 35,600 posts on 18 December 2026. The full notification, form dates and last date are not announced yet.',
    facts: [['Posts approved', '35,600'], ['Form dates', 'Not announced yet'], ['Level', 'Pay Level 1'], ['Work', 'Railways, all over India']],
    stages: [
      ['done', 'Posts approved', '18 December 2026'], ['next', 'Full notification and form', 'Not announced yet'], ['', 'Exam city slip and hall ticket', 'After the form closes'],
      ['', 'Computer based test', 'Not announced yet'], ['', 'Answer key, result and cut-off', 'After the test'], ['', 'Physical test, documents and medical', 'After the result'],
    ],
    parts: [
      { id: 'posts', nav: 'Posts', h: 'How many posts are there?', html: `
<p>The Railway Board approved these posts for all zones together. The numbers can still change in the full notification.</p>
<table><thead><tr><th>Post</th><th class="n">Posts</th></tr></thead><tbody>${[['Track Maintainer', '14,000'], ['Pointsman', '12,000'], ['Assistant, Signal and Telecom', '3,000'], ['Assistant, Carriage and Wagon', '1,300'], ['Assistant, Workshop', '1,300'], ['Assistant, Loco Shed (Electrical)', '500'], ['Assistant, Loco Shed (Diesel)', '500'], ['Assistant, TL and AC', '500'], ['Assistant, TRD', '500'], ['Assistant, P-Way', '500'], ['Assistant, Operations (Electrical)', '400'], ['Assistant, Bridge', '400'], ['Assistant, Track Machine', '300'], ['General Assistant', '300'], ['Office Assistant', '100']].map(r => `<tr><td>${r[0]}</td><td class="n">${r[1]}</td></tr>`).join('')}<tr class="t"><td>Total</td><td class="n">35,600</td></tr></tbody></table>
<h3>Posts in each railway zone</h3>
<table><thead><tr><th>Zone</th><th class="n">Posts</th></tr></thead><tbody>${ZONES().map(r => `<tr><td>${r[0]}</td><td class="n">${r[1].toLocaleString('en-IN')}</td></tr>`).join('')}</tbody></table>
<h3>Posts in past years</h3>
<table><thead><tr><th>Recruitment</th><th class="n">Posts</th></tr></thead><tbody><tr><td>New recruitment (approved)</td><td class="n">35,600</td></tr><tr><td>CEN 09/2025</td><td class="n">22,195</td></tr><tr><td>CEN 08/2024</td><td class="n">32,438</td></tr></tbody></table>` },
      { id: 'eligibility', nav: 'Eligibility', h: 'Who can apply?', last: true, html: `
<ul><li><strong>Education:</strong> 10th pass, or ITI, or National Apprenticeship Certificate. You must have passed before the form closed. Candidates waiting for a result could not apply.</li>
<li><strong>Age:</strong> 18 to 33 years.</li></ul>
<table><thead><tr><th>Group</th><th>Extra years allowed</th></tr></thead><tbody><tr><td>OBC (non-creamy layer)</td><td>3 years</td></tr><tr><td>SC and ST</td><td>5 years</td></tr><tr><td>Persons with disability</td><td>10 years (UR, EWS), 13 years (OBC), 15 years (SC, ST)</td></tr></tbody></table>
<h3>Form fee</h3>
<table><thead><tr><th>Group</th><th>Fee</th><th>Money back after the test</th></tr></thead><tbody><tr><td>General candidates</td><td>₹500</td><td>₹400</td></tr><tr><td>SC, ST, women, ex-servicemen, persons with disability, transgender, minorities and economically backward class</td><td>₹250</td><td>₹250</td></tr></tbody></table>
<h3>Pay</h3><p>Basic pay starts at <strong>₹18,000 a month</strong> in Pay Level 1. Allowances are added to this.</p>` },
      { id: 'pattern', nav: 'Exam pattern', h: 'What is the exam pattern?', last: true, html: `
<p>There is one computer based test. It has 100 questions for 100 marks, and you get 90 minutes.</p>
<table><thead><tr><th>Subject</th><th class="n">Questions</th></tr></thead><tbody><tr><td>General Intelligence and Reasoning</td><td class="n">30</td></tr><tr><td>Mathematics</td><td class="n">25</td></tr><tr><td>General Science</td><td class="n">25</td></tr><tr><td>General Awareness and Current Affairs</td><td class="n">20</td></tr><tr class="t"><td>Total</td><td class="n">100</td></tr></tbody></table>
<ul><li>One third of a mark is cut for each wrong answer.</li><li>Candidates who are allowed a scribe get 120 minutes.</li><li><strong>Minimum marks:</strong> 40% for UR and EWS, 30% for OBC, SC and ST.</li></ul>` },
      { id: 'syllabus', nav: 'Syllabus', h: 'What should I study?', last: true, html: `
<ul><li><strong>Mathematics:</strong> number system, decimals, fractions, LCM and HCF, ratio, percentage, mensuration, time and work, time and distance, interest, profit and loss, algebra, geometry, trigonometry and statistics.</li>
<li><strong>Reasoning:</strong> series, coding and decoding, analogies, syllogism, Venn diagrams, directions, relationships, statements and conclusions.</li>
<li><strong>General Science:</strong> physics, chemistry and life science of 10th class level.</li>
<li><strong>General Awareness:</strong> current affairs, science and technology, sports, culture, persons in the news, economy and politics.</li></ul>` },
      { id: 'physical', nav: 'Physical test', h: 'What is the physical test?', last: true, html: `
<p>You only have to pass this test. Its marks are not added. You get one chance for each task.</p>
<table><thead><tr><th>Task</th><th>Men</th><th>Women</th></tr></thead><tbody><tr><td>Carry a weight for 100 metres in 2 minutes, without putting it down</td><td>35 kg</td><td>20 kg</td></tr><tr><td>Run 1,000 metres</td><td>4 minutes 15 seconds</td><td>5 minutes 40 seconds</td></tr></tbody></table>
<p>The railways call three times as many candidates as there are posts. Persons with disability, ex-servicemen and railway-trained apprentices do not take this test.</p>` },
      { id: 'form', nav: 'Photo and papers', h: 'What should I keep ready for the form?', last: true, html: `
<ul><li><strong>Photo:</strong> the form takes a live photo with your phone or computer camera. Wear dark clothes, not white. Do not wear a cap, mask or glasses. A photo of an old photo is rejected.</li>
<li><strong>Signature:</strong> sign in joined letters with black ink on white paper. Save it as JPG, 30 KB to 49 KB, at least 140 by 60 pixels.</li>
<li><strong>10th class certificate</strong> for your date of birth.</li><li><strong>Caste, OBC, EWS or disability certificate</strong>, if you use that reservation.</li><li><strong>A bank account linked to Aadhaar</strong>, so that the fee can come back to you.</li></ul>
<p class="tool"><a href="/photo-resizer">Make your signature the right size with our free Photo Resizer</a></p><p class="tool"><a href="/age-calculator">Check your age on the cut-off date</a></p>` },
      { id: 'hall-ticket', nav: 'Hall ticket', h: 'When does the hall ticket come?', last: true, html: `
<p>The exam city is shown about 10 days before the test. The hall ticket (e-call letter) comes about 4 days before the test. It is not sent by post.</p>
<p><strong>Carry these to the exam:</strong></p><ul><li>Printed hall ticket. Do not fill in the declaration at home. Write it in the exam hall, in front of the invigilator.</li><li>Original photo identity card, such as Aadhaar, voter card, PAN, passport or driving licence.</li><li>One colour passport photo, not older than two months.</li></ul>` },
      { id: 'result', nav: 'Result', h: 'Is the last result out?', html: `
<p><strong>Yes.</strong> The railway boards published the CEN 09/2025 computer test result from 12 November 2026. The test was held from 3 to 25 August 2026 for 22,195 posts.</p>
<ul><li>The result is a PDF list of roll numbers called for the physical test.</li><li>The score card link was open from 16 November to 1 December 2026.</li></ul>
<p class="nx"><strong>What is next:</strong> the physical test. We have not seen an official date for it yet. The Railway Recruitment Cell of each zone will put the date on its website and send a message to your mobile number and email.</p>` },
      { id: 'cut-off', nav: 'Cut-off', h: 'What was the last cut-off?', html: `
<p>These are the CEN 09/2025 marks needed to be called for the physical test. They are normalised marks out of 100, taken from each board's own PDF.</p>
<div class="scr"><table><thead><tr><th>Board</th><th class="n">UR</th><th class="n">OBC</th><th class="n">EWS</th><th class="n">SC</th><th class="n">ST</th></tr></thead><tbody>${CUT().map(r => `<tr><td><a href="${r[1]}" target="_blank" rel="noopener">${r[0]}</a></td>${r.slice(2).map(x => `<td class="n">${x.toFixed(2)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
<p>Marks are shown to two decimals. For another board, open its page on the <a href="https://rrb.indianrailways.gov.in/" target="_blank" rel="noopener">official RRB website</a>.</p>` },
      { id: 'questions', nav: 'Questions', h: 'Common questions', html: `
<h3>Can I apply for RRB Group D now?</h3><p>No. The form has not started. Do not pay anyone who says it is open.</p>
<h3>What is the last date?</h3><p>It is not announced yet. We will put it on this page when the official notification comes.</p>
<h3>Can a 10th pass candidate apply?</h3><p>In the last recruitment, yes. Please check the new notification when it comes.</p>
<h3>Is there an interview?</h3><p>The last notification had no interview. The steps were the computer test, physical test, document check and medical test.</p>` },
    ],
    links: [['Official RRB website', 'https://rrb.indianrailways.gov.in/'], ['Last notification, CEN 09/2025 (PDF)', 'https://www.rrbcdg.gov.in/uploads/2025/09-LVL1/092025-CEN.pdf']],
  },
};
function ZONES() { return [['Western', 4258], ['Northern', 4065], ['Central', 3270], ['Southern', 3040], ['South Eastern', 2721], ['Eastern', 2258], ['North Central', 1931], ['Northeast Frontier', 1772], ['West Central', 1712], ['East Central', 1644], ['North Eastern', 1584], ['South Western', 1419], ['North Western', 1354], ['South Coast', 1258], ['South East Central', 1208], ['South Central', 1031], ['East Coast', 676], ['Production units, Kolkata Metro and RDSO', 399]]; }
function CUT() { const f = 'https://rrb.indianrailways.gov.in/-/image/', e = '/examsDocuments'; return [
  ['Secunderabad', f + '1794650596425CEN_09-2025(Level-1)_Results_&amp;_Cut0ff_14.11.2026.pdf' + e, 80.4151, 81.9501, 74.63219, 73.5825, 69.7831],
  ['Patna', f + '1794489715525cbt_cutoff_09_2025.pdf' + e, 82.51333, 82.51135, 77.46169, 70.47363, 66.61698],
  ['Gorakhpur', f + '1794495878263LEVEL-01-CUT-OFF.pdf' + e, 81.46204, 80.92605, 77.91513, 75.26916, 71.03385],
  ['Chandigarh', f + '1794554687672092025LVL1-CBT_ResultCutOff.pdf' + e, 80.2507, 79.33289, 75.01708, 74.44865, 68.6023],
  ['Bhopal', f + '179448751636815-BHOPAL-RRB_Level1_CEN_09_2025_Provisional_Publishing_report-v1.0_Cutoff.pdf' + e, 79.81581, 79.75489, 75.67089, 73.93395, 68.9059],
  ['Ahmedabad', f + '1794508580369cut_off.pdf' + e, 77.28827, 76.45039, 71.4735, 70.35536, 64.24586],
]; }

export const EXAM_CSS = `<style>.ex{color:#14213d;font-size:17px;line-height:1.55}.ex h1{font-size:clamp(24px,4.6vw,31px);line-height:1.2;margin:0 0 6px;color:#0a1f3d}.ex h2{font-size:22px;color:#0a1f3d;margin:34px 0 8px;line-height:1.25;background:none;padding:0}.ex h3{font-size:18px;margin:20px 0 6px;color:#0a1f3d}.ex p{margin:8px 0}.ex a{color:#1d4ed8;font-weight:600}.ex .up{color:#475569;font-size:15px;margin:0}
.ex .now{background:#123a7a;color:#fff;border-radius:12px;padding:14px 16px;margin:14px 0}.ex .fx{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:0 0 6px;padding:0}.ex .fx div{background:#eef2f8;border-radius:10px;padding:10px 12px}.ex .fx span{display:block;font-size:14.5px;color:#475569}.ex .fx b{font-size:18px;line-height:1.3}
.ex nav{position:sticky;top:0;z-index:5;background:#fff;display:flex;gap:7px;overflow-x:auto;padding:9px 0;margin:12px 0 0;border-bottom:1px solid #d5deeb}.ex nav a{flex:none;border:1px solid #9fb2d0;border-radius:999px;padding:8px 14px;color:#123a7a;text-decoration:none;font-size:15px;white-space:nowrap}.ex section{scroll-margin-top:62px}
.ex ol.st{list-style:none;margin:8px 0;padding:0;counter-reset:s}.ex ol.st li{counter-increment:s;display:flex;gap:12px;align-items:center;padding:9px 0;border-bottom:1px solid #e5ebf4}.ex ol.st li:before{content:counter(s);flex:none;width:30px;height:30px;border-radius:50%;background:#e4ecf8;color:#123a7a;font-weight:800;text-align:center;line-height:30px}.ex ol.st li.done:before{content:"✓";background:#15803d;color:#fff}.ex ol.st li.next:before{background:#f59e0b;color:#0a1f3d}.ex ol.st b{display:block;line-height:1.3}.ex ol.st span{font-size:15px;color:#475569}
.ex .last{display:inline-block;background:#fff4e0;border:1px solid #f0cf94;border-radius:8px;padding:6px 11px;font-size:15px;color:#7c2d12;margin:0 0 4px}.ex ul{list-style:disc;margin:8px 0;padding-left:22px}.ex ul li{padding:4px 0;border:0}
.ex table{border-collapse:collapse;width:100%;margin:10px 0;font-size:16px}.ex th,.ex td{border:1px solid #cfd8e6;padding:8px 10px;text-align:left;vertical-align:top}.ex th{background:#123a7a;color:#fff;font-weight:700}.ex .n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.ex tr.t td{font-weight:800;background:#eef2f8}.ex .scr{overflow-x:auto}.ex .tool a{display:block;background:#eef2f8;border-radius:10px;padding:12px 14px;text-decoration:none}.ex .nx{background:#eef2f8;border-radius:10px;padding:12px 14px}.ex .no{color:#475569;font-size:15px}</style>`;

const LASTR = '<p class="last">From the last recruitment (CEN 09/2025). The new notification may change this.</p>';
// posts = the site's own posts on this exam: [{ href, title }], newest first
export function examBody(key, esc, posts = []) {
  const x = EXAMS[key];
  return `${EXAM_CSS}<div class="ex"><h1>${esc(x.h1)}</h1><p class="up">Last updated: ${x.updated}</p><p class="now">${x.now}</p><div class="fx">${x.facts.map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
<nav aria-label="On this page">${x.parts.map(p => `<a href="#${p.id}">${p.nav}</a>`).join('')}</nav>
<section id="stage"><h2>Where is it now?</h2><ol class="st">${x.stages.map(([c, a, b]) => `<li${c ? ` class="${c}"` : ''}><div><b>${a}</b><span>${b}</span></div></li>`).join('')}</ol></section>
${x.parts.map(p => `<section id="${p.id}"><h2>${p.h}</h2>${p.last ? LASTR : ''}${p.html}</section>`).join('\n')}
${posts.length ? `<section><h2>Our posts on ${esc(x.name)}</h2><ul>${posts.map(p => `<li><a href="${p.href}">${esc(p.title)}</a></li>`).join('')}</ul></section>` : ''}
<section><h2>Official links</h2><ul>${x.links.map(([a, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${a}</a></li>`).join('')}</ul><p class="no">JobGuruWorld is not a government website. Please read the official notification before you apply.</p></section></div>`;
}
