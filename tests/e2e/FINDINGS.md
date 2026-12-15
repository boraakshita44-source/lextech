# LexTech AI — E2E verification: findings

Run: 2026-12-06 · endpoint `http://127.0.0.1:3001` (live server) · 11 questions × 8 languages = **88 answers**
Answer provider available on this server: `local` only (`gemini:false`, `openai:false`)
Answer mode returned: `local-rag` in 88/88 cases

Raw evidence: `results.json` (per-answer record), `report.md` (table), `answers-Q0x.md` (verbatim answers).

---

## 1. What the pipeline actually did

Every answer came from: live API → retrieval → local answer synthesis. No request failed, no answer was
produced outside the app. Retrieval returned at least one document in 59/88 answers and refused the
question in the remaining 29.

| Measure | Result |
|---|---|
| Answers with ≥1 retrieved citation | 59 / 88 |
| Answers with zero citations ("no match") | 29 / 88 |
| Citations whose URL is `https` and present in the source registry | 88 / 88 (0 fabricated, 0 unregistered) |
| Answers whose cited document actually answers the question | **roughly 30–45 / 88** — 4 questions on-topic, 3 partly, 4 off-topic or refused (manual review, §2) |
| Answers passing the language heuristic | 47 / 88 — spot review shows mixed-language bodies, §3 |
| Hybrid (vector+BM25) retrieval used | **0 / 88** — sidecar result discarded, see §4 |

## 2. Topical accuracy per question (English question)

| Q | Topic | Top retrieved document (score) | Verdict |
|---|---|---|---|
| Q01 | YouTube 3-strike termination | SaaS Contracts: SLAs, Service Credits and Source-Code Escrow (0.73) | **off-topic** — DMCA/DSA doc is cited second |
| Q02 | Instagram account disabled | Trademark Opposition, Cancellation and Infringement Remedies (0.40) | **off-topic** |
| Q03 | GitHub DMCA counter-notice | Notice-and-Takedown: DMCA, EU DSA and India IT Rules (0.47) | **on-topic**, substantively correct (§512(g) 10–14 business days) |
| Q04 | Hosting suspension by provider | Open-Source Software (OSS) Licensing… (0.66) | **off-topic** — copyright registration doc second |
| Q05 | False copyright claim on an app | Software & AI Patentability in China, Art. 25 (0.86) | **off-topic** — patent law for a copyright complaint |
| Q06 | Google Play IP removal | Mobile App Store IP: Apple App Store and Google Play Policies (0.37) | **on-topic but weak**; refused in 7/8 languages |
| Q07 | Freelancer code ownership | OSS Business Models / Startup IP India / Employee & Contractor Invention Ownership | **on-topic** |
| Q08 | Ex-employee copied source code | — none — | **refused in 8/8** although 3 relevant docs exist (§5) |
| Q09 | UI / DB structure / functionality copied | Copyright Fair Use, Fair Dealing and Software Reverse Engineering (0.55) | **partly** (no UI-widget or database-structure provision) |
| Q10 | Selling OSS-based software commercially | Open-Source Business Models: AGPL… (0.47) | **on-topic** |
| Q11 | Startup source-code protection | Software Protection in Latin America (0.52) / Protecting APIs… (0.52) | **partly** — first doc is the wrong jurisdiction |

Observed mismatch pattern: the top-ranked document shares vocabulary with the question (channel,
account, app, copyright) but the answer sentence is lifted from that document, so the cited link does
not support the answer. This is the same defect as the earlier "links do not match the answer" report,
by a different route: retrieval, not the source registry.

## 3. Language coverage

Answers are **not translated**. The app copies the lead paragraph from the retrieved document's
pre-written `localizedSummaries[lang]` (or falls back to the English excerpt), translates only the
section headings, and always writes the corroborating bullet list in **English**:

> Q09 [fr] → lead in French, then: `- **[3] Brazil’s LGPD: Obligations, ANPD Enforcement and Transfers** … LGPD mirrors GDPR closely …` (English)

Per-language results (script/lexicon heuristic over the whole answer, with the English bullets counted):

