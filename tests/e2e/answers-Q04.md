# Q04 — hosting suspension remedies

**Question (EN):** My website has been suspended by its hosting provider after receiving a copyright complaint. What legal remedies are available to challenge the suspension?

## EN — English

- Question submitted: My website has been suspended by its hosting provider after receiving a copyright complaint. What legal remedies are available to challenge the suspension?
- Mode: `local-rag` · confidence: `medium` · coverage: `0.33`
- Language check: PASS (english)
- Retrieved documents:
  - [1] Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance — Permissive vs. Weak vs. Strong Copyleft Breakdown (Global · Open Source) score=0.66
  - [2] US Software Copyright Registration, Statutory Damages & Deposit Rules — Remedies and Platform Takedowns (US · Copyright & AI) score=0.7
  - [3] Software Copyright, APIs (Google v. Oracle) & AI-Generated Code — APIs, Interoperability & Clean-Room Reverse Engineering (US/Global · Copyright & AI) score=0.67

**Answer as returned by the app:**

```markdown
### Grounded IP & Tech Guidance

MIT and BSD-2/3-Clause require preserving copyright and license notices. AGPLv3 closes the "SaaS loophole": if users interact with modified AGPLv3 software over a network without receiving a binary, you must still offer the complete corresponding source code. [1]

**Retrieved Guidance & Legal-Technical Analysis**

- **[2] US Software Copyright Registration, Statutory Damages & Deposit Rules** — *Remedies and Platform Takedowns* (US · Copyright & AI): Timely registration enables statutory damages, up to $150,000 per work for willful infringement, and attorney's fees instead of proving actual damages.
- **[3] Software Copyright, APIs (Google v. Oracle) & AI-Generated Code** — *APIs, Interoperability & Clean-Room Reverse Engineering* (US/Global · Copyright & AI): While literal source code is protected, functional protocols and interoperability interfaces receive narrower protection.

### Grounded Knowledge Sources
- [1] Open Source Initiative – Approved Licenses — https://opensource.org/licenses
- [1] GNU Affero General Public License v3.0 — https://www.gnu.org/licenses/agpl-3.0.html
- [1] Apache License, Version 2.0 — https://www.apache.org/licenses/LICENSE-2.0
- [1] SPDX – Software Package Data Exchange — https://spdx.dev/
- [1] CycloneDX SBOM Standard — https://cyclonedx.org/
- [2] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [2] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [2] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512
- [3] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [3] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [3] U.S. Copyright Office – Circular 61, Copyright Registration of Computer Programs — https://www.copyright.gov/circs/circ61.pdf
```

**Checklist returned:**

- Block AGPLv3 and GPLv3 dependencies in proprietary SaaS/on-prem CI/CD pipelines unless explicitly cleared by legal or isolated via clean network/process boundaries (note: even IPC/REST boundaries must be carefully reviewed for AGPL).
- Prefer Apache 2.0 over MIT when publishing enterprise SDKs if you want explicit patent protection and contributor patent grants.
- Generate automated SBOMs (SPDX or CycloneDX) on every release build and verify transitive dependencies (npm, PyPI, Cargo, Docker base images).
- Register before launching a paid product to preserve full remedies.
- Keep registration certificates with infringement evidence for demand letters and takedowns.
- Never copy-paste competitor SDK headers or decompiled code; document clean-room Chinese walls if building compatible formats.

**Source links returned:**

- [1] Open Source Initiative – Approved Licenses — https://opensource.org/licenses
- [1] GNU Affero General Public License v3.0 — https://www.gnu.org/licenses/agpl-3.0.html
- [1] Apache License, Version 2.0 — https://www.apache.org/licenses/LICENSE-2.0
- [1] SPDX – Software Package Data Exchange — https://spdx.dev/
- [1] CycloneDX SBOM Standard — https://cyclonedx.org/
- [2] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [2] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [2] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512
- [3] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [3] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [3] U.S. Copyright Office – Circular 61, Copyright Registration of Computer Programs — https://www.copyright.gov/circs/circ61.pdf

