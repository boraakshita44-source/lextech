/**
 * Curated Intellectual Property & Software/Tech Knowledge Base.
 * Covers Patents, Open-Source Licensing, Copyright & AI Code, Trade Secrets,
 * Trademarks/SaaS Brands, Tech Contracts/Due Diligence, and Data/AI Datasets.
 */

export const BUILTIN_KNOWLEDGE_BASE = [
  {
    id: 'kb-sw-patent-us-alice',
    title: 'US Software Patentability & Alice/Mayo Two-Step Framework (35 U.S.C. § 101)',
    category: 'Patents',
    jurisdiction: 'US',
    tags: ['software patent', 'alice', '35 usc 101', 'abstract idea', 'inventive concept', 'technical improvement', 'claims'],
    summary: 'How USPTO and US courts evaluate software, SaaS, and AI/ML inventions under 35 U.S.C. § 101 using the Alice two-step test.',
    localizedSummaries: {
      en: 'Under 35 U.S.C. § 101 and Alice Corp. v. CLS Bank, software is patent-eligible in the US when claims are directed to a specific technological improvement (e.g., faster memory allocation, cryptographic protocols, network latency reduction, novel neural network architecture optimization) rather than an abstract business or mathematical idea implemented on a generic computer.',
      es: 'Bajo 35 U.S.C. § 101 y el precedente Alice, el software es patentable en EE. UU. cuando las reivindicaciones demuestran una mejora tecnológica específica (p. ej., gestión de memoria, latencia de red o arquitectura criptográfica) y no una simple idea abstracta en una computadora genérica.',
      fr: 'En vertu du 35 U.S.C. § 101 (test Alice), un logiciel est brevetable aux États-Unis s’il apporte une amélioration technologique spécifique (optimisation mémoire, protocole réseau, cryptographie) plutôt qu’une idée abstraite sur un ordinateur générique.',
      de: 'Nach 35 U.S.C. § 101 (Alice-Test) ist Software in den USA patentierbar, wenn die Ansprüche eine konkrete technische Verbesserung (z. B. Speicherverwaltung, Netzwerklatenz, Kryptografie) statt einer bloßen abstrakten Geschäftsidee auf Standardhardware darstellen.',
      hi: 'अमेरिकी कानून (35 U.S.C. § 101 और Alice परीक्षण) के तहत सॉफ्टवेयर तभी पेटेंट योग्य है जब वह किसी सामान्य कंप्यूटर पर अमूर्त व्यावसायिक विचार चलाने के बजाय एक विशिष्ट तकनीकी सुधार (जैसे मेमोरी प्रबंधन, नेटवर्क सुरक्षा या डेटा कम्प्रेशन) प्रस्तुत करे।',
      ja: '米国特許法35 U.S.C. §101およびAliceテストでは、汎用コンピュータ上の抽象的アイデアではなく、メモリ最適化や暗号プロトコル、ネットワーク遅延削減などの具体的な技術的改善をクレームすることでソフトウェアの特許適格性が認められます。',
      zh: '根据美国专利法第101条及Alice两步法测试，软件专利必须体现具体的技术改进（如内存调度优化、加密协议或网络延迟降低），而不能仅仅是在通用计算机上执行抽象商业逻辑或数学方法。',
      pt: 'Sob o 35 U.S.C. § 101 (teste Alice), softwares são patenteáveis nos EUA quando as reivindicações descrevem uma melhoria tecnológica específica (ex.: alocação de memória, criptografia, redução de latência), e não uma ideia abstrata em computador genérico.',
    },
    sections: [
      {
        heading: 'Step 1 & Step 2A/2B Eligibility Test',
        content: 'Step 1 asks whether the claim falls within a statutory category (process, machine, manufacture, composition). Step 2A Prong 1 checks if the claim recites an abstract idea (mathematical concepts, certain methods of organizing human activity, or mental processes). Step 2A Prong 2 rescues claims that integrate the exception into a practical application—specifically, improving computer functionality itself or another technology. Step 2B looks for an inventive concept significantly more than well-understood, routine, conventional computer activity.',
        guidanceBullets: [
          'Draft specifications with concrete benchmarks (throughput, RAM reduction, packet loss, GPU utilization) showing how the software improves the machine itself.',
          'Avoid purely functional claims like "receiving data, analyzing with AI, and displaying a dashboard" without technical architecture details.',
          'Include hardware/system interaction claims (distributed consensus, kernel hooks, custom tensor quantization) alongside method claims.',
        ],
      },
      {
        heading: 'AI/ML & Generative AI Patent Drafting Tips (USPTO 2024 Guidance)',
        content: 'Merely applying an off-the-shelf LLM or neural network to a new business domain is routinely rejected under § 101. Patentable AI inventions focus on novel training pipelines, loss functions, edge-device quantization, retrieval indexing structures, or hardware-aware scheduling that solve technical computing bottlenecks.',
        guidanceBullets: [
          'Claim the specific data representation, embedding quantization, or attention-layer optimization rather than only the user-facing output.',
          'File a US Provisional Patent Application before public beta launches, GitHub open-sourcing, or conference papers (preserving the 1-year US grace period while protecting foreign absolute novelty).',
        ],
      },
    ],
  },
  {
    id: 'kb-sw-patent-epo-india',
    title: 'Software Patentability in Europe (EPO) & India (Section 3(k))',
    category: 'Patents',
    jurisdiction: 'EU/India',
    tags: ['epo', 'article 52', 'technical character', 'further technical effect', 'india', 'section 3k', 'computer programme per se', 'cri'],
    summary: 'Comparative rules for computer-implemented inventions under the European Patent Convention (Art. 52 EPC) and Indian Patents Act Section 3(k).',
    localizedSummaries: {
      en: 'At the EPO, a computer-implemented invention is not excluded under Art. 52(2) EPC if it uses technical means, and its claims contribute to inventive step only through features producing a "further technical effect" beyond normal electrical interactions. In India, Section 3(k) bars "a computer programme per se," meaning inventions must demonstrate a tangible technical effect or hardware-software synergy.',
      es: 'En la OEP (EPO), el software es patentable si produce un "efecto técnico adicional" más allá de la interacción eléctrica normal. En India, la Sección 3(k) excluye los programas informáticos "per se", exigiendo un efecto técnico tangible o sinergia con el hardware.',
      fr: 'À l’OEB (EPO), une invention mise en œuvre par ordinateur est brevetable si elle produit un « effet technique supplémentaire ». En Inde, la section 3(k) exclut le programme d’ordinateur « en tant que tel », exigeant un effet technique concret.',
      de: 'Beim EPA (EPO) sind computerimplementierte Erfindungen patentierbar, sofern sie einen „weiteren technischen Effekt“ über normale physikalische Stromflüsse hinaus erzielen. In Indien verlangt Section 3(k) einen greifbaren technischen Effekt statt eines reinen Computerprogramms „per se“.',
      hi: 'भारत में पेटेंट अधिनियम की धारा 3(k) के अनुसार "कंप्यूटर प्रोग्राम पर से" (केवल कोड) पेटेंट योग्य नहीं है, लेकिन यदि सॉफ्टवेयर कोई ठोस तकनीकी प्रभाव (technical effect) या हार्डवेयर सुधार उत्पन्न करता है, तो वह पेटेंट हो सकता है। यूरोप (EPO) में भी "further technical effect" अनिवार्य है।',
      ja: '欧州特許庁（EPO）では通常の電気的相互作用を超える「さらなる技術的効果（further technical effect）」が求められます。インド特許法第3条(k)は「コンピュータプログラムそれ自体」を除外しますが、明確な技術的効果やハードウェア連携を示せば特許性が認められ得ます。',
      zh: '欧洲专利局（EPO）要求计算机实施发明具备超越常规物理电流的“进一步技术效果”（further technical effect）。印度专利法第3(k)条排除“计算机程序本身”，但若能证明实质性技术效果或软硬件协同改进，仍具备可专利性。',
      pt: 'No EPO (Europa), invenções implementadas por computador são patenteáveis se produzirem um "efeito técnico adicional". Na Índia, a Seção 3(k) exclui programas de computador "per se", exigindo efeito técnico tangível ou sinergia com hardware.',
    },
    sections: [
      {
        heading: 'EPO Problem-and-Solution & Comvik Approach',
        content: 'Under EPO case law (Comvik, T 641/00), any claim reciting a computer has technical character and passes Art. 52(2) EPC. However, during inventive step (Art. 56 EPC), non-technical features (business rules, UI aesthetics, administrative logic) are ignored unless they interact with technical features to solve a technical problem (e.g., reducing bandwidth, improving encryption security, controlling industrial sensors, or stabilizing real-time OS scheduling).',
        guidanceBullets: [
          'Anchor every claim feature to a concrete technical problem solved within the computing system or controlled physical environment.',
          'Remember the strict absolute novelty rule in Europe and India: do not publish blog posts, npm/PyPI packages, or public demos before filing priority.',
        ],
      },
      {
        heading: 'India Section 3(k) & CRI Guidelines',
        content: 'Section 3(k) of the Indian Patents Act excludes mathematical methods, business methods, computer programmes per se, and algorithms. Delhi High Court rulings (e.g., Ferid Allani v. Union of India, Microsoft Technology Licensing) clarified that "per se" does not bar all software—if the invention demonstrates a "technical effect" or "technical contribution" (such as improved security, faster file-system indexing, or real-time codec efficiency), it is eligible.',
        guidanceBullets: [
          'Avoid drafting Indian claims purely as "a method executed by processor"; highlight structural system improvements and technical contribution.',
          'Use PCT (Patent Cooperation Treaty) international filing within 12 months of your first priority application to preserve global options.',
        ],
      },
    ],
  },
  {
    id: 'kb-oss-licensing-matrix',
    title: 'Open-Source Software (OSS) Licensing, Copyleft & SBOM Compliance',
    category: 'Open Source',
    jurisdiction: 'Global',
    tags: ['open source', 'mit', 'apache 2.0', 'gpl', 'agpl', 'lgpl', 'mpl 2.0', 'copyleft', 'sbom', 'saas', 'compliance',
      'A developer uses code from an online repository without checking its licence. What risks arise?',
      'What happens if I violate an open-source licence?',
      'Do I need to disclose source code when using an open-source dependency?',
      'Are open-source licences enforceable in court?'],
    summary: 'Practical engineering guide to permissive vs. copyleft licenses, AGPLv3 SaaS triggers, patent grants, and SBOM compliance.',
    localizedSummaries: {
      en: 'Permissive licenses (MIT, BSD, Apache 2.0) allow proprietary use with attribution; Apache 2.0 also grants explicit patent rights and includes patent-retaliation termination. Weak copyleft (MPL 2.0, LGPL) requires sharing modifications to the licensed files/libraries themselves. Strong copyleft (GPLv2/v3) triggers source disclosure for derivative works distributed together, while AGPLv3 extends that trigger to network/SaaS interaction.',
      es: 'Las licencias permisivas (MIT, BSD, Apache 2.0) permiten uso propietario con atribución (Apache 2.0 añade concesión expresa de patentes). El copyleft débil (MPL 2.0, LGPL) aplica a nivel de archivo o biblioteca. El copyleft fuerte (GPL) exige liberar código derivado distribuido, y AGPLv3 activa esa obligación incluso en servicios SaaS por red.',
      fr: 'Les licences permissives (MIT, BSD, Apache 2.0) autorisent l’intégration propriétaire avec mention d’attribution (Apache 2.0 inclut une licence de brevet explicite). Le copyleft faible (MPL 2.0, LGPL) s’applique au niveau du fichier/bibliothèque. Le copyleft fort (GPL) impose l’ouverture des œuvres dérivées distribuées, et AGPLv3 s’applique même aux services SaaS.',
      de: 'Permissive Lizenzen (MIT, BSD, Apache 2.0) erlauben proprietäre Nutzung bei Namensnennung (Apache 2.0 enthält zudem eine ausdrückliche Patentlizenz). Schwaches Copyleft (MPL 2.0, LGPL) betrifft nur geänderte Bibliotheks-/Dateiteile. Starkes Copyleft (GPL) verpflichtet zur Offenlegung abgeleiteter Werke bei Weitergabe; AGPLv3 greift zusätzlich bei SaaS-Netzwerknutzung.',
      hi: 'MIT, BSD और Apache 2.0 जैसे परmissive लाइसेंस केवल श्रेय (attribution) के साथ व्यावसायिक उपयोग की अनुमति देते हैं (Apache 2.0 में स्पष्ट पेटेंट सुरक्षा भी है)। MPL 2.0 / LGPL कमजोर कॉपीलेफ्ट हैं। GPLv3 वितरित किए जाने वाले व्युत्पन्न सॉफ्टवेयर पर लागू होता है, जबकि AGPLv3 SaaS/नेटवर्क उपयोग पर भी सोर्स कोड साझा करना अनिवार्य करता है।',
      ja: 'MIT/BSD/Apache 2.0などの寛容型ライセンスは著作権表示のみで商用組込みが可能（Apache 2.0は特許ライセンス条項付き）。MPL 2.0やLGPLはファイル・ライブラリ単位の弱コピーレフト。GPLは配布時のソース開示義務、AGPLv3はSaaS等のネットワーク越し利用でも開示義務が発生する点に注意が必要です。',
      zh: '宽松型许可证（MIT、BSD、Apache 2.0）允许闭源商用，仅需保留版权声明（Apache 2.0还包含明确的专利授权与报复终止条款）。弱传染型（MPL 2.0、LGPL）仅要求开源修改后的对应文件或库。强传染型（GPL）在分发衍生作品时触发开源义务，而AGPLv3在SaaS网络交互场景下同样触发源码披露义务。',
      pt: 'Licenças permissivas (MIT, BSD, Apache 2.0) permitem uso proprietário com atribuição (Apache 2.0 inclui concessão expressa de patentes). Copyleft fraco (MPL 2.0, LGPL) restringe-se aos arquivos/bibliotecas modificados. Copyleft forte (GPL) exige abertura de obras derivadas distribuídas; AGPLv3 estende a obrigação para SaaS via rede.',
    },
    sections: [
      {
        heading: 'Permissive vs. Weak vs. Strong Copyleft Breakdown',
        content: 'MIT and BSD-2/3-Clause require preserving copyright and license notices. Apache 2.0 adds an explicit patent grant from contributors to users, plus a patent retaliation clause (if you sue a contributor for patent infringement over the software, your Apache patent license terminates) and requires documenting changes. MPL 2.0 is file-level copyleft: modified MPL files must remain MPL, while separate proprietary files in the same project can stay closed. LGPL allows dynamic linking from proprietary apps provided users can replace the LGPL library. GPLv2/v3 requires the entire combined/linked program distributed to end users to be licensed under GPL. AGPLv3 closes the "SaaS loophole": if users interact with modified AGPLv3 software over a network without receiving a binary, you must still offer the complete corresponding source code.',
        guidanceBullets: [
          'Block AGPLv3 and GPLv3 dependencies in proprietary SaaS/on-prem CI/CD pipelines unless explicitly cleared by legal or isolated via clean network/process boundaries (note: even IPC/REST boundaries must be carefully reviewed for AGPL).',
          'Prefer Apache 2.0 over MIT when publishing enterprise SDKs if you want explicit patent protection and contributor patent grants.',
          'Generate automated SBOMs (SPDX or CycloneDX) on every release build and verify transitive dependencies (npm, PyPI, Cargo, Docker base images).',
        ],
      },
      {
        heading: 'Dual Licensing & Contributor Agreements (CLA vs. DCO)',
        content: 'If a company wants to offer an open-source core under AGPLv3 while selling commercial proprietary licenses to enterprise customers, it must own copyright to all merged contributions via a Contributor License Agreement (CLA). Alternatively, projects using a Developer Certificate of Origin (DCO, git commit -s) confirm contributors have the right to submit under the project license without transferring ownership.',
        guidanceBullets: [
          'Implement an automated CLA bot before accepting external PRs if you plan to re-license or dual-license in the future.',
          'Always ship a NOTICE and THIRD-PARTY-LICENSES.txt bundle with Docker containers, desktop apps, and mobile binaries.',
        ],
      },
    ],
  },
  {
    id: 'kb-copyright-apis-ai-code',
    title: 'Software Copyright, APIs (Google v. Oracle) & AI-Generated Code',
    category: 'Copyright & AI',
    jurisdiction: 'US/Global',
    tags: ['copyright', 'api', 'google v oracle', 'fair use', 'ai generated code', 'copilot', 'llm', 'human authorship', 'clean room'],
    summary: 'Copyright scope in source code and APIs, clean-room design, and copyrightability/infringement risks of AI-generated code.',
    localizedSummaries: {
      en: 'Source code and compiled object code are protected by copyright as literary works. In Google v. Oracle (2021), the US Supreme Court held that reimplementing Java API declaring code was transformative fair use. Under US Copyright Office and most global laws, purely AI-generated code lacks human authorship and cannot be registered; only human-authored selection, arrangement, and significant modification receive protection.',
      es: 'El código fuente está protegido por derechos de autor. En Google v. Oracle, la Corte Suprema de EE. UU. consideró uso justo (fair use) la reimplementación de declaraciones de API. El código generado íntegramente por IA carece de autoría humana y no es registrable; solo se protege la selección, arquitectura o modificación humana sustancial.',
      fr: 'Le code source est protégé par le droit d’auteur. Aux États-Unis (Google v. Oracle), la réimplémentation de déclarations d’API a été jugée fair use. Le code purement généré par IA sans intervention créative humaine ne bénéficie généralement pas de protection par le droit d’auteur.',
      de: 'Quellcode ist urheberrechtlich geschützt. In Google v. Oracle stufte der US Supreme Court die Übernahme von API-Deklarationen als Fair Use ein. Rein KI-generierter Code ohne menschliche Schöpfungshöhe ist urheberrechtlich nicht schutzfähig; geschützt werden nur wesentliche menschliche Bearbeitungen und Strukturierungen.',
      hi: 'सोर्स कोड कॉपीराइट द्वारा सुरक्षित होता है, लेकिन केवल AI द्वारा स्वचालित रूप से जनरेट किए गए कोड को मानव रचनात्मकता (human authorship) के बिना कॉपीराइट सुरक्षा नहीं मिलती। केवल मानवीय आर्किटेक्चर, चयन और महत्वपूर्ण संशोधन ही सुरक्षित होते हैं। साथ ही AI कोडिंग टूल्स में लाइसेंस रिसाव (license leakage) से बचना आवश्यक है।',
      ja: 'ソースコードは著作権で保護されますが、米国Google v. Oracle判決ではAPI宣言コードの再実装がフェアユースと認められました。また、AIが自律的に生成したコードのみでは人間の創作性（human authorship）が認められず著作権登録できない傾向にあり、人間の設計・改変履歴の記録が重要です。',
      zh: '源代码受著作权保护。在Google v. Oracle案中，美国最高法院认定重新实现API声明代码构成合理使用。纯AI生成的代码因缺乏“人类作者身份”通常无法获得版权登记；仅人类对代码的架构设计、编排与实质性修改受保护。同时需防范AI编码工具的开源许可证合规风险。',
      pt: 'O código-fonte é protegido por direitos autorais. Em Google v. Oracle, a Suprema Corte dos EUA considerou uso justo a reimplementação de declarações de API. Código gerado puramente por IA não possui autoria humana e não é registrável; apenas a seleção e modificação humana substancial são protegidas.',
    },
    sections: [
      {
        heading: 'AI Coding Assistants: Authorship & Training-Data Contamination',
        content: 'When developers use AI coding tools, two distinct IP issues arise: (1) Output ownership — purely prompt-generated snippets are generally uncopyrightable in the US, EU, and Japan without meaningful human creative control or refactoring; (2) Input/Output contamination — pasting proprietary secrets into unapproved consumer LLMs can waive trade secret protection, while verbatim memorization of GPL/copyleft snippets from training data can introduce license compliance exposure.',
        guidanceBullets: [
          'Use enterprise AI coding tiers with zero-data-retention guarantees and IP indemnification clauses.',
          'Enable duplicate/public-code matching filters in AI IDEs to block verbatim copyleft code suggestions.',
          'Document human architectural design, test authoring, and post-generation refactoring in git history for core proprietary modules.',
        ],
      },
      {
        heading: 'APIs, Interoperability & Clean-Room Reverse Engineering',
        content: 'While literal source code is protected, functional protocols and interoperability interfaces receive narrower protection. In the EU, the Software Directive (2009/24/EC) explicitly permits decompilation strictly necessary for interoperability. In clean-room engineering, Team A inspects a target system and writes a functional specification (stripping expressive code), and Team B—having zero access to the original code—implements the specification from scratch.',
        guidanceBullets: [
          'Never copy-paste competitor SDK headers or decompiled code; document clean-room Chinese walls if building compatible formats.',
          'In Google v. Oracle, fair use hinged on reimplementing only declaring code (method signatures) rather than implementing code.',
        ],
      },
    ],
  },
  {
    id: 'kb-trade-secrets-software',
    title: 'Trade Secrets for Algorithms, Model Weights & SaaS Backends',
    category: 'Trade Secrets',
    jurisdiction: 'US/EU/Global',
    tags: ['trade secret', 'dtsa', 'eu trade secrets directive', 'nda', 'model weights', 'algorithm', 'reasonable measures', 'reverse engineering',
      'A former employee copied company source code before leaving. What can the company do?'],
    summary: 'Protecting proprietary server-side algorithms, LLM weights, training datasets, and prompts as trade secrets instead of patents, including machine learning models.',
    localizedSummaries: {
      en: 'Trade secrets protect non-public information with commercial value (server-side ranking algorithms, model weights, curated datasets, pricing engines) indefinitely—provided the company takes "reasonable measures" to keep them secret (RBAC, encryption, NDAs, PIIAs, and offboarding audits). Unlike patents, trade secrets do not stop independent invention or lawful reverse engineering of publicly distributed binaries.',
      es: 'El secreto comercial protege de forma indefinida algoritmos en servidor, pesos de modelos o datasets con valor comercial si se aplican "medidas razonables" de seguridad (control de acceso, cifrado, NDA, PIIA). Sin embargo, no protege contra ingeniería inversa lícita ni desarrollo independiente.',
      fr: 'Le secret d’affaires protège indéfiniment les algorithmes serveur, poids de modèles et jeux de données ayant une valeur économique, à condition de prouver des « mesures raisonnables » de confidentialité (contrôle d’accès, NDA, chiffrement). Il ne protège pas contre la rétro-ingénierie licite.',
      de: 'Geschäftsgeheimnisse schützen serverseitige Algorithmen, Modellgewichte und Datensätze zeitlich unbegrenzt, sofern „angemessene Geheimhaltungsmaßnahmen“ (Zugriffskontrollen, NDAs, Verschlüsselung) nachweisbar sind. Gegen eigenständige Entwicklung oder zulässiges Reverse Engineering schützen sie jedoch nicht.',
      hi: 'व्यापार रहस्य (Trade Secrets) सर्वर-साइड एल्गोरिदम, मॉडल वेट्स और डेटासेट को अनिश्चित काल तक सुरक्षित रख सकते हैं, बशर्ते कंपनी "उचित सुरक्षा उपाय" (RBAC, एन्क्रिप्शन, NDA, PIIA) लागू करे। हालांकि, यह स्वतंत्र रूप से किए गए आविष्कार या वैध रिवर्स इंजीनियरिंग को नहीं रोकता।',
      ja: '営業秘密（Trade Secret）は、秘密管理性（アクセス制御、NDA、暗号化等）と有用性・非公知性を満たす限り、サーバー側アルゴリズムや学習済みモデル重み・データセットを無期限で保護できます。ただし独立開発や適法なリバースエンジニアリングには対抗できません。',
      zh: '商业秘密可无限期保护具有商业价值的非公开核心资产（如服务端算法、大模型权重、清洗后的数据集），前提是企业采取了“合理保密措施”（权限隔离、加密、NDA、员工离职审计）。但商业秘密无法阻止竞争对手的独立研发或合法反向工程。',
      pt: 'Segredos comerciais protegem indefinidamente algoritmos de servidor, pesos de modelos e datasets com valor comercial, desde que haja "medidas razoáveis" de sigilo (controle de acesso, criptografia, NDA). Contudo, não impedem engenharia reversa lícita ou desenvolvimento independente.',
    },
    sections: [
      {
        heading: 'What Qualifies as "Reasonable Measures" Under DTSA & EU Directive',
        content: 'Courts routinely dismiss trade secret claims when tech startups give all engineers unrestricted access to the entire monorepo or fail to label sensitive data. Under the US Defend Trade Secrets Act (DTSA) and the EU Trade Secrets Directive (2016/943), enforceable protection requires demonstrable technical and legal safeguards.',
        guidanceBullets: [
          'Enforce least-privilege repository & S3 bucket permissions (RBAC), MFA, and audit logs on model weights and training pipelines.',
          'Mark sensitive architecture docs and datasets as "CONFIDENTIAL - PROPRIETARY TRADE SECRET".',
          'Require signed NDAs with vendors/beta testers and PIIAs with all employees/contractors, plus device-wipe and credential revocation during offboarding.',
        ],
      },
      {
        heading: 'Patent vs. Trade Secret Decision Matrix in Software',
        content: 'Patents require public disclosure 18 months after filing and last 20 years, but block independent inventors and reverse engineering. Trade secrets last forever while secret, cost no filing fees, and work best for non-observable backend logic (fraud scoring, recommendation weights, internal compiler optimizations).',
        guidanceBullets: [
          'Patent: client-visible UX mechanics, hardware-embedded protocols, compression standards, or easy-to-reverse-engineer edge features.',
          'Trade Secret: cloud-only inference tuning, curated RLHF datasets, proprietary hyperparameter heuristics, and fast-evolving ML pipelines.',
        ],
      },
    ],
  },
  {
    id: 'kb-trademarks-saas-brands',
    title: 'Trademarks, SaaS Naming Clearance & Domain Protection (Class 9 & 42)',
    category: 'Trademarks',
    jurisdiction: 'US/EU/Global',
    tags: ['trademark', 'brand', 'saas', 'nice class 9', 'nice class 42', 'madrid protocol', 'udrp', 'domain', 'github',
      'A designer creates a logo for a business without signing an ownership agreement. Who owns it?',
      'An AI-generated logo is being used as a business trademark. Is that okay?'],
    summary: 'Clearing and registering software/SaaS product names under Nice Classes 9 and 42, handling Madrid filings, and domain/handle disputes.',
    localizedSummaries: {
      en: 'Software and tech startups must clear product names across Nice Class 9 (downloadable software, mobile apps, SDKs) and Class 42 (SaaS, PaaS, AI-as-a-service, cloud APIs). Descriptive names (e.g., "FastCloudAPI") are weak or refused; coined/suggestive names get strongest protection. Use the WIPO Madrid Protocol for international filings and UDRP for cybersquatting domains.',
      es: 'Las empresas SaaS y de software deben registrar sus marcas en la Clase 9 de Niza (software descargable, apps) y Clase 42 (SaaS, APIs en la nube). Los nombres descriptivos suelen rechazarse; los nombres acuñados o evocadores ofrecen mayor protección. Use el Protocolo de Madrid para protección internacional.',
      fr: 'Les éditeurs de logiciels et SaaS doivent déposer leurs marques en Classe 9 (logiciels téléchargeables, apps) et Classe 42 (SaaS, cloud, API). Les noms purement descriptifs sont refusés ; privilégiez des noms distinctifs ou évocateurs et le Protocole de Madrid pour l’international.',
      de: 'Software- und SaaS-Anbieter sollten Marken in den Nizza-Klassen 9 (herunterladbare Software/Apps) und 42 (SaaS, Cloud-APIs) anmelden. Rein beschreibende Namen sind kaum schutzfähig; fantasievolle Namen bieten starken Schutz, international erweiterbar über das Madrider Protokoll.',
      hi: 'सॉफ्टवेयर और SaaS स्टार्टअप को अपने ब्रांड नाम Nice Class 9 (डाउनलोड करने योग्य सॉफ्टवेयर/ऐप्स) और Class 42 (SaaS, क्लाउड सेवाएँ) में पंजीकृत करने चाहिए। सामान्य या वर्णनात्मक नामों के बजाय विशिष्ट (distinctive) नाम चुनें और अंतरराष्ट्रीय सुरक्षा के लिए WIPO Madrid Protocol का उपयोग करें।',
      ja: 'ソフトウェア・SaaS企業はニース国際分類の第9類（ダウンロード可能なソフトウェア・アプリ）および第42類（SaaS・クラウド・API提供）での商標調査・出願が必要です。記述的表現は拒絶されやすいため造語や暗示的ネーミングを選び、海外展開にはマドリッドプロトコルを活用します。',
      zh: '软件和SaaS企业应在尼斯分类第9类（可下载软件、App、SDK）和第42类（SaaS、云计算、AI在线服务）进行商标检索与注册。纯描述性名称难以获准注册，建议选择臆造词或暗示性商标，并通过马德里体系进行全球布局。',
      pt: 'Startups de software e SaaS devem registrar marcas na Classe 9 de Nice (software baixável, apps) e Classe 42 (SaaS, APIs em nuvem). Nomes descritivos são fracos ou indeferidos; prefira nomes cunhados/sugestivos e utilize o Protocolo de Madri para expansão global.',
    },
    sections: [
      {
        heading: 'Nice Classification & Clearance Before Launch',
        content: 'Registering a domain name or incorporating a company does NOT grant trademark rights. Before shipping a product or publishing a major open-source repo, search USPTO TESS, EUIPO eSearch, WIPO Global Brand Database, plus npm/PyPI/GitHub/App Store namespaces to avoid likelihood-of-confusion cease-and-desist letters.',
        guidanceBullets: [
          'File in Class 9 for downloadable binaries/mobile apps/desktop tools and Class 42 for hosted SaaS/cloud APIs.',
          'Publish a clear Trademark Policy for open-source projects explaining how forks may reference the project name (nominative fair use) without implying official endorsement.',
        ],
      },
      {
        heading: 'Domain Disputes (UDRP) & Defensive Registration',
        content: 'If a bad-faith actor registers your trademarked SaaS name as a .com or .ai domain to extort payment or phish users, the Uniform Domain-Name Dispute-Resolution Policy (UDRP) provides an administrative arbitration path without full court litigation.',
        guidanceBullets: [
          'Secure trademark rights early so you can prove prior rights in UDRP or GitHub/App Store takedown requests.',
        ],
      },
    ],
  },
  {
    id: 'kb-tech-contracts-startup-ip',
    title: 'Startup IP Hygiene, Contractor Assignments (PIIA) & SaaS IP Clauses',
    category: 'Tech Contracts',
    jurisdiction: 'US/EU/Global',
    tags: ['contractor', 'freelancer', 'piia', 'assignment', 'work made for hire', 'saas agreement', 'indemnification', 'due diligence', 'background ip'],
    summary: 'Avoiding fatal chain-of-title gaps with contractors, co-founders, university IP, and enterprise SaaS IP indemnification clauses.',
    localizedSummaries: {
      en: 'Under US and many global copyright laws, software written by an independent contractor is NOT automatically a "work made for hire"—even if paid in full—unless there is an explicit written IP assignment using present-tense language ("hereby assigns"). Founders must also separate Background IP from Foreground IP in SaaS contracts and prepare clean OSS + PIIA records for investor due diligence.',
      es: 'El código desarrollado por contratistas independientes no pertenece automáticamente a la empresa sin una cesión expresa por escrito en presente ("cede por el presente"). En contratos SaaS empresariales, separe la PI previa (Background IP) de la PI generada (Foreground IP) y mantenga un historial limpio para due diligence.',
      fr: 'Le code écrit par un prestataire externe n’appartient pas automatiquement à l’entreprise sans une clause écrite et explicite de cession de droits (précisant l’étendue, la durée et le territoire). Distinguez bien le Background IP du Foreground IP dans les contrats SaaS.',
      de: 'Von freien Mitarbeitern (Contractors) programmierter Code geht nicht automatisch auf das Unternehmen über—es bedarf einer ausdrücklichen schriftlichen Rechteeinräumung bzw. Übertragung. Trennen Sie in SaaS-Verträgen sauber zwischen Background IP und Foreground IP für Investoren-Due-Diligence.',
      hi: 'स्वतंत्र ठेकेदारों (freelancers/contractors) द्वारा लिखा गया कोड भुगतान करने पर भी स्वतः कंपनी का नहीं होता—स्पष्ट लिखित IP असाइनमेंट ("hereby assigns") अनिवार्य है। एंटरप्राइज SaaS अनुबंधों में Background IP और Foreground IP को स्पष्ट रूप से अलग रखें।',
      ja: '業務委託（フリーランス・外注）が作成したコードは、対価を支払っても自動的に発注者に帰属しません。書面による明示的な著作権・知財譲渡条項（翻案権・二次的著作物利用権を含む）が必須です。SaaS契約では既存知財（Background IP）と新規開発知財（Foreground IP）を明確に区分してください。',
      zh: '外包或自由职业者编写的代码，即便已全额付款，若无明确的书面知识产权转让条款（明确“特此转让”及全部财产权），归属权通常仍归开发者而非公司。SaaS企业合同中应清晰界定背景知识产权（Background IP）与前景知识产权（Foreground IP），以顺利通过融资尽职调查。',
      pt: 'Código escrito por freelancers/terceirizados não pertence automaticamente à empresa sem cessão expressa por escrito. Em contratos SaaS corporativos, separe claramente Background IP de Foreground IP e mantenha registros de PIIA e SBOM prontos para due diligence.',
    },
    sections: [
      {
        heading: 'Chain-of-Title Pitfalls (Contractors, Co-Founders & Universities)',
        content: 'The #1 deal-breaker in venture financing and M&A IP due diligence is missing IP assignment from an early co-founder, contractor, or student researcher. Furthermore, "agrees to assign in the future" can fail if a third party takes rights later (Stanford v. Roche); contracts should state the developer "hereby assigns" all present and future IP.',
        guidanceBullets: [
          'Execute CIIAA/PIIA agreements with present-tense assignment ("hereby assigns") and moral-rights waivers where permitted.',
          'Verify co-founders did not write MVP code on employer laptops, on company time, or using university grant resources (Bayh-Dole / university tech-transfer claims).',
        ],
      },
      {
        heading: 'Enterprise SaaS Agreements: Background vs. Foreground IP & Indemnity',
        content: 'Enterprise customers often ask for ownership of custom integrations or AI fine-tunes. SaaS vendors must retain ownership of their core platform, generalized improvements, and anonymized telemetry (Background IP & Platform Improvements), granting customers only a subscription license to use the service while the customer retains ownership of Customer Data and Outputs.',
        guidanceBullets: [
          'Cap third-party IP indemnification liability or carve out claims caused by customer data, unsupported modifications, or unauthorized combinations.',
          'Explicitly clarify that customer inputs are not used to train shared multi-tenant foundation models unless opted in.',
        ],
      },
    ],
  },
  {
    id: 'kb-datasets-tdm-eu-ai-act',
    title: 'Training Datasets, Database Rights, TDM & EU AI Act IP Transparency',
    category: 'Data & AI Governance',
    jurisdiction: 'EU/Global',
    tags: ['dataset', 'database right', 'sui generis', 'tdm', 'text and data mining', 'eu ai act', 'scraping', 'robots.txt'],
    summary: 'Navigating EU sui generis database rights, Text & Data Mining (TDM) opt-outs, web scraping legality, and EU AI Act copyright transparency.',
    localizedSummaries: {
      en: 'In the EU, curated datasets may qualify for copyright and/or the 15-year sui generis Database Right. Commercial AI training under the EU DSM Directive Art. 4 TDM exception is allowed only on lawfully accessible content where rightsholders have not reserved rights via machine-readable opt-outs (e.g., robots.txt, TDMRep). The EU AI Act also mandates a copyright compliance policy and training-data summary for general-purpose AI models.',
      es: 'En la UE, los datasets pueden estar protegidos por el derecho sui generis de bases de datos. La excepción de Minería de Textos y Datos (TDM, Art. 4) permite entrenar IA comercialmente salvo que el titular haya reservado derechos de forma legible por máquina (robots.txt). El Reglamento de IA de la UE exige transparencia sobre datos de entrenamiento.',
      fr: 'Dans l’UE, les jeux de données peuvent bénéficier du droit sui generis sur les bases de données. L’exception TDM commerciale (art. 4 directive DSM) s’applique aux contenus licitement accessibles n’ayant pas fait l’objet d’un opt-out lisible par machine. L’AI Act impose aussi une politique de conformité au droit d’auteur.',
      de: 'In der EU können kuratierte Datensätze durch das Sui-generis-Datenbankrecht geschützt sein. Kommerzielles KI-Training über die TDM-Schranke (Art. 4 DSM-RL) ist nur zulässig, wenn kein maschinenlesbarer Nutzungsvorbehalt (Opt-out, z. B. robots.txt) vorliegt. Der EU AI Act verlangt zudem eine Urheberrechts-Policy.',
      hi: 'यूरोपीय संघ में डेटासेट को डेटाबेस अधिकार (sui generis right) प्राप्त हो सकता है। वाणिज्यिक AI प्रशिक्षण के लिए TDM नियम केवल तभी लागू होते हैं जब सामग्री कानूनी रूप से सुलभ हो और कॉपीराइट धारक ने मशीन-पठनीय ऑप्ट-आउट (जैसे robots.txt) न लगाया हो। EU AI Act प्रशिक्षण डेटा सारांश भी अनिवार्य करता है।',
      ja: 'EUではデータベース権（sui generis権）やDSM指令第4条のテキスト・データマイニング（TDM）例外が重要であり、著作権者が機械可読なオプトアウト（robots.txt等）を表明していない適法アクセス可能なデータのみ商用学習が認められます。日本では著作権法30条の4が比較的広いTDM例外を提供しています（ただし著作権者の利益を不当に害する場合を除く）。',
      zh: '在欧盟，经过实质性投入构建的数据集受特殊数据库权（sui generis）保护。商业AI训练援引文本与数据挖掘（TDM）例外时，必须尊重权利人通过机器可读方式（如robots.txt）声明的退出保留（opt-out）。欧盟《人工智能法案》还要求通用AI模型披露训练数据合规摘要。',
      pt: 'Na UE, datasets podem ter proteção pelo direito sui generis de bases de dados. O treinamento comercial de IA pela exceção de Mineração de Texto e Dados (TDM) só é permitido em conteúdo acessível licitamente e sem opt-out legível por máquina (robots.txt). O EU AI Act exige política de conformidade autoral.',
    },
    sections: [
      {
        heading: 'Web Scraping, TDM Exceptions & Multi-Jurisdiction Rules',
        content: 'Jurisdictions diverge sharply on AI training data: Japan Copyright Act Art. 30-4 broadly allows non-enjoyment TDM unless it unreasonably prejudices copyright owner interests; Singapore provides a computational data analysis exception with lawful access; the EU requires honoring machine-readable opt-outs under DSM Art. 4; the US evaluates fair use case-by-case (transformative purpose vs. market substitution). Bypassing paywalls or authentication violates computer misuse laws (CFAA) regardless of copyright.',
        guidanceBullets: [
          'Maintain provenance logs (URL, timestamp, license tag, robots.txt state) for every scraped or licensed dataset.',
          'Never bypass authentication, CAPTCHAs, or paywalls during dataset acquisition.',
          'Publish a transparent Copyright Compliance Policy & Dataset Summary if deploying GPAI models into the EU market.',
        ],
      },
    ],
  },
  {
    id: 'kb-prior-art-fto-strategy',
    title: 'Prior Art Searching, Freedom to Operate (FTO) & Global Filing Strategy',
    category: 'Patents',
    jurisdiction: 'Global',
    tags: ['prior art', 'fto', 'freedom to operate', 'provisional', 'pct', 'wipo', 'patent search', 'grace period'],
    summary: 'Distinguishing patentability searches from Freedom-to-Operate (FTO) clearance and timing provisional/PCT filings around product launches.',
    localizedSummaries: {
      en: 'A patentability search asks "Can we patent our software?", while a Freedom-to-Operate (FTO) search asks "Do we infringe someone else’s active patent by shipping?" File at least a provisional application before public demos or open-source releases because Europe, China, India, and Japan enforce strict absolute novelty with narrow/no general grace periods.',
      es: 'La búsqueda de patentabilidad evalúa si su software es nuevo; la búsqueda de Libertad de Operación (FTO) verifica si infringe patentes activas de terceros. Presente al menos una solicitud provisional antes de publicar demos o repositorios debido a la novedad absoluta en Europa, China e India.',
      fr: 'La recherche de brevetabilité vérifie si vous pouvez breveter votre invention ; la liberté d’exploitation (FTO) vérifie que vous ne contrefaites pas de brevets actifs tiers. Déposez avant toute divulgation publique (dépôt provisoire ou prioritaire) en raison de la nouveauté absolue en Europe et en Asie.',
      de: 'Eine Patentfähigkeitsrecherche prüft eigene Anmeldechancen; eine Freedom-to-Operate-Analyse (FTO) prüft, ob fremde aktive Patente verletzt werden. Wegen der strengen absoluten Neuheit in Europa, Indien und China muss die Erstanmeldung vor jeder Veröffentlichung erfolgen.',
      hi: 'पेटेंटेबिलिटी खोज बताती है कि क्या आप नया पेटेंट प्राप्त कर सकते हैं, जबकि Freedom-to-Operate (FTO) जांच यह देखती है कि आपका उत्पाद किसी अन्य के सक्रिय पेटेंट का उल्लंघन तो नहीं कर रहा। यूरोप, भारत और चीन में सार्वजनिक लॉन्च से पहले फाइलिंग करना आवश्यक है।',
      ja: '特許性調査は「自社技術が特許になるか」、FTO（クリアランス）調査は「他社特許を侵害しないか」を確認するものです。欧州・中国・インド等では公開発表で新規性を喪失するため、製品公開やOSS公開前に優先権出願・仮出願を済ませることが不可欠です。',
      zh: '可专利性检索评估“我方技术能否获批专利”，而自由实施（FTO）检索评估“产品上线是否侵犯他人有效专利”。由于欧洲、中国、印度等地实行严格的绝对新颖性原则，务必在公开发布、开源或论文发表前完成优先权/临时专利申请。',
      pt: 'A busca de patenteabilidade avalia se você pode patentear sua solução; a análise de Liberdade de Operação (FTO) verifica se seu produto infringe patentes ativas de terceiros. Protocole ao menos um pedido provisório antes de lançamentos públicos para não perder a novidade absoluta.',
    },
    sections: [
      {
        heading: 'Provisional -> 12-Month PCT -> 30-Month National Phase Timeline',
        content: 'Software startups commonly file a thorough provisional application (Day 0) before public launch, iterate for up to 12 months, and then file a non-provisional + PCT international application at Month 12. The PCT delays expensive national-phase translations and local filings across 150+ countries until Month 30 (or 31 in EPO/India), giving startups time to validate product-market fit and raise capital.',
        guidanceBullets: [
          'Do not treat a 2-page marketing slide deck as a provisional patent—claims are only supported by technical architecture actually described in the filing.',
          'Run an FTO check in target revenue countries (US, DE, UK, JP, IN) before enterprise rollouts or Series A/B fundraising.',
        ],
      },
    ],
  },
];
