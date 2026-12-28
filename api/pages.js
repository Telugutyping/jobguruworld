// Fixed pages that say who we are and how the site works: /about /privacy /disclaimer /terms /contact
// Plain, honest words only: no visitor counts, no claims we cannot show.
export const PAGES = {
  about: {
    title: 'About JobGuruWorld',
    desc: 'JobGuruWorld is an independent website that explains government jobs, private jobs, results and admissions in simple English, Hindi and Telugu.',
    body: `<h1>About JobGuruWorld</h1>
<p>JobGuruWorld (jobguruworld.com) is an independent website that explains government jobs, private job openings and educational updates across India in simple English, Hindi and Telugu. Our goal is to help students and job seekers find the right opportunity quickly and without confusion.</p>
<h2>What you will find here</h2>
<ul class="pl"><li><strong>Government and private jobs:</strong> clear summaries of central government jobs (UPSC, SSC, Railways, Banking), state jobs and private job openings, with eligibility, pay, important dates and how to apply.</li><li><strong>Exam and admission updates:</strong> hall tickets, answer keys, exam results, and school and college admission notices.</li><li><strong>Career guides and student tools:</strong> "How to Become" guides with syllabus and exam pattern, a <a href="/photo-resizer">Photo Resizer</a> and an <a href="/age-calculator">Age Calculator</a>.</li></ul>
<h2>Important disclaimer</h2>
<p>JobGuruWorld is not affiliated with, endorsed by or connected to any government department, ministry or recruiting agency. We do not collect job applications, and we never charge fees to job seekers. Always check the details in the official notification before you apply.</p>
<h2>Contact us</h2>
<p>Have a question, feedback or a correction? Please visit our <a href="/contact">Contact</a> page.</p>`,
  },
  privacy: {
    title: 'Privacy Policy | JobGuruWorld',
    desc: 'What JobGuruWorld collects when you visit and how it is used.',
    body: `<h1>Privacy Policy</h1>
<p>Last changed: 28 December 2026</p>
<h2>What we collect</h2>
<p>You do not need an account to use JobGuruWorld. Job seekers do not have to give their name, phone number or email. If you email us, we use your email only to reply to you.</p>
<ul class="pl"><li><strong>Language choice:</strong> your browser keeps the language you pick (English, Hindi or Telugu) so the site opens in it next time. It stays on your device.</li><li><strong>Hosting records:</strong> our hosting company (Vercel) keeps standard server records, such as the page asked for and the time, to run the site safely.</li><li><strong>Visitor counts:</strong> we count page visits with Vercel Web Analytics, which does not use cookies and does not identify you.</li><li><strong>How pages are used:</strong> we use Microsoft Clarity to see how visitors use our pages (for example, where they tap and how far they scroll), so we can make the site easier to use. Clarity uses cookies and records page activity in a way that does not show your name. Microsoft's own privacy statement explains how it handles this data.</li><li><strong>Other languages:</strong> if you pick a language other than English, Hindi or Telugu from the Language button, the page is translated by Google Translate, and Google receives the page text to translate it.</li><li><strong>Google Search:</strong> we use Google Search Console to see how our pages appear in Google. It gives us totals, not details about you.</li></ul>
<h2>If you post a job</h2>
<p>The form on <a href="/post-a-job">Post Your Job Here FREE</a> asks for the job, the company or office, and a contact person. We show the job details, the company name, its website and the apply link or apply email on the website. We keep the contact person's name, email and phone private and use them only to check the job. We also keep a coded form of the internet address to stop spam. To correct or remove a job, or to delete your details, write to supportjobguruworld@gmail.com.</p>
<h2>Links to other websites</h2>
<p>Our posts link to official government websites and to WhatsApp and Telegram for sharing. Those sites have their own privacy rules.</p>
<h2>Ads and cookies</h2>
<p>We use Google AdSense to show ads on JobGuruWorld. Google and other third-party vendors use cookies to show ads based on your earlier visits to this website and to other websites.</p>
<ul class="pl"><li>Google's advertising cookies let Google and its partners show you ads based on your visits to this site and to other sites on the internet.</li><li>You can turn off personalised ads in Google's <a href="https://adssettings.google.com" rel="nofollow noopener" target="_blank">Ads Settings</a>.</li><li>You can also opt out of some third-party vendors' cookies for personalised ads at <a href="https://www.aboutads.info/choices/" rel="nofollow noopener" target="_blank">www.aboutads.info</a>.</li><li>To learn how Google uses information from sites that use its services, see <a href="https://policies.google.com/technologies/partner-sites" rel="nofollow noopener" target="_blank">How Google uses information from sites or apps that use its services</a>.</li></ul>
<p>You can also block or delete cookies in your browser's settings. The site still works without them.</p>
<h2>Children</h2>
<p>The site is for job and exam information and does not knowingly collect any information from children.</p>
<h2>Questions</h2>
<p>See <a href="/contact">Contact</a>.</p>`,
  },
  disclaimer: {
    title: 'Disclaimer | JobGuruWorld',
    desc: 'JobGuruWorld is not a government website. Always confirm details in the official notification.',
    body: `<h1>Disclaimer</h1>
<ul class="pl"><li>JobGuruWorld is not a government website and is not connected to any government department, board or recruiting body.</li><li>We prepare our posts from official notifications wherever we can open them, but mistakes can happen and dates can change. Always read the official notification before you apply or pay any fee.</li><li>If our post and the official notification differ, the official notification is correct.</li><li>We use AI tools to help write and check posts, and we correct mistakes as soon as we find them.</li><li>We do not take applications, conduct exams or give jobs, and we do not charge anything.</li><li>Links to official websites open sites that we do not control.</li></ul>
<p>Found a mistake? Please tell us through <a href="/contact">Contact</a> and we will correct it.</p>
<p lang="te">ఇది ప్రభుత్వ వెబ్‌సైట్ కాదు. దరఖాస్తు చేసే ముందు అధికారిక నోటిఫికేషన్ తప్పక చదవండి.</p>
<p lang="hi">यह सरकारी वेबसाइट नहीं है। आवेदन करने से पहले आधिकारिक अधिसूचना ज़रूर पढ़ें।</p>`,
  },
  terms: {
    title: 'Terms of Use | JobGuruWorld',
    desc: 'The terms for using JobGuruWorld.',
    body: `<h1>Terms of Use</h1>
<p>Last changed: 18 December 2026</p>
<ul class="pl"><li>JobGuruWorld is free to read. By using it, you agree to these terms.</li><li>Our posts are information only. Always check the official notification before you act on anything.</li><li>You may share links to our posts freely. Please do not copy whole posts to other websites without permission.</li><li>We may change, correct or remove posts at any time.</li><li>We are not responsible for any loss caused by relying on a post instead of the official notification.</li><li>We may update these terms. The date at the top shows the latest change.</li></ul>
<p>See also our <a href="/privacy">Privacy Policy</a> and <a href="/disclaimer">Disclaimer</a>.</p>`,
  },
  contact: {
    title: 'Contact | JobGuruWorld',
    desc: 'How to reach JobGuruWorld: email us about a mistake in a post or any question about the site.',
    body: `<h1>Contact</h1>
<p>Found a mistake in a post, or have a question about the site? Please email us:</p>
<p><strong><a href="mailto:supportjobguruworld@gmail.com">supportjobguruworld@gmail.com</a></strong></p>
<ul class="pl"><li>To report a mistake, please send the link of the post and what is wrong.</li><li>We read every email and correct mistakes as soon as we can.</li><li>We cannot help with your application, hall ticket or result. For those, please contact the organisation that runs the exam, through its official website.</li></ul>
`,
  },
};
export const FOOT = '<footer class="jgfoot"><a href="/about">About</a><a href="/contact">Contact</a><a href="/privacy">Privacy</a><a href="/disclaimer">Disclaimer</a><a href="/terms">Terms</a></footer>';