## HI — Hindi

- Question submitted: कॉपीराइट शिकायत मिलने के बाद मेरी वेबसाइट को उसके होस्टिंग प्रदाता द्वारा निलंबित कर दिया गया है। निलंबन को चुनौती देने के लिए कौन-से कानूनी उपाय उपलब्ध हैं?
- Mode: `local-rag` · confidence: `medium` · coverage: `0.17`
- Language check: PASS (Devanagari chars=301)
- Body identical to English: false · overlap: 0
- Retrieved documents:
  - [1] Who Owns AI-Generated Code, Text and Images — Document Overview (Global · AI & Data) score=0.48

**Answer as returned by the app:**

```markdown
### सॉफ्टवेयर और तकनीकी बौद्धिक संपदा (IP) मार्गदर्शन

अमेरिका, EU और ब्रिटेन में मानव लेखकत्व जरूरी है, इसलिए केवल मशीन से बना आउटपुट कॉपीराइट से सुरक्षित नहीं होता। जो इंसान आउटपुट चुनता, व्यवस्थित करता या उसमें रचनात्मक संपादन करता है, वह अधिकार रख सकता है। चीन ने मानवीय रचनात्मकता वाली AI छवि पर कॉपीराइट माना है, और अनुबंध अक्सर स्वामित्व ग्राहक को देते हैं। [1]

### आधारभूत ज्ञान स्रोत
- [1] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [1] UK CDPA 1988, s.9(3) – computer-generated works — https://www.legislation.gov.uk/ukpga/1988/48/section/9
- [1] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/
```

**Source links returned:**

- [1] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [1] UK CDPA 1988, s.9(3) – computer-generated works — https://www.legislation.gov.uk/ukpga/1988/48/section/9
- [1] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/

## ES — Spanish

- Question submitted: Mi sitio web ha sido suspendido por su proveedor de alojamiento tras recibir una denuncia por derechos de autor. ¿Qué recursos legales existen para impugnar la suspensión?
- Mode: `local-rag` · confidence: `none` · coverage: `0.14`
- Language check: FAIL (es-markers=1 en-markers=0)
- Body identical to English: false · overlap: 0.071
- Retrieved documents:
  - (none — answer reports insufficient information)

**Answer as returned by the app:**

```markdown
No se encontraron coincidencias de alta confianza en la base de conocimiento actual. Pruebe ampliar el filtro de jurisdicción o subir documentos propios.
```

## FR — French

- Question submitted: Mon site web a été suspendu par son hébergeur après réception d'une plainte pour droit d'auteur. Quels recours juridiques permettent de contester cette suspension ?
- Mode: `local-rag` · confidence: `none` · coverage: `0.3`
- Language check: FAIL (fr-markers=1 en-markers=0)
- Body identical to English: false · overlap: 0
- Retrieved documents:
  - (none — answer reports insufficient information)

**Answer as returned by the app:**

```markdown
Aucune correspondance à haute confiance trouvée dans la base actuelle. Essayez d’élargir la juridiction ou d’importer des documents.
```

## DE — German

- Question submitted: Meine Website wurde von ihrem Hosting-Anbieter nach einer Urheberrechtsbeschwerde gesperrt. Welche rechtlichen Rechtsbehelfe stehen gegen die Sperrung zur Verfügung?
- Mode: `local-rag` · confidence: `medium` · coverage: `0.13`
- Language check: PASS (de-markers=6 en-markers=0)
- Body identical to English: false · overlap: 0.032
- Retrieved documents:
  - [1] US Software Copyright Registration, Statutory Damages & Deposit Rules — Document Overview (US · Copyright & AI) score=0.26

**Answer as returned by the app:**

