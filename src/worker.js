// Comet Canyon API. Runs only for /api/* (see run_worker_first in wrangler.jsonc); the game itself is static files in public/.
//
//   GET  /api/scores?season=1     the ten best tags on each board: { boards: [[{tag, ms}], ...x11] }
//   POST /api/scores              { season, board, tag, ms } -> { ok, place, boards }
//   GET  /api/messages            the newest notes for Zayn: { messages: [{ name, body, at }] }
//   POST /api/messages            { name, body } -> { ok: true, message }
//
// Times are reported by the player's browser, so a determined cheat can still fake one. The checks below keep out
// impossible times, junk and floods; they are not proof of a real run.

const SEASONS = [1, 2];                       // bump in step with SCORE_SEASON in public/index.html when level layouts change
// Boards: 0, 1, 2 = levels 1 to 3, 3 = the whole Chapter 1 run, 4, 5 = levels 4 and 5, 6 = the Chapter 2 run,
// 7, 8 = levels 6 and 7, 9 = the Chapter 3 run, 10 = level 8.
const BOARD_LIMITS = [                     // [fastest, slowest] believable time in ms
  [20000, 1800000], [20000, 1800000], [20000, 1800000], [60000, 5400000],
  [50000, 4500000], [50000, 4500000], [100000, 9000000],     // Chapter 2 levels are two and a half times as long
  [50000, 4500000], [50000, 4500000], [100000, 9000000],     // Chapter 3 levels are as long as Chapter 2's
  [50000, 4500000]                                           // Chapter 4: level 8, as long again
];
const TOP = 10;
const NAME_MAX = 24, BODY_MAX = 200, SHOW_MESSAGES = 40;
const LIMITS = { score: [40, 3600], message: [4, 3600] };   // [requests, per seconds] per visitor

// ---------- word filter ----------
// Words that block a message or a name. Matched on whole words after undoing common letter swaps (0 -> o, 3 -> e, ...),
// stretched letters ("shiiit") and spelled-out letters ("s h i t", "s.h.i.t"). Everyday words kids use about a hard level
// ("I hate boss 3", "I died so much") are left out on purpose.
const BLOCK = [
  'fuck', 'fucker', 'fucking', 'fuk', 'fck', 'fcking', 'motherfucker', 'shit', 'shitty', 'bullshit', 'bitch', 'bitches',
  'asshole', 'ass', 'arse', 'arsehole', 'bastard', 'damn', 'dick', 'dickhead', 'cock', 'cocks', 'cunt', 'pussy', 'piss',
  'prick', 'slut', 'whore', 'hoe', 'hoes', 'wanker', 'twat', 'bollocks', 'douche', 'douchebag', 'jackass', 'dumbass',
  'retard', 'retarded', 'tard', 'idiot', 'loser', 'ugly', 'trash', 'garbage', 'sucks',
  'kys', 'killyourself', 'suicide', 'rape', 'rapist', 'molest', 'pedo', 'pedophile',
  'sex', 'sexy', 'porn', 'porno', 'nude', 'nudes', 'naked', 'boobs', 'boob', 'tits', 'titties', 'penis', 'vagina',
  'dildo', 'cum', 'jizz', 'horny', 'onlyfans', 'nsfw', 'xxx', 'milf', 'blowjob', 'handjob', 'anal', 'orgasm',
  'nigger', 'nigga', 'niggas', 'nig', 'negro', 'chink', 'gook', 'spic', 'wetback', 'beaner', 'kike', 'raghead',
  'towelhead', 'sandnigger', 'coon', 'jigaboo', 'faggot', 'fag', 'fags', 'dyke', 'tranny', 'shemale', 'homo',
  'nazi', 'hitler', 'kkk', 'heil', 'isis', 'terrorist', 'weed', 'cocaine', 'meth', 'drugs', 'vape',
  'wtf', 'stfu', 'gtfo', 'lmfao', 'omfg', 'fml', 'pos', 'mf', 'mofo', 'biatch', 'beyotch', 'azz', 'a55', 'sh1t',
  'snapchat', 'instagram', 'insta', 'tiktok', 'discord', 'telegram', 'whatsapp', 'kik', 'dm', 'dms',
  'cashapp', 'venmo', 'paypal', 'zelle', 'bitcoin', 'crypto', 'giveaway', 'free money',
  // put-downs aimed at Zayn or his game
  'you suck', 'u suck', 'you stink', 'u stink', 'ur bad', 'you are bad', 'youre bad', 'your bad', 'shut up', 'go away',
  'nobody likes', 'no one likes', 'worst game', 'bad game', 'boring game', 'game is bad', 'game is boring', 'hate you',
  'hate this game', 'hate your'
];
// These few are also looked for inside run-together text ("ufuckingu"); short or common-looking words are not,
// because squeezing finds them inside innocent words ("push it" -> "shit", "therapist" -> "rapist").
const SQUEEZE = ['fuck', 'nigger', 'nigga', 'faggot', 'motherfucker', 'asshole', 'bitch', 'killyourself'];
const SWAPS = { '0': 'o', '1': 'i', '!': 'i', '|': 'i', '3': 'e', '4': 'a', '@': 'a', '5': 's', '$': 's', '7': 't', '+': 't', '8': 'b', '9': 'g' };
const SET = new Set(BLOCK.filter(w => !w.includes(' ')));
const PHRASES = BLOCK.filter(w => w.includes(' '));


