// Switched off on 18 Dec 2026 (owner's yes). This old robot asked Gemini for jobs from memory and
// could be started by anyone on the internet. Daily posting is done by the Supabase news-poster robot.
export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  return res.status(410).json({ error: 'This robot is switched off.' });
}
