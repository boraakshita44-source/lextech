# LexTech AI — answers for the complete question bank

Generated from `results.json` (11 questions × 8 languages). Every answer below was returned by the app's own RAG pipeline via `POST /api/chat`; none was written by the test author.

Where the app found no document, it says so; that cell is marked **[no match]**.


---

# A. Copyright infringement and account recovery

## Q01 — platform copyright strikes / appeal

> **My YouTube channel has been terminated after receiving three copyright strikes. How can I appeal the termination and recover my channel?**

**Retrieved documents (English question):**

- [1] *SaaS Contracts: SLAs, Service Credits and Source-Code Escrow* — Source-Code and Data Escrow (Global · Contracts, score 0.73)
- [2] *Notice-and-Takedown: DMCA, EU DSA and India IT Rules* — Platform Duties and Repeat Infringers (US/EU/India · Copyright, score 0.7)
- [3] *Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance* — Permissive vs. Weak vs. Strong Copyleft Breakdown (Global · Open Source, score 0.69)

**Source links:**

- https://www.iso.org/standard/27001
- https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en
- https://www.law.cornell.edu/uscode/text/17/512
- https://eur-lex.europa.eu/eli/reg/2022/2065/oj
- https://www.meity.gov.in/static/uploads/2026/02/550681ab908f8afb135b0ad42816a1c9.pdf
- https://opensource.org/licenses
- https://www.gnu.org/licenses/agpl-3.0.html
- https://www.apache.org/licenses/LICENSE-2.0
- https://spdx.dev/
- https://cyclonedx.org/

### Q01 · EN — English

*Retrieved:* [1] SaaS Contracts: SLAs, Service Credits and Source-Code Escrow; [2] Notice-and-Takedown: DMCA, EU DSA and India IT Rules; [3] Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance

### Grounded IP & Tech Guidance

Escrow puts source code, build instructions and dependencies with a neutral agent, released to the customer on trigger events such as insolvency, cessation of business or sustained SLA failure. [1]

**Retrieved Guidance & Legal-Technical Analysis**

- **[2] Notice-and-Takedown: DMCA, EU DSA and India IT Rules** — *Platform Duties and Repeat Infringers* (US/EU/India · Copyright): Under the DSA, intermediary duties scale with size: notice-and-action mechanisms, statements of reasons, transparency reporting and, for very large platforms, systemic risk assessments and audits.
- **[3] Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance** — *Permissive vs. Weak vs. Strong Copyleft Breakdown* (Global · Open Source): MIT and BSD-2/3-Clause require preserving copyright and license notices. AGPLv3 closes the "SaaS loophole": if users interact with modified AGPLv3 software over a network without receiving a binary, you must still offer the complete corresponding source code.

### Grounded Knowledge Sources
- [1] ISO/IEC 27001 – Information security management systems — https://www.iso.org/standard/27001
- [1] NIST SP 800-53 Rev. 5 – Security and Privacy Controls — https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- [1] European Commission – Standard Contractual Clauses — https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en
- [2] 17 U.S.C. § 512 – DMCA notice and takedown — https://www.law.cornell.edu/uscode/text/17/512
- [2] EU Digital Services Act (Regulation 2022/2065) — https://eur-lex.europa.eu/eli/reg/2022/2065/oj
- [2] IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 – MeitY text — https://www.meity.gov.in/static/uploads/2026/02/550681ab908f8afb135b0ad42816a1c9.pdf
- [3] Open Source Initiative – Approved Licenses — https://opensource.org/licenses
- [3] GNU Affero General Public License v3.0 — https://www.gnu.org/licenses/agpl-3.0.html
- [3] Apache License, Version 2.0 — https://www.apache.org/licenses/LICENSE-2.0
- [3] SPDX – Software Package Data Exchange — https://spdx.dev/
- [3] CycloneDX SBOM Standard — https://cyclonedx.org/

*Returned action steps:*

- Require annual verification that the deposited code builds and matches production.
- List the dependencies, build scripts and third-party licences that must be included.
- Define release triggers, the release process and who may receive the deposit.
- Publish a clear IP policy, a designated agent and a repeat-infringer termination rule.
- Log every notice, decision and appeal: regulators now ask for this data.
- Do not auto-remove without review where the claim is contestable — over-removal creates its own exposure.

### Q01 · HI — Hindi (हिन्दी)

*Retrieved:* [1] Copyright Fair Use, Fair Dealing and Software Reverse Engineering; [2] Who Owns AI-Generated Code, Text and Images; [3] Protecting APIs, Protocols and Software Interfaces

### सॉफ्टवेयर और तकनीकी बौद्धिक संपदा (IP) मार्गदर्शन

अमेरिकी fair use चार कारकों का केस-दर-केस परीक्षण है: उद्देश्य व प्रकृति, कार्य की प्रकृति, प्रयुक्त मात्रा और बाजार प्रभाव। Google v Oracle में interoperability के लिए Java API declarations दोबारा लागू करना fair use माना गया। यूके, भारत और EU में सीमित अपवाद हैं, लेकिन interoperability, backup, testing और security research के लिए decompilation व प्रतिलिपि की अनुमति है। अनुबंध की शर्तें कुछ अपवादों को सीमित कर सकती हैं। [1]

**पुनर्प्राप्त कानूनी-तकनीकी विश्लेषण**

- **[2] Who Owns AI-Generated Code, Text and Images** — *Document Overview* (Global · AI & Data): AI output is generally not protectable by copyright without human authorship, so ownership claims must rest on the human contribution and on contract.
- **[3] Protecting APIs, Protocols and Software Interfaces** — *Document Overview* (US/EU/UK/India · Copyright): APIs and protocols are hard to protect: US fair use, EU interoperability rules and UK case law limit claims over functional interfaces.

### आधारभूत ज्ञान स्रोत
- [1] US Copyright Office – Fair Use Index — https://www.copyright.gov/fair-use/
- [1] Google LLC v. Oracle America, Inc. (2021) – Supreme Court opinion — https://www.supremecourt.gov/opinions/20pdf/18-956_d18f.pdf
- [1] UK IPO – Exceptions to copyright — https://www.gov.uk/guidance/exceptions-to-copyright
- [2] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [2] UK CDPA 1988, s.9(3) – computer-generated works — https://www.legislation.gov.uk/ukpga/1988/48/section/9
- [2] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/
- [3] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [3] EU Software Directive 2009/24/EC, arts. 5–6 (decompilation) — https://eur-lex.europa.eu/eli/dir/2009/24/oj

### Q01 · ES — Spanish (Español)

*Retrieved:* [1] US Software Copyright Registration, Statutory Damages & Deposit Rules

### Orientación Fundamentada en PI y Tecnología

El derecho de autor existe desde la fijación, pero el 17 U.S.C. § 411 exige registro antes de demandar por una obra estadounidense, y el § 412 limita los daños estatutarios y honorarios a obras registradas antes de la infracción o en los tres meses posteriores a la publicación. [1]

### Fuentes de Conocimiento Recuperadas
- [1] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [1] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [1] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512

### Q01 · FR — French (Français)

**[no match]** — Aucune correspondance à haute confiance trouvée dans la base actuelle. Essayez d’élargir la juridiction ou d’importer des documents.

### Q01 · DE — German (Deutsch)

*Retrieved:* [1] US Software Copyright Registration, Statutory Damages & Deposit Rules

### Fundierte IP- & Tech-Orientierung

Urheberrecht entsteht mit der Fixierung, aber 17 U.S.C. § 411 verlangt eine Registrierung vor der Klage wegen eines US-Werks, und § 412 begrenzt gesetzlichen Schadensersatz und Anwaltskosten auf Werke, die vor der Verletzung oder binnen drei Monaten nach Veröffentlichung registriert wurden. [1]

### Verwendete Wissensquellen
- [1] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [1] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [1] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512

### Q01 · JA — Japanese (日本語)

*Retrieved:* [1] US Software Copyright Registration, Statutory Damages & Deposit Rules; [2] Software Copyright, APIs (Google v. Oracle) & AI-Generated Code; [3] Who Owns AI-Generated Code, Text and Images

### ソフトウェア・技術分野の知的財産（IP）ガイダンス

米国では著作権は固定時に発生しますが、17 U.S.C. §411により米国作品の侵害訴訟には登録が必要で、§412により法定損害賠償と弁護士費用は侵害前または初回公表後3か月以内の登録に限定されます。 [1]

**検索された法的・技術的分析**

- **[2] Software Copyright, APIs (Google v. Oracle) & AI-Generated Code** — *Document Overview* (US/Global · Copyright & AI): Copyright scope in source code and APIs, clean-room design, and copyrightability/infringement risks of AI-generated code.
- **[3] Who Owns AI-Generated Code, Text and Images** — *Document Overview* (Global · AI & Data): AI output is generally not protectable by copyright without human authorship, so ownership claims must rest on the human contribution and on contract.

### 根拠となるナレッジソース
- [1] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [1] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [1] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512
- [2] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [2] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [2] U.S. Copyright Office – Circular 61, Copyright Registration of Computer Programs — https://www.copyright.gov/circs/circ61.pdf
- [3] UK CDPA 1988, s.9(3) – computer-generated works — https://www.legislation.gov.uk/ukpga/1988/48/section/9
- [3] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/

### Q01 · ZH — Chinese (中文)

*Retrieved:* [1] Who Owns AI-Generated Code, Text and Images

### 软件与科技领域知识产权（IP）检索增强指南

美国、欧盟和英国要求人类作者身份，纯机器生成内容不受版权保护；对输出进行选择、编排或实质性编辑的人可主张权利。中国已认可有人类创作选择的AI图片可受版权保护，合同通常将输出归属约定给客户。 [1]

### 参考知识库来源
- [1] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [1] UK CDPA 1988, s.9(3) – computer-generated works — https://www.legislation.gov.uk/ukpga/1988/48/section/9
- [1] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/

### Q01 · PT — Portuguese (Português)

*Retrieved:* [1] US Software Copyright Registration, Statutory Damages & Deposit Rules

### Orientação Fundamentada em PI e Tecnologia

Nos EUA o direito autoral surge com a fixação, mas o 17 U.S.C. § 411 exige registro antes de processar por obra americana, e o § 412 limita danos estatutários e honorários a obras registradas antes da violação ou em três meses da publicação. [1]

### Fontes de Conhecimento Utilizadas
- [1] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [1] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [1] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512

## Q02 — social platform account reinstatement

> **My Instagram business account has been disabled due to a copyright infringement complaint. How can I challenge the complaint and request account reinstatement?**

**Retrieved documents (English question):**

- [1] *Trademark Opposition, Cancellation and Infringement Remedies* — Trademark Opposition, Cancellation and Infringement Remedies (US/EU/India · Trademarks, score 0.4)

**Source links:**

- https://www.uspto.gov/trademarks/ttab
- https://www.euipo.europa.eu/en/trade-marks/after-applying/opposition
- https://ipindia.gov.in/page-content/about-trade-marks-registry

### Q02 · EN — English

*Retrieved:* [1] Trademark Opposition, Cancellation and Infringement Remedies

### Grounded IP & Tech Guidance

| Remedy | Effect | Notes | |---|---|---| | Preliminary injunction | Stops ongoing use before trial | Needs urgency, strong merits and usually a damages undertaking | | Permanent injunction | Bans the infringing use | Scope varies after eBay v MercExchange | | Damages or account of profits | Compensates the owner | Profits may be the better measure where lost sales are unprovable | | Delivery-up and destruction | Removes infringing goods | Often ordered with an injunction | | Border measures | Customs detain counterfeit goods | Requires a recorded mark and a customs application in many countries | | Criminal complaint | Penal sanctions for counterfeiting | Available in India, the EU and the US for certain counterfeits | [1]

### Grounded Knowledge Sources
- [1] USPTO Trademark Trial and Appeal Board (TTAB) — https://www.uspto.gov/trademarks/ttab
- [1] EUIPO – Trade mark opposition proceedings — https://www.euipo.europa.eu/en/trade-marks/after-applying/opposition
- [1] IP India – Trade Marks Registry — https://ipindia.gov.in/page-content/about-trade-marks-registry

### Q02 · HI — Hindi (हिन्दी)

*Retrieved:* [1] India Digital Personal Data Protection Act 2024 (DPDP Act); [2] Prior Art Searching, Freedom to Operate (FTO) & Global Filing Strategy

### सॉफ्टवेयर और तकनीकी बौद्धिक संपदा (IP) मार्गदर्शन

डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम 2024 (DPDP अधिनियम) भारत में व्यक्तिगत डेटा के प्रसंस्करण पर लागू होता है, चाहे वह ऑफ़लाइन या ऑनलाइन संग्रहीत किया गया हो। इसमें डेटा प्रमुखों को सुधार, मिटाने और शिकायत दाखिल करने का अधिकार दिया गया है। डेटा फिदुशियारों को सत्यापनीय सहमति प्राप्त करनी चाहिए, डेटा उल्लंघन के बारे में 72 घंटे के भीतर सूचना देनी चाहिए, और जब तक कोई विशिष्ट क्रॉस-बॉर्डर ट्रांसफर अपवाद लागू न हो, व्यक्तिगत डेटा भारत के भीतर संग्रहीत करना चाहिए। प्रति उल्लंघन ₹250 करोड़ तक का जुर्माना। [1]

**पुनर्प्राप्त कानूनी-तकनीकी विश्लेषण**

- **[2] Prior Art Searching, Freedom to Operate (FTO) & Global Filing Strategy** — *Document Overview* (Global · Patents): Distinguishing patentability searches from Freedom-to-Operate (FTO) clearance and timing provisional/PCT filings around product launches.

### आधारभूत ज्ञान स्रोत
- [1] The Digital Personal Data Protection Act, 2023 – Gazette text (MeitY) — https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf
- [1] Digital Personal Data Protection Rules, 2025 – G.S.R. 846(E) — https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
- [1] The Digital Personal Data Protection Act, 2023 – India Code — https://www.indiacode.nic.in/bitstream/123456789/22037/1/a2023-22.pdf
- [2] WIPO Patent Cooperation Treaty (PCT) — https://www.wipo.int/pct/en/
- [2] USPTO MPEP § 2106 – Patent Subject Matter Eligibility — https://www.uspto.gov/web/offices/pac/mpep/s2106.html

### Q02 · ES — Spanish (Español)

*Retrieved:* [1] US Software Copyright Registration, Statutory Damages & Deposit Rules

### Orientación Fundamentada en PI y Tecnología

El derecho de autor existe desde la fijación, pero el 17 U.S.C. § 411 exige registro antes de demandar por una obra estadounidense, y el § 412 limita los daños estatutarios y honorarios a obras registradas antes de la infracción o en los tres meses posteriores a la publicación. [1]

### Fuentes de Conocimiento Recuperadas
- [1] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [1] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [1] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512

### Q02 · FR — French (Français)

**[no match]** — Aucune correspondance à haute confiance trouvée dans la base actuelle. Essayez d’élargir la juridiction ou d’importer des documents.

### Q02 · DE — German (Deutsch)

*Retrieved:* [1] Who Owns AI-Generated Code, Text and Images

### Fundierte IP- & Tech-Orientierung

Ämter und Gerichte in USA, EU und UK verlangen menschliche Urheberschaft; rein maschinell erzeugte Ergebnisse sind ungeschützt. Wer Ausgaben auswählt, anordnet oder wesentlich bearbeitet, kann Rechteinhaber sein. China erkannte Urheberrecht an einem KI-Bild mit menschlichen Gestaltungsentscheidungen an; Verträge weisen Ergebnisse oft dem Kunden zu. [1]

### Verwendete Wissensquellen
- [1] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [1] UK CDPA 1988, s.9(3) – computer-generated works — https://www.legislation.gov.uk/ukpga/1988/48/section/9
- [1] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/

### Q02 · JA — Japanese (日本語)

**[no match]** — 現在のナレッジベースで高い一致度を持つ情報が見つかりませんでした。管轄フィルタを広げるか、独自ドキュメントを追加してください。

### Q02 · ZH — Chinese (中文)

*Retrieved:* [1] US Software Copyright Registration, Statutory Damages & Deposit Rules

### 软件与科技领域知识产权（IP）检索增强指南

美国版权自固定时产生，但17 U.S.C. §411要求美国作品起诉前须登记，§412将法定赔偿与律师费限于侵权前或首次发表后三个月内登记的作品。 [1]

### 参考知识库来源
- [1] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [1] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [1] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512

### Q02 · PT — Portuguese (Português)

*Retrieved:* [1] US Software Copyright Registration, Statutory Damages & Deposit Rules

### Orientação Fundamentada em PI e Tecnologia

Nos EUA o direito autoral surge com a fixação, mas o 17 U.S.C. § 411 exige registro antes de processar por obra americana, e o § 412 limita danos estatutários e honorários a obras registradas antes da violação ou em três meses da publicação. [1]

### Fontes de Conhecimento Utilizadas
- [1] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [1] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [1] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512

## Q03 — DMCA counter-notification

> **My GitHub repository has been removed following a DMCA takedown notice. How can I submit a counter-notification and restore my repository?**

**Retrieved documents (English question):**

- [1] *Notice-and-Takedown: DMCA, EU DSA and India IT Rules* — Notice-and-Takedown: DMCA, EU DSA and India IT Rules (US/EU/India · Copyright, score 0.47)

**Source links:**

- https://www.law.cornell.edu/uscode/text/17/512
- https://eur-lex.europa.eu/eli/reg/2022/2065/oj
- https://www.meity.gov.in/static/uploads/2026/02/550681ab908f8afb135b0ad42816a1c9.pdf

### Q03 · EN — English

*Retrieved:* [1] Notice-and-Takedown: DMCA, EU DSA and India IT Rules

### Grounded IP & Tech Guidance

The target may file a counter-notice, after which the host restores the material in 10 to 14 business days unless the claimant sues. [1]

### Grounded Knowledge Sources
- [1] 17 U.S.C. § 512 – DMCA notice and takedown — https://www.law.cornell.edu/uscode/text/17/512
- [1] EU Digital Services Act (Regulation 2022/2065) — https://eur-lex.europa.eu/eli/reg/2022/2065/oj
- [1] IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 – MeitY text — https://www.meity.gov.in/static/uploads/2026/02/550681ab908f8afb135b0ad42816a1c9.pdf

### Q03 · HI — Hindi (हिन्दी)

*Retrieved:* [1] Trademarks, SaaS Naming Clearance & Domain Protection (Class 9 & 42)

### सॉफ्टवेयर और तकनीकी बौद्धिक संपदा (IP) मार्गदर्शन

सॉफ्टवेयर और SaaS स्टार्टअप को अपने ब्रांड नाम Nice Class 9 (डाउनलोड करने योग्य सॉफ्टवेयर/ऐप्स) और Class 42 (SaaS, क्लाउड सेवाएँ) में पंजीकृत करने चाहिए। सामान्य या वर्णनात्मक नामों के बजाय विशिष्ट (distinctive) नाम चुनें और अंतरराष्ट्रीय सुरक्षा के लिए WIPO Madrid Protocol का उपयोग करें। [1]

### आधारभूत ज्ञान स्रोत
- [1] WIPO Nice Classification — https://www.wipo.int/classifications/nice/en/
- [1] WIPO Madrid System — https://www.wipo.int/madrid/en/
- [1] ICANN Uniform Domain-Name Dispute-Resolution Policy — https://www.icann.org/resources/pages/udrp-2012-02-25-en
- [1] USPTO – Trademark registration process — https://www.uspto.gov/trademarks/basics

### Q03 · ES — Spanish (Español)

**[no match]** — No se encontraron coincidencias de alta confianza en la base de conocimiento actual. Pruebe ampliar el filtro de jurisdicción o subir documentos propios.

### Q03 · FR — French (Français)

**[no match]** — Aucune correspondance à haute confiance trouvée dans la base actuelle. Essayez d’élargir la juridiction ou d’importer des documents.

### Q03 · DE — German (Deutsch)

*Retrieved:* [1] Open-Source Business Models: AGPL, SSPL, BUSL and Open Core; [2] IP Due Diligence for Fundraising, M&A and IPO

### Fundierte IP- & Tech-Orientierung

A contributor licence agreement lets the project owner relicense or dual-license contributions, while a developer certificate of origin only certifies provenance. [1]

**Abgerufene Rechtlich-Technische Analyse**

- **[2] IP Due Diligence for Fundraising, M&A and IPO** — *Encumbrances, Licences and Open Source* (Global · Transactions): A registered right may be encumbered by a security interest, an exclusive licence, an option or a settlement covenant.

### Verwendete Wissensquellen
- [1] SPDX – Business Source License 1.1 — https://spdx.org/licenses/BUSL-1.1.html
- [1] SPDX – Server Side Public License 1.0 — https://spdx.org/licenses/SSPL-1.0.html
- [1] GNU Affero General Public License v3.0 — https://www.gnu.org/licenses/agpl-3.0.html
- [2] WIPO – IP audit and due diligence tools for business — https://www.wipo.int/en/web/business
- [2] USPTO – Patent search and assignment records — https://www.uspto.gov/patents/search
- [2] EUIPO – Designs in the EU and IP economics — https://www.euipo.europa.eu/en/designs

*Returned action steps:*

- Use a CLA if you plan to sell commercial licences of the same code.
- Publish a trademark policy covering forks, package names and app-store listings.
- Keep proprietary enterprise modules in a separate repository and process.
- Run composition analysis over the whole repository, including transitive dependencies and vendored code.
- Map copyleft and source-available licences to the products they affect and quantify the exposure.
- Include model and dataset licences in the AI bill of materials for the diligence pack.

### Q03 · JA — Japanese (日本語)

**[no match]** — 現在のナレッジベースで高い一致度を持つ情報が見つかりませんでした。管轄フィルタを広げるか、独自ドキュメントを追加してください。

### Q03 · ZH — Chinese (中文)

*Retrieved:* [1] US Software Copyright Registration, Statutory Damages & Deposit Rules

### 软件与科技领域知识产权（IP）检索增强指南

Registration details also make DMCA notices and platform takedowns credible because the claimant must identify the protected work. [1]

### 参考知识库来源
- [1] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [1] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [1] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512

*Returned action steps:*

- Register before launching a paid product to preserve full remedies.
- Keep registration certificates with infringement evidence for demand letters and takedowns.

### Q03 · PT — Portuguese (Português)

**[no match]** — Nenhuma correspondência de alta confiança encontrada na base atual. Amplie o filtro de jurisdição ou adicione documentos personalizados.

## Q04 — hosting suspension remedies

> **My website has been suspended by its hosting provider after receiving a copyright complaint. What legal remedies are available to challenge the suspension?**

**Retrieved documents (English question):**

- [1] *Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance* — Permissive vs. Weak vs. Strong Copyleft Breakdown (Global · Open Source, score 0.66)
- [2] *US Software Copyright Registration, Statutory Damages & Deposit Rules* — Remedies and Platform Takedowns (US · Copyright & AI, score 0.7)
- [3] *Software Copyright, APIs (Google v. Oracle) & AI-Generated Code* — APIs, Interoperability & Clean-Room Reverse Engineering (US/Global · Copyright & AI, score 0.67)

**Source links:**

- https://opensource.org/licenses
- https://www.gnu.org/licenses/agpl-3.0.html
- https://www.apache.org/licenses/LICENSE-2.0
- https://spdx.dev/
- https://cyclonedx.org/
- https://www.law.cornell.edu/uscode/text/17/411
- https://www.copyright.gov/circs/circ01.pdf
- https://www.law.cornell.edu/uscode/text/17/512
- https://supreme.justia.com/cases/federal/us/593/18-956/
- https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- https://www.copyright.gov/circs/circ61.pdf

### Q04 · EN — English

*Retrieved:* [1] Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance; [2] US Software Copyright Registration, Statutory Damages & Deposit Rules; [3] Software Copyright, APIs (Google v. Oracle) & AI-Generated Code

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

*Returned action steps:*

- Block AGPLv3 and GPLv3 dependencies in proprietary SaaS/on-prem CI/CD pipelines unless explicitly cleared by legal or isolated via clean network/process boundaries (note: even IPC/REST boundaries must be carefully reviewed for AGPL).
- Prefer Apache 2.0 over MIT when publishing enterprise SDKs if you want explicit patent protection and contributor patent grants.
- Generate automated SBOMs (SPDX or CycloneDX) on every release build and verify transitive dependencies (npm, PyPI, Cargo, Docker base images).
- Register before launching a paid product to preserve full remedies.
- Keep registration certificates with infringement evidence for demand letters and takedowns.
- Never copy-paste competitor SDK headers or decompiled code; document clean-room Chinese walls if building compatible formats.

### Q04 · HI — Hindi (हिन्दी)

*Retrieved:* [1] Who Owns AI-Generated Code, Text and Images