function plain(s) {
  return s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[01!|34@5$7+89]/g, c => SWAPS[c]).replace(/(.)\1{2,}/g, '$1$1');   // "fuuuuck" -> "fuuck"
}
function rude(s) {
  const p = plain(s);
  const raw = p.split(/[^a-z]+/).filter(Boolean), words = [];
  for (let i = 0; i < raw.length; i++) {             // join spelled-out letters: "s h i t" -> "shit"
    if (raw[i].length === 1 && raw[i + 1] && raw[i + 1].length === 1) {
      let w = ''; while (i < raw.length && raw[i].length === 1) w += raw[i++];
      i--; words.push(w);
    } else words.push(raw[i]);
  }
  for (const w of words) if (SET.has(w) || SET.has(w.replace(/(.)\1+/g, '$1'))) return true;
  const spaced = ' ' + words.join(' ') + ' ';
  for (const ph of PHRASES) if (spaced.includes(' ' + ph + ' ')) return true;
  const squeezed = p.replace(/[^a-z]+/g, '').replace(/(.)\1+/g, '$1');
  for (const w of SQUEEZE) if (squeezed.includes(w.replace(/(.)\1+/g, '$1'))) return true;
  return false;
}
// Links, email addresses, phone numbers and @handles: a kids' game should not pass contact details around.
function contact(s) {
  return /(https?:|www\.|\.(com|net|org|io|gg|co|me|ly|app|xyz|tv)\b)/i.test(s)
    || /\S+@\S+\.\S+/.test(s)
    || /(^|\s)@\w{2,}/.test(s)
    || /(\d[\s().-]*){7,}/.test(s);
}

// Three-letter tags that should not go on a public board.
const BAD_TAGS = new Set(['ASS', 'FUK', 'FUC', 'FCK', 'FUQ', 'FKU', 'SHT', 'DIK', 'DIC', 'COK', 'CUM', 'JIZ', 'FAG',
  'NIG', 'NGR', 'NGA', 'KKK', 'SEX', 'TIT', 'XXX', 'WTF', 'PUS', 'VAG', 'KYS', 'HOE', 'NAZ', 'POS', 'BJS', 'SUK',
  'RPE', 'CNT', 'KNT', 'TWT', 'BCH', 'FAP', 'ANL', 'PIS', 'STFU']);

// ---------- helpers ----------
const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
});
const fail = (error, status = 400) => json({ error }, status);
// Refusals a player can cause by normal use (a rude word, a blocked tag, too many notes) come back as 200 with ok: false,
// so the browser console stays clean; the game reads the error code and explains.
const refuse = error => json({ ok: false, error });
const now = () => Math.floor(Date.now() / 1000);

async function visitor(req, kind, window) {
  const ip = req.headers.get('cf-connecting-ip') || 'local';
  const slot = Math.floor(Date.now() / 1000 / window);
  const data = new TextEncoder().encode('comet-canyon|' + kind + '|' + slot + '|' + ip);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(hash)].slice(0, 12).map(b => b.toString(16).padStart(2, '0')).join('');
}
async function allowed(env, req, kind) {
  const [max, window] = LIMITS[kind];
  const k = await visitor(req, kind, window), t = now();
  const row = await env.DB.prepare(
    'INSERT INTO hits (k, n, until) VALUES (?1, 1, ?2) ON CONFLICT(k) DO UPDATE SET n = n + 1 RETURNING n'
  ).bind(k, t + window).first();
  if (Math.random() < 0.05) await env.DB.prepare('DELETE FROM hits WHERE until < ?1').bind(t).run();
  return row.n <= max;
}
async function body(req) {
  if (!(req.headers.get('content-type') || '').includes('application/json')) return null;
  const text = await req.text();
  if (text.length > 2000) return null;
  try { return JSON.parse(text); } catch { return null; }
}
const tidy = s => String(s ?? '').replace(/[\u0000-\u001f\u007f-\u009f​-‏‪-‮⁠-⁯]/g, ' ')
  .replace(/\s+/g, ' ').trim();