| Lang | Language check pass | Zero-citation answers |
|---|---|---|
| en | 11/11 | 1/11 |
| hi | 11/11 | 3/11 |
| ja | 11/11 | 5/11 |
| zh | 6/11 | 4/11 |
| de | 4/11 | 2/11 |
| pt | 3/11 | 3/11 |
| es | 1/11 | 4/11 |
| fr | **0/11** | **7/11** |

Two distinct failures are mixed here: (a) mixed-language answers (headings/lead localised, body
English), and (b) the same question being refused in some languages and answered in others, because
retrieval depends on language-specific tokens.

## 4. Defect A — hybrid retrieval never reaches the answer (highest impact)

`server/rag/engine.js:879`

```js
const relevanceFloor = Math.max(0.35, topRelevance * 0.88);
```

The hybrid path computes `relevance = 0.5*cosine + 0.2*lexical + 0.18*evidenceCoverage + 0.12*profileCoverage`.
Measured on real queries against the running sidecar:

| Query | Hybrid relevance of the 5 candidates | Kept by 0.35 floor |
|---|---|---|
| Q08 | 0.345, 0.276, 0.276, 0.276, 0.269 | 0 |
| Q01 | 0.260, 0.259, 0.236, 0.212, 0.184 | 0 |

Every candidate falls under the 0.35 floor, so `deduped` is empty, `retrieveFromHybrid()` returns
`null`, and the in-process BM25 index silently answers instead. The sidecar itself is healthy
(`/api/health` reports `available:true`, 79 documents, 259 chunks), so the fixed floor is calibrated
for the lexical scale (0.5–0.9) and not for the hybrid relevance scale (0.18–0.35).
Evidence commands: `node /tmp/dbg.mjs`, `node /tmp/dbg2.mjs` (temp copies of the probes).

Effect: the feature that was supposed to improve ranking is dead code, and every quality problem in
§2 is produced by the fallback index.

## 5. Defect B — a long, on-topic question is refused while relevant documents rank 0.78

Q08 (`former employee copied our source code…`) returns `answerable=false` with:

```
0.780  Registering Copyright in Source Code (US, China, India, EU)
0.740  Trade Secrets for Algorithms, Model Weights & SaaS Backends
0.730  Who Owns AI-Generated Code, Text and Images
```

`coverage` for that query is **0.20**; `engine.js:763-776` requires `top.coverage >= MIN_COVERAGE`
(or `conceptBoost >= 0.6`) before answering. `coverage` is the fraction of the question's own tokens
present in one chunk, so a 20-word natural question can almost never reach the threshold. Practical
result: the one question closest to the user's real problem is the one the app refuses, in all eight
languages.

## 6. Defect C — no document for platform policies, and no honest "insufficient information"

Q01/Q02/Q06 are platform-policy questions (YouTube strikes, Instagram reinstatement, Google Play
removal). The knowledge base holds only two relevant rows — `Mobile App Store IP: Apple App Store and
Google Play Policies` and `Notice-and-Takedown: DMCA, EU DSA and India IT Rules` — and nothing for
YouTube or Instagram. The app then answers those questions with unrelated copyright/trademark
authorities instead of saying the platform procedure is not in the knowledge base. The required
sentence **"Insufficient information in the available knowledge base."** is not implemented anywhere;
refusals use `RESPONSE_TEMPLATES[lang].noMatch` (`server/rag/multilingual.js`).

## 7. What passed

- **No fabricated citations**: 0/88 answers contained a URL outside the registry, a non-https URL, or a
  placeholder host. Act/section references in the retrieved text are genuine (17 U.S.C. §512/§411,
  EU Regulation 2022/2065, IT Rules 2021, Google v. Oracle 593 U.S. 1, WIPO Madrid/Nice).
- **No answer was generated outside the app**: all 88 came from `POST /api/chat`, mode `local-rag`.
- **API, auth, rate limiting and session persistence work**: signup → 88 authenticated calls → answers
  saved, with one 429 handled during the earlier partial run.

## 8. Reproduce

```bash
node tests/e2e/run-e2e.mjs            # 88 answers (~5 min, respects the 20/min chat limit)
node tests/e2e/run-e2e.mjs --provider gemini   # same matrix through an LLM provider, if a key is set
```

Requires the API on :3001 and the retrieval sidecar on :8001.
