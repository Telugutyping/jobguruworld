// JobGuru World alerts (owner's ask, Dec 27 2026; live only after her yes).
// Runs every 5 minutes from pg_cron. Shares each new live post to the Telegram channel, and sends phone alerts
// (web push) for big posts only: at most 3 a day, 2 hours apart, 8 AM to 9 PM India time.
// Settings (table auto_poster_settings): alerts_telegram = on/off, alerts_push = on/off, alerts_from_id = first post id to share.
// Secrets: TELEGRAM_BOT_TOKEN, TELEGRAM_CHANNEL (function secrets, entered by the owner). The alert keys made for the site
// (vapid_public, vapid_private) and alerts_test_token are in auto_poster_settings, which only the server can read.
import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const env = (k: string) => Deno.env.get(k) || "";
const db = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"));
const SITE = "https://www.jobguruworld.com";
const setting = async (k: string) => (await db.from("auto_poster_settings").select("value").eq("key", k).maybeSingle()).data?.value ?? null;
const setSetting = (k: string, v: string) => db.from("auto_poster_settings").upsert({ key: k, value: v });
const istHour = () => (new Date(Date.now() + 5.5 * 3600_000)).getUTCHours();
const istDayStart = () => { const d = new Date(Date.now() + 5.5 * 3600_000); d.setUTCHours(0, 0, 0, 0); return new Date(d.getTime() - 5.5 * 3600_000).toISOString(); };

// same address as the site (src/App.jsx slugOf/jobPath)
const slugOf = (t: string) => String(t || "").toLowerCase().normalize("NFKD").replace(/[^\x00-\x7f]/g, "").replace(/&/g, " and ")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").split("-").filter(Boolean).slice(0, 9).join("-").slice(0, 70).replace(/-+$/, "");
const jobUrl = (u: any, l = "en") => { const s = slugOf(u.title_en); return `${SITE}${l === "te" || l === "hi" ? "/" + l : ""}/job/${u.id}${s ? "-" + s : ""}`; };