// ---------- leaderboard ----------
async function boards(env, season) {
  const { results } = await env.DB.prepare(
    `SELECT board, tag, MIN(ms) AS ms FROM scores WHERE season = ?1 GROUP BY board, tag ORDER BY board, ms`
  ).bind(season).all();
  const out = BOARD_LIMITS.map(() => []);
  for (const r of results) if (out[r.board] && out[r.board].length < TOP) out[r.board].push({ tag: r.tag, ms: r.ms });
  return out;
}
async function getScores(env, url) {
  const season = +url.searchParams.get('season') || SEASONS[SEASONS.length - 1];
  if (!SEASONS.includes(season)) return fail('season');
  return json({ boards: await boards(env, season) });
}
async function postScore(env, req) {
  const b = await body(req);
  if (!b) return fail('bad request');
  const season = +b.season, board = +b.board, ms = Math.round(+b.ms), tag = String(b.tag || '');
  if (!SEASONS.includes(season)) return fail('season');
  if (!(Number.isInteger(board) && board >= 0 && board < BOARD_LIMITS.length)) return fail('board');
  if (!/^[A-Z]{3}$/.test(tag)) return fail('tag');
  if (BAD_TAGS.has(tag)) return refuse('tag not allowed');
  const [lo, hi] = BOARD_LIMITS[board];
  if (!(ms >= lo && ms <= hi)) return fail('time');
  if (!(await allowed(env, req, 'score'))) return refuse('slow down');
  await env.DB.prepare('INSERT INTO scores (season, board, tag, ms, created_at) VALUES (?1, ?2, ?3, ?4, ?5)')
    .bind(season, board, tag, ms, now()).run();
  // place among tags: how many other tags have a better best time, plus one
  const ahead = await env.DB.prepare(
    `SELECT COUNT(*) AS n FROM (SELECT tag, MIN(ms) AS best FROM scores WHERE season = ?1 AND board = ?2 AND tag != ?3 GROUP BY tag) WHERE best < ?4`
  ).bind(season, board, tag, ms).first();
  return json({ ok: true, place: ahead.n + 1, boards: await boards(env, season) });
}

// ---------- notes for Zayn ----------
async function getMessages(env) {
  const { results } = await env.DB.prepare(
    'SELECT name, body, created_at AS at FROM messages WHERE hidden = 0 ORDER BY created_at DESC, id DESC LIMIT ?1'
  ).bind(SHOW_MESSAGES).all();
  return json({ messages: results });
}
async function postMessage(env, req) {
  const b = await body(req);
  if (!b) return fail('bad request');
  const name = tidy(b.name).slice(0, NAME_MAX) || 'A friend';
  const text = tidy(b.body);
  if (text.length < 2) return refuse('empty');
  if (text.length > BODY_MAX) return refuse('long');
  if (contact(text) || contact(name)) return refuse('contact');
  if (rude(text) || rude(name)) return refuse('kind');
  if (!(await allowed(env, req, 'message'))) return refuse('slow down');
  const at = now();
  await env.DB.prepare('INSERT INTO messages (name, body, created_at) VALUES (?1, ?2, ?3)').bind(name, text, at).run();
  return json({ ok: true, message: { name, body: text, at } });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), path = url.pathname, m = req.method;
    try {
      if (path === '/api/scores' && m === 'GET') return await getScores(env, url);
      if (path === '/api/scores' && m === 'POST') return await postScore(env, req);
      if (path === '/api/messages' && m === 'GET') return await getMessages(env);
      if (path === '/api/messages' && m === 'POST') return await postMessage(env, req);
      return fail('not found', 404);
    } catch (e) {
      console.error(e);
      return fail('server', 500);
    }
  }
};

export { rude, contact };   // for tests
