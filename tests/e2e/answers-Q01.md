# Q01 — platform copyright strikes / appeal

**Question (EN):** My YouTube channel has been terminated after receiving three copyright strikes. How can I appeal the termination and recover my channel?

## EN — English

- Question submitted: My YouTube channel has been terminated after receiving three copyright strikes. How can I appeal the termination and recover my channel?
- Mode: `local-rag` · confidence: `medium` · coverage: `0.3`
- Language check: PASS (english)
- Retrieved documents:
  - [1] SaaS Contracts: SLAs, Service Credits and Source-Code Escrow — Source-Code and Data Escrow (Global · Contracts) score=0.73
  - [2] Notice-and-Takedown: DMCA, EU DSA and India IT Rules — Platform Duties and Repeat Infringers (US/EU/India · Copyright) score=0.7
  - [3] Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance — Permissive vs. Weak vs. Strong Copyleft Breakdown (Global · Open Source) score=0.69

**Answer as returned by the app:**

```markdown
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
```

**Checklist returned:**

- Require annual verification that the deposited code builds and matches production.
- List the dependencies, build scripts and third-party licences that must be included.
- Define release triggers, the release process and who may receive the deposit.
- Publish a clear IP policy, a designated agent and a repeat-infringer termination rule.
- Log every notice, decision and appeal: regulators now ask for this data.
- Do not auto-remove without review where the claim is contestable — over-removal creates its own exposure.

**Source links returned:**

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

## HI — Hindi

- Question submitted: मेरे YouTube चैनल को तीन कॉपीराइट स्ट्राइक मिलने के बाद समाप्त कर दिया गया है। मैं समाप्ति के विरुद्ध अपील कैसे कर सकता हूँ और अपना चैनल कैसे पुनः प्राप्त कर सकता हूँ?
- Mode: `local-rag` · confidence: `medium` · coverage: `0.27`
- Language check: PASS (Devanagari chars=311)
- Body identical to English: false · overlap: 0.19
- Retrieved documents:
  - [1] Copyright Fair Use, Fair Dealing and Software Reverse Engineering — Document Overview (US/UK/India/EU · Copyright) score=0.45
  - [2] Who Owns AI-Generated Code, Text and Images — Document Overview (Global · AI & Data) score=0.45
  - [3] Protecting APIs, Protocols and Software Interfaces — Document Overview (US/EU/UK/India · Copyright) score=0.4

**Answer as returned by the app:**

```markdown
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
```

**Source links returned:**

- [1] US Copyright Office – Fair Use Index — https://www.copyright.gov/fair-use/
- [1] Google LLC v. Oracle America, Inc. (2021) – Supreme Court opinion — https://www.supremecourt.gov/opinions/20pdf/18-956_d18f.pdf
- [1] UK IPO – Exceptions to copyright — https://www.gov.uk/guidance/exceptions-to-copyright
- [2] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [2] UK CDPA 1988, s.9(3) – computer-generated works — https://www.legislation.gov.uk/ukpga/1988/48/section/9
- [2] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/
- [3] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [3] EU Software Directive 2009/24/EC, arts. 5–6 (decompilation) — https://eur-lex.europa.eu/eli/dir/2009/24/oj

## ES — Spanish

- Question submitted: Mi canal de YouTube ha sido cancelado tras recibir tres advertencias por derechos de autor. ¿Cómo puedo apelar la cancelación y recuperar mi canal?
- Mode: `local-rag` · confidence: `medium` · coverage: `0.22`
- Language check: FAIL (es-markers=4 en-markers=0)
- Body identical to English: false · overlap: 0
- Retrieved documents:
  - [1] US Software Copyright Registration, Statutory Damages & Deposit Rules — Document Overview (US · Copyright & AI) score=0.64

**Answer as returned by the app:**

```markdown
### Orientación Fundamentada en PI y Tecnología

El derecho de autor existe desde la fijación, pero el 17 U.S.C. § 411 exige registro antes de demandar por una obra estadounidense, y el § 412 limita los daños estatutarios y honorarios a obras registradas antes de la infracción o en los tres meses posteriores a la publicación. [1]

### Fuentes de Conocimiento Recuperadas
- [1] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [1] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [1] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512
```

**Source links returned:**

- [1] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [1] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [1] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512

## FR — French

- Question submitted: Ma chaîne YouTube a été résiliée après avoir reçu trois avertissements pour atteinte au droit d'auteur. Comment contester cette résiliation et récupérer ma chaîne ?
- Mode: `local-rag` · confidence: `none` · coverage: `0`
- Language check: FAIL (fr-markers=1 en-markers=0)
- Body identical to English: false · overlap: 0
- Retrieved documents:
  - (none — answer reports insufficient information)

**Answer as returned by the app:**