### सॉफ्टवेयर और तकनीकी बौद्धिक संपदा (IP) मार्गदर्शन

अमेरिका, EU और ब्रिटेन में मानव लेखकत्व जरूरी है, इसलिए केवल मशीन से बना आउटपुट कॉपीराइट से सुरक्षित नहीं होता। जो इंसान आउटपुट चुनता, व्यवस्थित करता या उसमें रचनात्मक संपादन करता है, वह अधिकार रख सकता है। चीन ने मानवीय रचनात्मकता वाली AI छवि पर कॉपीराइट माना है, और अनुबंध अक्सर स्वामित्व ग्राहक को देते हैं। [1]

### आधारभूत ज्ञान स्रोत
- [1] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [1] UK CDPA 1988, s.9(3) – computer-generated works — https://www.legislation.gov.uk/ukpga/1988/48/section/9
- [1] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/

### Q04 · ES — Spanish (Español)

**[no match]** — No se encontraron coincidencias de alta confianza en la base de conocimiento actual. Pruebe ampliar el filtro de jurisdicción o subir documentos propios.

### Q04 · FR — French (Français)

**[no match]** — Aucune correspondance à haute confiance trouvée dans la base actuelle. Essayez d’élargir la juridiction ou d’importer des documents.

### Q04 · DE — German (Deutsch)

*Retrieved:* [1] US Software Copyright Registration, Statutory Damages & Deposit Rules

### Fundierte IP- & Tech-Orientierung

Urheberrecht entsteht mit der Fixierung, aber 17 U.S.C. § 411 verlangt eine Registrierung vor der Klage wegen eines US-Werks, und § 412 begrenzt gesetzlichen Schadensersatz und Anwaltskosten auf Werke, die vor der Verletzung oder binnen drei Monaten nach Veröffentlichung registriert wurden. [1]

### Verwendete Wissensquellen
- [1] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [1] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [1] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512

### Q04 · JA — Japanese (日本語)

*Retrieved:* [1] Software Copyright, APIs (Google v. Oracle) & AI-Generated Code; [2] US Software Copyright Registration, Statutory Damages & Deposit Rules; [3] Copyright Fair Use, Fair Dealing and Software Reverse Engineering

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

### Q04 · ZH — Chinese (中文)

*Retrieved:* [1] Copyright and AI Training Data Across Jurisdictions

### 软件与科技领域知识产权（IP）检索增强指南

用受版权保护的作品训练AI，在部分法域依据文本数据挖掘或合理使用属合法，在另一些法域则不确定。欧盟允许TDM但须尊重机器可读的退出声明，日本有第30-4条宽泛例外，美国逐案判断合理使用，印度与英国无一般例外。 [1]

### 参考知识库来源
- [1] EU DSM Directive 2019/790, arts. 3–4 (TDM) — https://eur-lex.europa.eu/eli/dir/2019/790/oj
- [1] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/
- [1] Japan – Copyright Act art. 30-4 (information analysis), WIPO Lex — https://www.wipo.int/wipolex/en/members/profile/JP

### Q04 · PT — Portuguese (Português)

*Retrieved:* [1] Software Copyright, APIs (Google v. Oracle) & AI-Generated Code; [2] Mobile App Store IP: Apple App Store and Google Play Policies; [3] US Software Copyright Registration, Statutory Damages & Deposit Rules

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

## Q05 — false copyright claim / ownership proof

> **Someone has filed a false copyright claim against my original mobile application. How can I establish ownership and get the complaint withdrawn?**

**Retrieved documents (English question):**

- [1] *Software & AI Patentability in China (CNIPA, Patent Law Art. 25)* — Strategy for Software and AI Applicants (China · Patents, score 0.86)
- [2] *Mobile App Store IP: Apple App Store and Google Play Policies* — UDRP and Handle Disputes (Global · Trademarks, score 0.87)

**Source links:**

- https://english.cnipa.gov.cn/
- https://www.wipo.int/wipolex/en/members/profile/CN
- https://developer.apple.com/app-store/review/guidelines/
- https://play.google.com/about/developer-content-policy/
- https://www.icann.org/resources/pages/udrp-2012-02-25-en

### Q05 · EN — English

*Retrieved:* [1] Software & AI Patentability in China (CNIPA, Patent Law Art. 25); [2] Mobile App Store IP: Apple App Store and Google Play Policies

### Grounded IP & Tech Guidance

Inventive step is assessed against prior art worldwide, and a claim combining known algorithms with routine business rules is usually rejected for obviousness. [1]

**Retrieved Guidance & Legal-Technical Analysis**

- **[2] Mobile App Store IP: Apple App Store and Google Play Policies** — *UDRP and Handle Disputes* (Global · Trademarks): | Domain name | UDRP arbitration, usually 30 to 60 days; the complainant shows bad-faith registration, superior rights and interference with the mark | Transfer or denial |

### Grounded Knowledge Sources
- [1] CNIPA – Patent Law of the PRC and Examination Guidelines — https://english.cnipa.gov.cn/
- [1] WIPO Lex – China Patent Law (2020 amendment) — https://www.wipo.int/wipolex/en/members/profile/CN
- [2] Apple App Store Review Guidelines — https://developer.apple.com/app-store/review/guidelines/
- [2] Google Play Developer Policy Center — https://play.google.com/about/developer-content-policy/
- [2] ICANN Uniform Domain-Name Dispute-Resolution Policy — https://www.icann.org/resources/pages/udrp-2012-02-25-en

*Returned action steps:*

- File before beta launches, app-store releases or conference demos; there is effectively no general grace period.
- Plan translation carefully — amendments cannot add matter beyond the original disclosure.
- Pair patent filings with software copyright registration to get fast, cheap evidence of ownership.
- Register the mark before launch to establish superior rights.
- Monitor confusingly similar app names and handles, because early action is cheaper.
- Preserve evidence of first use and marketing spend for any dispute.

### Q05 · HI — Hindi (हिन्दी)

*Retrieved:* [1] Mobile App Patent Examples: Claim Patterns That Pass or Fail; [2] Academic Publishing, Preprints and IP in Research Collaboration

### सॉफ्टवेयर और तकनीकी बौद्धिक संपदा (IP) मार्गदर्शन

मोबाइल सॉफ्टवेयर पेटेंट योग्य है जब दावे विशिष्ट तकनीकी सुधार (जैसे बैटरी ऑप्टिमाइजेशन, GPS-चालित ऊर्जा बचत, ऑन-डिवाइस तंत्रिका-जाल quantización, टच-इंटरफ़ेस gesto नवाचार, कस्टम हार्डवेयर-त्वरित एन्क्रिप्शन) की ओर इंगित करते हैं न कि एक अमूर्त व्यावसायिक विचार को एक सामान्य कंप्यूटर पर लागू करना। "नए प्रारूप में समाचार दिखाना" या "एप्लिकेशन में जनरल AI सिफ़ारिशें" आमतौर पर Alice/Mayo के तहत拒绝 कर दिया जाता है। [1]

**पुनर्प्राप्त कानूनी-तकनीकी विश्लेषण**

- **[2] Academic Publishing, Preprints and IP in Research Collaboration** — *Document Overview* (Global · Contracts): How publication affects patent novelty, what authors sign away in publishing agreements, and how to structure research collaborations.

### आधारभूत ज्ञान स्रोत
- [1] USPTO MPEP § 2106 – Patent Subject Matter Eligibility — https://www.uspto.gov/web/offices/pac/mpep/s2106.html
- [1] USPTO 2024 Guidance Update on Patent Subject Matter Eligibility (AI) — https://www.federalregister.gov/documents/2024/02/13/2024-02637/2024-guidance-update-on-patent-subject-matter-eligibility
- [1] EPO Guidelines for Examination, Part G-II, 3.6 – Programs for computers — https://www.epo.org/en/legal/guidelines-epc
- [1] IP India – Guidelines for Examination of Computer Related Inventions (CRIs), 2017 — https://ipindia.gov.in/frontend/pdf/patents/guidelines/Revised%20Guidelines%20for%20Examination%20of%20Computer-related%20Inventions%20%28CRIs%29%20-%202017.pdf
- [2] WIPO – Technology transfer and IP commercialization — https://www.wipo.int/technology-transfer/en
- [2] SPARC – author rights and open access — https://sparcopen.org/our-work/author-rights/

### Q05 · ES — Spanish (Español)

*Retrieved:* [1] Brazil’s LGPD: Obligations, ANPD Enforcement and Transfers; [2] Who Owns AI-Generated Code, Text and Images; [3] SaaS Contracts: SLAs, Service Credits and Source-Code Escrow

### Orientación Fundamentada en PI y Tecnología

La LGPD brasileña se aplica al tratamiento de datos de personas en Brasil, con diez bases legales, derechos, encargado de protección (DPO) y sanciones de la ANPD de hasta el 2% de la facturación en Brasil. Las transferencias se basan en adecuación, cláusulas contractuales, normas corporativas o consentimiento. [1]

**Análisis Técnico-Jurídico Recuperado**

- **[2] Who Owns AI-Generated Code, Text and Images** — *Document Overview* (Global · AI & Data): AI output is generally not protectable by copyright without human authorship, so ownership claims must rest on the human contribution and on contract.
- **[3] SaaS Contracts: SLAs, Service Credits and Source-Code Escrow** — *Document Overview* (Global · Contracts): How SaaS agreements allocate availability risk: SLA definitions and exclusions, service credits, source-code and data escrow, business-continuity duties, and exit assistance.

### Fuentes de Conocimiento Recuperadas
- [1] Brazil – Lei Geral de Proteção de Dados (Lei 13.709/2018) — https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
- [1] ANPD – Autoridade Nacional de Proteção de Dados — https://www.gov.br/anpd/
- [2] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [2] UK CDPA 1988, s.9(3) – computer-generated works — https://www.legislation.gov.uk/ukpga/1988/48/section/9
- [2] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/
- [3] ISO/IEC 27001 – Information security management systems — https://www.iso.org/standard/27001
- [3] NIST SP 800-53 Rev. 5 – Security and Privacy Controls — https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- [3] European Commission – Standard Contractual Clauses — https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en

### Q05 · FR — French (Français)

**[no match]** — Aucune correspondance à haute confiance trouvée dans la base actuelle. Essayez d’élargir la juridiction ou d’importer des documents.

### Q05 · DE — German (Deutsch)

*Retrieved:* [1] Mobile App Store IP: Apple App Store and Google Play Policies; [2] Mobile App Patent Examples: Claim Patterns That Pass or Fail

### Fundierte IP- & Tech-Orientierung

Apple und Google verlangen eine IP-Pruefung vor der Veroeffentlichung. Der Name muss in Nice-Klasse 9 fuer herunterladbare Software und in Klasse 42 fuer SaaS und APIs geschuetzt werden, weil beschreibende Namen zurueckgewiesen werden. Das Urheberrecht am Binary bleibt beim Entwickler, aber Copyleft-Lizenzen koennen die Offenlegung des Quellcodes verlangen. Beide Stores verlangen zunehmend eine Software-Stueckliste, und UDRP-Verfahren entscheiden Domain- und Handle-Streitigkeiten. [1]

**Abgerufene Rechtlich-Technische Analyse**

- **[2] Mobile App Patent Examples: Claim Patterns That Pass or Fail** — *Non-Patentable ❌ — Mobile Claims That Fail Alice* (US/EU/India · Patents): **"Generic AI recommendations in an app"**: "Method of recommending products to users by analyzing their in-app behavior with a neural network and displaying the top-k results" — purely user-facing, no technical effect. **"App with a chatbot"**: Method comprising: receiving user text, processing with a generic LLM, and returning a response — no technical improvement to the chatbot or device.

### Verwendete Wissensquellen
- [1] Apple App Store Review Guidelines — https://developer.apple.com/app-store/review/guidelines/
- [1] Google Play Developer Policy Center — https://play.google.com/about/developer-content-policy/
- [1] ICANN Uniform Domain-Name Dispute-Resolution Policy — https://www.icann.org/resources/pages/udrp-2012-02-25-en
- [2] USPTO MPEP § 2106 – Patent Subject Matter Eligibility — https://www.uspto.gov/web/offices/pac/mpep/s2106.html
- [2] USPTO 2024 Guidance Update on Patent Subject Matter Eligibility (AI) — https://www.federalregister.gov/documents/2024/02/13/2024-02637/2024-guidance-update-on-patent-subject-matter-eligibility
- [2] EPO Guidelines for Examination, Part G-II, 3.6 – Programs for computers — https://www.epo.org/en/legal/guidelines-epc
- [2] IP India – Guidelines for Examination of Computer Related Inventions (CRIs), 2017 — https://ipindia.gov.in/frontend/pdf/patents/guidelines/Revised%20Guidelines%20for%20Examination%20of%20Computer-related%20Inventions%20%28CRIs%29%20-%202017.pdf