```markdown
### Fundierte IP- & Tech-Orientierung

Urheberrecht entsteht mit der Fixierung, aber 17 U.S.C. § 411 verlangt eine Registrierung vor der Klage wegen eines US-Werks, und § 412 begrenzt gesetzlichen Schadensersatz und Anwaltskosten auf Werke, die vor der Verletzung oder binnen drei Monaten nach Veröffentlichung registriert wurden. [1]

### Verwendete Wissensquellen
- [1] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [1] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [1] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512
```

**Source links returned:**

- [1] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [1] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [1] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512

## JA — Japanese

- Question submitted: 著作権侵害の申立てを受けた後、私のウェブサイトがホスティング事業者により停止されました。停止に対抗するために利用できる法的救済手段は何ですか。
- Mode: `local-rag` · confidence: `medium` · coverage: `0.13`
- Language check: PASS (Japanese chars=156)
- Body identical to English: false · overlap: 0.352
- Retrieved documents:
  - [1] Software Copyright, APIs (Google v. Oracle) & AI-Generated Code — Document Overview (US/Global · Copyright & AI) score=0.85
  - [2] US Software Copyright Registration, Statutory Damages & Deposit Rules — Document Overview (US · Copyright & AI) score=0.83
  - [3] Copyright Fair Use, Fair Dealing and Software Reverse Engineering — Document Overview (US/UK/India/EU · Copyright) score=0.82

**Answer as returned by the app:**

```markdown
### ソフトウェア・技術分野の知的財産（IP）ガイダンス

ソースコードは著作権で保護されますが、米国Google v. Oracle判決ではAPI宣言コードの再実装がフェアユースと認められました。また、AIが自律的に生成したコードのみでは人間の創作性（human authorship）が認められず著作権登録できない傾向にあり、人間の設計・改変履歴の記録が重要です。 [1]

**検索された法的・技術的分析**

- **[2] US Software Copyright Registration, Statutory Damages & Deposit Rules** — *Document Overview* (US · Copyright & AI): Why registering source code early changes the remedies available for infringement in the United States.
- **[3] Copyright Fair Use, Fair Dealing and Software Reverse Engineering** — *Document Overview* (US/UK/India/EU · Copyright): When copying software, documentation or training data is excused: US fair use including Google v Oracle, UK and India fair dealing, EU interoperability exceptions, and the case law on reverse engineering and decompilation.

### 根拠となるナレッジソース
- [1] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [1] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [1] U.S. Copyright Office – Circular 61, Copyright Registration of Computer Programs — https://www.copyright.gov/circs/circ61.pdf
- [2] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [2] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [2] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512
- [3] US Copyright Office – Fair Use Index — https://www.copyright.gov/fair-use/
- [3] Google LLC v. Oracle America, Inc. (2021) – Supreme Court opinion — https://www.supremecourt.gov/opinions/20pdf/18-956_d18f.pdf
- [3] UK IPO – Exceptions to copyright — https://www.gov.uk/guidance/exceptions-to-copyright
```

**Source links returned:**

- [1] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [1] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [1] U.S. Copyright Office – Circular 61, Copyright Registration of Computer Programs — https://www.copyright.gov/circs/circ61.pdf
- [2] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [2] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [2] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512
- [3] US Copyright Office – Fair Use Index — https://www.copyright.gov/fair-use/
- [3] Google LLC v. Oracle America, Inc. (2021) – Supreme Court opinion — https://www.supremecourt.gov/opinions/20pdf/18-956_d18f.pdf
- [3] UK IPO – Exceptions to copyright — https://www.gov.uk/guidance/exceptions-to-copyright

## ZH — Chinese

- Question submitted: 我的网站在收到版权投诉后被托管服务商暂停。有哪些法律救济途径可以用来挑战这一暂停？
- Mode: `local-rag` · confidence: `medium` · coverage: `0.06`
- Language check: PASS (Hanzi chars=112)
- Body identical to English: false · overlap: 0
- Retrieved documents:
  - [1] Copyright and AI Training Data Across Jurisdictions — Document Overview (Global · AI & Data) score=0.45

**Answer as returned by the app:**

