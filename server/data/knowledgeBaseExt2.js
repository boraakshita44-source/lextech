/**
 * Extended curated knowledge base, part 2 of 3.
 * Employee DPPDP Act, EU AI Act risk tiers, trademark prosecution,
 * OSS contribution, academic publishing and government procurement IP.
 */

export const KNOWLEDGE_BASE_PART_2 = [
  {
    id: 'kb-india-dpdp-act',
    title: 'India Digital Personal Data Protection Act 2024 (DPDP Act)',
    category: 'Data Protection',
    jurisdiction: 'India',
    tags: ['dpdp act', 'india', 'data privacy', 'consent', 'data principal', 'rights', 'fines', 'Data fiduciary', 'verifiable consent', 'audit'],
    summary: 'India\'s Digital Personal Data Protection Act 2024: scope, compliance obligations, data principal rights, cross-border transfer rules, and enforcement penalties.',
    localizedSummaries: {
      en: 'The DPDP Act 2024 applies to processing of digital personal data in India, whether collected offline or online. It grants data principals rights to correction, erasure and grievance filing. Data fiduciaries must obtain verifiable consent, provide notice of data breach within 72 hours, and store personal data within India unless a specific cross-border transfer exception applies. Fines up to ₹250 crore per breach for non-compliance.',
      es: 'La Ley India de Protección de Datos Personales Digitales 2024 se aplica al procesamiento de datos personales digitales en India, ya sea recopilados fuera de línea o en línea. Otorga a los principios de datos derechos a corrección, supresión y presentación de quejas. Los responsables del archivo deben obtener consentimiento verificable, proporcionar notificación de violación de datos en un plazo de 72 horas y almacenar datos personales en India a menos que se aplique una excepción específica de transferencia transfronteriza. Multas hasta ₹250 crore por incumplimiento por violación.',
      fr: 'La loi indienne sur la protection des données personnelles numériques 2024 s\'applique au traitement des données personnelles numériques en Inde, qu\'elles soient collectées hors ligne ou en ligne. Elle accorde aux principes de données des droits de correction, de suppression et de dépôt de plainte. Les responsables du fichier doivent obtenir un consentement vérifiable, fournir une notification de violation de données dans les 72 heures et stocker les données personnelles en Inde, sauf si une exception spécifique de transfert transfrontalier s\'applique. Amendes jusqu\'à 250 crores de roupies par violation pour non-respect.',
      de: 'Das indische DPDP-Gesetz 2024 gilt für die Verarbeitung personenbezogener Daten in Indien, ob offline oder online erhoben. Es gewährt Datenprinzipalen Rechte auf Berichtigung, Löschung und Beschwerdeerhebung. Datenverantwortliche müssen verifizierbare Zustimmung einholen, Datenpanne innerhalb von 72 Stunden melden und personenbezogene Daten in Indien speichern, es sei denn, eine bestimmte Cross-Border-Transfer-Ausnahme gilt. Bußgelder bis zu 250 Crore pro Verstoß bei Nichteinhaltung.',
      hi: 'डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम 2024 (DPDP अधिनियम) भारत में व्यक्तिगत डेटा के प्रसंस्करण पर लागू होता है, चाहे वह ऑफ़लाइन या ऑनलाइन संग्रहीत किया गया हो। इसमें डेटा प्रमुखों को सुधार, मिटाने और शिकायत दाखिल करने का अधिकार दिया गया है। डेटा फिदुशियारों को सत्यापनीय सहमति प्राप्त करनी चाहिए, डेटा उल्लंघन के बारे में 72 घंटे के भीतर सूचना देनी चाहिए, और जब तक कोई विशिष्ट क्रॉस-बॉर्डर ट्रांसफर अपवाद लागू न हो, व्यक्तिगत डेटा भारत के भीतर संग्रहीत करना चाहिए। प्रति उल्लंघन ₹250 करोड़ तक का जुर्माना।',
      ja: 'インドの個人データ保護法2024（DPDP法）は、オフラインまたはオンラインで収集された場合にも、インドで処理されるデジタル個人データに適用されます。データ主体に訂正、削除、苦情申し立ての権利を付与します。データファイドゥシャリは検証可能な同意を取得し、72時間以内のデータ侵害通知を提供し、個人データをインド国内に保存する必要があります。特定の国境を越える転送例外が適用されない限り。1件の違反につづき最大250クロールの罰金。',
      zh: '印度2024年《数字个人数据保护法》（DPDP法）适用于在印度处理的数字个人数据，无论是否离线或在线收集。赋予数据主体更正、删除和投诉提交的权利。数据管辖人必须获得可验证的同意，在72小时内提供数据泄露通知，并在未适用特定跨境转让例外的情况下在印度存储个人数据。不合规每次违规最高罚款250亿卢比。',
      pt: 'A Lei India de Proteção de Dados Pessoais Digitais 2024 aplica-se ao processamento de dados pessoais digitais na Índia, quer tenham sido coletados offline ou online. concede direitos aos titulares de dados de correção, apagamento e registro de reclamação. Os responsáveis pelo arquivo devem obter consentimento verificável, fornecer notificação de violação de dados dentro de 72 horas e armazenar dados pessoais na Índia, a menos que se aplique uma exceção específica de transferência transfronteiriça. Multas de até ₹250 crore por violação de não conformidade.',
    },
    sections: [
      {
        heading: 'Scope and Territorial Applicability',
        content: 'The DPDP Act applies to processing of digital personal data occurring in India, whether collected offline or online. It also applies to processing outside India if it is in connection with any activity of offering goods or services to data principals in India. The Act does not apply to personal data processed for personal or household purposes.',
        guidanceBullets: [
          'If you offer products or services to users in India (even free apps), the DPDP Act likely applies.',
          'Anonymous data (where identity cannot be reasonably ascertained) is not covered.',
          'Publicly available data may be processed under specific conditions.',
        ],
      },
      {
        heading: 'Data Principal Rights',
        content: 'Every individual whose personal data is processed is a "data principal". Rights include:\n- **Right to correction**: Request correction of incomplete or inaccurate personal data.\n- **Right to erasure**: Request deletion of personal data, subject to exceptions.\n- **Right to grievance filing**: Lodge a complaint with the Data Protection Board if rights are violated.\n- **Right to transparency**: Be informed about the personal data being processed and the purpose.',
        guidanceBullets: [
          'Implement a portal or dashboard where data principals can exercise their rights.',
          'Must respond to erasure and correction requests within 48 days.',
          'Maintain audit logs of all rights-exercise events.',
        ],
      },
      {
        heading: 'Consent and Notice Requirements',
        content: 'Data fiduciaries must obtain "verifiable consent" before processing personal data. Consent must be specific, informed, and unconditional. Notice must include: (a) the personal data being processed, (b) the purpose of processing, (c) the manner of exercising data principal rights, and (d) the name and contact details of the data fiduciary.',
        guidanceBullets: [
          'Consent must be "verifiable" — maintain records of how and when consent was obtained.',
          'Consent should be granular — separate consent for separate processing activities.',
          'Users must be able to withdraw consent as easily as they gave it.',
          'Privacy by design: default settings should be privacy-enhancing.',
        ],
      },
      {
        heading: 'Cross-Border Data Transfer Rules',
        content: 'Personal data can be transferred outside India only if:\n1. The destination country has been notified by the Central Government as providing "adequate protection", OR\n2. The transfer is subject to specific contract clauses approved by the Data Protection Board, OR\n3. The transfer is necessary for the performance of a contract between the data principal and data fiduciary, OR\n4. The data principal has given explicit consent for the specific cross-border transfer.',
        guidanceBullets: [
          'Most startups should store personal data within India to avoid complex cross-border compliance.',
          'If transferring abroad, document the legal basis for the transfer.',
          'The Central Government maintains a notified list of "safe" countries — check before designing architecture.',
        ],
      },
      {
        heading: 'Enforcement, Penalties and Data Protection Board',
        content: 'The Central Government will establish a "Data Protection Board" to investigate complaints and enforce the Act. Penalties:\n- **Up to ₹200 crore** for failure to comply with any of the provisions.\n- **Up to ₹250 crore** for failure to notify a data breach within the prescribed time.\n- **Up to ₹250 crore** for processing personal data in violation of the Act\'s provisions.\n- The Board can direct erasure or blocking of personal data.',
        guidanceBullets: [
          'Appoint a Data Protection Officer (DPO) if processing sensitive personal data or processing at scale.',
          'Maintain breach notification procedures: detect → assess → notify within 72 hours.',
          'Keep records of all data processing activities for accountability.',
        ],
      },
    ],
  },
  {
    id: 'kb-eu-ai-act-risk-tiers',
    title: 'EU AI Act Risk Tiers: Classification & Compliance Obligations',
    category: 'AI Governance',
    jurisdiction: 'EU',
    tags: ['eu ai act', 'risk tier', 'unacceptable', 'high', 'limited', 'minimal', 'general purpose', 'compliance', 'penalty'],
    summary: 'Classification of AI systems under the EU AI Act: unacceptable risk (prohibited), high risk (strict conformity assessment), limited risk (transparency), and minimal risk (no specific obligations). Penalties up to €30 million or 6% of global annual turnover.',
    localizedSummaries: {
      en: 'The EU AI Act categorises AI systems into four risk tiers. Unacceptable-risk AI (e.g., subliminal techniques, social scoring, real-time remote biometric identification in public spaces) is prohibited. High-risk AI (e.g., biometric identification, critical infrastructure, recruitment, creditworthiness) requires a conformity assessment before market placement. Limited-risk AI (e.g., chatbots, deepfakes) requires transparency obligations. Minimal-risk AI (e.g., spam filters, video games) has no specific obligations under the Act.',
      es: 'El Reglamento Europeo de IA categoriza los sistemas de IA en cuatro niveles de riesgo. IA de riesgo inaceptable (por ejemplo, técnicas subliminales, puntuación social, identificación biométrica remota en tiempo real en espacios públicos) está prohibida. IA de alto riesgo (por ejemplo, identificación biométrica, infraestructura crítica, reclutamiento, solvencia) requiere una evaluación de conformidad antes de la colocación en el mercado. IA de riesgo limitado (por ejemplo, chatbots, deepfakes) requiere obligaciones de transparencia. IA de riesgo mínimo (por ejemplo, filtros anti-spam, videojuegos) no tiene obligaciones específicas.',
      fr: 'Le règlement européen sur l\'IA classe les systèmes d\'IA en quatre niveaux de risque. IA à risque inacceptable (par ex., techniques subliminales, notation sociale, identification biométrique en temps réel dans l\'espace public) est interdite. IA à risque élevé (par ex., identification biométrique, infrastructures critiques, recrutement, solvabilité) nécessite une évaluation de conformité avant la mise sur le marché. IA à risque limité (par ex., chatbots, deepfakes) fait l\'obligation de transparence. IA à risque minimal (par ex., filtres anti-spam, jeux vidéo) ne fait l\'obligation spécifique.',
      de: 'Die EU-KI-Verordnung kategorisiert KI-Systeme in vier Risikostufen. Unakzeptables Risiko (z. B. suggestive Techniken, Sozialbewertung, Echtzeit-Remote-Biometrie-Öffentlichkeit) ist verboten. Hochrisiko-KI (z. B. Biometrie, kritische Infrastruktur, Personalgewinnung, Bonität) erfordert eine Konformitätsbewertung vor dem Markteintritt. Eingeschränktes Risiko (z. B. Chatbots, Deepfakes) hat Transparenzpflichten. Minimales Risiko (z. B. Spam-Filter, Videospiele) hat keine spezifischen Pflichten.',
      hi: 'यूरोपीय संघ का AI अधिनियम AI प्रणालियों को चार जोखिम tier में वर्गीकृत करता है। अवांछित जोखिम (उदाहरण के लिए, अंतर्निहित तकनीक, सामाजिक स्कोरिंग, सार्वजनिक स्थानों पर वास्तविक समय दूरदराज 생物 पहचान) है प्रतिबंधित। उच्च जोखिम (उदाहरण के लिए, जीव पहचान, महत्वपूर्ण अवसंरचना, भर्ती, ऋण योग्यता) को बाजार में रखने से पहले conformal आकलन की आवश्यकता है। सीमित जोखिम (उदाहरण के लिए, chatbots, deepfakes) को पारदर्शिता दायित्वों का पालन करना चाहिए। न्यूनतम जोखिम (उदाहरण के लिए, स्पैम फ़िल्टर, वीडियो गेम) के अंतर्गत कोई विशिष्ट दायित्व नहीं।',
      ja: 'EU AI ActはAIシステムを4つのリスクティアに分類します。不適切なリスク（例：潜在的技術、ソーシャルスコアリング、公開空間でのリアルタイム遠隔生体認証）は禁止されています。高リスク（例：生体認証、重要インフラ、採用、信用力）は市場投入前に適合性評価が必要です。限定リスク（例：チャットボット、ディープフェイク）は透明性の義務があります。最小リスク（例：スパムフィルター、ビデオゲーム）は特別な義務なし。',
      zh: '欧盟人工智能法案将AI系统分为四个风险级别。不可接受风险（如潜在技术、社会评分、公共场所实时远程生物识别）被禁止。高风险（如生物识别、关键基础设施、招聘、信用评估）在上市前需要合规评估。有限风险（如聊天机器人、深度伪造）需要透明度义务。最小风险（如防 spam过滤器、视频游戏）无特定义务。',
      pt: 'O Regulamento Europeu de IA categoriza sistemas de IA em quatro níveis de risco. IA de risco inaceitável (ex.: técnicas subliminares, pontuação social, identificação biométrica em tempo real em espaços públicos) é proibida. IA de alto risco (ex.: biometria, infraestrutura crítica, recrutamento, crédito) requer avaliação de conformidade antes da colocação no mercado. IA de risco limitado (ex.: chatbots, deepfakes) tem obrigações de transparência. IA de risco mínimo (ex.: filtros anti-spam, videojogos) não tem obrigações específicas.',
    },
    sections: [
      {
        heading: 'The Four Risk Tiers',
        content: '| Tier | Examples | Obligations |\n|---|---|---|\n| Unacceptable (Prohibited) | Subliminal techniques, social scoring, real-time remote biometric ID in public spaces | Banned entirely; placing on market or putting into service is a criminal offence |\n| High Risk | Biometric ID, critical infrastructure, recruitment tools, creditworthiness assessment, medical devices | Conformity assessment (ISO 13485 for medical, IEC 62304 for software) before market placement; post-market monitoring; technical documentation; registry entry |\n| Limited Risk | Chatbots, deepfakes, AI-generated content, emotion recognition | Transparency: inform users they are interacting with AI; label AI-generated content;\n| Minimal Risk | Spam filters, video games, weather prediction, simple routing | No specific obligations under the AI Act (voluntary codes of conduct encouraged) |',
        guidanceBullets: [
          'When in doubt, assume High Risk — the cost of over-compliance is far less than the penalty of misclassification.',
          'Document the risk tier classification and the rationale in your AI model card.',
          'Plan for conformity assessment early — it can take 6-12 months for complex systems.',
        ],
      },
      {
        heading: 'Penalties for Non-Compliance',
        content: '| Violation Type | Penalty |\n|---|---|\n| Placing banned/unacceptable-risk AI on market | Up to €30 million or 6% of global annual turnover (whichever is higher) |\n| High-risk non-compliance (no conformity assessment) | Up to €20 million or 4% of global annual turnover |\n| Supplying incorrect information to regulators | Up to €10 million or 2% of global annual turnover |\n| SMEs (small/medium enterprises) | Penalties may be reduced, but not exempted |',
        guidanceBullets: [
          'The EU AI Act entered into force on 1 August 2025; most provisions apply from 2 August 2026.',
          'General-purpose AI models must comply from 2 August 2026.',
          'Keep compliance documentation for at least 5 years after the AI system is taken out of service.',
        ],
      },
    ],
  },
  {
    id: 'kb-trademark-us-prosecution',
    title: 'US Trademark Prosecution: Filing, Office Actions & Registration Maintenance',
    category: 'Trademarks',
    jurisdiction: 'US',
    tags: ['trademark', 'uspto', 'filing', 'office action', 'specimen', 'section 8', 'section 9', 'pct madrid'],
    summary: 'Step-by-step guide to US trademark prosecution: filing basis, responding to office actions, submitting acceptable specimens, and Section 8/9 maintenance requirements.',
    localizedSummaries: {
      en: 'A US trademark registration begins with a filing basis (use in commerce or intent to use). The USPTO examining attorney issues an office action if something needs to be resolved. Common office actions include likelihood-of-confusion refusals, descriptive refusal, and specimen requirements. After registration, file Section 8 (declaration of use) between the 5th and 6th year, and every 10 years thereafter. File Section 9 (renewal) every 10 years.',
      es: 'Un registro de marca estadounidense comienza con una base de solicitud (uso en comercio o intención de uso). El abogado examinador de la USPTO emite una oficina de acción si algo necesita resolverse. Las oficinas de acción comunes incluyen recusas por confusión probable, descripción y requisitos de especimen. Después del registro, presentar la Sección 8 (declaración de uso) entre el 5° y 6° año, y cada 10 años después. Presentar la Sección 9 (renovación) cada 10 años.',
      fr: 'Un enregistrement de marque américain commence par une base de dépôt (utilisation en commerce ou intention d\'utiliser). L\'avocat examinateur de la USPTO émet une action de bureau si quelque chose doit être résolu. Les actions de bureau courantes incluent des refus pour confusion probante, descriptif et les exigences de spécimen. Après l\'enregistrement, déposer la Section 8 (déclaration d\'utilisation) entre la 5e et 6e année, et tous les 10 ans. Déposer la Section 9 (renouvellement) tous les 10 ans.',
      de: 'Eine US-Handelsmarkenanmeldung beginnt mit einer Anmeldungsbasis (Verwendung im Verkehr oder intendierter Gebrauch). Der prüfende Anwalt der USPTO erteilt ein Bürohandlungsrüge, wenn etwas zu klären ist. Häufige Bürohandlungsrügen sind Verwirrungsgefahr, Beschreibungsverweigerung und Specimen-Anforderungen. Nach der Registrierung Abschnitt 8 (Erklärung der Nutzung) zwischen 5. und 6. Jahr, und alle 10 Jahre danach. Abschnitt 9 (Erneuerung) alle 10 Jahre einreichen.',
      hi: 'एक अमेरिकी ट्रेडमार्क पंजीकरण शुरू होता है एक दाखिल करने के आधार (व्यापार में उपयोग या उपयोग की इच्छा). USPTO परीक्षण वकील एक ऑफिस एक्शन जारी करता है यदि कुछ हल करने की आवश्यकता है। आम ऑफिस एक्शन में समानता की संभावना से इनकार, विवरणात्मक इनकार और नमूना आवश्यकता शामिल हैं। पंजीकरण के बाद, Section 8 (उपयोग की घोषणा) के बीच फाइल करें 5वें और 6वें वर्ष, और हर 10 साल बाद। Section 9 (नवीनीकरण) हर 10 साल फाइल करें।',
      ja: '米国商標登録は、商品又は役務の使用又は使用の意図に基づいて申し込みを行うことから始まります。米国特許商標庁(USPTO)の審査官からOffice Actionが発行されます。Office Actionの一般的な内容には、類似性による拒絶、記述的拒絶、および標本の要求が含まれます。登録後、第5章と第6章の間で第8条(使用宣言)を提出し、 thereafter 毎10年に第9条(更新)を提出します。',
      zh: '美国商标注册从使用在商务或意向使用提交申请开始。美国专利商标局(USPTO)检查律师会发出Office Action如果有什么需要解决的。常见的Office Action包括 likelihood-of-confusion 拒绝、 descriptiveness 拒绝，和标本要求。注册后，在第5-6年提交第8条(使用声明)，每10年提交第9条(续展)。',
      pt: 'Um registro de marca americana começa com uma base de depósito (uso em comércio ou intenção de uso). O examinador de marca da USPTO emite um expediente de ação se algo precisar ser resolvido. ações de escritório comuns incluem recusas por probabilidade de confusão, descriptivo e requisitos de espécime. Após o registro, envie a Seção 8 (declaração de uso) entre o 5º e 6º ano, e a cada 10 anos. Envie a Seção 9 (renovação) a cada 10 anos.',
    },
    sections: [
      {
        heading: 'Filing Basis: Use in Commerce vs. Intent to Use',
        content: '| Basis | When to Use | Key Requirement |\n|---|---|---|\n| Use in Commerce | Already selling the goods/services under the mark in US commerce | Must show "bona fide" use in the ordinary course of trade, not token use |\n| Intent to Use | Planning to launch, not yet in commerce | File a "verified statement" of intent; later must file "statement of use" with first use evidence within 6 months (extendable in 5-periods up to 36 months total) |',
        guidanceBullets: [
          'If already selling, use "use in commerce" basis for faster registration.',
          'If not yet launching, file "intent to use" and budget for the statement-of-use filing later.',
          'Do not claim "use in commerce" unless the mark is already being used in the US in the ordinary course of trade.',
        ],
      },
      {
        heading: 'Responding to USPTO Office Actions',
        content: '| Office Action Type | Common Reasons | Response Strategy |\n|---|---|---|\n| Likelihood-of-Confusion | Citing a prior registered mark or pending application that is confusingly similar | Argue distinctiveness (different commercial impression, different goods/services category) or amend claims to less similar goods |\n| Descriptive Refusal | Mark describes a feature, function or characteristic of the goods | Acquire "secondary meaning" evidence (5+ years continuous use, advertising spend, sales figures) or add a distinctive element (arbitrary/fanciful word) |\n| Specimen Requirement | Submitted specimen doesn\'t show use as a trademark (e.g., just a decorative feature) | Submit a proper trademark specimen: label on the goods, tag, display on web page, or advertising that shows the mark as a source identifier |\n| Drawing Required | The drawing format doesn\'t meet USPTO specifications | Submit a proper USPTO drawing: black and white line drawing, or color drawing with specification |',
        guidanceBullets: [
          'Never miss the response deadline — 6 months from mailing date; late responses can abandon the application.',
          'Always cite the office action serial number and the specific rejection being addressed.',
          'If the rejection is likely-of-confusion, conduct a "knock-out" search to assess strength of the prior mark before investing in arguments.',
        ],
      },
      {
        heading: 'Post-Registration Maintenance: Sections 8 & 9',
        content: '| Requirement | Timing | What to File |\n|---|---|---|\n| Section 8 Declaration | Between 5th and 6th year after registration, then every 10 years | Declaration that the mark is still in use in commerce. If filed late (but within 1 year grace period), acceptable with additional fee. |\n| Section 9 Renewal | Every 10 years from registration date | Renewal application + filing fee. If late (but within 1 year grace period), acceptable with additional fee. |',
        guidanceBullets: [
          'Set calendar reminders — missing Section 8 within the 5-6 year window OR the 1-year grace period abandons the registration.',
          'File Section 9 renewal within the year before expiration to avoid grace-period fees.',
          'If the mark is no longer in use, file a "declaration of non-use" rather than letting the registration lapse (affects incontestability under Section 15).',
        ],
      },
    ],
  },
  {
    id: 'kb-gdpr-ai-compliance',
    title: 'GDPR & AI: Data Protection Compliance for AI Systems',
    category: 'Data Protection',
    jurisdiction: 'EU/Global',
    tags: ['gdpr', 'ai', 'data subject rights', 'lawful basis', 'dpiA', 'automated decision', 'record of processing', 'ai act',
      'A company uses customer data to train a commercial AI model. What legal issues arise?'],
    summary: 'How GDPR principles apply to AI systems: lawful basis for training data, data subject rights in automated decision-making, DPIAs, record-keeping, and the relationship with the EU AI Act.',
    localizedSummaries: {
      en: 'GDPR applies to AI systems that process personal data. Key obligations: identify a lawful basis (contract, consent, legitimate interests) for training data and model inputs; honor data subject rights (access, rectification, erasure, objection) even for inferences made by AI; conduct DPIAs for high-risk AI processing; maintain a record of processing activities; ensure transparency about automated decisions. The EU AI Act complements GDPR: high-risk AI systems must also comply with AI Act requirements.',
      es: 'El GDPR se aplica a los sistemas de IA que procesan datos personales. Obligaciones clave: identificar una base legal (contrato, consentimiento, intereses legítimos) para los datos de entrenamiento y entradas del modelo; honrar los derechos del sujeto de datos (acceso, rectificación, supresión, oposición) incluso para inferencias realizadas por IA; realizar DPIAs para el procesamiento de IA de alto riesgo; mantener un registro de actividades de procesamiento; garantizar la transparencia sobre decisiones automatizadas. El Reglamento Europeo de IA complementa el GDPR: los sistemas de IA de alto riesgo también deben cumplir con los requisitos del Acta de IA.',
      fr: 'Le GDPR s\'applique aux systèmes d\'IA qui traitent des données personnelles. Obligations clés: identifier une base légale (contrat, consentement, intérêts légitimes) pour les données d\'entraînement et les entrées du modèle ; honorer les droits du sujet de données (accès, rectification, suppression, opposition) même pour les inférences faites par l\'IA ; réaliser des DPIAs pour le traitement IA à haut risque ; maintenir un registre des activités de traitement ; assurer la transparence sur les décisions automatisées. Le règlement européen sur l\'IA complète le GDPR : les systèmes IA à haut risque doivent également se conformer aux exigences du règlement IA.',
      de: 'Die DSGVO gilt für KI-Systeme, die personenbezogene Daten verarbeiten. Schlüsselpflichten: Identifizierung einer Rechtsgrundlage (Vertrag, Einwilligung, berechtigte Interessen) für Trainingsdaten und Modell-Eingaben; Wahrung der Betroffenenrechte (Auskunft, Berichtigung, Löschung, Widerspruch) even für durch die KI abgeleitete inferences; Erstellung von DPIAs für hochriskante KI-Verarbeitung; Führung eines Verzeichnisses von Verarbeitungstätigkeiten; Sicherstellung von Transparenz über automatisierte Entscheidungen. Die EU-KI-Verordnung ergänzt die DSGVO: Hochrisiko-KI-Systeme müssen auch die KI-Vorgaben erfüllen.',
      hi: 'GDPR AI अधिनियम उन AI प्रणालियों पर लागू होता है जो व्यक्तिगत डेटा प्रोसेस करते हैं। प्रमुख दायित्व: प्रशिक्षण डेटा और मॉडल इनपुट के लिए कानूनी bases (कॉन्ट्रेक्ट, consent, वैध हित) की पहचान करना; डेटा विषय के अधिकार (प्राप्ति, सुधार, हटाना, आपत्ति) भले ही AI द्वारा बनाई गई निष्कर्षों के लिए मानना; उच्च-खतरे वाले AI प्रसंस्करण के लिए DPIAs करना; प्रसंस्करण गतिविधियों का रिकॉर्ड रखना; स्वचालित निर्णय के बारे में पारदर्शिता सुनिश्चित करना। EU AI Act GDPR की पूर्ति करता है: उच्च-खतरे वाले AI प्रणालियों को AI Act आवश्यकताओं का भी पालन करना चाहिए।',
      ja: 'GDPRは個人データを処理するAIシステムに適用されます。重要な義務：訓練データとモデル入力に法的根拠（契約、同意、正当な利益）を特定すること; データ主体の権利（アクセス、訂正、削除、異議）をAIによる推論でも尊重すること; 高リスクAI処理のためのDPIAを行うこと; 記録保存活動の記録を保持すること; 自動決定についての透明性を確保すること。EU AI ActはGDPRを補完します: 高リスクAIシステムもAI Actの要件を遵守する必要があります。',
      zh: 'GDPR适用于处理个人数据的AI系统。关键义务：识别训练数据和模型输入的法律依据（合同、同意、合法利益}; 在AI推理中也要尊重数据主体权利（访问、更正、删除、反对}; 对高风险AI处理进行DPIA; 保留处理活动记录; 关于自动决策的透明度。欧盟AI法案补充GDPR: 高风险AI系统也必须遵守AI法要求。',
      pt: 'O GDPR aplica-se a sistemas de IA que processam dados pessoais. Obligações chave: identificar uma base legal (contrato, consentimento, interesses legítimos) para dados de treinamento e entradas do modelo; honrar os direitos do titular de dados (acesso, retificação, supressão, oposição) mesmo para inferências feitas por IA; realizar DPIAs para processamento de IA de alto risco; manter um registro de atividades de processamento; garantir a transparência sobre decisões automatizadas. O Regulamento Europeu de IA complementa o GDPR: sistemas de IA de alto risco também devem cumprir os requisitos do Acta de IA.',
    },
    sections: [
      {
        heading: 'Lawful Basis for AI Training Data',
        content: '| Basis | When to Use | Documentation Required |\n|---|---|---|\n| Contract | Processing necessary for a contract with the data subject | Contract terms, data scope agreement |\n| Consent | Freely given, specific, informed and unambiguous opt-in | Consent records, granular consent logs, withdrawal mechanism |\n| Legitimate Interests | Processing necessary for your legitimate interests unless overridden by data subject rights | Legitimate interests assessment (LIA), balancing test, evidence of necessity |\n| Legal Obligation | Processing required by law (e.g., tax, employment) | Statutory authority, legal basis identification |\n| Vital Interests | Processing necessary to protect someone\'s life | Emergency use documentation, medical justification |',
        guidanceBullets: [
          'Consent is the most straightforward basis for AI training data, but it must be "freely given" — not a precondition of service unless strictly necessary.',
          'Legitimate interests requires a three-part test: (1) a legitimate interest, (2) the processing is necessary to further that interest, and (3) the interest is not overridden by the data subject\'s rights and interests.',
          'If using legitimate interests, document the LIA — regulators will ask for it.',
        ],
      },
      {
        heading: 'Data Subject Rights in Automated Decision-Making',
        content: '| Right | How It Applies to AI |\n|---|---|\n| Access (Art. 15) | Data principal can request access to all personal data used in the decision, including inferences and profiles generated by the AI |\n| Rectification (Art. 16) | Correct incomplete or inaccurate data used or inferred by the AI |\n| Erasure (Art. 17) | Request deletion of personal data — for AI, this may mean retraining or disabling the model for that user |\n| Restriction (Art. 18) | Restrict future AI processing of the data |\n| Portability (Art. 20) | Receive the data in a structured, commonly used format — applicable to data used as input to the AI |\n| Objection (Art. 21) | Object to profiling and automated decision-making — the data controller must stop unless they demonstrate overriding legitimate interests |',
        guidanceBullets: [
          'Implement a user portal where data principals can exercise all rights — this is increasingly expected by law and market.',
          'For the "right to erasure" with AI: deleting the data may not be enough — you may need to retrain the model or suppress the specific output for that user.',
          'Maintain an audit trail of how each AI decision was made, including data inputs and model version, to facilitate rights exercise.',
        ],
      },
      {
        heading: 'DPIAs and Record-Keeping',
        content: '| Requirement | When Required | Scope |\n|---|---|---|\n| DPIA | High-risk processing (profiling on a large scale, systematic monitoring, automated decisions with significant effects) | Must be conducted before processing begins; document the necessity and proportionality of the processing, risks and mitigations |\n| Record of Processing Activities (ROPA) | Controllers with 250+ employees or processing that is not occasional | Maintain a written (or electronic) record of: name/organization/purpose of processing, description of data subjects and categories, categories of recipients, transfer operations (including third countries), retention schedule, technical and security measures |',
        guidanceBullets: [
          'If your AI system profiles users or makes automated decisions affecting loans, jobs, credit, or eligibility — a DPIA is mandatory.',
          'Keep the ROPA up to date whenever processing activities change.',
          'Both DPIA and ROPA are reviewed by regulators during audits — maintain them diligently.',
        ],
      },
    ],
  },
];
