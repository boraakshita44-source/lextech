/**
 * Extended curated knowledge base, part 1 of 3.
 * Patent lifecycle & claims, copyright registration, employee inventions,
 * OSS diligence and license compatibility.
 */

export const KNOWLEDGE_BASE_PART_1 = [
  {
    id: 'kb-patent-pct-national-phase',
    title: 'PCT Filing, Priority Claims & 30/31-Month National Phase Entry',
    category: 'Patents',
    jurisdiction: 'Global',
    tags: ['pct', 'priority', 'national phase', 'wipo', '12 months', '30 months', 'euro-pct', 'provisional'],
    summary: 'How the 12-month priority year, PCT international phase, and 30/31-month national phase deadlines work for software filings.',
    localizedSummaries: {
      en: 'A first filing starts a 12-month priority year. A PCT application filed within that year preserves the priority date and delays national-phase translation and fees until month 30 (month 31 at the EPO and in India). Missing the priority year generally forfeits the earlier date.',
      es: 'La primera solicitud inicia un año de prioridad. Una solicitud PCT dentro de ese año conserva la fecha de prioridad y aplaza la fase nacional hasta el mes 30 (31 en la OEP e India).',
      fr: 'Le premier dépôt ouvre un délai de priorité de 12 mois. Une demande PCT dans ce délai conserve la date de priorité et reporte la phase nationale au 30e mois (31e à l’OEB et en Inde).',
      de: 'Die Erstanmeldung begründet ein Prioritätsjahr von 12 Monaten. Eine PCT-Anmeldung darin sichert die Priorität und verschiebt die nationale Phase auf Monat 30 (31 bei EPA und Indien).',
      hi: 'पहली फाइलिंग से 12 महीने का प्राथमिकता वर्ष शुरू होता है। इस अवधि में PCT आवेदन प्राथमिकता तिथि सुरक्षित रखता है और राष्ट्रीय चरण 30वें (EPO/भारत में 31वें) महीने तक टलता है।',
      ja: '最初の出願で12か月の優先期間が始まります。期間内のPCT出願で優先日を確保し、国内移行を30か月（EPO・インドは31か月）まで遅らせられます。',
      zh: '首次申请日起享有12个月优先权。期限内提交PCT申请可保留优先权日，并将国家阶段推迟至第30个月（EPO和印度为第31个月）。',
      pt: 'O primeiro depósito inicia o prazo de prioridade de 12 meses. Um pedido PCT dentro desse prazo preserva a data e adia a fase nacional para o mês 30 (31 no EPO e na Índia).',
    },
    sections: [
      {
        heading: 'Priority Year, PCT Publication & National Phase Deadlines',
        content: 'The Paris Convention priority year is 12 months from the first filing. A PCT application is published 18 months after the priority date, which makes the disclosure public even if no patent is ever granted. National-phase entry is 30 months from priority in most offices and 31 months at the EPO and in India; some offices allow late entry with surcharges. A US provisional must be converted to a non-provisional within 12 months or it lapses.',
        guidanceBullets: [
          'File the priority application before any public demo, conference talk, npm/PyPI release, or open-source push.',
          'Budget national-phase translation and agent fees around month 28 so a missed deadline does not forfeit markets.',
          'Keep the provisional fully enabling; added matter cannot claim the original priority date.',
        ],
      },
      {
        heading: 'Euro-PCT and Validation Strategy',
        content: 'A Euro-PCT application enters the EPO regional phase at 31 months, where examination follows the problem-and-solution approach. After grant, a European patent must be validated in each chosen member state, while the Unitary Patent covers participating states in one registration with a single renewal fee.',
        guidanceBullets: [
          'Choose validation states by revenue and manufacturing footprint, not by filing count.',
          'Use the nine-month EPO opposition window to clear blocking patents in your product area.',
        ],
      },
    ],
  },
  {
    id: 'kb-patent-claims-drafting',
    title: 'Software Claim Drafting: § 112 Support, Definiteness & Means-Plus-Function',
    category: 'Patents',
    jurisdiction: 'US/EU/Global',
    tags: ['claims', '35 usc 112', 'enablement', 'written description', 'definiteness', 'means plus function', 'article 84 epc', 'claim scope'],
    summary: 'Drafting claims that survive § 112 and Art. 84 EPC challenges while keeping commercially useful scope.',
    localizedSummaries: {
      en: 'A claim is only as strong as its disclosure. In the US, 35 U.S.C. § 112 requires enablement, written description and definiteness; § 112(f) means-plus-function claims are limited to the structures disclosed in the specification and equivalents. At the EPO, Art. 83 EPC requires sufficiency and Art. 84 EPC requires clarity.',
      es: 'Una reivindicación vale lo que vale su divulgación. En EE. UU., el 35 U.S.C. § 112 exige habilitación, descripción escrita y claridad; las reivindicaciones medio-más-función se limitan a las estructuras divulgadas. En la OEP, los arts. 83 y 84 del CPE exigen suficiencia y claridad.',
      fr: 'Une revendication ne vaut que par sa divulgation. Aux États-Unis, le 35 U.S.C. § 112 exige exposé suffisant, description écrite et clarté ; les revendications « moyen plus fonction » sont limitées aux structures divulguées. À l’OEB, les art. 83 et 84 CBE exigent suffisance et clarté.',
      de: 'Ein Anspruch ist nur so stark wie seine Offenbarung. In den USA verlangt 35 U.S.C. § 112 Ausführbarkeit, schriftliche Beschreibung und Bestimmtheit; Mittel-plus-Funktion-Ansprüche sind auf offenbarte Strukturen beschränkt. Beim EPA fordern Art. 83 und 84 EPÜ Ausführbarkeit und Klarheit.',
      hi: 'दावे की ताकत उसके विवरण पर निर्भर है। अमेरिका में 35 U.S.C. § 112 सक्षमता, लिखित विवरण और स्पष्टता मांगता है; मीन्स-प्लस-फ़ंक्शन दावे केवल वर्णित संरचनाओं तक सीमित होते हैं। EPO में Art. 83/84 EPC पर्याप्तता और स्पष्टता चाहते हैं।',
      ja: 'クレームの強さは明細書の開示に依存します。米国35 U.S.C. §112は実施可能要件・記載要件・明確性を要求し、ミーンズプラスファンクション形式は開示構造に限定されます。EPOではArt.83/84 EPCが実施可能要件と明確性を要求します。',
      zh: '权利要求的力量取决于说明书公开。美国35 U.S.C. §112要求可实施性、书面描述与明确性；“手段加功能”权利要求限于公开的结构。欧洲专利公约Art.83/84要求充分公开与清楚。',
      pt: 'Uma reivindicação vale o que vale sua divulgação. Nos EUA, o 35 U.S.C. § 112 exige suficiência, descrição escrita e clareza; reivindicações meio-mais-função ficam limitadas às estruturas divulgadas. No EPO, os Arts. 83 e 84 da EPC exigem suficiência e clareza.',
    },
    sections: [
      {
        heading: 'Independent, Dependent and Functional Claim Layers',
        content: 'A useful software portfolio layers claims: a broad independent method claim, a system claim reciting processor and memory interaction, and dependent claims adding specific technical limitations such as quantization depth, cache policy or retry budget. Purely functional language without a disclosed algorithm invites § 112(f) treatment in the US and clarity objections at the EPO.',
        guidanceBullets: [
          'For each functional limitation, disclose at least one algorithm, data structure and hardware context.',
          'Add fallback dependent claims before prosecution, not after a rejection.',
          'Avoid relative terms such as optimized, fast or secure without a measurable definition.',
        ],
      },
      {
        heading: 'Prosecution History Estoppel and Claim Amendments',
        content: 'Arguments and amendments during prosecution can limit infringement scope under prosecution history estoppel. A claim narrowed to escape prior art cannot later be read broadly against an accused product, so record why each amendment was made.',
        guidanceBullets: [
          'Never amend a claim without recording the technical reason in the file history.',
          'Before narrowing, add a narrower dependent claim so the broader concept survives in another jurisdiction.',
        ],
      },
    ],
  },
  {
    id: 'kb-copyright-registration-us',
    title: 'US Software Copyright Registration, Statutory Damages & Deposit Rules',
    category: 'Copyright & AI',
    jurisdiction: 'US',
    tags: ['copyright registration', 'statutory damages', 'deposit', 'source code', '17 usc 411', '17 usc 412', 'infringement suit'],
    summary: 'Why registering source code early changes the remedies available for infringement in the United States.',
    localizedSummaries: {
      en: 'US copyright exists on fixation, but 17 U.S.C. § 411 requires registration before suing over a US work, and § 412 limits statutory damages and attorney\'s fees to works registered before infringement or within three months of first publication. Registration is a litigation-strategy decision, not paperwork.',
      es: 'El derecho de autor existe desde la fijación, pero el 17 U.S.C. § 411 exige registro antes de demandar por una obra estadounidense, y el § 412 limita los daños estatutarios y honorarios a obras registradas antes de la infracción o en los tres meses posteriores a la publicación.',
      fr: 'Le droit d’auteur naît dès la fixation, mais le 17 U.S.C. § 411 impose un enregistrement avant d\'agir pour une œuvre américaine, et le § 412 limite dommages statutaires et honoraires aux œuvres enregistrées avant la contrefaçon ou dans les trois mois de la publication.',
      de: 'Urheberrecht entsteht mit der Fixierung, aber 17 U.S.C. § 411 verlangt eine Registrierung vor der Klage wegen eines US-Werks, und § 412 begrenzt gesetzlichen Schadensersatz und Anwaltskosten auf Werke, die vor der Verletzung oder binnen drei Monaten nach Veröffentlichung registriert wurden.',
      hi: 'अमेरिका में कॉपीराइट निर्माण से उत्पन्न होता है, पर 17 U.S.C. § 411 मुकदमे से पहले पंजीकरण आवश्यक करता है, और § 412 वैधानिक हर्जाने व वकील शुल्क को उल्लंघन से पहले या प्रकाशन के तीन माह में पंजीकृत कार्यों तक सीमित करता है।',
      ja: '米国では著作権は固定時に発生しますが、17 U.S.C. §411により米国作品の侵害訴訟には登録が必要で、§412により法定損害賠償と弁護士費用は侵害前または初回公表後3か月以内の登録に限定されます。',
      zh: '美国版权自固定时产生，但17 U.S.C. §411要求美国作品起诉前须登记，§412将法定赔偿与律师费限于侵权前或首次发表后三个月内登记的作品。',
      pt: 'Nos EUA o direito autoral surge com a fixação, mas o 17 U.S.C. § 411 exige registro antes de processar por obra americana, e o § 412 limita danos estatutários e honorários a obras registradas antes da violação ou em três meses da publicação.',
    },
    sections: [
      {
        heading: 'Deposit Copies and Source-Code Redaction',
        content: 'Registration requires a deposit copy. For software, the Copyright Office allows the first and last 25 pages of source code, with portions redacted where the code contains trade secrets. The registration covers the deposited authorship, so keep an archival copy of exactly what was deposited.',
        guidanceBullets: [
          'Register each major version separately; a registration covers the deposited version, not future rewrites.',
          'Redact secrets consistently; inconsistent redaction can raise questions about the claimed authorship.',
          'Record employee and contractor assignments before registering so the chain of title is clean.',
        ],
      },
      {
        heading: 'Remedies and Platform Takedowns',
        content: 'Timely registration enables statutory damages, up to $150,000 per work for willful infringement, and attorney\'s fees instead of proving actual damages. Registration details also make DMCA notices and platform takedowns credible because the claimant must identify the protected work.',
        guidanceBullets: [
          'Register before launching a paid product to preserve full remedies.',
          'Keep registration certificates with infringement evidence for demand letters and takedowns.',
        ],
      },
    ],
  },
  {
    id: 'kb-employee-invention-ownership',
    title: 'Employee & Contractor Invention Ownership Across US, UK, Germany, Japan and India',
    category: 'Tech Contracts',
    jurisdiction: 'Global',
    tags: ['employee invention', 'works made for hire', 'invention assignment', 'arbeg', 'article 35', 'uk patents act', 'moonlighting'],
    summary: 'Who owns code and inventions created by employees and contractors in major jurisdictions, and what to fix in contracts.',
    localizedSummaries: {
      en: 'Ownership of employee inventions is territorial. US law relies on works made for hire and written assignments; UK Patents Act 1977 s.39 gives employers certain employee inventions with statutory compensation; Germany\'s ArbEG requires notification and fair remuneration; Japan\'s Patent Act Art. 35 requires reasonable compensation; India relies mainly on contract terms, so express assignment clauses are essential.',
      es: 'La titularidad de invenciones laborales es territorial. EE. UU. se basa en obras por encargo y cesiones escritas; el Reino Unido aplica la s.39 de la Patents Act 1977 con compensación legal; Alemania exige notificación y remuneración justa (ArbEG); Japón exige compensación razonable (Art. 35); la India depende del contrato, por lo que la cesión expresa es esencial.',
      fr: 'La propriété des inventions salariales est territoriale. Aux États-Unis, œuvre de commande et cession écrite ; au Royaume-Uni, s.39 du Patents Act 1977 avec compensation légale ; en Allemagne, l\'ArbEG impose notification et rémunération équitable ; au Japon, l\'art. 35 impose une compensation raisonnable ; en Inde, le contrat prime.',
      de: 'Die Inhaberschaft an Arbeitnehmererfindungen ist territorial. In den USA gelten Work-made-for-hire und schriftliche Abtretungen; in UK greift s.39 Patents Act 1977 mit gesetzlicher Vergütung; das deutsche ArbEG verlangt Meldung und angemessene Vergütung; Japan (Art. 35) verlangt angemessene Vergütung; in Indien entscheidet der Vertrag.',
      hi: 'कर्मचारी आविष्कारों का स्वामित्व देश-विशेष है। अमेरिका में कार्य-के-लिए-निर्मित व लिखित असाइनमेंट; ब्रिटेन में Patents Act 1977 की धारा 39; जर्मनी में ArbEG (अधिसूचना व उचित पारिश्रमिक); जापान में Art. 35; भारत में मुख्यतः अनुबंध की शर्तें।',
      ja: '従業員発明の帰属は属地主義です。米国は職務著作と書面譲渡、英国はPatents Act 1977 s.39（法定補償）、ドイツはArbEG（届出・相当報酬）、日本は特許法35条（相当の対価）、インドは契約条項が中心です。',
      zh: '职务发明归属具有地域性。美国依“雇佣作品”与书面转让；英国依1977年专利法第39条并含法定补偿；德国ArbEG要求申报与合理报酬；日本专利法第35条要求相当对价；印度主要依合同。',
      pt: 'A titularidade de invenções de empregados é territorial. Nos EUA valem obra por encomenda e cessão escrita; no Reino Unido a s.39 do Patents Act 1977 com compensação legal; na Alemanha o ArbEG exige comunicação e remuneração justa; no Japão o Art. 35 exige compensação razoável; na Índia o contrato prevalece.',
    },
    sections: [
      {
        heading: 'What a Present-Tense Assignment Must Contain',
        content: 'Use language that assigns rights presently, such as "hereby assigns all right, title and interest", covering present and future works, with moral-rights waivers where permitted and further-assurances clauses. An agreement to assign in the future can fail if the contractor later transfers rights to a third party.',
        guidanceBullets: [
          'Include IP assignment in the statement of work, not only in a separate NDA.',
          'Get assignments from every contributor, including design agencies and offshore vendors.',
          'Verify that founders did not develop the MVP on a prior employer\'s time or equipment.',
        ],
      },
      {
        heading: 'Statutory Compensation Cannot Be Contracted Away',
        content: 'In Germany and Japan, statutory employee-invention compensation applies regardless of a broad assignment clause. Budget for notification, reporting and remuneration procedures; ignoring them can make the assignment unenforceable or trigger additional payments.',
        guidanceBullets: [
          'Germany: report the invention, offer release or claim it under ArbEG, and pay reasonable compensation.',
          'Japan: establish a documented compensation policy before filing employee inventions.',
        ],
      },
      {
        heading: 'Employee Developing Outside Assigned Duties',
        content: 'An employee who develops a new technology using company resources but outside assigned duties raises ownership questions that depend on the employment contract, local statute and whether the invention relates to the employer\'s business. In the US, UK, Germany, Japan and India, express assignment clauses, moonlighting policies and resource-use rules determine whether the employer or employee owns the invention. Personal equipment and personal time can support employee ownership, but company resources and related business areas often favour the employer.',
        guidanceBullets: [
          'Review the employment agreement, scope of duties and IP assignment clause.',
          'Check local statutory rules on employee inventions and compensation.',
          'Document who provided resources, time and direction for the invention.',
        ],
      },
    ],
  },
  {
    id: 'kb-oss-audit-ma',
    title: 'Open-Source Audits for M&A, Fundraising & Enterprise Sales',
    category: 'Open Source',
    jurisdiction: 'Global',
    tags: ['oss audit', 'due diligence', 'license scanning', 'sbom', 'indemnity', 'openchain', 'transitive dependencies',
      'A developer uses code from an online repository without checking its licence. What risks arise?',
      'What happens if I violate an open-source licence?'],
    summary: 'Running a defensible open-source compliance program and audit before diligence, funding or enterprise procurement.',
    localizedSummaries: {
      en: 'An OSS audit inventories every direct and transitive dependency, maps each license and its obligations, and flags copyleft code in distributed or networked products. A defensible program combines automated scanning, an SBOM per release, written policy and documented approvals, consistent with OpenChain ISO/IEC 5230.',
      es: 'Una auditoría OSS inventaría todas las dependencias directas y transitivas, mapea licencias y obligaciones, y marca copyleft en productos distribuidos o en red. Un programa defendible combina escaneo automatizado, SBOM por versión, política escrita y aprobaciones documentadas (OpenChain ISO/IEC 5230).',
      fr: 'Un audit open source recense toutes les dépendances directes et transitives, cartographie licences et obligations, et signale le copyleft dans les produits distribués ou en réseau. Un programme defendable combine scan automatisé, SBOM par version, politique écrite et validations documentées (OpenChain ISO/IEC 5230).',
      de: 'Ein OSS-Audit erfasst alle direkten und transitiven Abhängigkeiten, ordnet Lizenzen und Pflichten zu und markiert Copyleft-Code in vertriebenen oder vernetzten Produkten. Belastbar wird es durch automatisches Scanning, SBOM pro Release, schriftliche Policy und dokumentierte Freigaben (OpenChain ISO/IEC 5230).',
      hi: 'OSS ऑडिट में सभी प्रत्यक्ष व अप्रत्यक्ष निर्भरताओं की सूची, लाइसेंस/दायित्वों का मानचित्रण और वितरित/नेटवर्क उत्पादों में कॉपीलेफ्ट की पहचान शामिल है। विश्वसनीय कार्यक्रम = स्वचालित स्कैनिंग + प्रति-रिलीज़ SBOM + लिखित नीति + दर्ज अनुमोदन।',
      ja: 'OSS監査では直接・間接依存を棚卸しし、各ライセンスと義務を対応付け、配布物やネットワーク製品のコピーレフトを特定します。自動スキャン、リリース毎のSBOM、文書化されたポリシーと承認がOpenChain ISO/IEC 5230に沿う形で必要です。',
      zh: '开源审计需清点全部直接与传递依赖，映射许可证及义务，并标记分发产品或网络服务中的传染性代码。可辩护的体系包括自动扫描、每次发布的SBOM、书面政策与审批记录（OpenChain ISO/IEC 5230）。',
      pt: 'Uma auditoria de OSS inventaria todas as dependências diretas e transitivas, mapeia licenças e obrigações e sinaliza copyleft em produtos distribuídos ou em rede. Um programa defensável combina varredura automatizada, SBOM por release, política escrita e aprovações documentadas (OpenChain ISO/IEC 5230).',
    },
    sections: [
      {
        heading: 'Scoping the Audit: Code, Containers and Models',
        content: 'Modern software ships more than source files: Docker base images, vendored snippets, generated code, model weights and front-end bundles all carry licenses. Audit container layers and build artifacts, not only package manifests, because a scan of package.json routinely misses OS packages and vendored minified JavaScript.',
        guidanceBullets: [
          'Scan source, lockfiles, container images and CI artifacts on every release.',
          'Record license, version and usage context for each component in the SBOM (SPDX or CycloneDX).',
          'Treat AI model weights and datasets as third-party assets with their own licenses and use restrictions.',
        ],
      },
      {
        heading: 'Representations, Indemnities and Remediation',
        content: 'In diligence, buyers ask for representations that no GPL or AGPL code is embedded in proprietary products and that all obligations are satisfied. If a copyleft component is found, remediation options include replacing it, isolating it behind a reviewed process boundary, or publishing the required source. Vendor open-source indemnities are narrow and rarely cover copyleft contamination.',
        guidanceBullets: [
          'Keep a written remediation log with owner, deadline and verification for each flagged component.',
          'Do not rely on a vendor\'s general IP indemnity to cover open-source license breaches.',
        ],
      },
    ],
  },
  {
    id: 'kb-license-compatibility',
    title: 'Open-Source License Compatibility: GPL, Apache, MPL and AGPL Combinations',
    category: 'Open Source',
    jurisdiction: 'Global',
    tags: ['license compatibility', 'gplv2', 'gplv3', 'apache 2.0', 'mpl 2.0', 'mit', 'lgpl', 'combined work', 'derivative work',
      'A developer uses code from an online repository without checking its licence. What risks arise?',
      'Do I need to disclose source code when using an open-source dependency?'],
    summary: 'Which permissive and copyleft licenses can be combined, and where compatibility actually breaks.',
    localizedSummaries: {
      en: 'Compatibility depends on the direction of the obligation. MIT, BSD and Apache-2.0 code can generally be combined into a GPLv3 project, but Apache-2.0 is incompatible with GPLv2 (without the "or later" clause) because of its patent and indemnity terms. MPL 2.0 is file-level and permits larger works under other licenses; AGPLv3 adds a network-use source obligation that survives SaaS deployment.',
      es: 'La compatibilidad depende de la dirección de la obligación. Código MIT, BSD y Apache-2.0 puede combinarse en un proyecto GPLv3, pero Apache-2.0 es incompatible con GPLv2 (sin cláusula "o posterior") por sus términos de patentes. MPL 2.0 es a nivel de archivo; AGPLv3 añade la obligación de fuente por uso en red.',
      fr: 'La compatibilité dépend du sens de l\'obligation. Le code MIT, BSD et Apache-2.0 peut généralement être intégré à un projet GPLv3, mais Apache-2.0 est incompatible avec GPLv2 (sans clause "ou ultérieure") en raison de ses clauses brevets. MPL 2.0 agit au niveau du fichier ; AGPLv3 ajoute une obligation de source en usage réseau.',
      de: 'Kompatibilität hängt von der Richtung der Pflicht ab. MIT-, BSD- und Apache-2.0-Code lässt sich meist in GPLv3-Projekte integrieren, Apache-2.0 ist wegen Patent- und Freistellungsklauseln aber mit GPLv2 (ohne "or later") unvereinbar. MPL 2.0 wirkt dateibezogen; AGPLv3 verlangt Quellcode auch bei Netzwerknutzung.',
      hi: 'अनुकूलता दायित्व की दिशा पर निर्भर है। MIT, BSD और Apache-2.0 कोड सामान्यतः GPLv3 में जोड़ा जा सकता है, पर Apache-2.0 पेटेंट/ indemnity प्रावधानों के कारण GPLv2 (बिना "or later") के साथ असंगत है। MPL 2.0 फ़ाइल-स्तरीय है; AGPLv3 नेटवर्क उपयोग पर स्रोत दायित्व जोड़ता है।',
      ja: '互換性は義務の方向で決まります。MIT/BSD/Apache-2.0は概ねGPLv3プロジェクトに組み込めますが、Apache-2.0は特許・補償条項のためGPLv2（「or later」なし）とは非互換です。MPL 2.0はファイル単位、AGPLv3はネットワーク利用でもソース提供義務を課します。',
      zh: '兼容性取决于义务方向。MIT、BSD与Apache-2.0通常可并入GPLv3项目，但Apache-2.0因专利与赔偿条款与GPLv2（无“或更高版本”）不兼容。MPL 2.0为文件级；AGPLv3对网络使用也附加源码义务。',
      pt: 'A compatibilidade depende da direção da obrigação. Código MIT, BSD e Apache-2.0 geralmente pode ser combinado em projeto GPLv3, mas Apache-2.0 é incompatível com GPLv2 (sem cláusula "ou posterior") por causa de patentes e indenização. MPL 2.0 é por arquivo; AGPLv3 impõe dever de fonte no uso em rede.',
    },
    sections: [
      {
        heading: 'The Common Compatibility Matrix',
        content: 'MIT and BSD can be relicensed into GPLv2 or GPLv3 projects. Apache-2.0 is compatible with GPLv3 but not GPLv2. MPL 2.0 files may be combined into a GPL project under MPL\'s secondary-license provision. LGPL permits proprietary applications that dynamically link, provided users can replace the library and modifications to the library itself are shared. AGPLv3 code combined with your code makes the combined work subject to AGPL when users interact with it over a network.',
        guidanceBullets: [
          'Never mix Apache-2.0 and GPLv2-only code in the same distributed binary.',
          'For LGPL, ship the library as a replaceable shared object and document the relinking path.',
          'Treat AGPL as GPL for SaaS: isolate or avoid it in closed-source services.',
        ],
      },
      {
        heading: 'Derivative Works vs. Aggregation',
        content: 'Mere aggregation, where separate programs are distributed on the same medium and communicate at arm\'s length, does not create a derivative work. Linking, static or dynamic, importing modules into one process, and sharing complex internal data structures usually do. Whether an API or IPC boundary is enough is fact-specific and should be reviewed before shipping.',
        guidanceBullets: [
          'Prefer process or network boundaries with no shared internal structures when combining copyleft and proprietary code.',
          'Document the technical boundary and the legal reasoning, not just the conclusion.',
        ],
      },
    ],
  },
  {
    id: 'kb-mobile-software-patent-examples',
    title: 'Mobile App Patent Examples: Claim Patterns That Pass or Fail',
    category: 'Patents',
    jurisdiction: 'US/EU/India',
    tags: ['mobile app', 'ios', 'android', 'app claims', 'battery optimisation', 'gps power saving', 'on-device ai', 'touch gesture', 'hardware acceleration'],
    summary: 'Concrete patentable and non-patentable mobile software claim patterns under the Alice two-step test, with 8-language localized summaries and jurisdiction-specific guidance (US/EU/India).',
    localizedSummaries: {
      en: 'Mobile software is patent-eligible when claims are directed to a specific technological improvement (e.g., battery optimisation, GPS-driven power saving, on-device neural-network quantization, touch-interface gesture innovation, custom hardware-accelerated encryption) rather than an abstract business idea implemented on a generic computer. Claims like "displaying news in a new format" or "generic AI recommendations in an app" are typically rejected under Alice/Mayo.',
      es: 'El software móvil es patentable cuando las reivindicaciones están dirigidas a una mejora tecnológica específica (p. ej., optimización de batería, ahorro de energía impulsado por GPS, cuantización de red neuronal on-device, innovación de gestos de interfaz de toque, cifrado acelerado por hardware personalizado) en lugar de una idea de negocio abstracta implementada en una computadora genérica. Las reivindicaciones como "mostrar las noticias en un nuevo formato" o "recomendaciones de IA genéricas en una app" suelen rechazarse bajo Alice/Mayo.',
      fr: 'Le logiciel mobile est brevetable lorsqu\'il revendique une amélioration technologique spécifique (ex.: optimisation de la batterie, économie d\'énergie entraînée par GPS, quantification du réseau de neurones on-device, innovation de geste d\'interface tactile, chiffrement accéléré par matériel personnalisé) plutôt qu\'une idée abstraite de mise en œuvre commerciale sur un ordinateur générique. Les revendications comme "afficher les actualités sous un nouveau format" ou "recommandations d\'IA génériques dans une application" sont généralement rejetées au titre d\'Alice/Mayo.',
      de: 'Mobile Software ist patentierbar, wenn die Ansprüche eine konkrete technische Verbesserung (z. B. Akku-Optimierung, durch GPS gesteuerte Energiesparung, on-device-Neural-Netz-Quantisierung, Touchscreen-Gesture-Innovation, benutzerdefinierteHardware-Beschleunigung) statt einer abstrakten Geschäftsidee auf Standardhardware darstellen. Ansprüche wie "Nachrichten in neuem Format anzeigen" oder "generelle KI-Empfehlungen in einer App" werden typischerweise nach Alice/Mayo abgelehnt.',
      hi: 'मोबाइल सॉफ्टवेयर पेटेंट योग्य है जब दावे विशिष्ट तकनीकी सुधार (जैसे बैटरी ऑप्टिमाइजेशन, GPS-चालित ऊर्जा बचत, ऑन-डिवाइस तंत्रिका-जाल quantización, टच-इंटरफ़ेस gesto नवाचार, कस्टम हार्डवेयर-त्वरित एन्क्रिप्शन) की ओर इंगित करते हैं न कि एक अमूर्त व्यावसायिक विचार को एक सामान्य कंप्यूटर पर लागू करना। "नए प्रारूप में समाचार दिखाना" या "एप्लिकेशन में जनरल AI सिफ़ारिशें" आमतौर पर Alice/Mayo के तहत拒绝 कर दिया जाता है।',
      ja: 'モバイルソフトウェアは、汎用コンピュータ上で実行される抽象的なビジネスアイデアではなく、バッテリー最適化、GPS駆動の省エネ、オンデバイスニューラルネットワーク量子化、タッチインターフェースジェスチャーイノベーション、カスタムハードウェア加速暗号などの具体的な技術的改善をクレームする場合、特許が付与されます。"ニュースを新しい形式で表示する"や"アプリ内の汎用AI推奨"は通常、Alice/Mayoの下で拒絶されます。',
      zh: '当移动软件的权利要求聚焦于具体的技术改进（例如电池优化、GPS驱动的节能、设备端神经网络量化、触口界面手势创新、自定义硬件加密），而非在通用计算机上实现的抽象商业思维。"以新格式显示新闻"或"应用中的通用AI推荐"通常在Alice/Mayo下被拒绝。',
      pt: 'O software móvel é patentável quando as reivindicações são direcionadas a uma melhoria tecnológica específica (ex.: otimização de bateria, economia de energia impulsionada por GPS, quantização de rede neural on-device, inovação de gesto de interface touch, criptografia acelerada por hardware personalizado) e não uma ideia abstrata de implementação comercial em um computador genérico. Reivindicações como "exibir notícias em um novo formato" ou "recomendações de IA genéricas em um aplicativo" geralmente são rejeitadas sob Alice/Mayo.',
    },
    sections: [
      {
        heading: 'Patentable ✅ — Mobile Claims That Pass Alice',
        content: 'These claim types are consistently found patent-eligible because they improve how the computer/mobile device itself operates:\n\n1. **Battery-life optimization**: "Method of reducing mobile device power consumption by 30% through adaptive frame-rate control and sensor-driven dynamic voltage scaling, wherein the processor adjusts clock frequency based on accelerometer and gyroscope data to match UI render load."\n\n2. **GPS-driven power saving**: "System for reducing smartphone battery drain during location-based tasks by dynamically deactivating GPS radio when predicted position is derived from cached cell-tower triangulation and motion sensor dead-reckoning."\n\n3. **On-device neural-network quantization**: "Method of reducing GPU memory usage by 40% during mobile AI inference by deploying ternary-weight neural networks with layer-wise pruning, wherein the processor executes quantized matrix operations without floating-point computation."\n\n4. **Touch-interface gesture innovation**: "System for improving touch-event responsiveness by 50ms through predictive gesture anticipation using Gaussian-process motion modeling, wherein the processor forecasts the user\'s next interaction based on prior touch dynamics and screen-context state."\n\n5. **Custom hardware-accelerated encryption**: "Apparatus for accelerating AES-256 encryption on mobile SoC by implementing custom pipeline stages in the GPU programmable shader units, wherein the processor offloads cipher operations from the CPU and achieves 3× throughput improvement."',
        guidanceBullets: [
          'Always specify a measurable improvement (percentage, latency, throughput, energy)',
          'Anchor claims to concrete hardware components (accelerometer, GPU, radio, sensors)',
          'Show the technical problem, the technical solution, and the quantified improvement',
        ],
      },
      {
        heading: 'Non-Patentable ❌ — Mobile Claims That Fail Alice',
        content: 'These claim types are consistently rejected because they are deemed abstract ideas implemented on generic hardware:\n\n1. **"Displaying news in a new format"**: Receiving RSS/Atom feeds, categorizing articles by topic, and presenting a customized dashboard — no technical improvement to the computer itself.\n\n2. **"Generic AI recommendations in an app"**: "Method of recommending products to users by analyzing their in-app behavior with a neural network and displaying the top-k results" — purely user-facing, no technical effect.\n\n3. **"Save and share photos"**: Method comprising: capturing a photo, applying a filter, and sharing to a social-network API — no novel technical contribution.\n\n4. **"Using SSL to secure data in transit"**: Encrypting user data with TLS before transmission — well-understood, routine, conventional.\n\n5. **"App with a chatbot"**: Method comprising: receiving user text, processing with a generic LLM, and returning a response — no technical improvement to the chatbot or device.',
        guidanceBullets: [
          'Never claim only the user-facing result without technical architecture details',
          'Always include hardware/system interaction claims alongside method claims',
          'Avoid purely functional language without disclosed algorithms or data structures',
        ],
      },
      {
        heading: 'Alice Two-Step Mapping Table',
        content: '| Claim Type | Step 1 (Abstract) | Step 2A (Practical App.) | Step 2B (Inventive Concept) |\n|---|---|---|---|\n| Battery optimisation | Mathematical idea / method of organizing human activity | Integrates into practical app: improves device energy usage | Yes — technical effect on device itself |\n| GPS power saving | Mathematical idea | Integrates into practical app: controls GPS radio hardware | Yes — technical effect on hardware |\n| AI quantisation | Mathematical idea | Integrates into practical app: optimizes on-device computation | Yes — improves machine internals |\n| Touch gesture | Mathematical idea / mental process | Integrates into practical app: improves touch-screen responsiveness | Yes — technical effect on HMI |\n| Custom encryption | Mathematical idea | Integrates into practical app: custom hardware pipeline | Yes — improves computer internals |\n| News display format | Abstract idea (presentation of information) | Stops at abstract — no technical improvement | No — mere automation on generic computer |\n| AI recommendations | Abstract idea | Stops at abstract — user-facing result only | No — conventional computation |\n| Save/share photos | Abstract idea | Stops at abstract — conventional steps | No — well-understood routine |\n| SSL for data in transit | Abstract idea | Stops at abstract — well-understood convention | No — routine implementation |\n| Chatbot in app | Abstract idea | Stops at abstract — generic LLM use | No — conventional AI processing |',
        guidanceBullets: [
          'Map any mobile-software claim to this table to quickly assess eligibility',
          'If Step 1 = abstract AND Step 2A stops = fails at prong 2; if Step 2A passes, check Step 2B for inventive concept',
        ],
      },
    ],
  },
];
