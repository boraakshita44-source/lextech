/**
 * Extended curated knowledge base, part 4.
 * Patentability and enforcement outside the US/EU core: China, Japan, Korea,
 * UK, Canada, Australia, Latin America, GCC, Africa, plus standards (SEP/FRAND),
 * designs/utility models, AI inventorship and prosecution logistics.
 *
 * Every document id must resolve to a primary source in ../data/sources.js.
 */

export const KNOWLEDGE_BASE_PART_4 = [
  {
    id: 'kb-software-patent-china',
    title: 'Software & AI Patentability in China (CNIPA, Patent Law Art. 25)',
    category: 'Patents',
    jurisdiction: 'China',
    tags: ['china', 'cnipa', 'article 25', 'computer program', 'technical effect', 'ai patent', 'inventive step', 'examination guidelines'],
    summary: 'How CNIPA examines software and AI claims, what counts as a technical effect, and how to draft claims that survive Article 25 exclusions.',
    localizedSummaries: {
      en: 'Chinese Patent Law Article 25 excludes rules and methods for mental activities and mathematical formulas, but computer-implemented inventions are patentable when claims solve a technical problem with a technical means and produce a technical effect, for example improved data processing, chip scheduling, network security or industrial control.',
      es: 'El artículo 25 de la Ley china excluye fórmulas matemáticas y métodos mentales, pero las invenciones implementadas por ordenador son patentables si resuelven un problema técnico con medios técnicos y producen un efecto técnico verificable (procesamiento de datos, control industrial o seguridad de red).',
      fr: 'L’article 25 de la loi chinoise exclut formules mathématiques et méthodes mentales, mais les inventions mises en œuvre par ordinateur restent brevetables si elles résolvent un problème technique par des moyens techniques avec un effet technique vérifiable (traitement de données, contrôle industriel, sécurité réseau).',
      de: 'Artikel 25 des chinesischen Patentgesetzes schließt mathematische Formeln und gedankliche Regeln aus; computerimplementierte Erfindungen sind jedoch patentierbar, wenn sie ein technisches Problem mit technischen Mitteln lösen und einen technischen Effekt erzielen (Datenverarbeitung, industrielle Steuerung, Netzwerksicherheit).',
      hi: 'चीन के पेटेंट कानून का अनुच्छेद 25 गणितीय सूत्रों व मानसिक नियमों को बाहर रखता है, लेकिन कंप्यूटर-आधारित आविष्कार तब पेटेंट योग्य हैं जब वे तकनीकी साधनों से तकनीकी समस्या हल करें और ठोस तकनीकी प्रभाव (डेटा प्रोसेसिंग, औद्योगिक नियंत्रण, नेटवर्क सुरक्षा) दें।',
      ja: '中国特許法第25条は数学的公式や精神的活動の規則を排除しますが、技術的手段により技術的課題を解決し技術的効果（データ処理、産業制御、ネットワークセキュリティ等）を生むコンピュータ実施発明は特許可能です。',
      zh: '中国专利法第25条排除智力活动规则和数学公式，但计算机实施发明若采用技术手段解决技术问题并产生技术效果（如改进数据处理、工业控制、网络安全），则具备可专利性。',
      pt: 'O artigo 25 da lei chinesa exclui fórmulas matemáticas e métodos mentais, mas invenções implementadas por computador são patenteáveis quando resolvem problema técnico com meios técnicos e produzem efeito técnico verificável (processamento de dados, controle industrial, segurança de rede).',
    },
    sections: [
      {
        heading: 'Technical Effect Requirement and Claim Format',
        content: 'CNIPA’s examination guidelines treat a claim as a technical solution when the claimed features cooperate with technical means to solve a technical problem. Claiming only "a method of doing business, implemented on a computer" is rejected, while claims defining data structures, hardware interaction, message flows or control of external devices are accepted. Computer program product claims are not allowed as such in China; applicants usually claim a method plus a corresponding "device" with processor and memory modules.',
        guidanceBullets: [
          'Describe the internal improvement (latency, throughput, energy per inference, fault tolerance), not only the commercial result.',
          'Use device claims with explicit functional modules to secure enforcement in China.',
          'Keep experimental data in the specification: CNIPA accepts comparative technical data to support inventive step.',
        ],
      },
      {
        heading: 'Strategy for Software and AI Applicants',
        content: 'China is a first-to-file system with no grace period for most disclosures, so publish only after a filing date is secured. Foreign applicants normally enter via PCT within 30 months, and the Chinese translation becomes the basis for examination. Inventive step is assessed against prior art worldwide, and a claim combining known algorithms with routine business rules is usually rejected for obviousness.',
        guidanceBullets: [
          'File before beta launches, app-store releases or conference demos; there is effectively no general grace period.',
          'Plan translation carefully — amendments cannot add matter beyond the original disclosure.',
          'Pair patent filings with software copyright registration to get fast, cheap evidence of ownership.',
        ],
      },
    ],
  },
  {
    id: 'kb-software-patent-japan',
    title: 'Software & AI Patentability in Japan (JPO Examination Guidelines)',
    category: 'Patents',
    jurisdiction: 'Japan',
    tags: ['japan', 'jpo', 'article 2', 'technical idea', 'software patent', 'ai guidelines', 'ui claims'],
    summary: 'JPO treats software as patentable when it is a creation of a technical idea using the laws of nature, with specific rules for AI and UI claims.',
    localizedSummaries: {
      en: 'Japanese Patent Act Article 2(1) requires a "creation of a technical idea utilizing the laws of nature". Software, algorithms and AI models qualify when information processing by hardware implements a purpose that can be achieved by physical means, and the specification describes how the computer cooperates with the processing.',
      es: 'El artículo 2 de la Ley japonesa exige una "creación técnica que utilice leyes naturales". El software y los modelos de IA son patentables cuando el procesamiento por hardware realiza un fin concreto y la memoria descriptiva explica cómo coopera el ordenador.',
      fr: 'L’article 2 de la loi japonaise exige une « création d’idée technique utilisant les lois de la nature ». Logiciels et modèles d’IA sont brevetables lorsque le traitement matériel réalise un but concret et que la description explique la coopération ordinateur-traitement.',
      de: 'Artikel 2 des japanischen Patentgesetzes verlangt eine „Schöpfung einer technischen Idee unter Nutzung von Naturgesetzen“. Software und KI-Modelle sind patentierbar, wenn die Hardwareverarbeitung einen konkreten Zweck erfüllt und die Beschreibung das Zusammenwirken beschreibt.',
      hi: 'जापानी पेटेंट कानून अनुच्छेद 2 के अनुसार आविष्कार "प्रकृति के नियमों का उपयोग करने वाला तकनीकी विचार" होना चाहिए। सॉफ्टवेयर व AI मॉडल तब पेटेंट योग्य हैं जब हार्डवेयर प्रोसेसिंग का कोई ठोस उद्देश्य हो और स्पेसिफिकेशन में कंप्यूटर का सहयोग समझाया गया हो।',
      ja: '日本特許法第2条は「自然法則を利用した技術的思想の創作」を要求します。ソフトウェアやAIモデルは、ハードウェアによる情報処理が具体的な目的を実現し、明細書にコンピュータとの協働が記載されていれば特許可能です。',
      zh: '日本专利法第2条要求发明是“利用自然法则的技术思想创造”。软件与AI模型在硬件信息处理实现具体目的、且说明书阐明计算机协同时具备可专利性。',
      pt: 'O artigo 2 da lei japonesa exige uma "criação de ideia técnica que utilize leis da natureza". Software e modelos de IA são patenteáveis quando o processamento por hardware realiza um fim concreto e a descrição explica a cooperação do computador.',
    },
    sections: [
      {
        heading: 'AI and Software Examination Practice',
        content: 'The JPO’s 2019/2022 AI guidelines distinguish "AI-assisted" inventions from inventions whose core is the AI. Claims must define the information processing performed by the hardware, not merely the trained model name. If the specification discloses only a generic neural network and a training dataset without architecture or processing detail, the claim is treated as a non-technical presentation of information. UI and game claims are patentable when the UI controls the processing or improves operation of the device.',
        guidanceBullets: [
          'Recite concrete processing steps performed by the processor, and the data flow between hardware elements.',
          'For AI, disclose training data characteristics, architecture and the technical significance of the output.',
          'Japanese claims can include program and computer-readable-storage-medium claims; use them for enforcement against distributors.',
        ],
      },
      {
        heading: 'Filing, Employee Inventions and Enforcement',
        content: 'Japan uses first-to-file with a limited 12-month exception for disclosure at designated academic meetings and for testing. Employee inventions belong to the employer only if the employment rules or contract provide for assignment and "reasonable remuneration" under Article 35; since the 2016 reform, remuneration must be reasonable and procedures must be followed. Damages are calculated on the infringer’s profit or a reasonable royalty, and the IP High Court hears appeals.',
        guidanceBullets: [
          'Put an invention-assignment clause and a remuneration policy in place before hiring engineers in Japan.',
          'Use the 12-month exception only for the narrow categories the law allows; do not rely on it for product launches.',
          'Consider utility model registration for fast-moving hardware-software features — it grants rights without substantive examination.',
        ],
      },
    ],
  },
  {
    id: 'kb-software-patent-korea',
    title: 'Software & AI Patentability in South Korea (KIPO)',
    category: 'Patents',
    jurisdiction: 'South Korea',
    tags: ['korea', 'kipo', 'computer program claims', 'ai patent', 'inventive step', 'employee invention'],
    summary: 'KIPO allows computer program claims and examines AI inventions on technical implementation, with strict employee-invention compensation rules.',
    localizedSummaries: {
      en: 'Korea permits claims to a computer program, a recording medium and a computer program product, making it one of the more software-friendly offices in Asia. AI inventions are examined on whether the technical configuration (model architecture, training, data processing) is concretely disclosed and produces a technical effect.',
      es: 'Corea permite reivindicaciones de programa de ordenador y producto de programa, lo que la hace una de las oficinas más favorables al software en Asia. Las invenciones de IA se examinan según si la configuración técnica y el efecto técnico están divulgados de forma concreta.',
      fr: 'La Corée autorise des revendications de programme d’ordinateur et de produit de programme, ce qui en fait l’un des offices les plus favorables au logiciel en Asie. Les inventions d’IA sont examinées sur la divulgation concrète de la configuration technique et de l’effet technique.',
      de: 'Korea erlaubt Ansprüche auf Computerprogramme und Programmprodukte und ist damit eines der softwarefreundlichsten Ämter Asiens. KI-Erfindungen werden darauf geprüft, ob technische Konfiguration und technischer Effekt konkret offenbart sind.',
      hi: 'कोरिया में कंप्यूटर प्रोग्राम और प्रोग्राम-प्रोडक्ट दोनों के दावे मान्य हैं, इसलिए सॉफ्टवेयर के लिए यह एशिया के सबसे अनुकूल दफ्तरों में से है। AI आविष्कारों में तकनीकी संरचना और तकनीकी प्रभाव का स्पष्ट वर्णन जरूरी है।',
      ja: '韓国はコンピュータプログラムおよびプログラム製品のクレームを認めており、アジアでもソフトウェアに寛容な官庁です。AI発明は技術的構成と技術的効果が具体的に開示されているかで審査されます。',
      zh: '韩国允许计算机程序及程序产品权利要求，是亚洲对软件较友好的专利局之一。AI发明需具体公开技术构成（模型架构、训练、数据处理）并产生技术效果。',
      pt: 'A Coreia permite reivindicações de programa de computador e produto de programa, sendo um dos escritórios mais favoráveis a software na Ásia. Invenções de IA são examinadas pela divulgação concreta da configuração e do efeito técnico.',
    },
    sections: [
      {
        heading: 'Claiming and Disclosure Practice',
        content: 'KIPO accepts method, apparatus, program and computer-readable-medium claims, and the program claim is useful against distributors who do not themselves perform the method. For AI, the specification should describe the model structure, the training process, the input/output data and the technical problem solved; merely naming a known model with a new dataset is treated as insufficient disclosure or as lacking inventive step.',
        guidanceBullets: [
          'Draft at least one program-product claim for software distributed as an app or SDK.',
          'Include a data-flow diagram and pseudocode in the specification to support sufficiency.',
          'Track prior art in Korean-language publications — KIPO searches domestic literature closely.',
        ],
      },
      {
        heading: 'Employee Inventions and Litigation',
        content: 'Under the Invention Promotion Act, inventions made in the employer’s business belong to the employer only where the employment contract or rules provide for succession, and the employee is entitled to reasonable compensation. Korean courts have awarded substantial compensation for blockbuster employee inventions, so a documented, formula-based compensation policy matters. Infringement actions are heard by district courts with technical experts, and the Intellectual Property High Court handles appeals.',
        guidanceBullets: [
          'Adopt a written compensation formula tied to revenue or licensing income, and apply it consistently.',
          'Consider a Korean-style "employee invention committee" to review significant inventions.',
          'Use KIPO’s accelerated examination for technologies tied to government R&D or venture certification.',
        ],
      },
    ],
  },
  {
    id: 'kb-software-patent-uk',
    title: 'Software Patentability in the UK (Patents Act 1977, s.1(2))',
    category: 'Patents',
    jurisdiction: 'UK',
    tags: ['uk', 'patents act 1977', 'excluded fields', 'aerotel', 'macrossan', 'at&t', 'cvon', 'technical contribution'],
    summary: 'UK courts apply the Aerotel/Macrossan four-step test and the AT&T/CVON signposts to decide whether software makes a technical contribution.',
    localizedSummaries: {
      en: 'UK Patents Act 1977 s.1(2) excludes programs for computers "as such", but the courts ask whether the invention makes a technical contribution to the state of the art. The AT&T/CVON signposts — the effect on the computer itself, on a technical process, or on a technical subject outside the computer — guide that assessment.',
      es: 'La sección 1(2) de la ley británica excluye los programas "como tales", pero los tribunales evalúan si hay una contribución técnica (mejor funcionamiento del ordenador, proceso técnico o efecto sobre un sistema externo) siguiendo el test Aerotel/Macrossan.',
      fr: 'La section 1(2) du Patents Act 1977 exclut les programmes « en tant que tels » ; les tribunaux recherchent une contribution technique (meilleur fonctionnement de l’ordinateur, procédé technique ou effet sur un système extérieur) via le test Aerotel/Macrossan.',
      de: 'Section 1(2) des UK Patents Act 1977 schließt Computerprogramme „als solche“ aus; entscheidend ist der technische Beitrag (besseres Funktionieren des Computers, technisches Verfahren oder Wirkung auf ein externes System) nach Aerotel/Macrossan.',
      hi: 'ब्रिटेन के Patents Act 1977 की धारा 1(2) "केवल कंप्यूटर प्रोग्राम" को बाहर रखती है, पर अदालतें देखती हैं कि आविष्कार का तकनीकी योगदान है या नहीं — जैसे कंप्यूटर का बेहतर काम करना, कोई तकनीकी प्रक्रिया, या बाहरी सिस्टम पर असर।',
      ja: '英国特許法1977年第1条(2)は「コンピュータプログラムそれ自体」を除外しますが、コンピュータ自体の改善、技術的プロセス、外部システムへの効果といった技術的貢献があるかで判断されます（Aerotel/Macrossanテスト）。',
      zh: '英国1977年专利法第1(2)条排除“计算机程序本身”，但法院按Aerotel/Macrossan四步法判断是否作出技术贡献（改进计算机运行、技术过程或对外部系统的效果）。',
      pt: 'A seção 1(2) do Patents Act 1977 exclui programas "como tais", mas os tribunais avaliam se há contribuição técnica (melhor funcionamento do computador, processo técnico ou efeito em sistema externo) pelo teste Aerotel/Macrossan.',
    },
    sections: [
      {
        heading: 'The Four-Step Test in Practice',
        content: 'Aerotel/Macrossan requires the court to construe the claim, identify the actual contribution, ask whether it falls solely within excluded matter, and check whether it is technical in nature. Later cases (AT&T, CVON, HTC v Apple) confirmed that a better program is not enough — the improvement must be to the computer’s operation or to a technical process. Claims to a faster data-compression codec, a lower-power radio scheduler or a control loop for machinery typically succeed; claims to a business method or a presentation of information on a screen typically fail.',
        guidanceBullets: [
          'Frame the contribution as a technical effect with measurable parameters, then mirror that wording in the claims.',
          'Avoid claiming the commercial method even when the implementation is technical.',
          'Check the UKIPO examination guide for computer-related inventions before drafting the response to the first office action.',
        ],
      },
      {
        heading: 'Post-Brexit Filing Considerations',
        content: 'The UK is no longer part of the EPO system: a European patent no longer designates the UK automatically after Brexit, so applicants either validate a European patent in the UK or file directly with the UKIPO. The UKIPO applies its own case law rather than EPO problem-and-solution, so a claim set that is strong at the EPO may still need UK-specific amendments. Supplementary protection certificates and post-grant amendment practice also differ.',
        guidanceBullets: [
          'Include the UK as a separate validation or national filing decision in your portfolio plan.',
          'Budget for a UK attorney review when the EPO grant is narrow on technical features.',
          'Remember the UK has a 12-month grace period only for very limited disclosures — treat novelty as absolute.',
        ],
      },
    ],
  },
  {
    id: 'kb-software-patent-canada',
    title: 'Software & AI Patentability in Canada (Patent Act s.27(8), MOPOP)',
    category: 'Patents',
    jurisdiction: 'Canada',
    tags: ['canada', 'cipo', 'mopop', 'patent act', 'technological', 'amazon one-click', 'ai patent'],
    summary: 'Canada requires a "technological" invention; CIPO and the courts focus on whether the computer solves a practical problem rather than merely calculating.',
    localizedSummaries: {
      en: 'Canadian Patent Act s.27(8) excludes mere scientific principles and abstract theorems. CIPO’s MOPOP and the Federal Court decisions (including the Amazon one-click case) require the claimed subject matter to be "technological" — a practical, physical or computer-implemented solution to a problem, not a disembodied algorithm or business scheme.',
      es: 'La sección 27(8) de la ley canadiense excluye principios científicos y teoremas abstractos. CIPO y los tribunales exigen materia "tecnológica": una solución práctica implementada en ordenador, no un algoritmo o esquema de negocio abstracto.',
      fr: 'La section 27(8) de la loi canadienne exclut principes scientifiques et théorèmes abstraits. CIPO et les tribunaux exigent un objet « technologique » : une solution pratique mise en œuvre par ordinateur, non un algorithme ou schéma commercial abstrait.',
      de: 'Section 27(8) des kanadischen Patentgesetzes schließt reine Naturgesetze und abstrakte Theoreme aus. CIPO und Gerichte verlangen „technologischen“ Gegenstand: eine praktische, computerimplementierte Lösung statt eines abstrakten Algorithmus oder Geschäftsmodells.',
      hi: 'कनाडा के Patent Act की धारा 27(8) केवल वैज्ञानिक सिद्धांतों व अमूर्त प्रमेयों को बाहर रखती है। CIPO और अदालतें "तकनीकी" विषय की मांग करती हैं — कंप्यूटर पर लागू व्यावहारिक समाधान, न कि अमूर्त एल्गोरिदम या बिजनेस स्कीम।',
      ja: 'カナダ特許法第27条(8)は科学原理や抽象的定理を除外します。CIPOと裁判所は「技術的」主題、すなわちコンピュータ上で実装された実用的解決を要求し、抽象的なアルゴリズムやビジネス手法は認めません。',
      zh: '加拿大专利法第27(8)条排除科学原理和抽象定理。CIPO与法院要求“技术性”主题：可在计算机上实施的实用解决方案，而非抽象算法或商业方案。',
      pt: 'A seção 27(8) da lei canadense exclui princípios científicos e teoremas abstratos. CIPO e tribunais exigem objeto "tecnológico": solução prática implementada por computador, não algoritmo ou esquema de negócio abstrato.',
    },
    sections: [
      {
        heading: 'Examination Practice and the "Technological" Test',
        content: 'CIPO examines computer-implemented inventions by looking at the claim as a whole, including the computer elements, and asks whether the solution is physical or technical rather than a scheme or algorithm in isolation. The Amazon one-click decision confirmed that a one-click ordering claim was not automatically excluded merely because it involved a business method, because it was implemented as a technological system with a concrete computer architecture.',
        guidanceBullets: [
          'Claim the system and the physical interaction, not only the calculation.',
          'Explain the technical problem and the physical/technical solution in the description.',
          'Respond to CIPO office actions with the claim-as-a-whole analysis instead of arguing policy.',
        ],
      },
      {
        heading: 'Filing and Enforcement Notes',
        content: 'Canada is first-to-file with a one-year grace period for disclosures by the inventor, which makes it more forgiving than Europe but still risky if a third party discloses in the meantime. There is no pre-grant opposition; validity is tested in court or by re-examination. Patent term is 20 years from filing, and Canada participates in the Patent Prosecution Highway with the USPTO, EPO, JPO and others.',
        guidanceBullets: [
          'Use the PPH to accelerate Canadian examination when a corresponding US or EPO claim set is already allowed.',
          'Do not rely on the grace period for third-party disclosures or for disclosures that trigger foreign novelty bars.',
          'Consider Inuit-specific and provincial contract rules when licensing to Canadian public bodies.',
        ],
      },
    ],
  },
  {
    id: 'kb-software-patent-australia',
    title: 'Computer-Implemented Inventions in Australia (Patents Act 1990 s.18)',
    category: 'Patents',
    jurisdiction: 'Australia',
    tags: ['australia', 'ipaustralia', 'manner of manufacture', 'aristocrat', 'rokt', 'computer implemented', 'software patent'],
    summary: 'Australia tests computer-implemented inventions against "manner of manufacture", with recent High Court guidance on generic computer implementation.',
    localizedSummaries: {
      en: 'Australian law asks whether the invention is a "manner of manufacture" — a useful product or process in the field of economic endeavour. Computer-implemented inventions are eligible when the computer plays a role in producing a technical or physical result, but a generic computer used to implement a scheme or business method is not.',
      es: 'La ley australiana exige un "modo de fabricación": un producto o proceso útil. Las invenciones implementadas por ordenador son elegibles cuando el ordenador produce un resultado técnico o físico, pero no cuando solo implementa un esquema de negocio con hardware genérico.',
      fr: 'Le droit australien exige un « mode de fabrication » : produit ou procédé utile. Les inventions mises en œuvre par ordinateur sont admissibles lorsque l’ordinateur produit un résultat technique ou physique, pas lorsqu’il exécute simplement un schéma commercial sur du matériel générique.',
      de: 'Australisches Recht verlangt eine „manner of manufacture“ – ein nützliches Erzeugnis oder Verfahren. Computerimplementierte Erfindungen sind zulässig, wenn der Computer ein technisches oder physisches Ergebnis bewirkt, nicht bei bloßer Umsetzung eines Geschäftsmodells auf Standardhardware.',
      hi: 'ऑस्ट्रेलियाई कानून में आविष्कार "manner of manufacture" होना चाहिए — उपयोगी उत्पाद या प्रक्रिया। कंप्यूटर-आधारित आविष्कार तब मान्य हैं जब कंप्यूटर तकनीकी या भौतिक परिणाम देता हो; केवल सामान्य कंप्यूटर पर बिजनेस तरीका नहीं।',
      ja: 'オーストラリア法は「製造方法（manner of manufacture）」、すなわち有用な製品・プロセスを要求します。コンピュータ実施発明は技術的・物理的結果を生む場合に認められ、汎用コンピュータ上のビジネス手法は認められません。',
      zh: '澳大利亚法律要求发明属于“制造方式”（manner of manufacture），即有用的产品或方法。计算机实施发明在产生技术或物理结果时可专利，仅在通用计算机上实现商业方法则不可。',
      pt: 'A lei australiana exige "maneira de fabricação": produto ou processo útil. Invenções implementadas por computador são elegíveis quando o computador produz resultado técnico ou físico, não quando apenas executa um esquema de negócio em hardware genérico.',
    },
    sections: [
      {
        heading: 'How IP Australia and the Courts Apply the Test',
        content: 'IP Australia’s examination practice and the Full Federal Court decisions in Aristocrat and Rokt treat a computer as a machine that can be part of a manner of manufacture when it is integral to the result. The High Court’s guidance emphasises substance over form: adding a generic computer to a scheme does not make it patentable, while an invention that improves the functioning of a computer or produces a technical effect can be. Claims are assessed as a whole, and the specification must show the technical contribution.',
        guidanceBullets: [
          'Describe how the computer is integral to achieving the result, not as a passive tool.',
          'Address the "substance" of the claim in the applicant’s first response — Australian examiners raise this early.',
          'Keep an Australian filing in the plan for software used in mining, agtech, fintech and health tech, where local enforcement is realistic.',
        ],
      },
      {
        heading: 'Filing, Grace Period and Enforcement',
        content: 'Australia offers a 12-month grace period for disclosures by the applicant or with consent, and innovation patents (a second-tier right) were abolished for new applications, so standard patents are the route. Examination must be requested within set deadlines, and the patent can be opposed after acceptance. Australia is a common-law jurisdiction with a specialist IP list in the Federal Court, and costs are moderate compared with the US.',
        guidanceBullets: [
          'Use the grace period deliberately; other jurisdictions may still bar you after a public disclosure.',
          'Request examination early if you need an enforceable right for a funding round or a competitor launch.',
          'For export-heavy products, combine an Australian filing with PCT to preserve options.',
        ],
      },
    ],
  },
  {
    id: 'kb-software-protection-latam',
    title: 'Software Protection in Latin America (Brazil, Mexico, Chile, Argentina)',
    category: 'Copyright',
    jurisdiction: 'Brazil/Mexico/LatAm',
    tags: ['brazil', 'inpi', 'lgpd', 'mexico', 'chile', 'argentina', 'software copyright', 'patent exclusion', 'latam'],
    summary: 'In Latin America software is protected mainly by copyright registration, while patent protection faces statutory exclusions and narrow technical-effect tests.',
    localizedSummaries: {
      en: 'Across Latin America software is protected primarily by copyright, with registration available through national offices such as Brazil’s INPI (programa de computador) and Mexico’s INDAUTOR. Patents are possible only for technical implementations that go beyond a program "as such", because Brazil’s IP Law art. 10 and similar provisions exclude software per se.',
      es: 'En América Latina el software se protege sobre todo por derechos de autor, con registro ante INPI (Brasil) o INDAUTOR (México). Las patentes solo cubren implementaciones técnicas que superen el programa "como tal", ya que el art. 10 de la ley brasileña excluye el software en sí.',
      fr: 'En Amérique latine, le logiciel est protégé surtout par le droit d’auteur, avec enregistrement auprès de l’INPI (Brésil) ou de l’INDAUTOR (Mexique). Les brevets ne couvrent que des mises en œuvre techniques dépassant le programme « en tant que tel » (art. 10 de la loi brésilienne).',
      de: 'In Lateinamerika wird Software vor allem urheberrechtlich geschützt, mit Registrierung beim INPI (Brasilien) oder INDAUTOR (Mexiko). Patente sind nur für technische Umsetzungen möglich, die über ein Programm „als solches“ hinausgehen (Art. 10 des brasilianischen Gesetzes).',
      hi: 'लैटिन अमेरिका में सॉफ्टवेयर मुख्यतः कॉपीराइट से सुरक्षित होता है — ब्राजील के INPI या मेक्सिको के INDAUTOR में पंजीकरण संभव है। पेटेंट केवल उन तकनीकी कार्यान्वयनों पर मिल सकता है जो "केवल प्रोग्राम" से आगे जाएं, क्योंकि ब्राजील कानून का अनुच्छेद 10 सॉफ्टवेयर को अलग रखता है।',
      ja: 'ラテンアメリカではソフトウェアは主に著作権で保護され、ブラジルのINPIやメキシコのINDAUTORで登録できます。特許は「プログラムそれ自体」を超える技術的実装に限られ、ブラジル産業財産法第10条はソフトウェア自体を除外します。',
      zh: '拉美地区软件主要靠著作权保护，可在巴西INPI或墨西哥INDAUTOR登记。专利仅限超越“程序本身”的技术实现，巴西知识产权法第10条排除软件本身。',
      pt: 'Na América Latina o software é protegido principalmente por direito autoral, com registro no INPI (Brasil) ou INDAUTOR (México). Patentes só cobrem implementações técnicas além do programa "em si", pois o art. 10 da lei brasileira exclui software puro.',
    },
    sections: [
      {
        heading: 'Copyright Registration and Ownership Formalities',
        content: 'Brazilian software law (Lei 9.609/98) treats software as a protected work and requires registration with INPI to enforce against third parties, with a validity of 50 years from publication. Employment contracts are presumed to transfer economic rights to the employer unless otherwise agreed, and the developer keeps moral rights. Mexico protects software as a literary work under the Federal Copyright Law, and registration with INDAUTOR creates public evidence of authorship. Chile and Argentina protect software as a work without mandatory registration, but registration helps in litigation.',
        guidanceBullets: [
          'Register the released version with INPI or INDAUTOR before enforcement or a funding round.',
          'Include an explicit assignment clause: statutory presumptions differ per country.',
          'Keep source-code deposits and version hashes to prove what was registered.',
        ],
      },
      {
        heading: 'Patent and Data-Protection Realities',
        content: 'Patent filings for software in the region succeed when claims describe a technical improvement in a device or process, such as embedded control of machinery or telecommunications. Brazil’s INPI applies a strict technical-effect test and has no software-specific claim format, so applicants usually file method and system claims. Data protection adds obligations: Brazil’s LGPD applies to personal data processed by apps, and Mexico’s privacy law covers private-sector processing, so a local product launch needs a privacy notice and a lawful basis.',
        guidanceBullets: [
          'Do not assume a US software patent will be enforceable in the region — file locally if the market matters.',
          'Localise privacy notices and consent flows; LGPD fines are based on Brazilian revenue.',
          'Check local consumer-protection rules for automatic renewals and in-app purchases.',
        ],
      },
    ],
  },
  {
    id: 'kb-ip-gcc-middle-east',
    title: 'IP Protection in the GCC and Middle East (UAE, Saudi Arabia, Qatar)',
    category: 'Patents',
    jurisdiction: 'UAE/Saudi/GCC',
    tags: ['uae', 'saudi', 'gcc', 'patent', 'trademark', 'copyright', 'arabic', 'localisation', 'saif'],
    summary: 'GCC patent and trademark practice, UAE Federal Decree-Law 11/2021, Saudi reforms, and the localisation and language requirements that catch software companies.',
    localizedSummaries: {
      en: 'The Gulf states have separate national IP systems plus a GCC Patent Office. The UAE’s Federal Decree-Law No. 11 of 2021 modernised patents, trademarks and industrial designs, and Saudi Arabia’s newer IP laws tightened examination and enforcement. Software is not patentable as such, but technical implementations can be patented, and copyright protects the code.',
      es: 'Los países del Golfo tienen sistemas nacionales y una Oficina de Patentes del CCG. El Decreto-Ley federal 11/2021 de los EAU modernizó patentes, marcas y diseños, y Arabia Saudí reforzó el examen y la observancia. El software no es patentable como tal, pero sus implementaciones técnicas sí.',
      fr: 'Les pays du Golfe disposent de systèmes nationaux et d’un Office des brevets du CCG. Le décret-loi fédéral émirien 11/2021 a modernisé brevets, marques et dessins, et l’Arabie saoudite a renforcé l’examen et l’application. Le logiciel n’est pas brevetable en tant que tel, mais ses mises en œuvre techniques le sont.',
      de: 'Die Golfstaaten haben nationale Systeme plus ein GCC-Patentamt. Das UAE-Dekret 11/2021 modernisierte Patente, Marken und Designs; Saudi-Arabien verschärfte Prüfung und Durchsetzung. Software ist nicht als solche patentierbar, technische Umsetzungen schon.',
      hi: 'खाड़ी देशों के अलग राष्ट्रीय कानून हैं और एक GCC पेटेंट कार्यालय भी है। UAE के फेडरल डिक्री-लॉ 11/2021 ने पेटेंट, ट्रेडमार्क व डिज़ाइन को आधुनिक बनाया, सऊदी अरब ने जांच व प्रवर्तन कड़ा किया। सॉफ्टवेयर "जैसा है" पेटेंट योग्य नहीं, पर तकनीकी कार्यान्वयन पेटेंट हो सकते हैं।',
      ja: '湾岸諸国は各国制度とGCC特許庁を併用します。UAEの連邦デクリー法11/2021は特許・商標・意匠を近代化し、サウジアラビアも審査と執行を強化しました。ソフトウェア自体は特許不可ですが、技術的実装は特許可能です。',
      zh: '海湾国家各有本国制度并设有GCC专利局。阿联酋2021年第11号联邦法令更新了专利、商标和外观设计，沙特也强化了审查与执法。软件本身不可专利，但技术实现可以。',
      pt: 'Os países do Golfo têm sistemas nacionais e um Escritório de Patentes do CCG. O decreto-lei federal dos EAU 11/2021 modernizou patentes, marcas e desenhos, e a Arábia Saudita reforçou exame e enforcement. Software não é patenteável como tal, mas implementações técnicas são.',
    },
    sections: [
      {
        heading: 'Filing Routes and Language Requirements',
        content: 'Applicants can file nationally in the UAE or Saudi Arabia, or use the GCC Patent Office, whose granted patents historically covered all member states. Arabic translations are required and are examined strictly, so translation quality directly affects scope. The UAE requires legalisation and Arabic-language documentation for court actions, and Saudi Arabia has been moving examination in-house with new fees and local agent requirements.',
        guidanceBullets: [
          'Budget for certified Arabic translation and review by a local agent before filing.',
          'Use the GCC route only where all member states are commercially relevant; national filings give more control.',
          'Keep English and Arabic product documentation aligned to support enforcement.',
        ],
      },
      {
        heading: 'Software Contracting and Enforcement',
        content: 'Software licensing is governed by civil-law and commercial codes, and the UAE has an explicit electronic-commerce and data-protection framework (including the DIFC and ADGM free-zone regimes, which follow common-law principles). Enforcement is available through civil courts, and the UAE and Saudi Arabia have specialist IP committees and criminal enforcement for counterfeiting. Government procurement often requires local presence or a registered agent.',
        guidanceBullets: [
          'Choose the free-zone or onshore entity deliberately: DIFC/ADGM contracts use English-law-style remedies.',
          'Register trademarks before launch — the Gulf is first-to-file and brand squatting is common.',
          'Include Arabic as a governing language for consumer-facing terms where required by local regulators.',
        ],
      },
    ],
  },
  {
    id: 'kb-ip-africa',
    title: 'IP Protection in Africa (South Africa, Nigeria, Kenya, ARIPO, OAPI)',
    category: 'Patents',
    jurisdiction: 'Africa',
    tags: ['africa', 'aripo', 'oapi', 'south africa', 'nigeria', 'kenya', 'patent', 'trademark', 'software'],
    summary: 'Two regional systems (ARIPO and OAPI) plus national filings in South Africa, Nigeria and Kenya, with practical notes on software and enforcement.',
    localizedSummaries: {
      en: 'Africa combines two regional systems — ARIPO for mostly English-speaking members and OAPI for francophone members — with national filings in South Africa, Nigeria, Kenya and others. Software is generally protected by copyright; patent protection depends on technical character, and South Africa uniquely allows filings without substantive examination.',
      es: 'África combina dos sistemas regionales — ARIPO (anglófonos) y OAPI (francófonos) — con registros nacionales en Sudáfrica, Nigeria y Kenia. El software se protege por derechos de autor; las patentes dependen del carácter técnico, y Sudáfrica permite registrar sin examen sustantivo.',
      fr: 'L’Afrique combine deux systèmes régionaux — ARIPO (anglophones) et OAPI (francophones) — et des dépôts nationaux (Afrique du Sud, Nigeria, Kenya). Le logiciel relève du droit d’auteur ; le brevet dépend du caractère technique, l’Afrique du Sud délivrant sans examen de fond.',
      de: 'Afrika kombiniert zwei regionale Systeme – ARIPO (englischsprachig) und OAPI (französischsprachig) – plus nationale Anmeldungen in Südafrika, Nigeria und Kenia. Software ist urheberrechtlich geschützt; Patente hängen vom technischen Charakter ab, Südafrika erteilt ohne Sachprüfung.',
      hi: 'अफ्रीका में दो क्षेत्रीय प्रणालियाँ हैं — ARIPO (अंग्रेजी भाषी देश) और OAPI (फ्रेंच भाषी) — साथ ही दक्षिण अफ्रीका, नाइजीरिया, केन्या में राष्ट्रीय आवेदन। सॉफ्टवेयर कॉपीराइट से सुरक्षित; पेटेंट तकनीकी विशेषता पर निर्भर, और दक्षिण अफ्रीका बिना सारगर्भित जांच पंजीकरण देता है।',
      ja: 'アフリカはARIPO（英語圏）とOAPI（仏語圏）の地域制度に、南アフリカ・ナイジェリア・ケニア等の国内出願が加わります。ソフトウェアは著作権保護、特許は技術性次第で、南アフリカは実体審査なしで登録されます。',
      zh: '非洲有ARIPO（英语区）和OAPI（法语区）两个区域体系，加上南非、尼日利亚、肯尼亚等国内申请。软件主要靠著作权保护，专利取决于技术性，南非不进行实质审查即可授权。',
      pt: 'A África combina dois sistemas regionais — ARIPO (anglófonos) e OAPI (francófonos) — além de depósitos nacionais na África do Sul, Nigéria e Quênia. Software é protegido por direito autoral; patentes dependem de caráter técnico, e a África do Sul concede sem exame substantivo.',
    },
    sections: [
      {
        heading: 'ARIPO, OAPI and National Routes',
        content: 'ARIPO’s Harare Protocol covers patents and designs for its member states, with a single application designating states; OAPI grants a single patent valid in all its member states, with examination handled centrally. South Africa accepts applications with formal examination only, so a granted South African patent is easy to obtain but weaker as a presumption of validity. Nigeria and Kenya examine patents formally or with limited substantive review and require local agents.',
        guidanceBullets: [
          'Map the actual markets first: regional filings only pay off when several member states matter.',
          'For South Africa, plan to validate the patent in litigation rather than trusting the grant.',
          'Use local agents for recordals: assignment and licence recordal rules differ per country.',
        ],
      },
      {
        heading: 'Software, Data and Enforcement Realities',
        content: 'Software is protected as a literary work under copyright in South Africa, Nigeria and Kenya, and copyright registration is optional but useful evidence. Data-protection regimes are new and expanding: South Africa’s POPIA, Nigeria’s Data Protection Act and Kenya’s Data Protection Act impose lawful-basis, notice and cross-border transfer duties. Enforcement is slow in several jurisdictions, so contracts, escrow and technical controls carry more weight than patents.',
        guidanceBullets: [
          'Register copyright and trademarks early; patents are often impractical for fast-moving software.',
          'Localise privacy notices and appoint a local representative where POPIA, NDPA or the Kenya DPA requires it.',
          'Use arbitration (e.g. AFSA in South Africa) for disputes where court timelines are long.',
        ],
      },
    ],
  },
  {
    id: 'kb-sep-frand',
    title: 'Standard Essential Patents, FRAND and Patent Pools',
    category: 'Patents',
    jurisdiction: 'Global',
    tags: ['sep', 'frand', 'etsi', '5g', 'wifi', 'patent pool', 'huawei v zte', 'royalty', 'injunction', 'wipo'],
    summary: 'How SEP owners and implementers negotiate FRAND licences, what courts require before an injunction, and how pools and the EU SEP framework change the calculus.',
    localizedSummaries: {
      en: 'A standard essential patent covers technology that a standard such as 5G, Wi-Fi or video coding requires. SEP owners must offer a licence on fair, reasonable and non-discriminatory (FRAND) terms. Since Huawei v ZTE, EU courts expect the owner to notify and offer, and the implementer to respond in good faith before an injunction can issue.',
      es: 'Una patente esencial para estándar (SEP) cubre tecnología exigida por normas como 5G o Wi-Fi. El titular debe licenciar en términos FRAND. Desde Huawei/ZTE, los tribunales de la UE exigen notificación y oferta del titular, y respuesta de buena fe del implementador antes de una injunction.',
      fr: 'Un brevet essentiel à une norme (SEP) couvre une technologie imposée par des normes comme la 5G ou le Wi-Fi. Le titulaire doit licencier à des conditions FRAND. Depuis Huawei/ZTE, les juridictions de l’UE exigent notification, offre et réponse de bonne foi avant toute injonction.',
      de: 'Ein standardessenzielles Patent (SEP) betrifft Technik, die eine Norm wie 5G oder WLAN verlangt. Der Inhaber muss zu FRAND-Bedingungen lizenzieren. Seit Huawei/ZTE verlangen EU-Gerichte Mitteilung, Angebot und gutgläubige Reaktion vor einer Unterlassungsverfügung.',
      hi: 'स्टैंडर्ड एसेंशियल पेटेंट (SEP) वह तकनीक है जिसके बिना 5G, Wi-Fi जैसे मानक लागू नहीं होते। धारक को FRAND शर्तों पर लाइसेंस देना होता है। Huawei v ZTE के बाद EU अदालतें injunction से पहले सूचना, प्रस्ताव और सद्भावपूर्ण प्रतिक्रिया चाहती हैं।',
      ja: '標準必須特許（SEP）は5GやWi-Fiなどの標準に必須の技術です。権利者はFRAND条件でライセンスする義務があり、Huawei対ZTE以降、EU裁判所は差止め前に通知・申出・誠実な対応を求めます。',
      zh: '标准必要专利（SEP）覆盖5G、Wi-Fi等标准必需的技术。权利人须以FRAND条件许可。Huawei v ZTE案后，欧盟法院要求权利人事先通知并报价、实施者善意回应，才可申请禁令。',
      pt: 'Uma patente essencial a padrão (SEP) cobre tecnologia exigida por normas como 5G ou Wi-Fi. O titular deve licenciar em termos FRAND. Desde Huawei v ZTE, tribunais da UE exigem notificação, oferta e resposta de boa-fé antes de liminar.',
    },
    sections: [
      {
        heading: 'Negotiation Sequence Courts Expect',
        content: 'In Huawei v ZTE (C-170/13) the CJEU set out a sequence: the SEP owner alerts the implementer and identifies the patents and the way they are infringed; the implementer expresses willingness to licence; the owner then makes a specific written FRAND offer with the royalty calculation; the implementer responds without delaying tactics and may counter-offer or provide security. National courts in Germany, the Netherlands and the UPC apply this framework, and an implementer that refuses to negotiate loses the protection against injunctions.',
        guidanceBullets: [
          'Keep a dated negotiation file: letters, claim charts and royalty calculations are evidence.',
          'Do not respond with a blanket refusal or an obviously unrealistic counter-offer in writing.',
          'Consider confidentiality clubs for claim charts and source-code review.',
        ],
      },
      {
        heading: 'Royalty Base, Pools and the EU SEP Framework',
        content: 'Disputes usually centre on the royalty base (smallest saleable unit versus end product) and the aggregate royalty stack. Pools such as Via LA, Sisvel and Avanci license whole portfolios for a per-unit rate, which reduces transaction costs for implementers. The EU has been building a SEP framework with a competence centre, essentiality checks and FRAND determination, and the UPC now offers a single forum for cross-border SEP disputes in participating states.',
        guidanceBullets: [
          'Model total royalty exposure across all pools that touch your product before pricing hardware.',
          'Prefer pool licences for commodity connectivity; negotiate bilaterally where your implementation is differentiated.',
          'Track jurisdictional differences: some courts are more willing to grant injunctions than others.',
        ],
      },
    ],
  },
  {
    id: 'kb-designs-utility-models-gui',
    title: 'Designs, GUI Registrations and Utility Models for Software Products',
    category: 'Designs',
    jurisdiction: 'Global',
    tags: ['design patent', 'gui', 'icons', 'utility model', 'hague system', 'rcd', 'european design', 'trade dress'],
    summary: 'Protecting app interfaces and hardware with design rights and utility models: what is registrable, where, and how it complements patents and copyright.',
    localizedSummaries: {
      en: 'Design rights protect the appearance of a product, including icons, GUI screens and animations in many jurisdictions. The US uses design patents, the EU a registered Community design, and the WIPO Hague System allows a single international application. Utility models give fast, cheaper protection for small technical improvements in countries such as Germany, China and Japan.',
      es: 'Los diseños protegen la apariencia del producto, incluidas pantallas e iconos en muchas jurisdicciones. EE. UU. usa patentes de diseño, la UE el diseño comunitario registrado y el sistema de La Haya permite una solicitud internacional única. Los modelos de utilidad ofrecen protección rápida y barata en Alemania, China y Japón.',
      fr: 'Les dessins et modèles protègent l’apparence, y compris icônes et écrans d’interface dans de nombreux pays. Les États-Unis utilisent des brevets de dessin, l’UE un dessin communautaire enregistré, et le système de La Haye permet une demande internationale unique. Les modèles d’utilité offrent une protection rapide et moins chère (Allemagne, Chine, Japon).',
      de: 'Designrechte schützen die Erscheinungsform, in vielen Ländern auch Icons und GUI-Screens. Die USA nutzen Designpatente, die EU das eingetragene Gemeinschaftsgeschmacksmuster, das Haager System eine einzige internationale Anmeldung. Gebrauchsmuster bieten schnellen, günstigen Schutz in Deutschland, China und Japan.',
      hi: 'डिज़ाइन अधिकार उत्पाद के रूप की रक्षा करते हैं — कई देशों में आइकन और ऐप स्क्रीन भी शामिल। अमेरिका में design patent, EU में registered Community design, और WIPO Hague System से एक अंतरराष्ट्रीय आवेदन संभव है। जर्मनी, चीन, जापान में utility model सस्ता और तेज़ विकल्प है।',
      ja: '意匠権は製品の外観を保護し、多くの国でアイコンやGUI画面も対象です。米国はデザイン特許、EUは登録共同体意匠、WIPOハーグ制度は一出願で国際登録が可能です。ドイツ・中国・日本では実用新案が迅速・低コストな選択肢です。',
      zh: '外观设计保护产品外观，许多国家也保护图标和GUI界面。美国用外观设计专利，欧盟用注册共同体外观设计，WIPO海牙体系可一件申请多国。德国、中国、日本可用实用新型获得快速低成本保护。',
      pt: 'Desenhos industriais protegem a aparência do produto, incluindo ícones e telas de app em muitos países. Os EUA usam design patents, a UE o desenho comunitário registrado e o sistema de Haia permite um pedido internacional único. Modelos de utilidade dão proteção rápida e barata na Alemanha, China e Japão.',
    },
    sections: [
      {
        heading: 'What Is Registrable and Where',
        content: 'A GUI can be protected as a design where the office accepts screen displays as articles of manufacture — the USPTO accepts computer-generated icons and screens, the EUIPO accepts GUI representations with a clear indication of the product, and China accepts GUI design patents. Requirements on drawings, disclaimers and partial designs differ, and a design that is purely functional or dictated by technical constraints is refused. Design rights supplement copyright, which protects the code and assets but not the look of the product.',
        guidanceBullets: [
          'File the final visual design before launch; most offices require absolute novelty for designs.',
          'Use broken lines or disclaimers to protect only the parts you want to claim.',
          'Keep a design file with dated screenshots and design-system versions.',
        ],
      },
      {
        heading: 'Utility Models and Portfolio Layering',
        content: 'Utility models protect technical devices and sometimes processes, with lower inventive-step thresholds, no substantive examination in many countries, and shorter terms (often 10 years). They are useful for hardware-software products where speed matters more than strength. A layered portfolio — utility model for the mechanism, patent for the algorithm, design for the interface, trademark for the brand — gives broader coverage than any single right.',
        guidanceBullets: [
          'In Germany and China, pair a utility model with a pending patent application to get an enforceable right quickly.',
          'Check whether your country allows utility models for software-related subject matter; many exclude methods.',
          'Budget renewals: utility models usually have shorter terms and different fee schedules.',
        ],
      },
    ],
  },
  {
    id: 'kb-ai-inventorship',
    title: 'AI Inventorship, AI-Assisted Drafting and Disclosure Duties',
    category: 'Patents',
    jurisdiction: 'Global',
    tags: ['ai inventorship', 'dabus', 'thaler', 'ai-assisted', 'inventor', 'disclosure', 'patent offices'],
    summary: 'Why an AI system cannot be a named inventor, whether AI can be named as an inventor, how AI-assisted inventions are assessed, and the disclosure and duty-of-candour risks to manage.',
    localizedSummaries: {
      en: 'Patent offices and courts have consistently held that only a natural person can be an inventor. The DABUS applications failed in the US, UK, EPO and elsewhere. AI-assisted inventions remain patentable, but a human must have contributed to the conception, and applicants should document that contribution.',
      es: 'Las oficinas y tribunales sostienen que solo una persona física puede ser inventor; las solicitudes DABUS fracasaron en EE. UU., Reino Unido y la EPO. Las invenciones asistidas por IA siguen siendo patentables si un humano contribuyó a la concepción y se documenta esa contribución.',
      fr: 'Les offices et tribunaux estiment que seul un humain peut être inventeur ; les demandes DABUS ont échoué aux États-Unis, au Royaume-Uni et à l’OEB. Les inventions assistées par IA restent brevetables si un humain a contribué à la conception, avec documentation à l’appui.',
      de: 'Ämter und Gerichte halten fest: Nur natürliche Personen können Erfinder sein; die DABUS-Anmeldungen scheiterten in den USA, UK und beim EPA. KI-unterstützte Erfindungen bleiben patentierbar, wenn ein Mensch zum Erfindungsgedanken beigetragen hat — dokumentiert.',
      hi: 'पेटेंट कार्यालय और अदालतें मानते हैं कि आविष्कारक केवल एक इंसान हो सकता है; DABUS आवेदन अमेरिका, ब्रिटेन और EPO में असफल रहे। AI-सहायता से बने आविष्कार पेटेंट योग्य हैं, बशर्ते किसी इंसान का रचनात्मक योगदान हो और उसका दस्तावेज़ हो।',
      ja: '特許庁と裁判所は発明者を自然人に限る立場を維持し、DABUS出願は米国・英国・EPOで拒絶されました。AI支援の発明は、人間が着想に寄与したことを文書化すれば特許可能です。',
      zh: '各专利局与法院均认定发明人只能是自然人，DABUS申请在美、英、欧专局均被驳回。AI辅助发明仍可专利，但须有人的构思贡献并有记录。',
      pt: 'Escritórios e tribunais mantêm que só pessoa natural pode ser inventor; os pedidos DABUS falharam nos EUA, Reino Unido e EPO. Invenções assistidas por IA seguem patenteáveis se houver contribuição humana documentada.',
    },
    sections: [
      {
        heading: 'Human Contribution and Documentation',
        content: 'The USPTO’s 2024 guidance asks whether a natural person contributed significantly to each claim — for example by designing the experiment, selecting the data, or recognising the technical significance of an AI output. Merely pressing run on a model is not conception. The UK Supreme Court in Thaler v Comptroller (2023) confirmed that inventorship under the Patents Act must be a person, and the EPO Boards reached the same conclusion for the DABUS applications.',
        guidanceBullets: [
          'Keep an invention log recording who formulated the problem, chose the approach and verified the result.',
          'Name only the humans who contributed; do not list the model, team or department.',
          'Where an AI output suggested the solution, document the human review and the technical insight added.',
        ],
      },
      {
        heading: 'Disclosure Duties and Portfolio Risk',
        content: 'Applicants owe duties of candour in the US and equivalent disclosure duties elsewhere. If an AI tool produced prior art or a draft claim, the human inventor must still verify the technical content, since fabricated references or unsupported features can invalidate the patent. Some offices now ask about AI use in the invention process, and inconsistent answers across related applications create estoppel and inequitable-conduct risk.',
        guidanceBullets: [
          'Verify every reference and technical statement an AI tool generates before filing.',
          'Align answers about AI involvement across related family members and jurisdictions.',
          'Train inventors on the difference between AI-assisted drafting and AI-conceived subject matter.',
        ],
      },
    ],
  },
];