*Returned action steps:*

- Never claim only the user-facing result without technical architecture details
- Always include hardware/system interaction claims alongside method claims
- Avoid purely functional language without disclosed algorithms or data structures

### Q05 · JA — Japanese (日本語)

*Retrieved:* [1] Who Owns AI-Generated Code, Text and Images; [2] Protecting APIs, Protocols and Software Interfaces

### ソフトウェア・技術分野の知的財産（IP）ガイダンス

米国・EU・英国は人間の著作者性を要求するため、完全に機械生成された出力は保護されません。選択・配列・実質的編集を行った人間が権利者となり得ます。中国は人間の創作的選択があるAI画像の著作権を認め、契約では顧客に権利を帰属させるのが通例です。 [1]

**検索された法的・技術的分析**

- **[2] Protecting APIs, Protocols and Software Interfaces** — *Document Overview* (US/EU/UK/India · Copyright): APIs and protocols are hard to protect: US fair use, EU interoperability rules and UK case law limit claims over functional interfaces.

### 根拠となるナレッジソース
- [1] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [1] UK CDPA 1988, s.9(3) – computer-generated works — https://www.legislation.gov.uk/ukpga/1988/48/section/9
- [1] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/
- [2] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [2] EU Software Directive 2009/24/EC, arts. 5–6 (decompilation) — https://eur-lex.europa.eu/eli/dir/2009/24/oj

### Q05 · ZH — Chinese (中文)

*Retrieved:* [1] Who Owns AI-Generated Code, Text and Images

### 软件与科技领域知识产权（IP）检索增强指南

美国、欧盟和英国要求人类作者身份，纯机器生成内容不受版权保护；对输出进行选择、编排或实质性编辑的人可主张权利。中国已认可有人类创作选择的AI图片可受版权保护，合同通常将输出归属约定给客户。 [1]

### 参考知识库来源
- [1] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [1] UK CDPA 1988, s.9(3) – computer-generated works — https://www.legislation.gov.uk/ukpga/1988/48/section/9
- [1] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/

### Q05 · PT — Portuguese (Português)

*Retrieved:* [1] India Digital Personal Data Protection Act 2024 (DPDP Act); [2] Who Owns AI-Generated Code, Text and Images; [3] Employee & Contractor Invention Ownership Across US, UK, Germany, Japan and India

### Orientação Fundamentada em PI e Tecnologia

A Lei India de Proteção de Dados Pessoais Digitais 2024 aplica-se ao processamento de dados pessoais digitais na Índia, quer tenham sido coletados offline ou online. concede direitos aos titulares de dados de correção, apagamento e registro de reclamação. Os responsáveis pelo arquivo devem obter consentimento verificável, fornecer notificação de violação de dados dentro de 72 horas e armazenar dados pessoais na Índia, a menos que se aplique uma exceção específica de transferência transfronteiriça. Multas de até ₹250 crore por violação de não conformidade. [1]

**Análise Técnico-Jurídica Recuperada**

- **[2] Who Owns AI-Generated Code, Text and Images** — *Document Overview* (Global · AI & Data): AI output is generally not protectable by copyright without human authorship, so ownership claims must rest on the human contribution and on contract.
- **[3] Employee & Contractor Invention Ownership Across US, UK, Germany, Japan and India** — *Document Overview* (Global · Tech Contracts): Who owns code and inventions created by employees and contractors in major jurisdictions, and what to fix in contracts.

### Fontes de Conhecimento Utilizadas
- [1] The Digital Personal Data Protection Act, 2023 – Gazette text (MeitY) — https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf
- [1] Digital Personal Data Protection Rules, 2025 – G.S.R. 846(E) — https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
- [1] The Digital Personal Data Protection Act, 2023 – India Code — https://www.indiacode.nic.in/bitstream/123456789/22037/1/a2023-22.pdf
- [2] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [2] UK CDPA 1988, s.9(3) – computer-generated works — https://www.legislation.gov.uk/ukpga/1988/48/section/9
- [2] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/
- [3] UK Patents Act 1977, s.39 – Right to employees’ inventions — https://www.legislation.gov.uk/ukpga/1977/37/section/39
- [3] Japan Patent Act, Art. 35 – employee inventions (Japanese Law Translation) — https://www.japaneselawtranslation.go.jp/en/laws/view/3113
- [3] The Patents Act, 1970 (as amended) – India Code — https://www.indiacode.nic.in/handle/123456789/1392

## Q06 — Google Play IP removal appeal

> **My Android application was removed from Google Play because of an intellectual property violation. What steps should I take to appeal the decision?**

**Retrieved documents (English question):**

- [1] *Mobile App Store IP: Apple App Store and Google Play Policies* — Mobile App Store IP: Apple App Store and Google Play Policies (Global · Trademarks, score 0.37)

**Source links:**

- https://developer.apple.com/app-store/review/guidelines/
- https://play.google.com/about/developer-content-policy/
- https://www.icann.org/resources/pages/udrp-2012-02-25-en

### Q06 · EN — English

*Retrieved:* [1] Mobile App Store IP: Apple App Store and Google Play Policies

### Grounded IP & Tech Guidance

review, listing third-party libraries and licences | [1]

### Grounded Knowledge Sources
- [1] Apple App Store Review Guidelines — https://developer.apple.com/app-store/review/guidelines/
- [1] Google Play Developer Policy Center — https://play.google.com/about/developer-content-policy/
- [1] ICANN Uniform Domain-Name Dispute-Resolution Policy — https://www.icann.org/resources/pages/udrp-2012-02-25-en

### Q06 · HI — Hindi (हिन्दी)

**[no match]** — वर्तमान ज्ञानकोश में इस प्रश्न के लिए उच्च-विश्वास वाला मिलान नहीं मिला। कृपया क्षेत्राधिकार फ़िल्टर बदलें या अपने दस्तावेज़ अपलोड करें।

### Q06 · ES — Spanish (Español)

**[no match]** — No se encontraron coincidencias de alta confianza en la base de conocimiento actual. Pruebe ampliar el filtro de jurisdicción o subir documentos propios.

### Q06 · FR — French (Français)

**[no match]** — Aucune correspondance à haute confiance trouvée dans la base actuelle. Essayez d’élargir la juridiction ou d’importer des documents.

### Q06 · DE — German (Deutsch)

**[no match]** — Keine hochrelevanten Treffer in der aktuellen Wissensbasis gefunden. Erweitern Sie den Jurisdiktionsfilter oder laden Sie eigene Dokumente hoch.

### Q06 · JA — Japanese (日本語)

**[no match]** — 現在のナレッジベースで高い一致度を持つ情報が見つかりませんでした。管轄フィルタを広げるか、独自ドキュメントを追加してください。

### Q06 · ZH — Chinese (中文)

**[no match]** — 当前知识库中未找到高置信度匹配结果。请尝试放宽司法管辖区筛选或上传自定义文档。

### Q06 · PT — Portuguese (Português)

**[no match]** — Nenhuma correspondência de alta confiança encontrada na base atual. Amplie o filtro de jurisdição ou adicione documentos personalizados.


---

# B. Software development and intellectual property

## Q07 — freelancer code ownership / IP assignment

> **I hired a freelance developer to build my startup's application, but our agreement does not contain an intellectual property assignment clause. Who owns the source code?**

**Retrieved documents (English question):**

- [1] *Open-Source Business Models: AGPL, SSPL, BUSL and Open Core* — Open-Source Business Models: AGPL, SSPL, BUSL and Open Core (Global · Open Source, score 0.51)
- [2] *Startup IP, Founder and Employee Ownership in India* — Startup IP, Founder and Employee Ownership in India (India · Employment, score 0.51)
- [3] *Employee & Contractor Invention Ownership Across US, UK, Germany, Japan and India* — Employee & Contractor Invention Ownership Across US, UK, Germany, Japan and India (Global · Tech Contracts, score 0.47)

**Source links:**

- https://spdx.org/licenses/BUSL-1.1.html
- https://spdx.org/licenses/SSPL-1.0.html
- https://www.gnu.org/licenses/agpl-3.0.html
- https://www.startupindia.gov.in/
- https://www.indiacode.nic.in/handle/123456789/2187
- https://www.legislation.gov.uk/ukpga/1977/37/section/39
- https://www.japaneselawtranslation.go.jp/en/laws/view/3113
- https://www.indiacode.nic.in/handle/123456789/1392

### Q07 · EN — English

*Retrieved:* [1] Open-Source Business Models: AGPL, SSPL, BUSL and Open Core; [2] Startup IP, Founder and Employee Ownership in India; [3] Employee & Contractor Invention Ownership Across US, UK, Germany, Japan and India

### Grounded IP & Tech Guidance

- Read the change date and the competing-service clause before building on BUSL code. A contributor licence agreement lets the project owner relicense or dual-license contributions, while a developer certificate of origin only certifies provenance. [1]

**Retrieved Guidance & Legal-Technical Analysis**

- **[2] Startup IP, Founder and Employee Ownership in India** — *Startup IP, Founder and Employee Ownership in India* (India · Employment): Founders should sign a founders’ agreement with IP assignment, vesting and exit terms, and every employee should sign an appointment letter with a present-assignment clause covering inventions, code, designs and data created in the course of employment. - Get assignments from interns, freelancers and design agencies, not only full-time staff.
- **[3] Employee & Contractor Invention Ownership Across US, UK, Germany, Japan and India** — *Employee & Contractor Invention Ownership Across US, UK, Germany, Japan and India* (Global · Tech Contracts): Who owns code and inventions created by employees and contractors in major jurisdictions, and what to fix in contracts. ## What a Present-Tense Assignment Must Contain

### Grounded Knowledge Sources
- [1] SPDX – Business Source License 1.1 — https://spdx.org/licenses/BUSL-1.1.html
- [1] SPDX – Server Side Public License 1.0 — https://spdx.org/licenses/SSPL-1.0.html
- [1] GNU Affero General Public License v3.0 — https://www.gnu.org/licenses/agpl-3.0.html
- [2] Startup India – IPR facilitation and fee concessions — https://www.startupindia.gov.in/
- [2] The Indian Contract Act, 1872 (s.27 restraint of trade) – India Code — https://www.indiacode.nic.in/handle/123456789/2187
- [3] UK Patents Act 1977, s.39 – Right to employees’ inventions — https://www.legislation.gov.uk/ukpga/1977/37/section/39
- [3] Japan Patent Act, Art. 35 – employee inventions (Japanese Law Translation) — https://www.japaneselawtranslation.go.jp/en/laws/view/3113
- [3] The Patents Act, 1970 (as amended) – India Code — https://www.indiacode.nic.in/handle/123456789/1392

### Q07 · HI — Hindi (हिन्दी)

*Retrieved:* [1] Startup IP, Founder and Employee Ownership in India; [2] Employee & Contractor Invention Ownership Across US, UK, Germany, Japan and India; [3] Startup IP Hygiene, Contractor Assignments (PIIA) & SaaS IP Clauses

### सॉफ्टवेयर और तकनीकी बौद्धिक संपदा (IP) मार्गदर्शन

भारत में कर्मचारी के आविष्कार स्वतः कंपनी को मिलने का कोई वैधानिक प्रावधान नहीं है (UK/जापान जैसा)। स्वामित्व नियुक्ति पत्र, IP assignment deed और contractor अनुबंध पर निर्भर है। DPIIT-मान्य स्टार्टअप को पेटेंट फीस में 80% और ट्रेडमार्क में 50% छूट मिलती है। [1]

**पुनर्प्राप्त कानूनी-तकनीकी विश्लेषण**

- **[2] Employee & Contractor Invention Ownership Across US, UK, Germany, Japan and India** — *What a Present-Tense Assignment Must Contain* (Global · Tech Contracts): Use language that assigns rights presently, such as "hereby assigns all right, title and interest", covering present and future works, with moral-rights waivers where permitted and further-assurances clauses.
- **[3] Startup IP Hygiene, Contractor Assignments (PIIA) & SaaS IP Clauses** — *Chain-of-Title Pitfalls (Contractors, Co-Founders & Universities)* (US/EU/Global · Tech Contracts): The #1 deal-breaker in venture financing and M&A IP due diligence is missing IP assignment from an early co-founder, contractor, or student researcher.