// the site's Share text (her format, Dec 24), from src/App.jsx waShareText; keep both alike
const waStrip = (h: any) => String(h || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const waCut = (v: any, n: number) => { let x = waStrip(v); if (x.length <= n) return x; x = x.slice(0, n + 1); x = x.slice(0, Math.max(x.lastIndexOf(" "), 1));
  if ((x.match(/\(/g) || []).length > (x.match(/\)/g) || []).length) x = x.slice(0, x.lastIndexOf("("));
  x = x.replace(/\s+from\s+(a|an|the)?\s*(recogni[sz]ed|government|govt)?\s*$/i, ""); // a cut "from a recognized" reads badly
  return x.replace(/(\s+(and|or|for|of|in|with|to|from|a|an|the))+\s*$/i, "").replace(/[\s,;:/(\-–&]+$/, "").trim(); };
const waNoNotes = (v: any) => waStrip(v).replace(/\s*\([^)]*\)/g, "").replace(/[,;]\s*(depend|as per|based on|varies)[\s\S]*$/i, "").trim();
const waEnFacts = (html: any) => { const part = (String(html || "").match(/<article[^>]*id="en"[\s\S]*?<\/article>/) || [])[0] || ""; let qual = "";
  for (const m of part.matchAll(/<small>([\s\S]*?)<\/small>\s*<span>([\s\S]*?)<\/span>/g)) { if (/qualif|eligib/i.test(waStrip(m[1]))) { qual = waStrip(m[2]); break; } }
  const pay = waStrip((part.match(/<div class="pay"[\s\S]*?<strong>([\s\S]*?)<\/strong>/) || [])[1]); return { qual, pay }; };
const waPay = (p: any) => { const x = waNoNotes(p); return !x ? "" : /\d/.test(x) ? "Rs. " + waCut(x.replace(/^(rs\.?|₹|inr)\s*/i, "").replace(/\s+to\s+(?=(rs\.?\s*|₹\s*)?\d)/gi, " - "), 60) : waCut(x, 60); };
export function shareText(u: any) {
  const d = u.details_json || {}, title = u.title_en || "", cat = u.category;
  const facts = !["result", "admit", "guide"].includes(cat), en: any = facts ? waEnFacts(d.article_html) : {};
  const posts = facts && u.vacancies && /^\d+$/.test(String(u.vacancies)) && !new RegExp(`\\b${u.vacancies}\\b`).test(title.replace(/,/g, "")) ? ` - ${u.vacancies} Posts` : "";
  const qual = facts ? waCut(d.card_qual || en.qual || u.qualification, 50) : "";
  const pay = cat === "job" ? waPay(d.card_pay || en.pay || u.salary) : "";
  const mid = [qual ? `🔹 Qualification: ${qual}` : null, pay ? `🔹 Salary: ${pay}` : null, facts && u.last_date ? `⏰ Last Date: ${u.last_date}` : null].filter(Boolean);
  return [`📢 ${title}${posts}`, ...(mid.length ? ["", ...mid] : []), "", "Full Details:", "", jobUrl(u), "", "Share to friends 🙏"].join("\n");
}

// big posts: what lakhs of aspirants wait for (same idea as the robot's MASS / BIG lists)
const MASS = /\b(ssc|rrb|rrc|railways?|ibps|sbi|rbi|upsc|lic|gds|india post|post office|agniveer|neet|jee|cuet|c-?tet|kvs|navodaya)\b/i;
const BIG = /\b(constables?|police|sub[- ]?inspector|bsf|crpf|cisf|itbp|ssb|army|navy|air force|tet|dsc|psc|group[- ]?(i|ii|iii|iv|1|2|3|4)|eamcet|eapcet|icet|ecet|polycet|10th|ssc results?|inter(mediate)?|12th|board exams?)\b/i;
export function bigScore(u: any) {
  const t = `${u.title_en || ""} ${u.organization || ""}`, n = parseInt(String(u.vacancies || "").replace(/,/g, "")) || 0;
  const tg = /telangana/i.test(`${u.sub_category || ""} ${u.details_json?.state || ""}`);
  let s = MASS.test(t) ? 100 : BIG.test(t) ? 60 : 0;
  if (u.category === "job") s += n >= 1000 ? 80 : n >= 300 ? 50 : n >= 100 && tg ? 40 : 0;
  if (tg) s += 15; // Telangana first
  return s;
}
const BIG_ENOUGH = 50, PUSH_PER_DAY = 3, PUSH_GAP_H = 2;

async function sendTelegram(u: any) {
  const token = env("TELEGRAM_BOT_TOKEN"), chat = env("TELEGRAM_CHANNEL");
  if (!token || !chat) return "telegram: secrets not saved";
  const h = istHour(), quiet = h >= 22 || h < 7; // at night the post arrives without a sound
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, { method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(15_000),
    body: JSON.stringify({ chat_id: chat, text: shareText(u), disable_notification: quiet }) });
  const j: any = await r.json().catch(() => ({}));
  return j.ok ? "ok" : "telegram: " + String(j.description || r.status).slice(0, 150);
}

