/**
 * End-to-end test of the live LexTech AI RAG pipeline.
 *
 * For every question in question-bank.json it calls the running server
 * (POST /api/chat) with the English question and with the translated question in
 * each of the other seven languages, then records the retrieved citations,
 * source links and the answer itself. No answer is produced locally: every
 * answer here comes out of the application's own retrieval + generation path.
 *
 * Usage: node tests/e2e/run-e2e.mjs [--provider local|gemini|openai]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DOC_SOURCES } from '../../server/data/sources.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KEY_URL = 'http://127.0.0.1:3001';
const BASE = process.env.API_BASE || KEY_URL;
const LANGS = ['en', 'hi', 'es', 'fr', 'de', 'ja', 'zh', 'pt'];
const LANE_NAMES = { en: 'English', hi: 'Hindi', es: 'Spanish', fr: 'French', de: 'German', ja: 'Japanese', zh: 'Chinese', pt: 'Portuguese' };
const REQUEST_GAP_MS = Number(process.env.GAP_MS || 3200);

const args = process.argv.slice(2);
const providerIdx = args.indexOf('--provider');
const PROVIDER = providerIdx >= 0 ? args[providerIdx + 1] : 'local';
const TAG = PROVIDER === 'local' ? '' : `-${PROVIDER}`;

const bank = JSON.parse(fs.readFileSync(path.join(HERE, 'question-bank.json'), 'utf8'));

const REGISTRY_URLS = new Set();
for (const list of Object.values(DOC_SOURCES || {})) {
  for (const src of Array.isArray(list) ? list : []) {
    if (src && src.url) REGISTRY_URLS.add(src.url);
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function cookieFrom(res) {
  const raw = typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : (res.headers.get('set-cookie') || '').split(/,(?=[^;]+=)/);
  return raw.map((c) => c.split(';')[0]).join('; ');
}

async function authenticate() {
  const email = `e2e.${Date.now()}@lextech.test`;
  const password = 'E2eTestPass!2026';
  const res = await fetch(`${BASE}/api/auth/signup`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ fullName: 'E2E Test Runner', email, password }),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(`signup failed ${res.status}: ${JSON.stringify(body)}`);
  const cookie = cookieFrom(res);
  if (!cookie) throw new Error('signup returned no session cookie');
  const providers = await fetch(`${BASE}/api/llm/providers`, { headers: { cookie } }).then((r) => r.json());
  console.log(`signed up as ${email}; providers=${JSON.stringify(providers.providers)}`);
  return cookie;
}

async function ask(cookie, query, language, attempt = 0) {
  const res = await fetch(`${BASE}/api/chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', cookie },
    body: JSON.stringify({ query, language, provider: PROVIDER }),
  });
  if (res.status === 429 && attempt < 3) {
    console.log('  429 rate-limited; waiting 65s');
    await sleep(65_000);
    return ask(cookie, query, language, attempt + 1);
  }
  const body = await res.json();
  if (!res.ok) throw new Error(`chat failed ${res.status}: ${JSON.stringify(body).slice(0, 300)}`);
  return body;
}

/** Answer text without headers and source list, to compare language bodies. */
function answerBody(answer) {
  return String(answer || '')
    .split('\n')
    .filter((line) => !line.trim().startsWith('#') && !/^\s*-\s*\[[0-9]+\]/.test(line))
    .join('\n')
    .replace(/\s+/g, ' ')
    .trim();
}

const LATIN_MARKERS = {
  es: [' de la ', ' que ', ' los ', ' para ', ' derecho ', ' se ', ' con ', ' del '],
  fr: [' de la ', ' les ', ' pour ', ' droit ', ' est ', ' des ', ' au ', ' aux '],
  de: [' der ', ' die ', ' und ', ' des ', ' für ', ' von ', ' ist ', ' den '],
  pt: [' de ', ' da ', ' que ', ' para ', ' dos ', ' com ', ' não ', ' pelo '],
};
const EN_MARKERS = [' the ', ' and ', ' of ', ' to ', ' is ', ' that ', ' with ', ' for '];