### आधारभूत ज्ञान स्रोत
- [1] Startup India – IPR facilitation and fee concessions — https://www.startupindia.gov.in/
- [1] The Indian Contract Act, 1872 (s.27 restraint of trade) – India Code — https://www.indiacode.nic.in/handle/123456789/2187
- [2] UK Patents Act 1977, s.39 – Right to employees’ inventions — https://www.legislation.gov.uk/ukpga/1977/37/section/39
- [2] Japan Patent Act, Art. 35 – employee inventions (Japanese Law Translation) — https://www.japaneselawtranslation.go.jp/en/laws/view/3113
- [2] The Patents Act, 1970 (as amended) – India Code — https://www.indiacode.nic.in/handle/123456789/1392
- [3] U.S. Copyright Office – Circular 61, Copyright Registration of Computer Programs — https://www.copyright.gov/circs/circ61.pdf
- [3] OpenChain ISO/IEC 5230 – Open Source License Compliance — https://www.openchainproject.org/

*Returned action steps:*

- Include IP assignment in the statement of work, not only in a separate NDA.
- Get assignments from every contributor, including design agencies and offshore vendors.
- Verify that founders did not develop the MVP on a prior employer's time or equipment.
- Execute CIIAA/PIIA agreements with present-tense assignment ("hereby assigns") and moral-rights waivers where permitted.
- Verify co-founders did not write MVP code on employer laptops, on company time, or using university grant resources (Bayh-Dole / university tech-transfer claims).

### Q07 · ES — Spanish (Español)

*Retrieved:* [1] Startup IP Hygiene, Contractor Assignments (PIIA) & SaaS IP Clauses; [2] Open-Source License Compatibility: GPL, Apache, MPL and AGPL Combinations; [3] Startup IP, Founder and Employee Ownership in India

### Orientación Fundamentada en PI y Tecnología

El código desarrollado por contratistas independientes no pertenece automáticamente a la empresa sin una cesión expresa por escrito en presente ("cede por el presente"). En contratos SaaS empresariales, separe la PI previa (Background IP) de la PI generada (Foreground IP) y mantenga un historial limpio para due diligence. [1]

**Análisis Técnico-Jurídico Recuperado**

- **[2] Open-Source License Compatibility: GPL, Apache, MPL and AGPL Combinations** — *Document Overview* (Global · Open Source): Which permissive and copyleft licenses can be combined, and where compatibility actually breaks.
- **[3] Startup IP, Founder and Employee Ownership in India** — *Document Overview* (India · Employment): Indian law has no statutory employer-ownership rule for inventions, so founder, employee and contractor assignments carry the ownership chain.

### Fuentes de Conocimiento Recuperadas
- [1] U.S. Copyright Office – Circular 61, Copyright Registration of Computer Programs — https://www.copyright.gov/circs/circ61.pdf
- [1] OpenChain ISO/IEC 5230 – Open Source License Compliance — https://www.openchainproject.org/
- [2] Open Source Initiative – Approved Licenses — https://opensource.org/licenses
- [2] GNU Affero General Public License v3.0 — https://www.gnu.org/licenses/agpl-3.0.html
- [2] Apache License, Version 2.0 — https://www.apache.org/licenses/LICENSE-2.0
- [3] Startup India – IPR facilitation and fee concessions — https://www.startupindia.gov.in/
- [3] The Indian Contract Act, 1872 (s.27 restraint of trade) – India Code — https://www.indiacode.nic.in/handle/123456789/2187

### Q07 · FR — French (Français)

*Retrieved:* [1] Open-Source Business Models: AGPL, SSPL, BUSL and Open Core; [2] Startup IP, Founder and Employee Ownership in India

### Conseils Fondés en Propriété Intellectuelle & Tech

Les modèles open source diffèrent par la liberté accordée. L’AGPL impose la publication du code aux utilisateurs réseau, SSPL et Elastic Licence limitent l’offre en SaaS, BUSL diffère les droits open source. L’open core garde un cœur permissif et vend des fonctions entreprise. [1]

**Analyse Juridico-Technique Extraite**

- **[2] Startup IP, Founder and Employee Ownership in India** — *Startup IP, Founder and Employee Ownership in India* (India · Employment): Indian law has no statutory employer-ownership rule for inventions, so founder, employee and contractor assignments carry the ownership chain. Founders should sign a founders’ agreement with IP assignment, vesting and exit terms, and every employee should sign an appointment letter with a present-assignment clause covering inventions, code, designs and data created in the course of employment.

### Sources de Connaissances Exploitées
- [1] SPDX – Business Source License 1.1 — https://spdx.org/licenses/BUSL-1.1.html
- [1] SPDX – Server Side Public License 1.0 — https://spdx.org/licenses/SSPL-1.0.html
- [1] GNU Affero General Public License v3.0 — https://www.gnu.org/licenses/agpl-3.0.html
- [2] Startup India – IPR facilitation and fee concessions — https://www.startupindia.gov.in/
- [2] The Indian Contract Act, 1872 (s.27 restraint of trade) – India Code — https://www.indiacode.nic.in/handle/123456789/2187

### Q07 · DE — German (Deutsch)

*Retrieved:* [1] Mobile App Store IP: Apple App Store and Google Play Policies

### Fundierte IP- & Tech-Orientierung

Apple und Google verlangen eine IP-Pruefung vor der Veroeffentlichung. Der Name muss in Nice-Klasse 9 fuer herunterladbare Software und in Klasse 42 fuer SaaS und APIs geschuetzt werden, weil beschreibende Namen zurueckgewiesen werden. Das Urheberrecht am Binary bleibt beim Entwickler, aber Copyleft-Lizenzen koennen die Offenlegung des Quellcodes verlangen. Beide Stores verlangen zunehmend eine Software-Stueckliste, und UDRP-Verfahren entscheiden Domain- und Handle-Streitigkeiten. [1]

### Verwendete Wissensquellen
- [1] Apple App Store Review Guidelines — https://developer.apple.com/app-store/review/guidelines/
- [1] Google Play Developer Policy Center — https://play.google.com/about/developer-content-policy/
- [1] ICANN Uniform Domain-Name Dispute-Resolution Policy — https://www.icann.org/resources/pages/udrp-2012-02-25-en

### Q07 · JA — Japanese (日本語)

**[no match]** — 現在のナレッジベースで高い一致度を持つ情報が見つかりませんでした。管轄フィルタを広げるか、独自ドキュメントを追加してください。

### Q07 · ZH — Chinese (中文)

**[no match]** — 当前知识库中未找到高置信度匹配结果。请尝试放宽司法管辖区筛选或上传自定义文档。

### Q07 · PT — Portuguese (Português)

*Retrieved:* [1] Startup IP Hygiene, Contractor Assignments (PIIA) & SaaS IP Clauses; [2] Employee & Contractor Invention Ownership Across US, UK, Germany, Japan and India; [3] Startup IP, Founder and Employee Ownership in India

### Orientação Fundamentada em PI e Tecnologia

Código escrito por freelancers/terceirizados não pertence automaticamente à empresa sem cessão expressa por escrito. Em contratos SaaS corporativos, separe claramente Background IP de Foreground IP e mantenha registros de PIIA e SBOM prontos para due diligence. [1]

**Análise Técnico-Jurídica Recuperada**

- **[2] Employee & Contractor Invention Ownership Across US, UK, Germany, Japan and India** — *Document Overview* (Global · Tech Contracts): Who owns code and inventions created by employees and contractors in major jurisdictions, and what to fix in contracts.
- **[3] Startup IP, Founder and Employee Ownership in India** — *Document Overview* (India · Employment): Indian law has no statutory employer-ownership rule for inventions, so founder, employee and contractor assignments carry the ownership chain.

### Fontes de Conhecimento Utilizadas
- [1] U.S. Copyright Office – Circular 61, Copyright Registration of Computer Programs — https://www.copyright.gov/circs/circ61.pdf
- [1] OpenChain ISO/IEC 5230 – Open Source License Compliance — https://www.openchainproject.org/
- [2] UK Patents Act 1977, s.39 – Right to employees’ inventions — https://www.legislation.gov.uk/ukpga/1977/37/section/39
- [2] Japan Patent Act, Art. 35 – employee inventions (Japanese Law Translation) — https://www.japaneselawtranslation.go.jp/en/laws/view/3113
- [2] The Patents Act, 1970 (as amended) – India Code — https://www.indiacode.nic.in/handle/123456789/1392
- [3] Startup India – IPR facilitation and fee concessions — https://www.startupindia.gov.in/
- [3] The Indian Contract Act, 1872 (s.27 restraint of trade) – India Code — https://www.indiacode.nic.in/handle/123456789/2187

## Q08 — ex-employee source code theft

> **A former employee copied our company's proprietary source code before leaving and started selling a similar product. What legal action can we take?**

**Retrieved documents:** none.

### Q08 · EN — English

**[no match]** — No high-confidence match was found in the current knowledge base for this exact query. Try broadening the jurisdiction filter or uploading custom documents in the Knowledge Base tab.

### Q08 · HI — Hindi (हिन्दी)

**[no match]** — वर्तमान ज्ञानकोश में इस प्रश्न के लिए उच्च-विश्वास वाला मिलान नहीं मिला। कृपया क्षेत्राधिकार फ़िल्टर बदलें या अपने दस्तावेज़ अपलोड करें।

### Q08 · ES — Spanish (Español)

**[no match]** — No se encontraron coincidencias de alta confianza en la base de conocimiento actual. Pruebe ampliar el filtro de jurisdicción o subir documentos propios.

### Q08 · FR — French (Français)

**[no match]** — Aucune correspondance à haute confiance trouvée dans la base actuelle. Essayez d’élargir la juridiction ou d’importer des documents.

### Q08 · DE — German (Deutsch)

**[no match]** — Keine hochrelevanten Treffer in der aktuellen Wissensbasis gefunden. Erweitern Sie den Jurisdiktionsfilter oder laden Sie eigene Dokumente hoch.

### Q08 · JA — Japanese (日本語)

**[no match]** — 現在のナレッジベースで高い一致度を持つ情報が見つかりませんでした。管轄フィルタを広げるか、独自ドキュメントを追加してください。

### Q08 · ZH — Chinese (中文)

**[no match]** — 当前知识库中未找到高置信度匹配结果。请尝试放宽司法管辖区筛选或上传自定义文档。

### Q08 · PT — Portuguese (Português)

**[no match]** — Nenhuma correspondência de alta confiança encontrada na base atual. Amplie o filtro de jurisdição ou adicione documentos personalizados.

## Q09 — UI / database / functionality copying

> **A competitor has copied my website's UI, database structure and application functionality. Which elements are protected under copyright law?**

**Retrieved documents (English question):**

- [1] *Copyright Fair Use, Fair Dealing and Software Reverse Engineering* — Copyright Fair Use, Fair Dealing and Software Reverse Engineering (US/UK/India/EU · Copyright, score 0.55)

**Source links:**

- https://www.copyright.gov/fair-use/
- https://www.supremecourt.gov/opinions/20pdf/18-956_d18f.pdf
- https://www.gov.uk/guidance/exceptions-to-copyright

### Q09 · EN — English

*Retrieved:* [1] Copyright Fair Use, Fair Dealing and Software Reverse Engineering

### Grounded IP & Tech Guidance

Google v Oracle, UK and India fair dealing, EU interoperability exceptions, and the case law on reverse engineering and decompilation. | Factor | What courts examine | Software application | |---|---|---| | Purpose and character | Commercial versus transformative use | Reimplementation for interoperability leans transformative; a wholesale clone does not | | Nature of the work | Factual versus creative, published or not | Functional code and APIs receive thinner protection | | Amount used | Qualitative and quantitative | Copying only declarations and necessary structure is favoured | | Market effect | Harm to existing and potential markets | Absence of a licensing market for the copied elements supports fair use | [1]

### Grounded Knowledge Sources
- [1] US Copyright Office – Fair Use Index — https://www.copyright.gov/fair-use/
- [1] Google LLC v. Oracle America, Inc. (2021) – Supreme Court opinion — https://www.supremecourt.gov/opinions/20pdf/18-956_d18f.pdf
- [1] UK IPO – Exceptions to copyright — https://www.gov.uk/guidance/exceptions-to-copyright

### Q09 · HI — Hindi (हिन्दी)