function pushPayload(u: any, lang: string) {
  const title = (lang === "te" && u.title_te) || u.title_en || "JobGuru World";
  const last = u.last_date ? (lang === "te" ? "చివరి తేదీ: " : lang === "hi" ? "अंतिम तिथि: " : "Last date: ") + u.last_date : "jobguruworld.com";
  return JSON.stringify({ title: String(title).slice(0, 110), body: last, url: jobUrl(u, lang === "te" && u.title_te ? "te" : "en"), tag: "jg-" + u.id });
}
async function sendPush(u: any, only?: string) {
  const pub = await setting("vapid_public"), priv = await setting("vapid_private");
  if (!pub || !priv) return "push: keys not saved";
  webpush.setVapidDetails(SITE, pub, priv);
  let q = db.from("push_subs").select("id,endpoint,p256dh,auth,lang"); if (only) q = q.eq("endpoint", only);
  const { data: subs } = await q.limit(20000);
  if (!subs?.length) return null; // nobody has allowed alerts yet: nothing is sent or counted
  let ok = 0, gone = 0, bad = 0;
  for (let i = 0; i < (subs || []).length; i += 25) {
    await Promise.all(subs!.slice(i, i + 25).map(async (s: any) => {
      try { await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, pushPayload(u, s.lang), { TTL: 6 * 3600, urgency: "high" }); ok++; }
      catch (e: any) { if (e?.statusCode === 404 || e?.statusCode === 410) { gone++; await db.from("push_subs").delete().eq("id", s.id); } else bad++; }
    }));
  }
  return `push: ${ok} sent, ${gone} removed, ${bad} failed`;
}
const logged = async (ch: string, ids: number[]) => new Set(((await db.from("alerts_log").select("update_id").eq("channel", ch).in("update_id", ids.length ? ids : [0])).data || []).map((r: any) => r.update_id));
const log = (update_id: number, channel: string, info: string) => db.from("alerts_log").upsert({ update_id, channel, info: info.slice(0, 300) });

async function run() {
  const out: string[] = [];
  let from = Number(await setting("alerts_from_id") || 0);
  if (!from) { const { data } = await db.from("updates").select("id").order("id", { ascending: false }).limit(1); from = (data?.[0]?.id || 0) + 1; await setSetting("alerts_from_id", String(from)); }
  const since = new Date(Date.now() - 24 * 3600_000).toISOString();
  const { data: rows } = await db.from("updates").select("*").gte("id", from).gte("created_at", since).neq("category", "preview").order("id").limit(80);
  const list = rows || [], ids = list.map((u: any) => u.id);
  if ((await setting("alerts_telegram")) === "on") {
    const done = await logged("telegram", ids);
    for (const u of list.filter((u: any) => !done.has(u.id)).slice(0, 8)) { const r = await sendTelegram(u); await log(u.id, "telegram", r); out.push(`telegram ${u.id}: ${r}`); if (r !== "ok") break; }
  }
  if ((await setting("alerts_push")) === "on") {
    const h = istHour();
    const { data: today } = await db.from("alerts_log").select("sent_at").eq("channel", "push").gte("sent_at", istDayStart()).order("sent_at", { ascending: false });
    const gapOk = !today?.length || Date.now() - Date.parse(today[0].sent_at) > PUSH_GAP_H * 3600_000;
    if (h >= 8 && h < 21 && (today?.length || 0) < PUSH_PER_DAY && gapOk) {
      const done = await logged("push", ids), fresh = Date.now() - 12 * 3600_000;
      const best = list.filter((u: any) => !done.has(u.id) && Date.parse(u.created_at) > fresh && bigScore(u) >= BIG_ENOUGH).sort((a: any, b: any) => bigScore(b) - bigScore(a))[0];
      if (best) { const r = await sendPush(best); if (r) { await log(best.id, "push", r); out.push(`push ${best.id}: ${r}`); } }
    }
  }
  return out;
}

Deno.serve(async (req) => {
  try {
    const body = await req.json().catch(() => ({}));
    if (body.telegramtest || body.pushtest) { // one test, asked for by the owner
      const tt = await setting("alerts_test_token");
      if (!tt || req.headers.get("x-alerts-test") !== tt) return new Response("no", { status: 403 });
      const { data: u } = await db.from("updates").select("*").eq("id", Number(body.telegramtest || body.pushtest)).single();
      if (!u) return Response.json(["no such post"]);
      return Response.json([body.telegramtest ? await sendTelegram(u) : (await sendPush(u, body.endpoint)) || "push: no matching subscriber"]);
    }
    return Response.json(await run());
  } catch (e) { return Response.json(["error: " + String((e as any)?.message || e).slice(0, 200)], { status: 500 }); }
});
