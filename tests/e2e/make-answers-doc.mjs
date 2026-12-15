/**
 * Builds one readable document from results.json: every question of the bank,
 * with the retrieved citations and the answer the app returned in each of the
 * eight languages. Re-run after run-e2e.mjs.
 *
 * Usage: node tests/e2e/make-answers-doc.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LANGS = ['en', 'hi', 'es', 'fr', 'de', 'ja', 'zh', 'pt'];
const NAMES = { en: 'English', hi: 'Hindi (हिन्दी)', es: 'Spanish (Español)', fr: 'French (Français)', de: 'German (Deutsch)', ja: 'Japanese (日本語)', zh: 'Chinese (中文)', pt: 'Portuguese (Português)' };

const results = JSON.parse(fs.readFileSync(path.join(HERE, 'results.json'), 'utf8'));

const out = [
  '# LexTech AI — answers for the complete question bank',
  '',
  `Generated from \`results.json\` (${results.length} questions × ${LANGS.length} languages). Every answer below was returned by the app's own RAG pipeline via \`POST /api/chat\`; none was written by the test author.`,
  '',
  'Where the app found no document, it says so; that cell is marked **[no match]**.',
  '',
];

let part = null;
for (const q of results) {
  if (q.part !== part) {
    part = q.part;
    out.push(`\n---\n`, `# ${part}`, '');
  }
  const en = q.languages.en;
  out.push(`## ${q.id} — ${q.topic}`, '', `> **${q.question}**`, '');
  if (en.citations.length === 0) {
    out.push('**Retrieved documents:** none.', '');
  } else {
    out.push('**Retrieved documents (English question):**', '');
    for (const c of en.citations) {
      out.push(`- [${c.n}] *${c.doc}* — ${c.heading} (${c.jurisdiction} · ${c.category}, score ${c.score})`);
    }
    const urls = [...new Set(en.sources.map((s) => s.url))];
    if (urls.length) {
      out.push('', '**Source links:**', '');
      for (const u of urls) out.push(`- ${u}`);
    }
    out.push('');
  }

  for (const lang of LANGS) {
    const l = q.languages[lang];
    out.push(`### ${q.id} · ${lang.toUpperCase()} — ${NAMES[lang]}`, '');
    if (l.noMatch) {
      out.push(`**[no match]** — ${l.answer}`, '');
      continue;
    }
    out.push(`*Retrieved:* ${l.citations.map((c) => `[${c.n}] ${c.doc}`).join('; ')}`, '');
    out.push(l.answer, '');
    if (l.checklist.length) {
      out.push('*Returned action steps:*', '');
      for (const step of l.checklist) out.push(`- ${step}`);
      out.push('');
    }
  }
}

const target = path.join(HERE, 'ANSWERS.md');
fs.writeFileSync(target, out.join('\n'));
console.log(`wrote ${target} (${out.join('\n').length} chars, ${results.length} questions × 8 languages)`);