*Retrieved:* [1] Software Claim Drafting: § 112 Support, Definiteness & Means-Plus-Function; [2] India Digital Personal Data Protection Act 2024 (DPDP Act); [3] Software Copyright, APIs (Google v. Oracle) & AI-Generated Code

### सॉफ्टवेयर और तकनीकी बौद्धिक संपदा (IP) मार्गदर्शन

दावे की ताकत उसके विवरण पर निर्भर है। अमेरिका में 35 U.S.C. § 112 सक्षमता, लिखित विवरण और स्पष्टता मांगता है; मीन्स-प्लस-फ़ंक्शन दावे केवल वर्णित संरचनाओं तक सीमित होते हैं। EPO में Art. 83/84 EPC पर्याप्तता और स्पष्टता चाहते हैं। [1]

**पुनर्प्राप्त कानूनी-तकनीकी विश्लेषण**

- **[2] India Digital Personal Data Protection Act 2024 (DPDP Act)** — *Document Overview* (India · Data Protection): India's Digital Personal Data Protection Act 2024: scope, compliance obligations, data principal rights, cross-border transfer rules, and enforcement penalties.
- **[3] Software Copyright, APIs (Google v. Oracle) & AI-Generated Code** — *Document Overview* (US/Global · Copyright & AI): Copyright scope in source code and APIs, clean-room design, and copyrightability/infringement risks of AI-generated code.

### आधारभूत ज्ञान स्रोत
- [1] 35 U.S.C. § 112 – Specification and claims — https://www.law.cornell.edu/uscode/text/35/112
- [1] EPO Guidelines for Examination, Part G-II, 3.6 – Programs for computers — https://www.epo.org/en/legal/guidelines-epc
- [2] The Digital Personal Data Protection Act, 2023 – Gazette text (MeitY) — https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf
- [2] Digital Personal Data Protection Rules, 2025 – G.S.R. 846(E) — https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
- [2] The Digital Personal Data Protection Act, 2023 – India Code — https://www.indiacode.nic.in/bitstream/123456789/22037/1/a2023-22.pdf
- [3] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [3] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [3] U.S. Copyright Office – Circular 61, Copyright Registration of Computer Programs — https://www.copyright.gov/circs/circ61.pdf

### Q09 · ES — Spanish (Español)

*Retrieved:* [1] Training Datasets, Database Rights, TDM & EU AI Act IP Transparency; [2] Database Rights, Web Scraping and Data Licensing; [3] Brazil’s LGPD: Obligations, ANPD Enforcement and Transfers

### Orientación Fundamentada en PI y Tecnología

En la UE, los datasets pueden estar protegidos por el derecho sui generis de bases de datos. La excepción de Minería de Textos y Datos (TDM, Art. 4) permite entrenar IA comercialmente salvo que el titular haya reservado derechos de forma legible por máquina (robots.txt). El Reglamento de IA de la UE exige transparencia sobre datos de entrenamiento. [1]

**Análisis Técnico-Jurídico Recuperado**

- **[2] Database Rights, Web Scraping and Data Licensing** — *Document Overview* (EU/UK/Global · AI & Data): The EU and UK grant a sui generis database right that the US does not, and scraping disputes turn on contract terms, trespass and data protection as much as copyright.
- **[3] Brazil’s LGPD: Obligations, ANPD Enforcement and Transfers** — *Document Overview* (Brazil · Data Protection): LGPD mirrors GDPR closely, with ten legal bases, a DPO duty, ANPD enforcement and a 2024 international-transfer regulation.

### Fuentes de Conocimiento Recuperadas
- [1] Directive (EU) 2019/790 – Digital Single Market (Art. 4 TDM) — https://eur-lex.europa.eu/eli/dir/2019/790/oj
- [1] Regulation (EU) 2024/1689 – Artificial Intelligence Act — https://eur-lex.europa.eu/eli/reg/2024/1689/oj
- [1] Regulation (EU) 2016/679 – General Data Protection Regulation — https://eur-lex.europa.eu/eli/reg/2016/679/oj
- [2] EU Database Directive 96/9/EC — https://eur-lex.europa.eu/eli/dir/1996/9/oj
- [2] hiQ Labs v LinkedIn – EFF case file — https://www.eff.org/issues/coders/reverse-engineering-faq
- [3] Brazil – Lei Geral de Proteção de Dados (Lei 13.709/2018) — https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
- [3] ANPD – Autoridade Nacional de Proteção de Dados — https://www.gov.br/anpd/

### Q09 · FR — French (Français)

*Retrieved:* [1] Training Datasets, Database Rights, TDM & EU AI Act IP Transparency; [2] Database Rights, Web Scraping and Data Licensing; [3] Brazil’s LGPD: Obligations, ANPD Enforcement and Transfers

### Conseils Fondés en Propriété Intellectuelle & Tech

Dans l’UE, les jeux de données peuvent bénéficier du droit sui generis sur les bases de données. L’exception TDM commerciale (art. 4 directive DSM) s’applique aux contenus licitement accessibles n’ayant pas fait l’objet d’un opt-out lisible par machine. L’AI Act impose aussi une politique de conformité au droit d’auteur. [1]

**Analyse Juridico-Technique Extraite**

- **[2] Database Rights, Web Scraping and Data Licensing** — *Document Overview* (EU/UK/Global · AI & Data): The EU and UK grant a sui generis database right that the US does not, and scraping disputes turn on contract terms, trespass and data protection as much as copyright.
- **[3] Brazil’s LGPD: Obligations, ANPD Enforcement and Transfers** — *Document Overview* (Brazil · Data Protection): LGPD mirrors GDPR closely, with ten legal bases, a DPO duty, ANPD enforcement and a 2024 international-transfer regulation.

### Sources de Connaissances Exploitées
- [1] Directive (EU) 2019/790 – Digital Single Market (Art. 4 TDM) — https://eur-lex.europa.eu/eli/dir/2019/790/oj
- [1] Regulation (EU) 2024/1689 – Artificial Intelligence Act — https://eur-lex.europa.eu/eli/reg/2024/1689/oj
- [1] Regulation (EU) 2016/679 – General Data Protection Regulation — https://eur-lex.europa.eu/eli/reg/2016/679/oj
- [2] EU Database Directive 96/9/EC — https://eur-lex.europa.eu/eli/dir/1996/9/oj
- [2] hiQ Labs v LinkedIn – EFF case file — https://www.eff.org/issues/coders/reverse-engineering-faq
- [3] Brazil – Lei Geral de Proteção de Dados (Lei 13.709/2018) — https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
- [3] ANPD – Autoridade Nacional de Proteção de Dados — https://www.gov.br/anpd/

### Q09 · DE — German (Deutsch)

*Retrieved:* [1] Software Copyright, APIs (Google v. Oracle) & AI-Generated Code

### Fundierte IP- & Tech-Orientierung

Quellcode ist urheberrechtlich geschützt. In Google v. Oracle stufte der US Supreme Court die Übernahme von API-Deklarationen als Fair Use ein. Rein KI-generierter Code ohne menschliche Schöpfungshöhe ist urheberrechtlich nicht schutzfähig; geschützt werden nur wesentliche menschliche Bearbeitungen und Strukturierungen. [1]

### Verwendete Wissensquellen
- [1] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [1] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [1] U.S. Copyright Office – Circular 61, Copyright Registration of Computer Programs — https://www.copyright.gov/circs/circ61.pdf

### Q09 · JA — Japanese (日本語)

*Retrieved:* [1] Training Datasets, Database Rights, TDM & EU AI Act IP Transparency; [2] Software Copyright, APIs (Google v. Oracle) & AI-Generated Code; [3] Database Rights, Web Scraping and Data Licensing

### ソフトウェア・技術分野の知的財産（IP）ガイダンス

EUではデータベース権（sui generis権）やDSM指令第4条のテキスト・データマイニング（TDM）例外が重要であり、著作権者が機械可読なオプトアウト（robots.txt等）を表明していない適法アクセス可能なデータのみ商用学習が認められます。日本では著作権法30条の4が比較的広いTDM例外を提供しています（ただし著作権者の利益を不当に害する場合を除く）。 [1]

**検索された法的・技術的分析**

- **[2] Software Copyright, APIs (Google v. Oracle) & AI-Generated Code** — *Document Overview* (US/Global · Copyright & AI): Copyright scope in source code and APIs, clean-room design, and copyrightability/infringement risks of AI-generated code.
- **[3] Database Rights, Web Scraping and Data Licensing** — *Document Overview* (EU/UK/Global · AI & Data): The EU and UK grant a sui generis database right that the US does not, and scraping disputes turn on contract terms, trespass and data protection as much as copyright.

### 根拠となるナレッジソース
- [1] Directive (EU) 2019/790 – Digital Single Market (Art. 4 TDM) — https://eur-lex.europa.eu/eli/dir/2019/790/oj
- [1] Regulation (EU) 2024/1689 – Artificial Intelligence Act — https://eur-lex.europa.eu/eli/reg/2024/1689/oj
- [1] Regulation (EU) 2016/679 – General Data Protection Regulation — https://eur-lex.europa.eu/eli/reg/2016/679/oj
- [2] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [2] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [2] U.S. Copyright Office – Circular 61, Copyright Registration of Computer Programs — https://www.copyright.gov/circs/circ61.pdf
- [3] EU Database Directive 96/9/EC — https://eur-lex.europa.eu/eli/dir/1996/9/oj
- [3] hiQ Labs v LinkedIn – EFF case file — https://www.eff.org/issues/coders/reverse-engineering-faq

### Q09 · ZH — Chinese (中文)

*Retrieved:* [1] Who Owns AI-Generated Code, Text and Images; [2] Protecting APIs, Protocols and Software Interfaces; [3] Copyright and AI Training Data Across Jurisdictions

### 软件与科技领域知识产权（IP）检索增强指南

美国、欧盟和英国要求人类作者身份，纯机器生成内容不受版权保护；对输出进行选择、编排或实质性编辑的人可主张权利。中国已认可有人类创作选择的AI图片可受版权保护，合同通常将输出归属约定给客户。 [1]

**检索到的法律与技术分析**

- **[2] Protecting APIs, Protocols and Software Interfaces** — *Document Overview* (US/EU/UK/India · Copyright): APIs and protocols are hard to protect: US fair use, EU interoperability rules and UK case law limit claims over functional interfaces.
- **[3] Copyright and AI Training Data Across Jurisdictions** — *Document Overview* (Global · AI & Data): Which jurisdictions have a text-and-data-mining exception, how opt-outs work, and what risk remains for model builders and their customers.

### 参考知识库来源
- [1] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [1] UK CDPA 1988, s.9(3) – computer-generated works — https://www.legislation.gov.uk/ukpga/1988/48/section/9
- [1] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/
- [2] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [2] EU Software Directive 2009/24/EC, arts. 5–6 (decompilation) — https://eur-lex.europa.eu/eli/dir/2009/24/oj
- [3] EU DSM Directive 2019/790, arts. 3–4 (TDM) — https://eur-lex.europa.eu/eli/dir/2019/790/oj
- [3] Japan – Copyright Act art. 30-4 (information analysis), WIPO Lex — https://www.wipo.int/wipolex/en/members/profile/JP

### Q09 · PT — Portuguese (Português)

*Retrieved:* [1] Protecting APIs, Protocols and Software Interfaces

### Orientação Fundamentada em PI e Tecnologia

Em Google v Oracle, a Suprema Corte assumiu que as declarações da API Java eram protegíveis, mas reconheceu fair use, então compatibilidade de API sozinha não dá exclusividade. O direito da UE permite descompilação para interoperabilidade e tribunais britânicos negam proteção a interfaces funcionais. [1]

### Fontes de Conhecimento Utilizadas
- [1] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [1] EU Software Directive 2009/24/EC, arts. 5–6 (decompilation) — https://eur-lex.europa.eu/eli/dir/2009/24/oj

## Q10 — open-source libraries commercial sale

> **Can I commercially sell software developed using open-source libraries without obtaining separate permission from every library author?**

**Retrieved documents (English question):**

- [1] *Open-Source Business Models: AGPL, SSPL, BUSL and Open Core* — Open-Source Business Models: AGPL, SSPL, BUSL and Open Core (Global · Open Source, score 0.47)
- [2] *Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance* — Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance (Global · Open Source, score 0.46)

**Source links:**

- https://spdx.org/licenses/BUSL-1.1.html
- https://spdx.org/licenses/SSPL-1.0.html
- https://www.gnu.org/licenses/agpl-3.0.html
- https://opensource.org/licenses
- https://www.apache.org/licenses/LICENSE-2.0
- https://spdx.dev/
- https://cyclonedx.org/