```markdown
### 软件与科技领域知识产权（IP）检索增强指南

用受版权保护的作品训练AI，在部分法域依据文本数据挖掘或合理使用属合法，在另一些法域则不确定。欧盟允许TDM但须尊重机器可读的退出声明，日本有第30-4条宽泛例外，美国逐案判断合理使用，印度与英国无一般例外。 [1]

### 参考知识库来源
- [1] EU DSM Directive 2019/790, arts. 3–4 (TDM) — https://eur-lex.europa.eu/eli/dir/2019/790/oj
- [1] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/
- [1] Japan – Copyright Act art. 30-4 (information analysis), WIPO Lex — https://www.wipo.int/wipolex/en/members/profile/JP
```

**Source links returned:**

- [1] EU DSM Directive 2019/790, arts. 3–4 (TDM) — https://eur-lex.europa.eu/eli/dir/2019/790/oj
- [1] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/
- [1] Japan – Copyright Act art. 30-4 (information analysis), WIPO Lex — https://www.wipo.int/wipolex/en/members/profile/JP

## PT — Portuguese

- Question submitted: Meu site foi suspenso pelo provedor de hospedagem após receber uma denúncia de direitos autorais. Quais recursos legais estão disponíveis para contestar a suspensão?
- Mode: `local-rag` · confidence: `medium` · coverage: `0.14`
- Language check: FAIL (pt-markers=5 en-markers=10)
- Body identical to English: false · overlap: 0.218
- Retrieved documents:
  - [1] Software Copyright, APIs (Google v. Oracle) & AI-Generated Code — Document Overview (US/Global · Copyright & AI) score=0.62
  - [2] Mobile App Store IP: Apple App Store and Google Play Policies — Document Overview (Global · Trademarks) score=0.6
  - [3] US Software Copyright Registration, Statutory Damages & Deposit Rules — Document Overview (US · Copyright & AI) score=0.6

**Answer as returned by the app:**

```markdown
### Orientação Fundamentada em PI e Tecnologia

O código-fonte é protegido por direitos autorais. Em Google v. Oracle, a Suprema Corte dos EUA considerou uso justo a reimplementação de declarações de API. Código gerado puramente por IA não possui autoria humana e não é registrável; apenas a seleção e modificação humana substancial são protegidas. [1]

**Análise Técnico-Jurídica Recuperada**

- **[2] Mobile App Store IP: Apple App Store and Google Play Policies** — *Document Overview* (Global · Trademarks): IP clearance for mobile apps on the Apple App Store and Google Play: trademark classes, copyright in binaries, privacy and SBOM disclosures, and UDRP handle and domain disputes.
- **[3] US Software Copyright Registration, Statutory Damages & Deposit Rules** — *Document Overview* (US · Copyright & AI): Why registering source code early changes the remedies available for infringement in the United States.

### Fontes de Conhecimento Utilizadas
- [1] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [1] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [1] U.S. Copyright Office – Circular 61, Copyright Registration of Computer Programs — https://www.copyright.gov/circs/circ61.pdf
- [2] Apple App Store Review Guidelines — https://developer.apple.com/app-store/review/guidelines/
- [2] Google Play Developer Policy Center — https://play.google.com/about/developer-content-policy/
- [2] ICANN Uniform Domain-Name Dispute-Resolution Policy — https://www.icann.org/resources/pages/udrp-2012-02-25-en
- [3] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [3] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [3] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512
```

**Source links returned:**

- [1] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [1] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [1] U.S. Copyright Office – Circular 61, Copyright Registration of Computer Programs — https://www.copyright.gov/circs/circ61.pdf
- [2] Apple App Store Review Guidelines — https://developer.apple.com/app-store/review/guidelines/
- [2] Google Play Developer Policy Center — https://play.google.com/about/developer-content-policy/
- [2] ICANN Uniform Domain-Name Dispute-Resolution Policy — https://www.icann.org/resources/pages/udrp-2012-02-25-en
- [3] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [3] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [3] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512
