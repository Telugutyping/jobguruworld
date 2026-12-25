// One lasting page for each big exam (her plan, 25 Dec 2026): the same address, /rrb-group-d, carries the notice, form, hall ticket,
// answer key, result and cut-off, one after another, year after year. Facts come only from the exam body's own papers.
// A fact of the last recruitment is always marked as such. What is not announced is said to be not announced: never write a guessed date.
// When something new is published: change "updated", "now", the stage list and the part it belongs to.
export const EXAMS = {
  'rrb-group-d': {
    name: 'RRB Group D', topic: 'railway-jobs', updated: '25 December 2026', photo: true,
    match: /\bgroup[\s-]*d\b|\b(RRB|railway)\b[^:]*\blevel[\s-]*(1|i)\b/i,
    title: 'RRB Group D 2027: Notification Coming Soon, Syllabus, Cut Off',
    h1: 'RRB Group D 2027: notification, syllabus, result and cut-off',
    desc: '35,600 RRB Group D posts approved. Form dates are not announced yet. See zone-wise posts, exam pattern, physical test, last result and cut-off marks.',
    now: '<strong>The notification is not released yet, and the form has not started.</strong> The Railway Board has only approved 35,600 posts, on 18 December 2026.',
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
  'ssc-gd': {
    name: 'SSC GD Constable', topic: 'police-jobs', updated: '25 December 2026', photo: true,
    lastNote: 'From the last recruitment (SSC GD 2026). The new notification may change this.',
    match: /\bssc\b[^:]*\bgd\b|\bconstable\s*\(?gd\)?/i,
    title: 'SSC GD Constable 2027: Notification, Physical Test, Cut Off',
    h1: 'SSC GD Constable 2027: notification, physical test, result and cut-off',
    desc: 'SSC GD 2027 notification is not out yet. See the SSC GD 2026 physical test result, posts by force, age limit, exam pattern, running time, height and cut-off.',
    now: '<strong>The SSC GD 2027 form has not started.</strong> SSC has not published the 2027 notification yet. For SSC GD 2026, the physical test result came on 24 December 2026.',
    facts: [['2027 form', 'Not announced yet'], ['Posts in 2026', '25,487'], ['Education', '10th pass'], ['Pay', '₹21,700 to ₹69,100']],
    stageTitle: 'Where is SSC GD 2026 now?',
    stages: [
      ['done', 'Form', '1 to 31 December 2025'], ['done', 'Computer based exam result', '12 October 2026'], ['done', 'Physical test result', '24 December 2026'],
      ['next', 'Medical test and document check', 'CRPF will announce the dates'], ['', 'Final result', 'After the medical test'],
    ],
    parts: [
      { id: 'result', nav: 'Result', h: 'Is the physical test result out?', html: `
<p><strong>Yes.</strong> SSC published it on 24 December 2026. It selected 47,295 candidates for the medical test and document check.</p>
<table><thead><tr><th>SSC GD 2026</th><th class="n">Women</th><th class="n">Men</th></tr></thead><tbody>${[['Called for the physical test', '15,782', '1,81,630'], ['Came to the test', '10,395', '1,12,070'], ['Passed', '5,542', '61,357'], ['Selected for the medical test', '3,638', '43,657'], ['Result held back', '52', '1,254']].map(r => `<tr><td>${r[0]}</td><td class="n">${r[1]}</td><td class="n">${r[2]}</td></tr>`).join('')}</tbody></table>
<p>Women should open List-I and men List-II, then search for the roll number: <a href="https://ssc.gov.in/api/attachment/uploads/masterData/Results/ctgd2026_list1_24122026.pdf" target="_blank" rel="noopener">List-I, women (PDF)</a> · <a href="https://ssc.gov.in/api/attachment/uploads/masterData/Results/ctgd2026_list2_24122026.pdf" target="_blank" rel="noopener">List-II, men (PDF)</a></p>
<p class="nx"><strong>What is next:</strong> the medical test and document check. CRPF will announce the place and dates. Call letters will be on <a href="https://crpf.gov.in/" target="_blank" rel="noopener">crpf.gov.in</a>.</p>` },
      { id: 'cut-off', nav: 'Cut-off', h: 'What was the last cut-off?', html: `
<p>For most forces the cut-off is different for each state, category and area. SSC gives the full state list in its <a href="https://ssc.gov.in/api/attachment/uploads/masterData/Results/writeup_ctgd2026_24122026.pdf" target="_blank" rel="noopener">official result notice (PDF)</a>.</p>
<p>Secretariat Security Force (SSF) posts are filled on an all-India basis. These are the marks men needed to be called for its medical test:</p>
<table><thead><tr><th>Category</th><th class="n">Marks out of 160</th></tr></thead><tbody>${[['UR', '151.59'], ['OBC', '150.20'], ['EWS', '147.27'], ['SC', '144.53'], ['ST', '138.99'], ['Ex-servicemen', '105.88']].map(r => `<tr><td>${r[0]}</td><td class="n">${r[1]}</td></tr>`).join('')}</tbody></table>` },
      { id: 'posts', nav: 'Posts', h: 'How many posts are there?', html: `
<p>The number of posts for 2027 is not announced yet. SSC GD 2026 had 25,487 posts:</p>
<table><thead><tr><th>Force</th><th class="n">Men</th><th class="n">Women</th><th class="n">Total</th></tr></thead><tbody>${GD().map(r => `<tr><td>${r[0]}</td>${[r[1], r[2], r[1] + r[2]].map(n => `<td class="n">${n.toLocaleString('en-IN')}</td>`).join('')}</tr>`).join('')}<tr class="t"><td>Total</td><td class="n">23,467</td><td class="n">2,020</td><td class="n">25,487</td></tr></tbody></table>
<h3>Posts in past years</h3>
<table><thead><tr><th>Recruitment</th><th class="n">Posts</th></tr></thead><tbody><tr><td>SSC GD 2026</td><td class="n">25,487</td></tr><tr><td>SSC GD 2025</td><td class="n">39,481</td></tr><tr><td>SSC GD 2024 (final number)</td><td class="n">46,617</td></tr></tbody></table>
<p>The 2025 number is from the first notification.</p>` },
      { id: 'eligibility', nav: 'Eligibility', h: 'Who can apply?', last: true, html: `
<ul><li><strong>Education:</strong> 10th pass. You must have passed by 1 January 2026.</li><li><strong>Age:</strong> 18 to 23 years on 1 January 2026.</li></ul>
<table><thead><tr><th>Group</th><th>Extra years allowed</th></tr></thead><tbody><tr><td>OBC</td><td>3 years</td></tr><tr><td>SC and ST</td><td>5 years</td></tr><tr><td>Ex-servicemen</td><td>3 years, after taking away the years of military service</td></tr></tbody></table>
<h3>Form fee</h3><p>₹100. Women, SC, ST and eligible ex-servicemen did not pay a fee.</p>
<h3>Pay</h3><p><strong>₹21,700 to ₹69,100 a month</strong>, Pay Level 3.</p>` },
      { id: 'pattern', nav: 'Exam pattern', h: 'What is the exam pattern?', last: true, html: `
<p>There is one computer based exam. It has 80 questions for 160 marks, and you get 60 minutes.</p>
<table><thead><tr><th>Subject</th><th class="n">Questions</th><th class="n">Marks</th></tr></thead><tbody>${['General Intelligence and Reasoning', 'General Knowledge and General Awareness', 'Elementary Mathematics', 'English or Hindi'].map(s => `<tr><td>${s}</td><td class="n">20</td><td class="n">40</td></tr>`).join('')}<tr class="t"><td>Total</td><td class="n">80</td><td class="n">160</td></tr></tbody></table>
<ul><li>0.25 mark is cut for each wrong answer.</li><li>The exam is in English, Hindi and 13 regional languages.</li><li><strong>Minimum marks:</strong> 30% for UR, 25% for OBC and EWS, 20% for others.</li><li><strong>NCC bonus:</strong> 5% for a C certificate, 3% for B and 2% for A.</li></ul>` },
      { id: 'syllabus', nav: 'Syllabus', h: 'What should I study?', last: true, html: `
<ul><li><strong>Reasoning:</strong> analogies, series, coding and decoding, and classification of figures.</li>
<li><strong>General Knowledge:</strong> current events, sports, history, culture, geography, economy, polity, the Constitution and science.</li>
<li><strong>Mathematics:</strong> number system, decimals, fractions, percentage, ratio, averages, interest, profit and loss, discount, mensuration, time and distance, time and work.</li>
<li><strong>English or Hindi:</strong> basic understanding of the language.</li></ul>` },
      { id: 'physical', nav: 'Physical test', h: 'What is the physical test?', last: true, html: `
<h3>Running</h3><table><thead><tr><th>Candidates</th><th>Men</th><th>Women</th></tr></thead><tbody><tr><td>All except Ladakh</td><td>5 km in 24 minutes</td><td>1.6 km in 8½ minutes</td></tr><tr><td>Ladakh region</td><td>1.6 km in 7 minutes</td><td>800 metres in 5 minutes</td></tr></tbody></table>
<h3>Height</h3><div class="scr"><table><thead><tr><th>Candidates</th><th class="n">Men (cm)</th><th class="n">Women (cm)</th></tr></thead><tbody>${[['General standard', '170', '157'], ['ST', '162.5', '150'], ['ST of the North Eastern states', '157', '147.5'], ['ST of Left-Wing Extremism affected districts', '160', '147.5'], ['Garhwalis, Kumaonis, Dogras, Marathas, and candidates of Assam, Himachal Pradesh, Jammu and Kashmir, Ladakh', '165', '155'], ['Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura', '162.5', '152.5'], ['Gorkha Territorial Administration area', '157', '152.5']].map(r => `<tr><td>${r[0]}</td><td class="n">${r[1]}</td><td class="n">${r[2]}</td></tr>`).join('')}</tbody></table></div>
<p><strong>Chest, men only:</strong> 80 cm, with 5 cm expansion. For ST it is 76 cm, with 5 cm expansion.</p><p>Weight should match your height and age.</p>` },
      { id: 'form', nav: 'Photo and papers', h: 'What should I keep ready for the form?', last: true, html: `
<ul><li><strong>Photo:</strong> the form takes a live photo. Use good light and a plain background. Do not wear a cap, mask or glasses. A photo of an old photo is rejected.</li>
<li><strong>Signature:</strong> JPG, 10 KB to 20 KB, about 6 cm wide and 2 cm high.</li></ul>
<p><strong>Papers checked at the medical stage:</strong> 10th certificate, domicile certificate, and caste, NCC or height relaxation certificate if you use one.</p>
<p class="tool"><a href="/photo-resizer">Make your signature the right size with our free Photo Resizer</a></p><p class="tool"><a href="/age-calculator">Check your age on the cut-off date</a></p>` },
      { id: 'hall-ticket', nav: 'Hall ticket', h: 'When does the hall ticket come?', last: true, html: `
<p>The exam city is shown about two weeks before the exam. The hall ticket comes about 3 to 7 days before the exam.</p>
<p>Hall tickets for the physical and medical tests come on the CRPF website, about two weeks before.</p>
<p><strong>Carry these to the exam:</strong> printed hall ticket, two recent passport size colour photos, and an original photo identity card that shows your date of birth.</p>` },
      { id: 'questions', nav: 'Questions', h: 'Common questions', html: `
<h3>Can I apply for SSC GD now?</h3><p>No. The 2027 form has not started. Do not pay anyone who says it is open.</p>
<h3>What is the last date?</h3><p>It is not announced yet. We will put it on this page when the official notification comes.</p>
<h3>Can a 10th pass candidate apply?</h3><p>In the last recruitment, yes. Please check the new notification when it comes.</p>
<h3>Can women apply?</h3><p>Yes. SSC GD 2026 had 2,020 posts for women.</p>` },
    ],
    links: [['Official SSC website', 'https://ssc.gov.in/'], ['SSC GD 2026 result notice with cut-off (PDF)', 'https://ssc.gov.in/api/attachment/uploads/masterData/Results/writeup_ctgd2026_24122026.pdf'], ['SSC GD 2026 notification (PDF)', 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_CTGD_2026.pdf']],
  },
  'ssc-cgl': {
    name: 'SSC CGL', topic: 'degree-jobs', updated: '25 December 2026', photo: true,
    lastNote: 'From the SSC CGL 2026 notification. The next notification may change this.',
    match: /\bssc\b.*\bcgl\b|\bcombined graduate level\b/i,
    title: 'SSC CGL 2026: Result Status, Tier 2 Pattern, Salary',
    h1: 'SSC CGL 2026: Tier-I result, Tier-II, eligibility and salary',
    desc: 'SSC CGL 2026 Tier-I result is not out yet. See the Tier-I and Tier-II exam pattern, minimum marks, age limit, pay level, typing test and what to carry.',
    now: '<strong>The Tier-I result is not out yet.</strong> SSC published the Tier-I answer key on 4 November 2026. The form is closed, and the Tier-II date is not announced.',
    facts: [['Form', 'Closed in June 2026'], ['Tier-I result', 'Not out yet'], ['Education', 'Any degree'], ['Pay', '₹25,500 to ₹1,51,100']],
    stageTitle: 'Where is SSC CGL 2026 now?',
    stages: [['done', 'Form', 'Started 21 May 2026, closed in June'], ['done', 'Tier-I exam', 'Finished'], ['done', 'Tier-I answer key', '4 November 2026'], ['next', 'Tier-I result and cut-off', 'Not announced yet'], ['', 'Tier-II exam', 'Not announced yet'], ['', 'Final result', 'After Tier-II']],
    parts: [
      { id: 'result', nav: 'Result', h: 'Is the Tier-I result out?', html: `
<p><strong>No.</strong> We checked the SSC website on 25 December 2026. The latest SSC CGL 2026 notice about the exam is the Tier-I answer key of 4 November 2026.</p>
<p>The result will be a PDF list of roll numbers on <a href="https://ssc.gov.in/" target="_blank" rel="noopener">ssc.gov.in</a>. The cut-off marks come with it.</p>
<p class="nx"><strong>What to do now:</strong> prepare for Tier-II. The final merit list uses only Tier-II marks.</p>` },
      { id: 'tier-1', nav: 'Tier-I', h: 'What is the Tier-I pattern?', html: `
<p>100 questions, 200 marks, 1 hour. Each subject gets 15 minutes.</p>
<table><thead><tr><th>Subject</th><th class="n">Questions</th><th class="n">Marks</th></tr></thead><tbody>${['General Intelligence and Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English Comprehension'].map(s => `<tr><td>${s}</td><td class="n">25</td><td class="n">50</td></tr>`).join('')}<tr class="t"><td>Total</td><td class="n">100</td><td class="n">200</td></tr></tbody></table>
<p>0.50 mark is cut for each wrong answer. Tier-I only decides who goes to Tier-II.</p>` },
      { id: 'tier-2', nav: 'Tier-II', h: 'What is the Tier-II pattern?', html: `
<h3>Paper I: for all posts</h3>
<div class="scr"><table><thead><tr><th>Part</th><th class="n">Questions</th><th class="n">Marks</th><th>Time</th></tr></thead><tbody><tr><td>Maths</td><td class="n">30</td><td class="n">90</td><td rowspan="2">1 hour together</td></tr><tr><td>Reasoning</td><td class="n">30</td><td class="n">90</td></tr><tr><td>English</td><td class="n">45</td><td class="n">135</td><td>40 minutes</td></tr><tr><td>General Awareness</td><td class="n">25</td><td class="n">75</td><td>20 minutes</td></tr><tr><td>Computer knowledge</td><td class="n">20</td><td class="n">60</td><td>15 minutes</td></tr><tr><td>Typing test</td><td class="n">1 task</td><td class="n">Pass or fail</td><td>15 minutes</td></tr></tbody></table></div>
<p>1 mark is cut for each wrong answer. In the typing test you type about 2,000 key presses in 15 minutes.</p>
<h3>Paper II and Paper III: only for some posts</h3>
<ul><li><strong>Paper II, Statistics:</strong> 100 questions, 200 marks, 2 hours. For Junior Statistical Officer and Statistical Investigator Grade II.</li><li><strong>Paper III, General Studies (Finance and Economics):</strong> 100 questions, 200 marks, 2 hours. For Assistant Audit Officer and Assistant Accounts Officer.</li><li>0.50 mark is cut for each wrong answer.</li></ul>` },
      { id: 'cut-off', nav: 'Minimum marks', h: 'What are the minimum marks?', html: `
<table><thead><tr><th>Category</th><th>Minimum marks</th><th>Typing mistakes allowed</th></tr></thead><tbody><tr><td>UR</td><td class="n">30%</td><td class="n">20%</td></tr><tr><td>OBC and EWS</td><td class="n">25%</td><td class="n">25%</td></tr><tr><td>All others</td><td class="n">20%</td><td class="n">30%</td></tr></tbody></table>
<p>These are only the marks needed to qualify. The real cut-off is higher. The SSC CGL 2026 cut-off is not announced yet.</p>` },
      { id: 'posts', nav: 'Posts', h: 'How many posts were there in past years?', html: `
<table><thead><tr><th>Recruitment</th><th class="n">Posts</th></tr></thead><tbody><tr><td>SSC CGL 2025 (final number)</td><td class="n">15,118</td></tr><tr><td>SSC CGL 2024 (final number)</td><td class="n">18,174</td></tr><tr><td>SSC CGL 2023 (notification)</td><td class="n">About 7,500</td></tr></tbody></table>` },
      { id: 'eligibility', nav: 'Eligibility', h: 'Who can apply?', last: true, html: `
<ul><li><strong>Education:</strong> any degree, completed by 1 August 2026. Statistics posts need extra subjects or marks.</li><li><strong>Age on 1 August 2026:</strong> 18 to 27, 20 to 30, 18 to 30 or 18 to 32 years. It depends on the post.</li></ul>
<table><thead><tr><th>Group</th><th>Extra years allowed</th></tr></thead><tbody><tr><td>OBC</td><td>3 years</td></tr><tr><td>SC and ST</td><td>5 years</td></tr><tr><td>Persons with disability</td><td>10 years (UR, EWS), 13 years (OBC), 15 years (SC, ST)</td></tr><tr><td>Ex-servicemen</td><td>3 years, after taking away the years of military service</td></tr></tbody></table>
<h3>Form fee</h3><p>₹100. Women, SC, ST, persons with disability and eligible ex-servicemen do not pay.</p>` },
      { id: 'salary', nav: 'Salary', h: 'What is the salary?', last: true, html: `
<table><thead><tr><th>Pay level</th><th class="n">Pay a month</th></tr></thead><tbody>${[['Level 8', '₹47,600 to ₹1,51,100'], ['Level 7', '₹44,900 to ₹1,42,400'], ['Level 6', '₹35,400 to ₹1,12,400'], ['Level 5', '₹29,200 to ₹92,300'], ['Level 4', '₹25,500 to ₹81,100']].map(r => `<tr><td>${r[0]}</td><td class="n">${r[1]}</td></tr>`).join('')}</tbody></table><p>Allowances are extra.</p>` },
      { id: 'hall-ticket', nav: 'Hall ticket', h: 'When does the hall ticket come?', html: `
<p>SSC shows the exam centre details about 10 days before the exam. The hall ticket comes about 2 to 3 days before.</p>
<p><strong>Carry these:</strong> printed hall ticket, two recent passport size colour photos, and an original photo identity card that shows your date of birth.</p>` },
      { id: 'questions', nav: 'Questions', h: 'Common questions', html: `
<h3>Can I apply for SSC CGL now?</h3><p>No. The 2026 form is closed. The next form is not announced yet.</p>
<h3>Are Tier-I marks added to the final marks?</h3><p>No. The final merit list uses only Tier-II marks.</p>
<h3>Is there an interview?</h3><p>No. The exam has only Tier-I and Tier-II. The department then checks your documents.</p>
<p class="tool"><a href="/age-calculator">Check your age on the cut-off date</a></p><p class="tool"><a href="/photo-resizer">Make your signature the right size with our free Photo Resizer</a></p>` },
    ],
    links: [['Official SSC website', 'https://ssc.gov.in/'], ['SSC CGL 2026 notification (PDF)', 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf']],
  },
  'upsc-civil-services': {
    name: 'UPSC Civil Services', topic: 'degree-jobs', updated: '25 December 2026', photo: true,
    lastNote: 'From the UPSC Civil Services 2026 notification. The next notification may change this.',
    match: /\bupsc\b.*\b(civil services?|cse|ias)\b|\bcivil services \(?(preliminary|main)/i,
    title: 'UPSC Civil Services 2027: Exam Date, Age, Cut Off',
    h1: 'UPSC Civil Services 2027 (IAS, IPS): form date, exam date and cut-off',
    desc: 'UPSC Civil Services 2027 form is not open yet. See the planned form and exam dates, age limit, attempts, fee, exam pattern, posts and last cut-off marks.',
    now: '<strong>The 2027 form is not open yet.</strong> The UPSC calendar plans the notification for 13 January 2027 and the prelims for 23 May 2027. The interviews of the 2026 exam are going on now.',
    facts: [['Notification', '13 January 2027 (planned)'], ['Prelims', '23 May 2027 (planned)'], ['Education', 'Any degree'], ['Age', '21 to 32 years']],
    stageTitle: 'UPSC Civil Services 2027 dates',
    stages: [['next', 'Notification and form', '13 January 2027 (planned)'], ['', 'Last date', '2 February 2027 (planned)'], ['', 'Prelims', '23 May 2027 (planned)'], ['', 'Mains', 'From 20 August 2027, 5 days (planned)'], ['', 'Interview and final result', 'After the mains result']],
    parts: [
      { id: 'result', nav: '2026 result', h: 'Is the UPSC 2026 result out?', html: `
<p><strong>The mains result is out.</strong> UPSC published it on 5 November 2026, and 2,526 candidates were called for the interview.</p>
<table><thead><tr><th>UPSC Civil Services 2026</th><th>Date</th></tr></thead><tbody><tr><td>Prelims</td><td>24 May 2026</td></tr><tr><td>Prelims result (13,343 passed)</td><td>15 June 2026</td></tr><tr><td>Mains</td><td>21 to 30 August 2026</td></tr><tr><td>Mains result</td><td>5 November 2026</td></tr><tr><td>Interviews</td><td>7 December 2026 to 12 February 2027</td></tr></tbody></table>
<p class="nx"><strong>What is next:</strong> the final result, after the interviews. UPSC has not announced its date.</p>` },
      { id: 'posts', nav: 'Posts', h: 'How many posts are there?', html: `
<p>The number of posts for 2027 will come with the notification.</p>
<h3>Posts in past years</h3>
<table><thead><tr><th>Exam</th><th class="n">Posts</th></tr></thead><tbody><tr><td>Civil Services 2026</td><td class="n">1,016</td></tr><tr><td>Civil Services 2025</td><td class="n">1,087</td></tr><tr><td>Civil Services 2024</td><td class="n">1,129</td></tr><tr><td>Civil Services 2023</td><td class="n">1,143</td></tr></tbody></table>
<p>In 2025, 180 posts were for IAS, 150 for IPS and 55 for the Foreign Service (IFS). The others were in central services such as income tax, customs, audit and railways.</p>` },
      { id: 'cut-off', nav: 'Cut-off', h: 'What was the last cut-off?', html: `
<p>These are the marks of the last selected candidate in each stage of the 2025 exam.</p>
<div class="scr"><table><thead><tr><th>Stage</th><th class="n">General</th><th class="n">EWS</th><th class="n">OBC</th><th class="n">SC</th><th class="n">ST</th></tr></thead><tbody><tr><td>Prelims (out of 200)</td><td class="n">92.66</td><td class="n">89.34</td><td class="n">92.00</td><td class="n">84.00</td><td class="n">82.66</td></tr><tr><td>Mains (out of 1,750)</td><td class="n">739</td><td class="n">706</td><td class="n">717</td><td class="n">700</td><td class="n">694</td></tr><tr><td>Final (out of 2,025)</td><td class="n">963</td><td class="n">926</td><td class="n">931</td><td class="n">905</td><td class="n">902</td></tr></tbody></table></div>
<p><a href="https://www.upsc.gov.in/sites/default/files/CSE_2025_Cut-OffMks_Eng_09032026.pdf" target="_blank" rel="noopener">Official cut-off paper of the 2025 exam (PDF)</a></p>` },
      { id: 'eligibility', nav: 'Eligibility', h: 'Who can apply?', last: true, html: `
<ul><li><strong>Education:</strong> any degree. Final year students could also apply.</li><li><strong>Age:</strong> at least 21 years and below 32 years on 1 August of the exam year.</li></ul>
<div class="scr"><table><thead><tr><th>Group</th><th>Extra years allowed</th><th>How many times you can write</th></tr></thead><tbody><tr><td>General and EWS</td><td>None</td><td>6</td></tr><tr><td>OBC</td><td>3 years</td><td>9</td></tr><tr><td>SC and ST</td><td>5 years</td><td>No limit</td></tr><tr><td>Persons with disability</td><td>10 years</td><td>9 (SC and ST: no limit)</td></tr></tbody></table></div>
<h3>Fee</h3><p>₹100 for the prelims and ₹200 for the mains. Women, SC, ST and persons with disability do not pay.</p>` },
      { id: 'pattern', nav: 'Exam pattern', h: 'What is the exam pattern?', last: true, html: `
<h3>Prelims</h3>
<table><thead><tr><th>Paper</th><th class="n">Marks</th><th>Time</th></tr></thead><tbody><tr><td>General Studies Paper I</td><td class="n">200</td><td>2 hours</td></tr><tr><td>General Studies Paper II (CSAT)</td><td class="n">200</td><td>2 hours</td></tr></tbody></table>
<ul><li>Paper II is only a pass paper. You need 33%.</li><li>One third of the marks is cut for each wrong answer.</li><li>Prelims marks are not added to the final marks.</li></ul>
<h3>Mains and interview</h3>
<table><thead><tr><th>Paper</th><th class="n">Marks</th></tr></thead><tbody><tr><td>Indian language (pass paper)</td><td class="n">300</td></tr><tr><td>English (pass paper)</td><td class="n">300</td></tr><tr><td>Essay</td><td class="n">250</td></tr><tr><td>General Studies I to IV (250 each)</td><td class="n">1,000</td></tr><tr><td>Optional subject, 2 papers (250 each)</td><td class="n">500</td></tr><tr><td>Interview</td><td class="n">275</td></tr><tr class="t"><td>Total for the rank, without the pass papers</td><td class="n">2,025</td></tr></tbody></table>` },
      { id: 'hall-ticket', nav: 'Hall ticket', h: 'What should I carry to the prelims?', last: true, html: `
<ul><li>Printed e-admit card from the UPSC website.</li><li>The same original photo identity card that you used in the form.</li><li>Reach the centre at least 30 minutes early. Your face is checked at the gate.</li><li>Do not bring a mobile phone or any electronic item, even switched off.</li></ul>` },
      { id: 'questions', nav: 'Questions', h: 'Common questions', html: `
<h3>Can I apply for UPSC Civil Services 2027 now?</h3><p>No. UPSC plans to open the form on 13 January 2027.</p>
<h3>Is one form enough for IAS and IPS?</h3><p>Yes. The same exam selects officers for IAS, IPS, IFS and the other central services.</p>
<h3>Can a final year student apply?</h3><p>In the last notification, yes. You had to show that you passed before the interview.</p>
<p class="tool"><a href="/age-calculator">Check your age on the cut-off date</a></p><p class="tool"><a href="/photo-resizer">Make your photo and signature the right size with our free Photo Resizer</a></p>` },
    ],
    links: [['Official UPSC website', 'https://www.upsc.gov.in/'], ['UPSC exam calendar 2027 (PDF)', 'https://www.upsc.gov.in/sites/default/files/Calendar-Year-2027-Engl-200526_0.pdf'], ['Civil Services 2026 notification (PDF)', 'https://www.upsc.gov.in/uploads/2026/05/Civil-Services-Preliminary-Examination-2026-Notice-E.pdf']],
  },
  'ibps-po': {
    name: 'IBPS PO', topic: 'bank-jobs', updated: '25 December 2026', photo: true,
    lastNote: 'From the IBPS PO 2026 notification (CRP PO/MT-XVI). The next notification may change this.',
    match: /\bibps\b(?!.*\brrb\b)[^:]*\b(po|probationary|management trainee)/i,
    title: 'IBPS PO 2026: 8,302 Posts, Bank-wise List, Exam Pattern',
    h1: 'IBPS PO 2026: posts, exam pattern, interview and salary',
    desc: 'IBPS PO 2026 posts increased to 8,302 on 24 December 2026. See bank-wise posts, exam pattern, interview marks, age limit, fee, salary and final result month.',
    now: '<strong>Posts increased to 8,302.</strong> IBPS published the new number on 24 December 2026. The form is closed. The bank allotment is planned for January 2027.',
    facts: [['Posts', '8,302'], ['Form', 'Closed on 21 July 2026'], ['Education', 'Any degree'], ['Basic pay', '₹48,480 to ₹85,920']],
    stageTitle: 'Where is IBPS PO 2026 now?',
    stages: [['done', 'Form', '1 to 21 July 2026'], ['done', 'Prelims and mains exams', 'Finished'], ['next', 'Interview and final merit list', 'Check ibps.in for your status'], ['', 'Bank allotment', 'January 2027 (planned by IBPS)']],
    parts: [
      { id: 'posts', nav: 'Posts', h: 'How many posts are in each bank?', html: `
<p>IBPS updated this list on 24 December 2026. Union Bank of India has not given its number, so the total can still change.</p>
<div class="scr"><table><thead><tr><th>Bank</th><th class="n">SC</th><th class="n">ST</th><th class="n">OBC</th><th class="n">EWS</th><th class="n">UR</th><th class="n">Total</th></tr></thead><tbody>${PO().map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(n => `<td class="n">${n.toLocaleString('en-IN')}</td>`).join('')}</tr>`).join('')}<tr class="t"><td>Total</td>${[1, 2, 3, 4, 5, 6].map(i => `<td class="n">${PO().reduce((a, r) => a + r[i], 0).toLocaleString('en-IN')}</td>`).join('')}</tr></tbody></table></div>
<h3>Posts in past years</h3>
<table><thead><tr><th>Recruitment</th><th class="n">Posts</th></tr></thead><tbody><tr><td>IBPS PO 2026 (updated 24 December 2026)</td><td class="n">8,302</td></tr><tr><td>IBPS PO 2025 (first notification)</td><td class="n">5,208</td></tr><tr><td>IBPS PO 2024 (first notification)</td><td class="n">4,455</td></tr></tbody></table>
<p>IBPS often raises the number later in the year.</p>` },
      { id: 'interview', nav: 'Interview', h: 'How is the final list made?', html: `
<ul><li>The interview has 100 marks.</li><li><strong>Minimum marks:</strong> 40%. For SC, ST, OBC and persons with disability it is 35%.</li><li>The final score is 80% from the mains exam and 20% from the interview.</li><li>Prelims marks are not added.</li></ul>
<p>IBPS then allots a bank by merit and by the bank choices in your form. IBPS plans this for January 2027.</p>` },
      { id: 'pattern', nav: 'Exam pattern', h: 'What is the exam pattern?', last: true, html: `
<h3>Prelims: 1 hour</h3>
<table><thead><tr><th>Subject</th><th class="n">Questions</th><th class="n">Marks</th><th class="n">Minutes</th></tr></thead><tbody>${[['English', 30, 30, 20], ['Quantitative Aptitude', 35, 30, 20], ['Reasoning', 35, 40, 20]].map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(n => `<td class="n">${n}</td>`).join('')}</tr>`).join('')}<tr class="t"><td>Total</td><td class="n">100</td><td class="n">100</td><td class="n">60</td></tr></tbody></table>
<h3>Mains</h3>
<table><thead><tr><th>Subject</th><th class="n">Questions</th><th class="n">Marks</th><th class="n">Minutes</th></tr></thead><tbody>${[['Reasoning', 40, 60, 45], ['General, Economy and Banking Awareness', 50, 60, 35], ['English', 40, 20, 35], ['Data Analysis and Interpretation', 40, 60, 45]].map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(n => `<td class="n">${n}</td>`).join('')}</tr>`).join('')}<tr class="t"><td>Total</td><td class="n">170</td><td class="n">200</td><td class="n">160</td></tr><tr><td>English writing</td><td class="n">2</td><td class="n">25</td><td class="n">30</td></tr></tbody></table>
<p>One fourth of the marks of the question is cut for each wrong answer. There is also a personality test before the interview.</p>` },
      { id: 'eligibility', nav: 'Eligibility', h: 'Who can apply?', last: true, html: `
<ul><li><strong>Education:</strong> any degree, completed by 21 July 2026.</li><li><strong>Age on 1 July 2026:</strong> 20 to 30 years. Born from 2 July 1996 to 1 July 2006.</li></ul>
<table><thead><tr><th>Group</th><th>Extra years allowed</th></tr></thead><tbody><tr><td>OBC (non-creamy layer)</td><td>3 years</td></tr><tr><td>SC and ST</td><td>5 years</td></tr><tr><td>Persons with disability</td><td>10 years</td></tr><tr><td>Ex-servicemen</td><td>5 years</td></tr></tbody></table>
<h3>Form fee</h3><p>₹850. For SC, ST and persons with disability it is ₹175.</p><h3>Pay</h3><p>Basic pay is <strong>₹48,480 to ₹85,920 a month</strong>. Allowances are extra.</p>` },
      { id: 'form', nav: 'Photo and papers', h: 'What should I keep ready for the form?', last: true, html: BANKFORM() },
      { id: 'questions', nav: 'Questions', h: 'Common questions', html: `
<h3>Can I apply for IBPS PO now?</h3><p>No. The 2026 form closed on 21 July 2026. The next form is not announced yet.</p>
<h3>Will the posts increase again?</h3><p>They can. IBPS calls these numbers indicative, and one bank has not given its number.</p>
<h3>When is the final result?</h3><p>IBPS plans the bank allotment for January 2027. The exact date is not announced.</p>
<p class="tool"><a href="/ibps-clerk">See IBPS Clerk 2026</a></p>` },
    ],
    links: [['Official IBPS PO page', 'https://www.ibps.in/index.php/management-trainees-xvi/'], ['Bank-wise posts, 24 December 2026 (PDF)', 'https://www.ibps.in/wp-content/uploads/Annexure-I_PO_Updated-on-24.12.2026.pdf'], ['IBPS PO 2026 notification (PDF)', 'https://www.ibps.in/wp-content/uploads/Detailed-Notification_CRP-PO-XVI_Final_V1_30.06.2026.pdf']],
  },
  'ibps-clerk': {
    name: 'IBPS Clerk', topic: 'bank-jobs', updated: '25 December 2026', photo: true,
    lastNote: 'From the IBPS Clerk 2026 notification (CRP CSA-XVI). The next notification may change this.',
    match: /\bibps\b(?!.*\brrb\b)[^:]*\b(clerk|csa|customer service)/i,
    title: 'IBPS Clerk Mains 2026: Hall Ticket, 14,353 Posts, Pattern',
    h1: 'IBPS Clerk 2026: mains hall ticket, posts by state and exam pattern',
    desc: 'IBPS Clerk mains is on 27 December 2026. Hall ticket and prelims scores are out. See 14,353 posts by state, AP and Telangana posts, pattern and what to carry.',
    now: '<strong>The mains exam is on 27 December 2026.</strong> The hall ticket and prelims scores are on the IBPS website. Your exam time and centre are on your hall ticket.',
    facts: [['Mains exam', '27 December 2026'], ['Posts', '14,353'], ['Andhra Pradesh', '208 posts'], ['Telangana', '233 posts']],
    stageTitle: 'Where is IBPS Clerk 2026 now?',
    stages: [['done', 'Form', 'August 2026'], ['done', 'Prelims exam', '10 and 11 October 2026'], ['done', 'Mains hall ticket', '19 December 2026'], ['done', 'Prelims scores', '23 December 2026'], ['next', 'Mains exam', '27 December 2026'], ['', 'Bank allotment', 'March 2027 (planned by IBPS)']],
    parts: [
      { id: 'hall-ticket', nav: 'Hall ticket', h: 'How do I get the mains hall ticket?', html: `
<ol><li>Open the <a href="https://www.ibps.in/index.php/clerical-cadre-xvi/" target="_blank" rel="noopener">official IBPS Clerk page</a>.</li><li>Press "Online Main Exam Call Letter for CRP-CSA-XVI".</li><li>Log in with your registration number and your password or date of birth.</li><li>Print it, and check your exam time and centre.</li></ol>
<p>Your prelims score is on the same page.</p>
<h3>Carry these to the exam</h3><ul><li>Printed mains hall ticket</li><li>Prelims hall ticket with the stamp</li><li>Original photo identity card and one photocopy</li><li>One extra passport size photo, the same as in your form</li></ul>` },
      { id: 'pattern', nav: 'Exam pattern', h: 'What is the exam pattern?', html: `
<h3>Mains</h3>
<table><thead><tr><th>Subject</th><th class="n">Questions</th><th class="n">Marks</th><th class="n">Minutes</th></tr></thead><tbody>${[['General and Financial Awareness', 40, 50, 20], ['English', 40, 40, 35], ['Reasoning', 40, 60, 35], ['Quantitative Aptitude', 40, 50, 35]].map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(n => `<td class="n">${n}</td>`).join('')}</tr>`).join('')}<tr class="t"><td>Total</td><td class="n">160</td><td class="n">200</td><td class="n">125</td></tr></tbody></table>
<h3>Prelims: 1 hour</h3>
<table><thead><tr><th>Subject</th><th class="n">Questions</th><th class="n">Marks</th><th class="n">Minutes</th></tr></thead><tbody>${[['English', 30, 30, 20], ['Numerical Ability', 35, 35, 20], ['Reasoning', 35, 35, 20]].map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(n => `<td class="n">${n}</td>`).join('')}</tr>`).join('')}<tr class="t"><td>Total</td><td class="n">100</td><td class="n">100</td><td class="n">60</td></tr></tbody></table>
<ul><li>One fourth of the marks of the question is cut for each wrong answer.</li><li>The final list uses only mains marks. There is no interview.</li><li>There is a local language test before you join.</li></ul>` },
      { id: 'posts', nav: 'Posts', h: 'How many posts are in each state?', html: `
<p>IBPS updated this list on 23 December 2026. The numbers can still change.</p>
<table><thead><tr><th>Category</th><th class="n">Posts</th></tr></thead><tbody>${[['UR', '6,119'], ['OBC', '3,432'], ['SC', '2,343'], ['EWS', '1,254'], ['ST', '1,205']].map(r => `<tr><td>${r[0]}</td><td class="n">${r[1]}</td></tr>`).join('')}<tr class="t"><td>Total</td><td class="n">14,353</td></tr></tbody></table>
<h3>Posts by state</h3>
<table><thead><tr><th>State</th><th class="n">Posts</th></tr></thead><tbody>${CLK().map(r => `<tr><td>${r[0]}</td><td class="n">${r[1].toLocaleString('en-IN')}</td></tr>`).join('')}</tbody></table>
<h3>Posts in past years</h3>
<table><thead><tr><th>Recruitment</th><th class="n">Posts</th></tr></thead><tbody><tr><td>IBPS Clerk 2026</td><td class="n">14,353</td></tr><tr><td>IBPS Clerk 2025 (updated 14 November 2025)</td><td class="n">15,701</td></tr></tbody></table>
<p>The 2025 number is our total of the state lists in the IBPS paper.</p>` },
      { id: 'eligibility', nav: 'Eligibility', h: 'Who can apply?', last: true, html: `
<ul><li><strong>Education:</strong> any degree, completed by 21 August 2026.</li><li>You should know how to use a computer.</li><li>You should read, write and speak the local language of the state you choose.</li><li><strong>Age on 1 August 2026:</strong> 20 to 28 years. Born from 2 August 1998 to 1 August 2006.</li></ul>
<table><thead><tr><th>Group</th><th>Extra years allowed</th></tr></thead><tbody><tr><td>OBC (non-creamy layer)</td><td>3 years</td></tr><tr><td>SC and ST</td><td>5 years</td></tr><tr><td>Persons with disability</td><td>10 years</td></tr></tbody></table>
<h3>Form fee</h3><p>₹850. For SC, ST, persons with disability and ex-servicemen it is ₹175.</p><h3>Pay</h3><p>Basic pay is <strong>₹24,050 to ₹64,480 a month</strong>. Allowances are extra.</p>` },
      { id: 'form', nav: 'Photo and papers', h: 'What should I keep ready for the form?', last: true, html: BANKFORM() },
      { id: 'questions', nav: 'Questions', h: 'Common questions', html: `
<h3>Can I apply for IBPS Clerk now?</h3><p>No. The 2026 form is closed. The next form is not announced yet.</p>
<h3>Are prelims marks added to the final marks?</h3><p>No. Only mains marks are used.</p>
<h3>When is the final result?</h3><p>IBPS plans the bank allotment for March 2027. The exact date is not announced.</p>
<p class="tool"><a href="/ibps-po">See IBPS PO 2026</a></p>` },
    ],
    links: [['Official IBPS Clerk page', 'https://www.ibps.in/index.php/clerical-cadre-xvi/'], ['Posts by state, 23 December 2026 (PDF)', 'https://www.ibps.in/wp-content/uploads/Annexure_Corrigendum_23.12.2026.pdf'], ['IBPS Clerk 2026 notification (PDF)', 'https://www.ibps.in/wp-content/uploads/Notification_CRP_CSA_XVI-Final.pdf']],
  },
  'up-police-constable': {
    name: 'UP Police Constable', topic: 'police-jobs', updated: '25 December 2026', photo: true,
    match: /\b(up|uttar pradesh)\b[^:]*police[^:]*constable|\buppbpb\b[^:]*constable/i,
    title: 'UP Police Constable 2026: 2,954 Posts, Apply by 10 January',
    h1: 'UP Police Constable 2026: apply by 10 January 2027',
    desc: 'UP Police Constable form is open till 10 January 2027 for 2,954 posts. 12th pass can apply. See age limit, fee, height, running time and exam pattern.',
    now: '<strong>The form is open. The last date is 10 January 2027.</strong> There are 2,954 posts for 12th pass candidates. The exam date is not announced yet.',
    facts: [['Last date', '10 January 2027'], ['Posts', '2,954'], ['Education', '12th pass'], ['Pay', '₹21,700 to ₹69,100']],
    stageTitle: 'Where is the recruitment now?',
    stages: [['next', 'Form', '11 December 2026 to 10 January 2027'], ['', 'Fee payment problems and form correction', 'Up to 13 January 2027'], ['', 'Written exam', 'Not announced yet'], ['', 'Documents and body measurement', 'After the written exam'], ['', 'Running test', 'After the document check'], ['', 'Final result', 'Not announced yet']],
    parts: [
      { id: 'posts', nav: 'Posts', h: 'How many posts are there?', html: `
<div class="scr"><table><thead><tr><th>Post</th><th class="n">UR</th><th class="n">EWS</th><th class="n">OBC</th><th class="n">SC</th><th class="n">ST</th><th class="n">Total</th></tr></thead><tbody><tr><td>Constable, Civil Police</td><td class="n">825</td><td class="n">206</td><td class="n">556</td><td class="n">432</td><td class="n">41</td><td class="n">2,060</td></tr><tr><td>Constable, Special Security Force (men)</td><td class="n">360</td><td class="n">89</td><td class="n">241</td><td class="n">187</td><td class="n">17</td><td class="n">894</td></tr><tr class="t"><td>Total</td><td class="n">1,185</td><td class="n">295</td><td class="n">797</td><td class="n">619</td><td class="n">58</td><td class="n">2,954</td></tr></tbody></table></div>
<h3>Posts in past years</h3>
<table><thead><tr><th>Recruitment</th><th class="n">Posts</th></tr></thead><tbody><tr><td>Constable, this form</td><td class="n">2,954</td></tr><tr><td>Constable and equal posts, 2025</td><td class="n">32,679</td></tr><tr><td>Constable, Civil Police, 2023</td><td class="n">60,244</td></tr></tbody></table>` },
      { id: 'eligibility', nav: 'Eligibility', h: 'Who can apply?', html: `
<ul><li><strong>Education:</strong> 12th pass.</li><li><strong>Age on 1 July 2026:</strong> men 18 to 22 years, women 18 to 25 years.</li></ul>
<table><thead><tr><th>Group</th><th>Extra years allowed</th></tr></thead><tbody><tr><td>SC, ST and OBC of Uttar Pradesh</td><td>5 years</td></tr><tr><td>UP government staff</td><td>5 years</td></tr><tr><td>Ex-servicemen</td><td>3 years, after taking away the years of military service</td></tr></tbody></table>
<p>Candidates from other states do not get reservation or extra years.</p>
<h3>Form fee</h3><p>General, EWS and OBC: ₹500. SC and ST: ₹400.</p><h3>Pay</h3><p><strong>₹21,700 to ₹69,100 a month</strong>.</p>` },
      { id: 'pattern', nav: 'Exam pattern', h: 'What is the exam pattern?', html: `
<p>There is one written exam on an OMR sheet. It has 150 questions for 300 marks, and you get 2 hours.</p>
<ul><li><strong>Subjects:</strong> General Knowledge, General Hindi, Numerical and Mental Ability, and Reasoning.</li><li><strong>Minimum marks:</strong> 30% for UR, 25% for EWS and OBC, 20% for SC and ST.</li></ul>` },
      { id: 'physical', nav: 'Physical test', h: 'What is the physical test?', html: `
<table><thead><tr><th>Test</th><th>Men</th><th>Women</th></tr></thead><tbody><tr><td>Running</td><td>4.8 km in 25 minutes</td><td>2.4 km in 14 minutes</td></tr><tr><td>Height</td><td>168 cm</td><td>152 cm</td></tr><tr><td>Height, ST</td><td>160 cm</td><td>147 cm</td></tr><tr><td>Chest</td><td>79 cm, and 84 cm when expanded</td><td>Not needed</td></tr><tr><td>Chest, ST</td><td>77 cm, and 82 cm when expanded</td><td>Not needed</td></tr><tr><td>Weight</td><td>Not given</td><td>At least 40 kg</td></tr></tbody></table>` },
      { id: 'apply', nav: 'Apply', h: 'How do I apply?', html: `
<ol><li>Open the official website, <a href="https://uppbpb.gov.in/" target="_blank" rel="noopener">uppbpb.gov.in</a>.</li><li>Open the Constable 2026 notice and register.</li><li>Fill the form and add your photo and signature.</li><li>Pay the fee by 10 January 2027.</li><li>Save the form and the fee receipt.</li></ol>
<p class="tool"><a href="/photo-resizer">Make your photo and signature the right size with our free Photo Resizer</a></p><p class="tool"><a href="/age-calculator">Check your age on 1 July 2026</a></p>` },
      { id: 'questions', nav: 'Questions', h: 'Common questions', html: `
<h3>What is the last date?</h3><p>10 January 2027.</p>
<h3>When is the exam?</h3><p>The exam date is not announced yet. We will put it on this page when the official notice comes.</p>
<h3>Can women apply?</h3><p>Yes, for Constable in the Civil Police. The Special Security Force posts in this notice are for men.</p>` },
    ],
    links: [['Official UP Police recruitment website', 'https://uppbpb.gov.in/'], ['Constable 2026 notification (PDF)', 'http://uppbpb.gov.in/FilesUploaded/Notice/Notice_Constable_2026eb1b9005-fc79-4111-bc25-4b935dc60727.pdf']],
  },
};
function PO() { return [['Bank of Baroda', 285, 142, 513, 190, 770, 1900], ['Canara Bank', 225, 112, 405, 150, 608, 1500], ['Bank of Maharashtra', 165, 82, 297, 110, 446, 1100], ['Punjab National Bank', 163, 78, 282, 105, 418, 1046], ['Bank of India', 121, 65, 215, 81, 213, 695], ['Indian Bank', 122, 60, 199, 52, 217, 650], ['Indian Overseas Bank', 84, 41, 148, 54, 223, 550], ['Central Bank of India', 75, 37, 135, 50, 203, 500], ['UCO Bank', 30, 15, 54, 20, 81, 200], ['Punjab & Sind Bank', 24, 13, 47, 15, 62, 161]]; }
function CLK() { return [['Uttar Pradesh', 2299], ['Karnataka', 1649], ['Maharashtra', 1303], ['West Bengal', 1121], ['Gujarat', 957], ['Madhya Pradesh', 836], ['Tamil Nadu', 754], ['Bihar', 655], ['Punjab', 554], ['Rajasthan', 517], ['Delhi', 453], ['Odisha', 441], ['Assam', 438], ['Chhattisgarh', 330], ['Jharkhand', 277], ['Haryana', 235], ['Telangana', 233], ['Andhra Pradesh', 208], ['Kerala', 177], ['Uttarakhand', 168], ['Himachal Pradesh', 117], ['Tripura', 94], ['Goa', 89], ['Jammu and Kashmir', 80], ['Manipur', 56], ['Arunachal Pradesh', 48], ['Nagaland', 43], ['Sikkim', 38], ['Puducherry', 32], ['Meghalaya', 31], ['Mizoram', 30], ['Andaman and Nicobar', 23], ['Chandigarh', 23], ['Dadra and Nagar Haveli', 18], ['Lakshadweep', 11], ['Daman and Diu', 8], ['Ladakh', 7]]; }
function BANKFORM() { return `<table><thead><tr><th>Paper</th><th>Size in pixels</th><th>File size</th></tr></thead><tbody><tr><td>Photo</td><td>200 × 230</td><td>20 to 50 KB</td></tr><tr><td>Signature</td><td>140 × 60</td><td>10 to 20 KB</td></tr><tr><td>Left thumb print</td><td>240 × 240</td><td>20 to 50 KB</td></tr><tr><td>Handwritten declaration</td><td>800 × 400</td><td>50 to 100 KB</td></tr></tbody></table><p class="tool"><a href="/photo-resizer">Make your photo and signature the right size with our free Photo Resizer</a></p>`; }
function GD() { return [['CISF', 13135, 1460], ['CRPF', 5366, 124], ['SSB', 1764, 0], ['Assam Rifles', 1556, 150], ['ITBP', 1099, 194], ['BSF', 524, 92], ['SSF', 23, 0]]; }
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

const LASTR = x => `<p class="last">${x.lastNote || 'From the last recruitment (CEN 09/2025). The new notification may change this.'}</p>`;
// posts = the site's own posts on this exam: [{ href, title }], newest first
export function examBody(key, esc, posts = []) {
  const x = EXAMS[key];
  return `${EXAM_CSS}<div class="ex"><h1>${esc(x.h1)}</h1><p class="up">Last updated: ${x.updated}</p><p class="now">${x.now}</p><div class="fx">${x.facts.map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
<nav aria-label="On this page">${x.parts.map(p => `<a href="#${p.id}">${p.nav}</a>`).join('')}</nav>
<section id="stage"><h2>${x.stageTitle || 'Where is it now?'}</h2><ol class="st">${x.stages.map(([c, a, b]) => `<li${c ? ` class="${c}"` : ''}><div><b>${a}</b><span>${b}</span></div></li>`).join('')}</ol></section>
${x.parts.map(p => `<section id="${p.id}"><h2>${p.h}</h2>${p.last ? LASTR(x) : ''}${p.html}</section>`).join('\n')}
${posts.length ? `<section><h2>Our posts on ${esc(x.name)}</h2><ul>${posts.map(p => `<li><a href="${p.href}">${esc(p.title)}</a></li>`).join('')}</ul></section>` : ''}
<section><h2>Official links</h2><ul>${x.links.map(([a, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${a}</a></li>`).join('')}</ul><p class="no">JobGuruWorld is not a government website. Please read the official notification before you apply.</p></section></div>`;
}