### Q10 · EN — English

*Retrieved:* [1] Open-Source Business Models: AGPL, SSPL, BUSL and Open Core; [2] Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance

### Grounded IP & Tech Guidance

- Use a CLA if you plan to sell commercial licences of the same code. [1]

**Retrieved Guidance & Legal-Technical Analysis**

- **[2] Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance** — *Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance* (Global · Open Source): Apache 2.0 adds an explicit patent grant from contributors to users, plus a patent retaliation clause (if you sue a contributor for patent infringement over the software, your Apache patent license terminates) and requires documenting changes.

### Grounded Knowledge Sources
- [1] SPDX – Business Source License 1.1 — https://spdx.org/licenses/BUSL-1.1.html
- [1] SPDX – Server Side Public License 1.0 — https://spdx.org/licenses/SSPL-1.0.html
- [1] GNU Affero General Public License v3.0 — https://www.gnu.org/licenses/agpl-3.0.html
- [2] Open Source Initiative – Approved Licenses — https://opensource.org/licenses
- [2] Apache License, Version 2.0 — https://www.apache.org/licenses/LICENSE-2.0
- [2] SPDX – Software Package Data Exchange — https://spdx.dev/
- [2] CycloneDX SBOM Standard — https://cyclonedx.org/

### Q10 · HI — Hindi (हिन्दी)

**[no match]** — वर्तमान ज्ञानकोश में इस प्रश्न के लिए उच्च-विश्वास वाला मिलान नहीं मिला। कृपया क्षेत्राधिकार फ़िल्टर बदलें या अपने दस्तावेज़ अपलोड करें।

### Q10 · ES — Spanish (Español)

*Retrieved:* [1] Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance; [2] Mobile App Store IP: Apple App Store and Google Play Policies

### Orientación Fundamentada en PI y Tecnología

Las licencias permisivas (MIT, BSD, Apache 2.0) permiten uso propietario con atribución (Apache 2.0 añade concesión expresa de patentes). El copyleft débil (MPL 2.0, LGPL) aplica a nivel de archivo o biblioteca. El copyleft fuerte (GPL) exige liberar código derivado distribuido, y AGPLv3 activa esa obligación incluso en servicios SaaS por red. [1]

**Análisis Técnico-Jurídico Recuperado**

- **[2] Mobile App Store IP: Apple App Store and Google Play Policies** — *Document Overview* (Global · Trademarks): IP clearance for mobile apps on the Apple App Store and Google Play: trademark classes, copyright in binaries, privacy and SBOM disclosures, and UDRP handle and domain disputes.

### Fuentes de Conocimiento Recuperadas
- [1] Open Source Initiative – Approved Licenses — https://opensource.org/licenses
- [1] GNU Affero General Public License v3.0 — https://www.gnu.org/licenses/agpl-3.0.html
- [1] Apache License, Version 2.0 — https://www.apache.org/licenses/LICENSE-2.0
- [1] SPDX – Software Package Data Exchange — https://spdx.dev/
- [1] CycloneDX SBOM Standard — https://cyclonedx.org/
- [2] Apple App Store Review Guidelines — https://developer.apple.com/app-store/review/guidelines/
- [2] Google Play Developer Policy Center — https://play.google.com/about/developer-content-policy/
- [2] ICANN Uniform Domain-Name Dispute-Resolution Policy — https://www.icann.org/resources/pages/udrp-2012-02-25-en

### Q10 · FR — French (Français)

*Retrieved:* [1] Open-Source Business Models: AGPL, SSPL, BUSL and Open Core; [2] Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance; [3] Licensing Open Model Weights, Datasets and AI Assets

### Conseils Fondés en Propriété Intellectuelle & Tech

AGPL v3 section 13 requires that users interacting with a modified version over a network be offered the corresponding source, which is why managed-service providers isolate AGPL components. BUSL converts to an open-source licence after a change date, typically three to four years, and forbids production use that competes with the licensor. [1]

**Analyse Juridico-Technique Extraite**

- **[2] Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance** — *Dual Licensing & Contributor Agreements (CLA vs. DCO)* (Global · Open Source): If a company wants to offer an open-source core under AGPLv3 while selling commercial proprietary licenses to enterprise customers, it must own copyright to all merged contributions via a Contributor License Agreement (CLA). Alternatively, projects using a Developer Certificate of Origin (DCO, git commit -s) confirm contributors have the right to submit under the project license without transferring ownership.
- **[3] Licensing Open Model Weights, Datasets and AI Assets** — *Compliance Duties in Practice* (Global · AI & Data): Using restricted weights in a commercial product can breach the licence even when the code is permissive, and some licences terminate automatically on breach. Enterprises increasingly require a bill of materials covering models, versions, hashes and licences, mirroring SBOM practice for software.

### Sources de Connaissances Exploitées
- [1] SPDX – Business Source License 1.1 — https://spdx.org/licenses/BUSL-1.1.html
- [1] SPDX – Server Side Public License 1.0 — https://spdx.org/licenses/SSPL-1.0.html
- [1] GNU Affero General Public License v3.0 — https://www.gnu.org/licenses/agpl-3.0.html
- [2] Open Source Initiative – Approved Licenses — https://opensource.org/licenses
- [2] Apache License, Version 2.0 — https://www.apache.org/licenses/LICENSE-2.0
- [2] SPDX – Software Package Data Exchange — https://spdx.dev/
- [2] CycloneDX SBOM Standard — https://cyclonedx.org/
- [3] Open Source Initiative – Open Source AI Definition — https://opensource.org/ai/open-source-ai-definition
- [3] Meta Llama – community licence — https://www.llama.com/llama-licenses/
- [3] Creative Commons – licence chooser — https://creativecommons.org/choose/

*Returned action steps:*

- Map every AGPL dependency and keep it in a separately deployable service if you do not want to publish your code.
- Do not describe source-available products as "open source" — it is a licence-compliance and marketing risk.
- Read the change date and the competing-service clause before building on BUSL code.
- Implement an automated CLA bot before accepting external PRs if you plan to re-license or dual-license in the future.
- Always ship a NOTICE and THIRD-PARTY-LICENSES.txt bundle with Docker containers, desktop apps, and mobile binaries.
- Maintain an AI bill of materials (model, version, hash, licence, dataset) per release.

### Q10 · DE — German (Deutsch)

*Retrieved:* [1] Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance

### Fundierte IP- & Tech-Orientierung

Apache 2.0 adds an explicit patent grant from contributors to users, plus a patent retaliation clause (if you sue a contributor for patent infringement over the software, your Apache patent license terminates) and requires documenting changes. MPL 2.0 is file-level copyleft: modified MPL files must remain MPL, while separate proprietary files in the same project can stay closed. AGPLv3 closes the "SaaS loophole": if users interact with modified AGPLv3 software over a network without receiving a binary, you must still offer the complete corresponding source code. [1]

### Verwendete Wissensquellen
- [1] Open Source Initiative – Approved Licenses — https://opensource.org/licenses
- [1] GNU Affero General Public License v3.0 — https://www.gnu.org/licenses/agpl-3.0.html
- [1] Apache License, Version 2.0 — https://www.apache.org/licenses/LICENSE-2.0
- [1] SPDX – Software Package Data Exchange — https://spdx.dev/
- [1] CycloneDX SBOM Standard — https://cyclonedx.org/

*Returned action steps:*

- Block AGPLv3 and GPLv3 dependencies in proprietary SaaS/on-prem CI/CD pipelines unless explicitly cleared by legal or isolated via clean network/process boundaries (note: even IPC/REST boundaries must be carefully reviewed for AGPL).
- Prefer Apache 2.0 over MIT when publishing enterprise SDKs if you want explicit patent protection and contributor patent grants.
- Generate automated SBOMs (SPDX or CycloneDX) on every release build and verify transitive dependencies (npm, PyPI, Cargo, Docker base images).

### Q10 · JA — Japanese (日本語)

*Retrieved:* [1] Open-Source Business Models: AGPL, SSPL, BUSL and Open Core; [2] Mobile App Store IP: Apple App Store and Google Play Policies; [3] Licensing Open Model Weights, Datasets and AI Assets

### ソフトウェア・技術分野の知的財産（IP）ガイダンス

オープンソースのビジネスモデルは自由度が異なります。AGPLはネットワーク利用者へのソース開示を要求し、SSPLとElastic LicenseはSaaS提供を制限し、BUSLは一定期間オープンソース化を遅らせます。オープンコアは中核を寛容なライセンスにし、企業向け機能を販売します。 [1]

**検索された法的・技術的分析**

- **[2] Mobile App Store IP: Apple App Store and Google Play Policies** — *Document Overview* (Global · Trademarks): IP clearance for mobile apps on the Apple App Store and Google Play: trademark classes, copyright in binaries, privacy and SBOM disclosures, and UDRP handle and domain disputes.
- **[3] Licensing Open Model Weights, Datasets and AI Assets** — *Document Overview* (Global · AI & Data): Model weights are not source code: licences range from Apache 2.0 to community licences with use restrictions, and the OSI definition of open-source AI is contested.

### 根拠となるナレッジソース
- [1] SPDX – Business Source License 1.1 — https://spdx.org/licenses/BUSL-1.1.html
- [1] SPDX – Server Side Public License 1.0 — https://spdx.org/licenses/SSPL-1.0.html
- [1] GNU Affero General Public License v3.0 — https://www.gnu.org/licenses/agpl-3.0.html
- [2] Apple App Store Review Guidelines — https://developer.apple.com/app-store/review/guidelines/
- [2] Google Play Developer Policy Center — https://play.google.com/about/developer-content-policy/
- [2] ICANN Uniform Domain-Name Dispute-Resolution Policy — https://www.icann.org/resources/pages/udrp-2012-02-25-en
- [3] Open Source Initiative – Open Source AI Definition — https://opensource.org/ai/open-source-ai-definition
- [3] Meta Llama – community licence — https://www.llama.com/llama-licenses/
- [3] Apache License, Version 2.0 — https://www.apache.org/licenses/LICENSE-2.0
- [3] Creative Commons – licence chooser — https://creativecommons.org/choose/

### Q10 · ZH — Chinese (中文)

*Retrieved:* [1] Open-Source Business Models: AGPL, SSPL, BUSL and Open Core; [2] Licensing Open Model Weights, Datasets and AI Assets

### 软件与科技领域知识产权（IP）检索增强指南

开源商业模式给予的自由度不同：AGPL要求向网络用户开放源码，SSPL与Elastic许可限制将软件作为服务提供，BUSL在一定期限内延迟开源权利，开放核心则保持核心宽松许可并销售企业功能。 [1]

**检索到的法律与技术分析**

- **[2] Licensing Open Model Weights, Datasets and AI Assets** — *Document Overview* (Global · AI & Data): Model weights are not source code: licences range from Apache 2.0 to community licences with use restrictions, and the OSI definition of open-source AI is contested.

### 参考知识库来源
- [1] SPDX – Business Source License 1.1 — https://spdx.org/licenses/BUSL-1.1.html
- [1] SPDX – Server Side Public License 1.0 — https://spdx.org/licenses/SSPL-1.0.html
- [1] GNU Affero General Public License v3.0 — https://www.gnu.org/licenses/agpl-3.0.html
- [2] Open Source Initiative – Open Source AI Definition — https://opensource.org/ai/open-source-ai-definition
- [2] Meta Llama – community licence — https://www.llama.com/llama-licenses/
- [2] Apache License, Version 2.0 — https://www.apache.org/licenses/LICENSE-2.0
- [2] Creative Commons – licence chooser — https://creativecommons.org/choose/

### Q10 · PT — Portuguese (Português)

*Retrieved:* [1] Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance; [2] Software Copyright in India: Registration, Assignment and Exceptions; [3] Indian Patent Prosecution, Form 27 and Compulsory Licensing

### Orientação Fundamentada em PI e Tecnologia

Licenças permissivas (MIT, BSD, Apache 2.0) permitem uso proprietário com atribuição (Apache 2.0 inclui concessão expressa de patentes). Copyleft fraco (MPL 2.0, LGPL) restringe-se aos arquivos/bibliotecas modificados. Copyleft forte (GPL) exige abertura de obras derivadas distribuídas; AGPLv3 estende a obrigação para SaaS via rede. [1]

**Análise Técnico-Jurídica Recuperada**

