/**
 * Extended curated knowledge base, part 3.
 * Patent enforcement, patentability outside core regions, designs/utility models,
 * AI inventorship, prosecution logistics and government procurement IP.
 */

export const KNOWLEDGE_BASE_PART_3 = [
  {
    id: 'kb-patent-enforcement',
    title: 'Patent Enforcement: Litigation, Damages and Injunctive Relief',
    category: 'Patents',
    jurisdiction: 'US/EU/India',
    tags: ['patent enforcement', 'litigation', 'damages', 'injunction', 'reasonable royalty', 'lost profits', 'FRAND', 'SEP', 'willful infringement'],
    summary: 'How patent infringement litigation works in major jurisdictions: damages calculations (reasonable royalty vs. lost profits), injunction standards, willful infringement enhancements, and FRAND/SEP-specific defenses.',
    localizedSummaries: {
      en: 'Patent infringement litigation can result in damages measured by reasonable royalty or lost profits, plus injunctive relief. Willful infringement can lead to treble damages in the US. In Europe, national courts have discretion on injunctions after harmonisation efforts. India follows a similar framework but with lower damage awards and a stronger focus on interlocutory injunctions.',
      es: 'La infracción de patente puede dar lugar a daños calculados por regalía razonable o lucro cesante, más medidas cautelares. La infracción dolosa puede triplicar los daños en EE. UU. En Europa los tribunales nacionales tienen discreción sobre las medidas cautelares. India sigue un marco similar, con indemnizaciones más bajas y mayor peso de las medidas cautelares.',
      fr: 'La contrefaçon de brevet peut donner lieu à des dommages-intérêts calculés sur une redevance raisonnable ou un manque à gagner, ainsi qu’à des mesures provisoires. La contrefaçon intentionnelle peut tripler les dommages aux États-Unis. En Europe, les tribunaux nationaux disposent d’un pouvoir d’appréciation. L’Inde suit un cadre comparable, avec des indemnités plus faibles et un recours plus fréquent aux mesures provisoires.',
      de: 'Patentverletzung kann zu Schadensersatz nach angemessener Lizenzgebühr oder entgangenem Gewinn sowie zu Unterlassungsansprüchen führen. Vorsätzliche Verletzung kann in den USA zu dreifachem Schadensersatz führen. In Europa haben nationale Gerichte Ermessen bei Unterlassungen. Indien folgt einem ähnlichen Rahmen mit niedrigeren Beträgen und stärkerem Gewicht einstweiliger Verfügungen.',
      hi: 'पेटेंट उल्लंघन में उचित रॉयल्टी या हुए मुनाफे के नुकसान के आधार पर हर्जाना और निषेधाज्ञा मिल सकती है। अमेरिका में जानबूझकर उल्लंघन पर हर्जाना तीन गुना तक हो सकता है। यूरोप में राष्ट्रीय अदालतों के पास निषेधाज्ञा पर विवेक है। भारत में ढांचा समान है, लेकिन हर्जाना कम और अंतरिम निषेधाज्ञा पर अधिक जोर है।',
      ja: '特許侵害訴訟では、相当な実施料または逸失利益による損害賠償と差止めが認められ得ます。米国では故意侵害により3倍賠償となる場合があります。欧州では各国裁判所に差止めの裁量があります。インドは同様の枠組みですが、賠償額は低く、仮処分の比重が高いです。',
      zh: '专利侵权诉讼可判令按合理许可费或利润损失赔偿，并给予禁令救济。在美国，故意侵权可导致三倍损害赔偿。欧洲各国法院对禁令有裁量权。印度框架类似，但赔偿额较低，更倚重临时禁令。',
      pt: 'A infração de patente pode gerar perdas e danos calculados por royalty razoável ou lucros cessantes, além de tutela inibitória. A infração dolosa pode triplicar os danos nos EUA. Na Europa, os tribunais nacionais têm discricionariedade sobre liminares. A Índia segue estrutura semelhante, com indenizações menores e maior peso das liminares.',
    },
    sections: [
      {
        heading: 'Damages: Reasonable Royalty vs. Lost Profits',
        content: `| Jurisdiction | Reasonable Royalty | Lost Profits |
|---|---|---|
| United States | Default measure; juries often use a 25% rule of thumb as a starting point; determined by expert testimony | Requires proof that, but for the infringement, the patent owner would have made the sales; must subtract non-infringing alternatives |
| Europe (Germany, UK, France) | Typically 2-3% of net sales for standard-essential patents; courts have discretion | Requires a causal link between the infringement and the lost sales |
| India | Lower rates, often 1-2% of net sales; discretion of the court | Rarely awarded; the plaintiff must prove direct loss |`,
        guidanceBullets: [
          "In the US, retain a damages expert early — the reasonable royalty rate is contested in almost every case.",
          "In Europe, document causation carefully: courts are strict about what counts as lost profits.",
          "In India, interlocutory injunctions are more commonly granted than final damages awards.",
        ],
      },
      {
        heading: 'Injunction Standards',
        content: `| Jurisdiction | Standard for a Permanent Injunction |
|---|---|
| United States | eBay v MercExchange: infringement plus irreparable injury, balance of hardships favouring the plaintiff, and no disservice to the public interest; courts often award royalties only |
| Europe (Germany) | Discretionary; likelihood of continued infringement plus balancing of hardships; injunctions are common for standard-essential patents where FRAND terms are unavailable |
| Europe (UK) | Similar discretion after Brexit; the Patents Court applies a balance of hardships |
| India | Interlocutory injunctions on a prima facie case plus balance of convenience; permanent injunctions are rarer |`,
        guidanceBullets: [
          "In the US, show both monetary harm and irreparable injury such as loss of market share or reputational damage.",
          "In India, an interlocutory injunction can stop ongoing infringement while the case proceeds.",
          "For standard-essential patents in Europe, the availability of FRAND terms often decides the injunction.",
        ],
      },
      {
        heading: 'Willful Infringement and Enhancements',
        content: `| Jurisdiction | What Constitutes Willfulness |
|---|---|
| United States | Deliberate infringement despite known risk, copying, failure to run a freedom-to-operate search, or ignoring a cease-and-desist letter; up to treble damages |
| Europe | No treble damages, but courts may enhance awards where the infringement was deliberate and the patent was known |
| India | Knowing infringement: awareness of the patent plus continued use may enhance damages |`,
        guidanceBullets: [
          "Run a freedom-to-operate search before launching any product that may embody patented technology.",
          "Never ignore a cease-and-desist letter; prompt engagement can avoid a willfulness finding.",
          "Keep records of the search and of the design decisions made in response.",
        ],
      },
    ],
  },
  {
    id: 'kb-software-patent-india-3k',
    title: 'Software Patentability in India Under Section 3(k) of the Patents Act',
    category: 'Patents',
    jurisdiction: 'India',
    tags: ['india', 'section 3k', 'computer programme per se', 'technical effect', 'CRI guidelines', 'ferid allani', 'startup rebate'],
    summary: 'Complete guide to software patent eligibility in India: the Section 3(k) exclusion, the Ferid Allani judgment, CRI guidelines for demonstrating technical effect, and drafting and filing tips for Indian applications.',
    localizedSummaries: {
      en: 'Section 3(k) of the Indian Patents Act excludes computer programmes per se, but inventions demonstrating a technical effect or technical contribution are eligible. The Delhi High Court in Ferid Allani v Union of India clarified that per se does not bar all software: if the invention produces a technical effect such as improved security, faster indexing or real-time codec efficiency, it is patentable. The CRI guidelines require structural system improvements and a technical contribution rather than a method executed by a processor.',
      es: 'El artículo 3(k) de la ley india excluye los programas de ordenador en sí mismos, pero las invenciones con efecto técnico o contribución técnica son elegibles. El Tribunal Superior de Delhi en Ferid Allani aclaró que la expresión en sí no excluye todo el software: si hay efecto técnico, como seguridad mejorada o indexación más rápida, es patentable. Las directrices CRI exigen mejoras estructurales y contribución técnica.',
      fr: 'L’article 3(k) de la loi indienne exclut les programmes d’ordinateur en tant que tels, mais les inventions produisant un effet technique ou une contribution technique sont admissibles. La Haute Cour de Delhi (Ferid Allani) a précisé que l’expression en tant que tel n’exclut pas tout logiciel : un effet technique, comme une sécurité renforcée ou un indexage plus rapide, suffit. Les lignes directrices CRI exigent des améliorations structurelles et une contribution technique.',
      de: 'Abschnitt 3(k) des indischen Patentgesetzes schließt Computerprogramme als solche aus, doch Erfindungen mit technischem Effekt oder technischem Beitrag sind patentfähig. Der Delhi High Court (Ferid Allani) stellte klar, dass als solche nicht jede Software ausschließt: ein technischer Effekt wie verbesserte Sicherheit oder schnellere Indexierung genügt. Die CRI-Richtlinien verlangen strukturelle Systemverbesserungen und einen technischen Beitrag.',
      hi: 'भारतीय पेटेंट अधिनियम की धारा 3(k) कंप्यूटर प्रोग्राम को यथावत बाहर रखती है, लेकिन तकनीकी प्रभाव या तकनीकी योगदान वाले आविष्कार पेटेंट योग्य हैं। दिल्ली उच्च न्यायालय (फेरिद अल्लानी) ने स्पष्ट किया कि यथावत का अर्थ सभी सॉफ्टवेयर पर रोक नहीं है: सुरक्षा में सुधार या तेज इंडेक्सिंग जैसा तकनीकी प्रभाव पर्याप्त है। CRI दिशानिर्देश संरचनात्मक सुधार और तकनीकी योगदान मांगते हैं।',
      ja: 'インド特許法第3条(k)はコンピュータプログラムそれ自体を除外しますが、技術的効果や技術的寄与を示す発明は特許適格です。デリー高等裁判所（Ferid Allani）は、それ自体という文言がすべてのソフトウェアを排除するものではないと判示しました。セキュリティ向上や高速インデックスなど技術的効果があれば特許可能です。CRIガイドラインは構造的改善と技術的寄与を求めます。',
      zh: '印度专利法第3(k)条排除“计算机程序本身”，但具有技术效果或技术贡献的发明可以获权。德里高等法院在 Ferid Allani 案中明确，“本身”并不排除所有软件：只要产生技术效果（如安全性提升、索引更快），即可专利。CRI 指南要求体现结构性改进和技术贡献。',
      pt: 'O artigo 3(k) da lei indiana exclui programas de computador enquanto tais, mas invenções com efeito técnico ou contribuição técnica são elegíveis. O Tribunal Superior de Delhi (Ferid Allani) esclareceu que a expressão enquanto tal não barra todo software: havendo efeito técnico, como segurança aprimorada ou indexação mais rápida, há patenteabilidade. As diretrizes CRI exigem melhorias estruturais e contribuição técnica.',
    },
    sections: [
      {
        heading: 'What Section 3(k) Excludes',
        content: `| Excluded | Not excluded |
|---|---|
| Computer programme per se, without technical effect | Invention demonstrating a technical effect or technical contribution |
| Mathematical method as such | Application of mathematics solving a technical problem |
| Business method as such | Business method implemented to produce a technical effect |
| Algorithm as such | Algorithm with a concrete technical application |`,
        guidanceBullets: [
          "The key phrase is per se: pure software on general-purpose hardware is excluded, software with a technical effect is not.",
          "Ferid Allani confirms that per se does not mean in all circumstances.",
          "Examiners look for improved computer functionality, an improvement to other technology, or a technical effect outside the computer.",
        ],
      },
      {
        heading: 'Ferid Allani: Key Principles',
        content: `| Principle | Effect on drafting |
|---|---|
| Per se does not bar all software | Computer-implemented inventions are examined on their merits |
| Technical effect decides eligibility | State the technical problem and the measured improvement |
| CRI guidelines supplement the judgment | Use them as a prosecution checklist |
| Claims must highlight the technical contribution | Claim structural system improvements, not a method executed by a processor |`,
        guidanceBullets: [
          "Ferid Allani v Union of India (2019) is the leading Indian authority on software eligibility.",
          "Ask of every claim: does this produce a technical effect or is it just computing?",
          "Pair every functional limitation with a structural component.",
        ],
      },
      {
        heading: 'CRI Drafting Tips',
        content: `| Prefer | Avoid |
|---|---|
| Improved database indexing using a custom B-tree in processor memory | A method executed by a processor |
| Real-time video compression reducing bandwidth by 40% | A method of transmitting data |
| Hardware-enforced memory protection boundaries | A method of doing business on a computer |
| Faster file-system operations through cache management | A generic data processing method |`,
        guidanceBullets: [
          "Include a technical-effect statement in the specification summary.",
          "Use dependent claims to add technical effects if the independent claim is rejected.",
          "Avoid relative terms such as faster or better without measurable data.",
        ],
      },
      {
        heading: 'Filing Strategy for Startups',
        content: `| Step | Why it matters |
|---|---|
| File a provisional first | Secures the priority date while the product is built |
| Enter PCT within 12 months | Preserves global options; India allows 31-month national phase entry |
| File before public beta or open-sourcing | India applies absolute novelty with no general grace period |
| Pair with copyright registration | Cheap, fast evidence of ownership and creation date |`,
        guidanceBullets: [
          "File the provisional before any demo, conference talk or public repository release.",
          "Foreign applicants need an Indian patent agent.",
          "Draft to the CRI guidelines from the start so the granted claims remain enforceable.",
        ],
      },
    ],
  },
  {
    id: 'kb-enterprise-ai-governance',
    title: 'Enterprise AI Governance: EU AI Act Compliance and Best Practices',
    category: 'AI Governance',
    jurisdiction: 'Global',
    tags: ['ai governance', 'eu ai act', 'model card', 'data sheet', 'risk assessment', 'post-market monitoring', 'conformity assessment', 'ai-bom'],
    summary: 'Practical guide to EU AI Act compliance: risk tier assessment, model cards and data sheets, post-market monitoring, conformity assessment and an AI bill of materials.',
    localizedSummaries: {
      en: 'Enterprises deploying AI in the EU must assess the risk tier, document models thoroughly, monitor after deployment and prepare for conformity assessment. Key documents are a model card covering architecture, training data, performance and limitations, a data sheet covering source, collection and lineage, and an AI bill of materials covering models, versions, hashes and licences. Penalties reach EUR 30 million or 6% of global turnover.',
      es: 'Las empresas que despliegan IA en la UE deben evaluar el nivel de riesgo, documentar los modelos, monitorizar tras el despliegue y preparar la evaluación de conformidad. Los documentos clave son la ficha de modelo, la ficha de datos y la lista de materiales de IA con modelos, versiones, hashes y licencias. Las sanciones alcanzan 30 millones de euros o el 6% de la facturación mundial.',
      fr: 'Les entreprises déployant de l’IA dans l’UE doivent évaluer le niveau de risque, documenter les modèles, assurer une surveillance après mise sur le marché et préparer l’évaluation de conformité. Les documents clés sont la fiche modèle, la fiche données et la nomenclature IA couvrant modèles, versions, empreintes et licences. Les sanctions atteignent 30 millions d’euros ou 6% du chiffre d’affaires mondial.',
      de: 'Unternehmen, die KI in der EU einsetzen, müssen die Risikostufe bewerten, Modelle dokumentieren, nach dem Inverkehrbringen überwachen und die Konformitätsbewertung vorbereiten. Zentrale Unterlagen sind Model Card, Data Sheet und eine KI-Stückliste mit Modellen, Versionen, Hashes und Lizenzen. Bußgelder erreichen 30 Millionen Euro oder 6% des Weltumsatzes.',
      hi: 'EU में AI तैनात करने वाले उद्यमों को जोखिम स्तर का आकलन, मॉडल का दस्तावेजीकरण, तैनाती के बाद निगरानी और अनुरूपता मूल्यांकन की तैयारी करनी होती है। मुख्य दस्तावेज हैं मॉडल कार्ड, डेटा शीट और AI बिल ऑफ मटेरियल्स जिसमें मॉडल, संस्करण, हैश और लाइसेंस हों। जुर्माना 30 मिलियन यूरो या वैश्विक टर्नओवर के 6% तक है।',
      ja: 'EUでAIを展開する企業は、リスク区分の評価、モデルの文書化、市場投入後の監視、適合性評価の準備が必要です。主要文書はモデルカード、データシート、そしてモデル・バージョン・ハッシュ・ライセンスを記載したAI部品表です。制裁は最大3000万ユーロまたは全世界売上高の6%に達します。',
      zh: '在欧盟部署人工智能的企业必须评估风险等级、完整记录模型、开展上市后监测并准备合规评估。关键文件包括模型卡、数据表，以及涵盖模型、版本、哈希和许可证的 AI 物料清单。罚款最高可达 3000 万欧元或全球营业额的 6%。',
      pt: 'Empresas que implantam IA na UE devem avaliar o nível de risco, documentar os modelos, monitorar após a implantação e preparar a avaliação de conformidade. Os documentos-chave são o model card, a data sheet e a lista de materiais de IA com modelos, versões, hashes e licenças. As sanções chegam a 30 milhões de euros ou 6% do faturamento global.',
    },
    sections: [
      {
        heading: 'Risk Assessment Method',
        content: `| Step | Action | Output |
|---|---|---|
| 1 | Identify inputs, outputs, functionality and autonomy | Capability map |
| 2 | Map to the AI Act tier: prohibited, high, limited, minimal | Risk tier |
| 3 | Assess likelihood and severity of harm | Harm matrix |
| 4 | Choose technical, organisational and contractual mitigations | Mitigation plan |
| 5 | Record the assessment in the technical documentation | Assessment record |`,
        guidanceBullets: [
          "You cannot classify what you have not documented, so start with the capability map.",
          "If personal data is processed, run a GDPR assessment alongside the AI Act tier.",
          "Re-assess the tier whenever the model is updated or retrained.",
        ],
      },
      {
        heading: 'Model Card',
        content: `| Section | Contents |
|---|---|
| Model details | Architecture, version, developer, date |
| Training data | Source, collection method, preprocessing, lineage, volume |
| Performance | Benchmarks, per-group performance, failure modes, fairness metrics |
| Limitations | Known failures, out-of-scope inputs, ethical concerns |
| Intended use | Problem solved and target users |`,
        guidanceBullets: [
          "One card per model, not a generic AI policy.",
          "Include the artifact hash so the card matches the deployed model exactly.",
          "Publish the card with the model to support transparency duties.",
        ],
      },
      {
        heading: 'Data Sheet',
        content: `| Section | Contents |
|---|---|
| Source | Origin, collection method, licensing status |
| Context | Time range, geography, consent status, opt-outs honoured |
| Preprocessing | Cleaning, features, augmentation, normalisation |
| Lineage | Transformations, versions, who labelled the data |
| Quality | Completeness, label accuracy, class balance |`,
        guidanceBullets: [
          "High-risk systems need the data sheet in the conformity dossier.",
          "Keep a provenance trail from source to training set; regulators may audit it.",
          "Record the licence terms and any usage restrictions for third-party data.",
        ],
      },
      {
        heading: 'Post-Market Monitoring',
        content: `| Obligation | Requirement |
|---|---|
| Continuous monitoring | Track real-world performance after deployment |
| Incident reporting | Report serious incidents to the authority within the deadline |
| Performance records | Retain metrics over time |
| Change tracking | Record model, data and architecture changes and re-assess the tier |`,
        guidanceBullets: [
          "Monitoring is mandatory for high-risk systems.",
          "Track accuracy drift, false positive and negative rates, and user complaints.",
          "File a new conformity assessment before deploying a retrained model.",
        ],
      },
      {
        heading: 'AI Bill of Materials',
        content: `| Component | Track |
|---|---|
| Model | Name, version, hash, licence, owner, environment |
| Dataset | Name, version, hash, source, licence, personal-data flag |
| Compute | Hardware, framework and runtime versions |
| Dependencies | Libraries, versions and licences, including copyleft risk |`,
        guidanceBullets: [
          "Maintain the AI-BOM per release, not per project.",
          "Flag copyleft licences such as GPL and AGPL that reach derivatives.",
          "Generate it in CI so it never goes stale.",
        ],
      },
    ],
  },
  {
    id: 'kb-patent-prosecution-guide',
    title: 'Patent Prosecution Guide: Office Actions, Responses and Grant Strategies',
    category: 'Patents',
    jurisdiction: 'US/EU/India/China/Japan',
    tags: ['patent prosecution', 'office action', 'response strategy', 'grant', 'allowance', 'rejection', 'appeal', 'pph', 'examination'],
    summary: 'End-to-end guide to patent prosecution: filing, first office action, responding to rejections, continuation strategies, the Patent Prosecution Highway, and grant expectations across major jurisdictions.',
    localizedSummaries: {
      en: 'Patent prosecution is the exchange with the patent office to obtain a grant: filing, first office action, response, allowance. Common rejections concern novelty, inventive step or non-obviousness, subject-matter eligibility such as Section 101 or 3(k), and insufficient disclosure. Responses amend claims, add arguments and secondary evidence, or use continuations. The Patent Prosecution Highway accelerates examination where a corresponding claim set was already allowed. Typical timelines: US 2-3 years, Europe 3-4, India 2-3, China 2-4, Japan 3-5.',
      es: 'La tramitación de patentes es el intercambio con la oficina para obtener la concesión: solicitud, primer informe, respuesta y concesión. Los rechazos habituales son falta de novedad, falta de actividad inventiva, materia no elegible (artículo 101 o 3(k)) e insuficiencia de descripción. Las respuestas modifican reclamaciones y aportan argumentos y pruebas secundarias. La autopista de procesamiento acelera el examen. Plazos típicos: EE. UU. 2-3 años, Europa 3-4, India 2-3, China 2-4, Japón 3-5.',
      fr: 'La prosecution est l’échange avec l’office pour obtenir la délivrance : dépôt, premier rapport, réponse, délivrance. Les rejets portent sur la nouveauté, l’activité inventive, l’objet brevetable (article 101 ou 3(k)) et l’insuffisance de description. Les réponses modifient les revendications et apportent arguments et preuves secondaires. L’autoroute du traitement accélère l’examen. Délais typiques : États-Unis 2-3 ans, Europe 3-4, Inde 2-3, Chine 2-4, Japon 3-5.',
      de: 'Patentprüfung ist der Austausch mit dem Amt bis zur Erteilung: Anmeldung, erster Bescheid, Erwiderung, Erteilung. Häufige Zurückweisungen betreffen Neuheit, erfinderische Tätigkeit, Patentfähigkeit (Section 101 oder 3(k)) und unzureichende Offenbarung. Erwiderungen ändern Ansprüche und bringen Argumente und Sekundärbeweise. Die Patent Prosecution Highway beschleunigt die Prüfung. Übliche Laufzeiten: USA 2-3 Jahre, Europa 3-4, Indien 2-3, China 2-4, Japan 3-5.',
      hi: 'पेटेंट प्रोसिक्यूशन पेटेंट कार्यालय के साथ अनुदान प्राप्त करने की प्रक्रिया है: आवेदन, पहला कार्यालय पत्र, उत्तर, अनुदान। सामान्य अस्वीकृतियाँ नवीनता, आविष्कारशीलता, विषय-वस्तु पात्रता (धारा 101 या 3(k)) और अपर्याप्त प्रकटीकरण पर होती हैं। उत्तर में दावे संशोधित किए जाते हैं और तर्क व द्वितीयक साक्ष्य दिए जाते हैं। पेटेंट प्रोसिक्यूशन हाईवे परीक्षण तेज करता है। सामान्य समय: अमेरिका 2-3 वर्ष, यूरोप 3-4, भारत 2-3, चीन 2-4, जापान 3-5।',
      ja: '特許審査は、出願から最初の拒絶理由通知、応答、設定登録までのやり取りです。主な拒絶理由は新規性、進歩性、特許適格性（第101条や3(k)）、実施可能要件です。応答では請求項の補正、反論、二次的証拠を提出します。特許審査ハイウェイで審査を加速できます。標準的な期間は米国2〜3年、欧州3〜4年、インド2〜3年、中国2〜4年、日本3〜5年です。',
      zh: '专利审查是与专利局往来直至授权的全过程：申请、首次审查意见、答复、授权。常见驳回涉及新颖性、创造性、主题适格性（第101条或3(k)）以及公开不充分。答复包括修改权利要求、提出争辩和辅助证据。专利审查高速路可加快审查。典型周期：美国2-3年、欧洲3-4年、印度2-3年、中国2-4年、日本3-5年。',
      pt: 'A tramitação é a interlocução com o escritório até a concessão: depósito, primeiro parecer, resposta e concessão. As recusas comuns envolvem novidade, atividade inventiva, matéria patenteável (artigo 101 ou 3(k)) e descrição insuficiente. As respostas alteram reivindicações e trazem argumentos e provas secundárias. A via rápida de exame acelera a análise. Prazos típicos: EUA 2-3 anos, Europa 3-4, Índia 2-3, China 2-4, Japão 3-5.',
    },
    sections: [
      {
        heading: 'Key Stages',
        content: `| Stage | Action | Typical timing |
|---|---|---|
| Filing | Claims, specification, drawings, abstract | Month 0 |
| First office action | Examiner raises rejections or objections | Month 12-24 |
| Response | Argue patentability and amend claims | Within the statutory period |
| Allowance and grant | Claims found allowable and patent issued | Month 36-48 |
| Post-grant | Maintenance fees, validity review, enforcement planning | Year 1 onward |`,
        guidanceBullets: [
          "The first office action sets the tone for the whole prosecution.",
          "Missing a response deadline abandons the application.",
          "Do not narrow claims without a strategic reason, since narrowing limits later scope.",
        ],
      },
      {
        heading: 'Common Rejections and Responses',
        content: `| Rejection | Why it happens | Effective response |
|---|---|---|
| Lack of novelty | Prior art discloses every element | Distinguish features and amend to a narrower scope |
| Obviousness or inventive step | Prior art combines to reach the invention | Show unexpected results, long-felt need, commercial success, failure of others |
| Subject-matter eligibility | Abstract idea on a generic computer, or programme per se | Add technical-effect limitations and claim hardware interaction |
| Insufficient disclosure | Specification does not enable the invention | Add enabling examples, algorithms and comparative data |`,
        guidanceBullets: [
          "For eligibility rejections, a concrete technical-effect limitation is the strongest single amendment.",
          "Secondary evidence such as commercial success is often decisive on obviousness.",
          "Add algorithm flowcharts and hardware context for disclosure objections.",
        ],
      },
      {
        heading: 'Patent Prosecution Highway',
        content: `| Programme | Effect |
|---|---|
| Bilateral PPH | Accelerated examination where a corresponding claim set was allowed in the partner office |
| Global PPH | Multilateral network among major offices |
| Requirements | Claims must sufficiently correspond to the allowed claims |
| Timing | Request early, usually within a few months of the first action |`,
        guidanceBullets: [
          "File corresponding claims in the first office so they can be reused.",
          "PPH can cut examination from years to months.",
          "The allowed claims become the basis for fast-track examination in partner offices.",
        ],
      },
      {
        heading: 'Jurisdiction Notes',
        content: `| Jurisdiction | Notes |
|---|---|
| United States | 2-3 years average; post-grant review and inter partes review available |
| Europe (EPO) | 3-4 years; nine-month opposition after grant; unitary patent available |
| India | 2-3 years; request examination early; absolute novelty |
| China | 2-4 years; accelerated examination for priority technologies; local agent required |
| Japan | 3-5 years; examination request within 14 months; utility models available |`,
        guidanceBullets: [
          "In India, the examination clock starts only when the request is filed.",
          "Foreign applicants in China must use a local representative.",
          "In Japan, a utility model can protect incremental improvements quickly.",
        ],
      },
    ],
  },
];