```markdown
Aucune correspondance à haute confiance trouvée dans la base actuelle. Essayez d’élargir la juridiction ou d’importer des documents.
```

## DE — German

- Question submitted: Mein YouTube-Kanal wurde nach drei Urheberrechtsverwarnungen (Copyright Strikes) gesperrt. Wie kann ich gegen die Sperrung Widerspruch einlegen und meinen Kanal wiederherstellen?
- Mode: `local-rag` · confidence: `medium` · coverage: `0.21`
- Language check: PASS (de-markers=6 en-markers=0)
- Body identical to English: false · overlap: 0.032
- Retrieved documents:
  - [1] US Software Copyright Registration, Statutory Damages & Deposit Rules — Document Overview (US · Copyright & AI) score=0.58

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

- Question submitted: YouTubeチャンネルが著作権侵害の3回のストライクにより削除されました。削除に対する異議申立てを行い、チャンネルを復旧するにはどうすればよいですか。
- Mode: `local-rag` · confidence: `medium` · coverage: `0.13`
- Language check: PASS (Japanese chars=125)
- Body identical to English: false · overlap: 0.205
- Retrieved documents:
  - [1] US Software Copyright Registration, Statutory Damages & Deposit Rules — Document Overview (US · Copyright & AI) score=0.88
  - [2] Software Copyright, APIs (Google v. Oracle) & AI-Generated Code — Document Overview (US/Global · Copyright & AI) score=0.82
  - [3] Who Owns AI-Generated Code, Text and Images — Document Overview (Global · AI & Data) score=0.78

**Answer as returned by the app:**

```markdown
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
```

**Source links returned:**

- [1] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [1] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [1] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512
- [2] Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021) — https://supreme.justia.com/cases/federal/us/593/18-956/
- [2] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [2] U.S. Copyright Office – Circular 61, Copyright Registration of Computer Programs — https://www.copyright.gov/circs/circ61.pdf
- [3] UK CDPA 1988, s.9(3) – computer-generated works — https://www.legislation.gov.uk/ukpga/1988/48/section/9
- [3] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/

## ZH — Chinese

- Question submitted: 我的 YouTube 频道在收到三次版权警告后被终止。我该如何提出申诉并恢复我的频道？
- Mode: `local-rag` · confidence: `medium` · coverage: `0.04`
- Language check: PASS (Hanzi chars=109)
- Body identical to English: false · overlap: 0
- Retrieved documents:
  - [1] Who Owns AI-Generated Code, Text and Images — Document Overview (Global · AI & Data) score=0.37

**Answer as returned by the app:**

```markdown
### 软件与科技领域知识产权（IP）检索增强指南

美国、欧盟和英国要求人类作者身份，纯机器生成内容不受版权保护；对输出进行选择、编排或实质性编辑的人可主张权利。中国已认可有人类创作选择的AI图片可受版权保护，合同通常将输出归属约定给客户。 [1]

### 参考知识库来源
- [1] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [1] UK CDPA 1988, s.9(3) – computer-generated works — https://www.legislation.gov.uk/ukpga/1988/48/section/9
- [1] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/
```

**Source links returned:**

- [1] U.S. Copyright Office – Registration guidance for works containing AI-generated material — https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence
- [1] UK CDPA 1988, s.9(3) – computer-generated works — https://www.legislation.gov.uk/ukpga/1988/48/section/9
- [1] U.S. Copyright Office – Copyright and Artificial Intelligence — https://www.copyright.gov/ai/

## PT — Portuguese

- Question submitted: Meu canal do YouTube foi encerrado após receber três advertências de direitos autorais. Como posso recorrer do encerramento e recuperar meu canal?
- Mode: `local-rag` · confidence: `medium` · coverage: `0.25`
- Language check: FAIL (pt-markers=4 en-markers=0)
- Body identical to English: false · overlap: 0
- Retrieved documents:
  - [1] US Software Copyright Registration, Statutory Damages & Deposit Rules — Document Overview (US · Copyright & AI) score=0.7

**Answer as returned by the app:**

```markdown
### Orientação Fundamentada em PI e Tecnologia

Nos EUA o direito autoral surge com a fixação, mas o 17 U.S.C. § 411 exige registro antes de processar por obra americana, e o § 412 limita danos estatutários e honorários a obras registradas antes da violação ou em três meses da publicação. [1]

### Fontes de Conhecimento Utilizadas
- [1] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [1] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [1] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512
```

**Source links returned:**

- [1] 17 U.S.C. § 411 – Registration as prerequisite to infringement suit — https://www.law.cornell.edu/uscode/text/17/411
- [1] U.S. Copyright Office – Registration of Copyright (Circular 1) — https://www.copyright.gov/circs/circ01.pdf
- [1] 17 U.S.C. § 512 – Limitations on liability relating to material online — https://www.law.cornell.edu/uscode/text/17/512