- **[2] Software Copyright in India: Registration, Assignment and Exceptions** — *Document Overview* (India · Copyright): Software is a literary work under Indian copyright law; registration is optional but decisive in disputes, and assignment and exceptions have specific rules.
- **[3] Indian Patent Prosecution, Form 27 and Compulsory Licensing** — *Document Overview* (India · Patents): The Indian prosecution timeline, opposition windows, the three-year Form 27 working statement, and when a compulsory licence can be sought.

### Fontes de Conhecimento Utilizadas
- [1] Open Source Initiative – Approved Licenses — https://opensource.org/licenses
- [1] GNU Affero General Public License v3.0 — https://www.gnu.org/licenses/agpl-3.0.html
- [1] Apache License, Version 2.0 — https://www.apache.org/licenses/LICENSE-2.0
- [1] SPDX – Software Package Data Exchange — https://spdx.dev/
- [1] CycloneDX SBOM Standard — https://cyclonedx.org/
- [2] The Copyright Act, 1957 (as amended) – India Code — https://www.indiacode.nic.in/bitstream/123456789/1367/1/A195714.pdf
- [2] Copyright Office of India – registration of works — https://copyright.gov.in/
- [3] IP India – Patents Rules and examination resources — https://ipindia.gov.in/resource/patents-resources-rules
- [3] IP India – FAQs on Form 27 (26 August 2024) — https://ipindia.gov.in/storage/uploads/docs-operator/94d05658-d671-43d5-aa70-180390d8ed86.pdf
- [3] The Patents Act, 1970 (as amended) – India Code — https://www.indiacode.nic.in/handle/123456789/1392

## Q11 — startup source code protection strategy

> **How can a software startup legally protect its source code, algorithms, business logic and proprietary technical documentation?**

**Retrieved documents (English question):**

- [1] *Software Protection in Latin America (Brazil, Mexico, Chile, Argentina)* — Software Protection in Latin America (Brazil, Mexico, Chile, Argentina) (Brazil/Mexico/LatAm · Copyright, score 0.52)
- [2] *Protecting APIs, Protocols and Software Interfaces* — Protecting APIs, Protocols and Software Interfaces (US/EU/UK/India · Copyright, score 0.52)
- [3] *Open-Source Business Models: AGPL, SSPL, BUSL and Open Core* — Open-Source Business Models: AGPL, SSPL, BUSL and Open Core (Global · Open Source, score 0.5)

**Source links:**

- https://www.planalto.gov.br/ccivil_03/leis/l9279.htm
- https://www.planalto.gov.br/ccivil_03/leis/l9609.htm
- https://www.gov.br/inpi/
- https://www.indautor.gob.mx/
- https://supreme.justia.com/cases/federal/us/593/18-956/
- https://eur-lex.europa.eu/eli/dir/2009/24/oj
- https://spdx.org/licenses/BUSL-1.1.html
- https://spdx.org/licenses/SSPL-1.0.html
- https://www.gnu.org/licenses/agpl-3.0.html

### Q11 · EN — English

*Retrieved:* [1] Software Protection in Latin America (Brazil, Mexico, Chile, Argentina); [2] Protecting APIs, Protocols and Software Interfaces; [3] Open-Source Business Models: AGPL, SSPL, BUSL and Open Core

### Grounded IP & Tech Guidance

Chile and Argentina protect software as a work without mandatory registration, but registration helps in litigation. - Keep source-code deposits and version hashes to prove what was registered. [1]

**Retrieved Guidance & Legal-Technical Analysis**

- **[2] Protecting APIs, Protocols and Software Interfaces** — *Protecting APIs, Protocols and Software Interfaces* (US/EU/UK/India · Copyright): Copyright protects the expressive code implementing an API, not the functional behaviour, and patents can cover novel technical methods exposed through an interface if they meet eligibility rules.
- **[3] Open-Source Business Models: AGPL, SSPL, BUSL and Open Core** — *Open-Source Business Models: AGPL, SSPL, BUSL and Open Core* (Global · Open Source): Open-core projects must also keep the boundary between open and proprietary code clean to avoid licence contamination. - Use a CLA if you plan to sell commercial licences of the same code.

### Grounded Knowledge Sources
- [1] Brazil – Industrial Property Law (Lei 9.279/96), art. 10 — https://www.planalto.gov.br/ccivil_03/leis/l9279.htm
- [1] Brazil – Software Law (Lei 9.609/98) — https://www.planalto.gov.br/ccivil_03/leis/l9609.htm
- [1] INPI Brazil – computer program registration — https://www.gov.br/inpi/
- [1] INDAUTOR Mexico – copyright registration — https://www.indautor.gob.mx/
- [2] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [2] EU Software Directive 2009/24/EC, arts. 5–6 (decompilation) — https://eur-lex.europa.eu/eli/dir/2009/24/oj
- [3] SPDX – Business Source License 1.1 — https://spdx.org/licenses/BUSL-1.1.html
- [3] SPDX – Server Side Public License 1.0 — https://spdx.org/licenses/SSPL-1.0.html
- [3] GNU Affero General Public License v3.0 — https://www.gnu.org/licenses/agpl-3.0.html

### Q11 · HI — Hindi (हिन्दी)

*Retrieved:* [1] Trade Secrets for Algorithms, Model Weights & SaaS Backends; [2] Trademarks, SaaS Naming Clearance & Domain Protection (Class 9 & 42); [3] Madrid System: International Trademark Registration

### सॉफ्टवेयर और तकनीकी बौद्धिक संपदा (IP) मार्गदर्शन

व्यापार रहस्य (Trade Secrets) सर्वर-साइड एल्गोरिदम, मॉडल वेट्स और डेटासेट को अनिश्चित काल तक सुरक्षित रख सकते हैं, बशर्ते कंपनी "उचित सुरक्षा उपाय" (RBAC, एन्क्रिप्शन, NDA, PIIA) लागू करे। हालांकि, यह स्वतंत्र रूप से किए गए आविष्कार या वैध रिवर्स इंजीनियरिंग को नहीं रोकता। [1]

**पुनर्प्राप्त कानूनी-तकनीकी विश्लेषण**

- **[2] Trademarks, SaaS Naming Clearance & Domain Protection (Class 9 & 42)** — *Document Overview* (US/EU/Global · Trademarks): Clearing and registering software/SaaS product names under Nice Classes 9 and 42, handling Madrid filings, and domain/handle disputes.
- **[3] Madrid System: International Trademark Registration** — *Document Overview* (Global · Trademarks): How the Madrid System works: filing through the office of origin, the basic mark requirement, designation of contracting parties, examination by each designated office, central attack during the five-year dependency period, and renewal.

### आधारभूत ज्ञान स्रोत
- [1] 18 U.S.C. § 1836 – Defend Trade Secrets Act — https://www.law.cornell.edu/uscode/text/18/1836
- [1] Directive (EU) 2016/943 – Trade Secrets — https://eur-lex.europa.eu/eli/dir/2016/943/oj
- [2] WIPO Nice Classification — https://www.wipo.int/classifications/nice/en/
- [2] WIPO Madrid System — https://www.wipo.int/madrid/en/
- [2] ICANN Uniform Domain-Name Dispute-Resolution Policy — https://www.icann.org/resources/pages/udrp-2012-02-25-en
- [2] USPTO – Trademark registration process — https://www.uspto.gov/trademarks/basics
- [3] WIPO – Madrid System Guide — https://www.wipo.int/edocs/pubdocs/en/wipo-pub-455-2024-en-guide-to-the-madrid-system-international-registration-of-marks-under-the-madrid-protocol.pdf
- [3] USPTO – Madrid Protocol filing — https://www.uspto.gov/ip-policy/international-protection/madrid-protocol

### Q11 · ES — Spanish (Español)

*Retrieved:* [1] Software Protection in Latin America (Brazil, Mexico, Chile, Argentina)

### Orientación Fundamentada en PI y Tecnología

En América Latina el software se protege sobre todo por derechos de autor, con registro ante INPI (Brasil) o INDAUTOR (México). Las patentes solo cubren implementaciones técnicas que superen el programa "como tal", ya que el art. 10 de la ley brasileña excluye el software en sí. [1]

### Fuentes de Conocimiento Recuperadas
- [1] Brazil – Industrial Property Law (Lei 9.279/96), art. 10 — https://www.planalto.gov.br/ccivil_03/leis/l9279.htm
- [1] Brazil – Software Law (Lei 9.609/98) — https://www.planalto.gov.br/ccivil_03/leis/l9609.htm
- [1] INPI Brazil – computer program registration — https://www.gov.br/inpi/
- [1] INDAUTOR Mexico – copyright registration — https://www.indautor.gob.mx/

### Q11 · FR — French (Français)

*Retrieved:* [1] Trade Secrets for Algorithms, Model Weights & SaaS Backends

### Conseils Fondés en Propriété Intellectuelle & Tech

Courts routinely dismiss trade secret claims when tech startups give all engineers unrestricted access to the entire monorepo or fail to label sensitive data. Under the US Defend Trade Secrets Act (DTSA) and the EU Trade Secrets Directive (2016/943), enforceable protection requires demonstrable technical and legal safeguards. [1]

### Sources de Connaissances Exploitées
- [1] 18 U.S.C. § 1836 – Defend Trade Secrets Act — https://www.law.cornell.edu/uscode/text/18/1836
- [1] Directive (EU) 2016/943 – Trade Secrets — https://eur-lex.europa.eu/eli/dir/2016/943/oj

*Returned action steps:*

- Enforce least-privilege repository & S3 bucket permissions (RBAC), MFA, and audit logs on model weights and training pipelines.
- Mark sensitive architecture docs and datasets as "CONFIDENTIAL - PROPRIETARY TRADE SECRET".
- Require signed NDAs with vendors/beta testers and PIIAs with all employees/contractors, plus device-wipe and credential revocation during offboarding.

### Q11 · DE — German (Deutsch)

*Retrieved:* [1] Trade Secrets for Algorithms, Model Weights & SaaS Backends

### Fundierte IP- & Tech-Orientierung

Courts routinely dismiss trade secret claims when tech startups give all engineers unrestricted access to the entire monorepo or fail to label sensitive data. [1]

### Verwendete Wissensquellen
- [1] 18 U.S.C. § 1836 – Defend Trade Secrets Act — https://www.law.cornell.edu/uscode/text/18/1836
- [1] Directive (EU) 2016/943 – Trade Secrets — https://eur-lex.europa.eu/eli/dir/2016/943/oj

*Returned action steps:*

- Enforce least-privilege repository & S3 bucket permissions (RBAC), MFA, and audit logs on model weights and training pipelines.
- Mark sensitive architecture docs and datasets as "CONFIDENTIAL - PROPRIETARY TRADE SECRET".
- Require signed NDAs with vendors/beta testers and PIIAs with all employees/contractors, plus device-wipe and credential revocation during offboarding.

### Q11 · JA — Japanese (日本語)

*Retrieved:* [1] Trade Secrets for Algorithms, Model Weights & SaaS Backends

### ソフトウェア・技術分野の知的財産（IP）ガイダンス

営業秘密（Trade Secret）は、秘密管理性（アクセス制御、NDA、暗号化等）と有用性・非公知性を満たす限り、サーバー側アルゴリズムや学習済みモデル重み・データセットを無期限で保護できます。ただし独立開発や適法なリバースエンジニアリングには対抗できません。 [1]

### 根拠となるナレッジソース
- [1] 18 U.S.C. § 1836 – Defend Trade Secrets Act — https://www.law.cornell.edu/uscode/text/18/1836
- [1] Directive (EU) 2016/943 – Trade Secrets — https://eur-lex.europa.eu/eli/dir/2016/943/oj

### Q11 · ZH — Chinese (中文)

**[no match]** — 当前知识库中未找到高置信度匹配结果。请尝试放宽司法管辖区筛选或上传自定义文档。

### Q11 · PT — Portuguese (Português)

*Retrieved:* [1] Software Copyright, APIs (Google v. Oracle) & AI-Generated Code

### Orientação Fundamentada em PI e Tecnologia

O código-fonte é protegido por direitos autorais. Em Google v. Oracle, a Suprema Corte dos EUA considerou uso justo a reimplementação de declarações de API. Código gerado puramente por IA não possui autoria humana e não é registrável; apenas a seleção e modificação humana substancial são protegidas. [1]

### Fontes de Conhecimento Utilizadas
- [1] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [1] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [1] U.S. Copyright Office – Circular 61, Copyright Registration of Computer Programs — https://www.copyright.gov/circs/circ61.pdf