function scriptCheck(language, answer) {
  if (!answer) return { ok: false, detail: 'empty answer' };
  if (language === 'hi') {
    const n = (answer.match(/[\u0900-\u097F]/g) || []).length;
    return { ok: n >= 60, detail: `Devanagari chars=${n}` };
  }
  if (language === 'ja') {
    const n = (answer.match(/[\u3040-\u30FF\u4E00-\u9FFF]/g) || []).length;
    return { ok: n >= 40, detail: `Japanese chars=${n}` };
  }
  if (language === 'zh') {
    const n = (answer.match(/[\u4E00-\u9FFF]/g) || []).length;
    return { ok: n >= 40, detail: `Hanzi chars=${n}` };
  }
  if (language === 'en') return { ok: true, detail: 'english' };
  const lower = ` ${answerBody(answer).toLowerCase()} `;
  const hits = (list) => list.reduce((acc, w) => acc + (lower.split(w).length - 1), 0);
  const targetHits = hits(LATIN_MARKERS[language] || []);
  const enHits = hits(EN_MARKERS);
  return { ok: targetHits >= 5 && targetHits > enHits, detail: `${language}-markers=${targetHits} en-markers=${enHits}` };
}

async function main() {
  const cookie = await authenticate();
  const results = [];

  for (const q of bank.questions) {
    const perLang = {};
    for (const lang of LANGS) {
      const query = q[lang] || q.en;
      process.stdout.write(`  ${q.id} [${lang}] … `);
      const started = Date.now();
      const res = await ask(cookie, query, lang);
      const elapsed = Date.now() - started;
      const urls = [...new Set((res.sources || []).map((s) => s.url))];
      const unregistered = urls.filter((u) => !REGISTRY_URLS.has(u));
      const bad = urls.filter((u) => !/^https:\/\//.test(u) || /example\.com|localhost|127\.0\.0\.1/.test(u));
      const check = scriptCheck(lang, res.answer);
      const noMatch = (res.citations || []).length === 0;

      perLang[lang] = {
        query,
        mode: res.mode,
        confidence: res.confidence,
        coverage: res.coverage,
        targetLanguage: res.targetLanguage,
        detectedLanguage: res.detectedLanguage,
        citations: (res.citations || []).map((c) => ({
          n: c.citationNumber,
          doc: c.docTitle,
          heading: c.heading,
          jurisdiction: c.jurisdiction,
          category: c.category,
          score: Number(c.score?.toFixed?.(4) ?? c.score),
        })),
        sources: res.sources || [],
        answer: res.answer,
        checklist: res.checklist || [],
        noMatch,
        latencyMs: elapsed,
        languageOk: check.ok,
        languageDetail: check.detail,
        unregisteredUrls: unregistered,
        unsafeUrls: bad,
        body: answerBody(res.answer),
        groundedFlag: res.grounded,
        verification: res.verification,
      };
      console.log(`${noMatch ? 'NO-MATCH' : `${perLang[lang].citations.length} cites`} ${elapsed}ms ${check.ok ? 'lang✓' : 'lang✗'}`);
      await sleep(REQUEST_GAP_MS);
    }

    // Does the non-English body differ from the English body?
    const enBody = perLang.en.body;
    for (const lang of LANGS) {
      if (lang === 'en') continue;
      perLang[lang].bodySameAsEnglish = perLang[lang].body === enBody;
      perLang[lang].bodyOverlap = overlapRatio(perLang[lang].body, enBody);
    }

    fs.writeFileSync(path.join(HERE, `answers${TAG}-${q.id}.md`), renderQuestion(q, perLang));
    results.push({ id: q.id, part: q.part, topic: q.topic, question: q.en, languages: perLang });
  }

  writeJson(`results${TAG}.json`, results);
  writeJson(`report${TAG}.md`, renderReport(results));
  console.log(`\nwrote report${TAG}.md, results${TAG}.json and ${results.length * 8} answer files in ${HERE}`);
}

function words(s) {
  return String(s || '').toLowerCase().split(/[^\p{L}]+/u).filter((w) => w.length > 2);
}

function overlapRatio(a, b) {
  const A = new Set(words(a));
  const B = new Set(words(b));
  if (A.size === 0 || B.size === 0) return 0;
  let hit = 0;
  for (const w of A) if (B.has(w)) hit += 1;
  return Number((hit / A.size).toFixed(3));
}

function writeJson(name, data) {
  fs.writeFileSync(path.join(HERE, name), typeof data === 'string' ? data : JSON.stringify(data, null, 2));
}

function renderQuestion(q, perLang) {
  const out = [`# ${q.id} — ${q.topic}`, '', `**Question (EN):** ${q.en}`, ''];
  for (const lang of LANGS) {
    const r = perLang[lang];
    out.push(`## ${lang.toUpperCase()} — ${LANE_NAMES[lang]}`, '');
    out.push(`- Question submitted: ${r.query}`);
    out.push(`- Mode: \`${r.mode}\` · confidence: \`${r.confidence}\` · coverage: \`${r.coverage}\``);
    out.push(`- Language check: ${r.languageOk ? 'PASS' : 'FAIL'} (${r.languageDetail})`);
    if (r.bodySameAsEnglish !== undefined) out.push(`- Body identical to English: ${r.bodySameAsEnglish} · overlap: ${r.bodyOverlap}`);
    out.push(`- Retrieved documents:`);
    if (r.citations.length === 0) out.push('  - (none — answer reports insufficient information)');
    for (const c of r.citations) out.push(`  - [${c.n}] ${c.doc} — ${c.heading} (${c.jurisdiction} · ${c.category}) score=${c.score}`);
    out.push('', '**Answer as returned by the app:**', '', '```markdown', r.answer, '```', '');
    if (r.checklist.length) {
      out.push('**Checklist returned:**', '');
      for (const item of r.checklist) out.push(`- ${item}`);
      out.push('');
    }
    if (r.sources.length) {
      out.push('**Source links returned:**', '');
      for (const s of r.sources) out.push(`- [${s.citationNumber}] ${s.label} — ${s.url}`);
      out.push('');
    }
    if (r.unregisteredUrls.length || r.unsafeUrls.length) {
      out.push(`> WARNING unregistered=${JSON.stringify(r.unregisteredUrls)} unsafe=${JSON.stringify(r.unsafeUrls)}`, '');
    }
  }
  return out.join('\n');
}

function renderReport(results) {
  const out = [
    '# LexTech AI — End-to-end RAG verification report',
    '',
    `Provider: \`${PROVIDER}\` · questions: ${results.length} · answers: ${results.length * LANGS.length}`,
    '',
    '| Q | Language | Mode | Confidence | Cites | Language check | Body = EN | Top document |',
    '|---|---|---|---|---|---|---|---|',
  ];
  for (const r of results) {
    for (const lang of LANGS) {
      const l = r.languages[lang];
      const top = l.citations[0] ? `${l.citations[0].doc} (${l.citations[0].jurisdiction})` : '— none —';
      const body = lang === 'en' ? '—' : l.bodySameAsEnglish ? 'YES' : 'no';
      out.push(
        `| ${r.id} | ${lang} | ${l.mode} | ${l.confidence} | ${l.citations.length} | ${l.languageOk ? 'PASS' : 'FAIL'} (${l.languageDetail}) | ${body} | ${top.replace(/\|/g, '/')} |`
      );
    }
  }

  out.push('', '## Per-question document sets', '');
  for (const r of results) {
    const en = r.languages.en;
    out.push(`### ${r.id} — ${r.topic}`, '', `Question: ${r.question}`, '');
    if (en.citations.length === 0) out.push('- No documents retrieved for the English question.');
    for (const c of en.citations) out.push(`- [${c.n}] ${c.doc} — ${c.heading} (${c.jurisdiction} · ${c.category}) score=${c.score}`);
    const langsWithDocs = LANGS.filter((l) => r.languages[l].citations.length > 0).length;
    out.push('', `- Languages with at least one retrieved document: ${langsWithDocs}/8`);
    out.push('');
  }

  const totalCells = results.length * LANGS.length;
  const langPass = results.reduce((n, r) => n + LANGS.filter((l) => r.languages[l].languageOk).length, 0);
  const noMatch = results.reduce((n, r) => n + LANGS.filter((l) => r.languages[l].noMatch).length, 0);
  const enBodies = results.filter((r) => r.languages.en && r.languages.en.bodySameAsEnglish === undefined);
  const translated = results.reduce(
    (n, r) => n + LANGS.filter((l) => l !== 'en' && !r.languages[l].bodySameAsEnglish).length,
    0
  );
  const badUrls = results.reduce(
    (n, r) => n + LANGS.filter((l) => r.languages[l].unregisteredUrls.length || r.languages[l].unsafeUrls.length).length,
    0
  );
  out.push('## Totals', '');
  out.push(`- Language checks passed: ${langPass}/${totalCells}`);
  out.push(`- Answers with zero retrieved citations (insufficient information): ${noMatch}/${totalCells}`);
  out.push(`- Non-English answers whose body differs from the English body: ${translated}/${results.length * 7}`);
  out.push(`- Answers containing URLs not present in the source registry: ${badUrls}/${totalCells}`);
  out.push('', 'Note: a "PASS" on language is a script/lexicon check, not a human translation review.');
  return out.join('\n');
}

main().catch((err) => {
  console.error('E2E run failed:', err);
  process.exit(1);
});
