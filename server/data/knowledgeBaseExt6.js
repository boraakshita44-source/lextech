/**
 * Extended curated knowledge base, part 6.
 * Data protection by region, cross-border transfers, employee mobility,
 * AI governance standards, product-security law, research spin-outs and
 * government procurement IP.
 */

export const KNOWLEDGE_BASE_PART_6 = [
  {
    id: 'kb-privacy-japan-korea',
    title: 'Data Protection in Japan and Korea (APPI, PIPA)',
    category: 'Data Protection',
    jurisdiction: 'Japan/Korea',
    tags: ['appi', 'japan', 'pipa', 'korea', 'cross border transfer', 'ppc', 'pipc', 'anonymised data', 'breach'],
    summary: 'Japan’s APPI and Korea’s PIPA impose notice, security and cross-border transfer duties, with recent amendments tightening consent and penalties.',
    localizedSummaries: {
      en: 'Japan’s APPI requires notification or consent for cross-border transfers unless the destination has adequate protection, and treats "anonymously processed information" under specific rules. Korea’s PIPA, amended in 2023, adds cross-border transfer duties, stricter breach notification and higher penalties, overseen by the Personal Information Protection Commission.',
      es: 'La APPI japonesa exige notificación o consentimiento para transferencias internacionales salvo país adecuado, y regula la información anonimizada. La PIPA coreana (2023) añade deberes de transferencia, notificación de brechas más estricta y sanciones mayores, bajo la PIPC.',
      fr: 'L’APPI japonaise exige notification ou consentement pour les transferts hors du pays sauf destination adéquate et encadre les données anonymisées. La PIPA coréenne (2023) ajoute des obligations de transfert, une notification de violation renforcée et des sanctions plus lourdes sous la PIPC.',
      de: 'Japans APPI verlangt Mitteilung oder Einwilligung für Drittlandstransfers ohne angemessenes Schutzniveau und regelt anonymisierte Daten. Koreas 2023 geänderte PIPA ergänzt Transferpflichten, strengere Meldepflichten und höhere Bußgelder unter der PIPC.',
      hi: 'जापान का APPI सीमा-पार ट्रांसफर के लिए सूचना या सहमति मांगता है (जब तक गंतव्य पर्याप्त सुरक्षा न हो) और अनाम डेटा को विशेष नियमों से बांधता है। कोरिया का PIPA (2023 संशोधन) ट्रांसफर दायित्व, तेज़ ब्रीच नोटिस और बड़े जुर्माने लाता है, PIPC की निगरानी में।',
      ja: '日本のAPPIは十分な保護水準がない国への越境移転に通知または同意を求め、匿名加工情報を特別に規律します。韓国のPIPA（2023年改正）は越境移転の義務、厳格な漏えい通知、高額の制裁金を導入し、PIPCが監督します。',
      zh: '日本APPI要求向无充分保护水平的国家跨境传输时须通知或取得同意，并对匿名加工信息设专门规则。韩国PIPA（2023年修订）新增跨境传输义务、更严格的泄露通报与更高罚则，由PIPC监管。',
      pt: 'O APPI japonês exige notificação ou consentimento para transferências internacionais sem nível adequado e regula dados anonimizados. O PIPA coreano (reforma de 2023) adiciona deveres de transferência, notificação de incidentes mais rígida e multas maiores, sob a PIPC.',
    },
    sections: [
      {
        heading: 'Core Obligations and Cross-Border Transfers',
        content: 'APPI requires specifying the purpose of use, securing data, supervising vendors and responding to requests. Transfers to third countries need consent or reliance on adequacy or equivalent measures, and the PPC maintains a list of adequate jurisdictions. PIPA requires a lawful basis, minimum collection, retention limits, a domestic agent for large processors and either consent or a recognised mechanism for outbound transfers, with annual privacy-policy disclosure duties.',
        guidanceBullets: [
          'Document each transfer mechanism country by country before a launch in Japan or Korea.',
          'Appoint a local representative or domestic agent where thresholds are met.',
          'Localise privacy notices with the specific purpose of use, not a generic marketing clause.',
        ],
      },
      {
        heading: 'Breach Response and Enforcement',
        content: 'Japan requires prompt notification to the PPC and affected individuals for significant leaks, including data involving sensitive information or large numbers of people. Korea requires notification to the PIPC and data subjects without delay, with thresholds based on the number of affected people and the type of data. Korean penalties include percentage-based fines and criminal liability for serious violations, and both regulators publish enforcement actions.',
        guidanceBullets: [
          'Keep an incident playbook with local notification forms and thresholds.',
          'Log processor oversight and training: both regulators ask for evidence of measures.',
          'Check whether your product processes "sensitive" or "unique identifier" data that triggers extra duties.',
        ],
      },
    ],
  },
  {
    id: 'kb-privacy-asean',
    title: 'Data Protection in ASEAN (Singapore PDPA, Malaysia, Indonesia, Thailand, Vietnam)',
    category: 'Data Protection',
    jurisdiction: 'Singapore/Malaysia/Indonesia/Thailand/Vietnam',
    tags: ['pdpa', 'singapore', 'malaysia pdpa', 'indonesia pdpl', 'thailand pdpa', 'vietnam', 'asean', 'dpo', 'breach'],
    summary: 'ASEAN privacy laws are converging on consent, DPO and breach-notification duties, with different cross-border and localisation rules.',
    localizedSummaries: {
      en: 'Singapore’s PDPA requires consent, purpose limitation, a data protection officer, breach notification within three days and a do-not-call regime. Malaysia’s PDPA was amended in 2024 with breach notification and DPO duties; Indonesia’s PDP Law (2022) and Thailand’s PDPA (2019) follow GDPR-like models; Vietnam requires localisation in some cases.',
      es: 'La PDPA de Singapur exige consentimiento, limitación de finalidad, DPO, notificación de brechas en tres días y régimen do-not-call. Malasia reformó su PDPA en 2024 con notificación y DPO; Indonesia (2022) y Tailandia (2019) siguen modelos tipo RGPD; Vietnam exige localización en ciertos casos.',
      fr: 'La PDPA singapourienne impose consentement, limitation des finalités, DPO, notification de violation sous trois jours et un régime do-not-call. La Malaisie a réformé sa PDPA en 2024 (notification, DPO) ; l’Indonésie (2022) et la Thaïlande (2019) suivent un modèle RGPD ; le Vietnam impose parfois la localisation.',
      de: 'Singapurs PDPA verlangt Einwilligung, Zweckbindung, einen Datenschutzbeauftragten, Meldung von Verletzungen binnen drei Tagen und ein Do-not-call-Regime. Malaysia reformierte 2024 die PDPA (Meldung, DPO); Indonesien (2022) und Thailand (2019) folgen GDPR-Mustern; Vietnam verlangt teils Lokalisierung.',
      hi: 'सिंगापुर का PDPA सहमति, उद्देश्य-सीमा, DPO, तीन दिनों में ब्रीच नोटिस और do-not-call व्यवस्था चाहता है। मलेशिया ने 2024 में PDPA संशोधित कर नोटिस व DPO जोड़ा; इंडोनेशिया (2022) और थाईलैंड (2019) GDPR जैसे मॉडल अपनाते हैं; वियतनाम कुछ मामलों में localisation मांगता है।',
      ja: 'シンガポールPDPAは同意、目的制限、DPO、3日以内の漏えい通知、do-not-call制度を求めます。マレーシアは2024年改正で通知とDPOを導入、インドネシア（2022）とタイ（2019）はGDPR型、ベトナムは一定の場合にローカライズを要求します。',
      zh: '新加坡PDPA要求同意、目的限制、数据保护官、三日内泄露通报及拒收营销制度。马来西亚2024年修订加入通报与DPO义务；印尼（2022）与泰国（2019）采用类似GDPR模式；越南在部分情形要求本地化存储。',
      pt: 'A PDPA de Singapura exige consentimento, limitação de finalidade, DPO, notificação de incidentes em três dias e regime do-not-call. A Malásia alterou a PDPA em 2024 (notificação e DPO); Indonésia (2022) e Tailândia (2019) seguem modelo GDPR; o Vietnã exige localização em certos casos.',
    },
    sections: [
      {
        heading: 'Consent, DPO and Marketing Rules',
        content: 'Singapore’s PDPA allows deemed consent in limited cases but requires clear notice and an opt-out for marketing, with the do-not-call registry applying to phone and text marketing. A DPO must be appointed and contact details published. Thailand requires explicit consent for sensitive data and a DPO in some cases. Indonesia’s law gives data subjects rights similar to GDPR and requires consent for most processing.',
        guidanceBullets: [
          'Publish a DPO contact and a plain-language notice per market.',
          'Check the do-not-call registry before any telemarketing or SMS campaign in Singapore.',
          'Separate marketing consent from service terms; bundle consent is risky in every ASEAN regime.',
        ],
      },
      {
        heading: 'Cross-Border Transfers and Localisation',
        content: 'Singapore and Malaysia allow transfers with comparable protection or prescribed safeguards; Thailand permits transfers under adequacy or contractual safeguards; Indonesia requires an adequate level or safeguards. Vietnam’s Decree 13/2023 requires impact assessments and, for certain data, storage in Vietnam, and China-influenced rules can require local presence for large platforms.',
        guidanceBullets: [
          'Map which ASEAN markets need local storage or a local entity before architecture is fixed.',
          'File transfer impact assessments where Vietnam or Indonesia require them.',
          'Use the same DPA for the region but attach country-specific schedules.',
        ],
      },
    ],
  },
  {
    id: 'kb-privacy-brazil-lgpd',
    title: 'Brazil’s LGPD: Obligations, ANPD Enforcement and Transfers',
    category: 'Data Protection',
    jurisdiction: 'Brazil',
    tags: ['lgpd', 'anpd', 'brazil', 'legal basis', 'dpo', 'international transfer', 'transferencia internacional', 'dados pessoais', 'incident', 'sensitive data'],
    summary: 'LGPD mirrors GDPR closely, with ten legal bases, a DPO duty, ANPD enforcement and a 2024 international-transfer regulation.',
    localizedSummaries: {
      en: 'Brazil’s LGPD applies to any processing of data of people in Brazil, with ten legal bases, rights for data subjects, a DPO requirement and ANPD enforcement including fines of up to 2% of Brazilian revenue. International transfers rely on adequacy, standard contractual clauses, binding corporate rules or specific consent.',
      es: 'La LGPD brasileña se aplica al tratamiento de datos de personas en Brasil, con diez bases legales, derechos, encargado de protección (DPO) y sanciones de la ANPD de hasta el 2% de la facturación en Brasil. Las transferencias se basan en adecuación, cláusulas contractuales, normas corporativas o consentimiento.',
      fr: 'La LGPD brésilienne s’applique au traitement de données de personnes au Brésil, avec dix bases légales, des droits, un DPO et des sanctions de l’ANPD jusqu’à 2 % du chiffre d’affaires brésilien. Les transferts reposent sur l’adéquation, des clauses contractuelles, des règles internes ou le consentement.',
      de: 'Brasiliens LGPD gilt für die Verarbeitung von Daten in Brasilien, mit zehn Rechtsgrundlagen, Betroffenenrechten, DPO-Pflicht und ANPD-Sanktionen bis 2 % des brasilianischen Umsatzes. Transfers stützen sich auf Angemessenheit, Standardvertragsklauseln, BCR oder Einwilligung.',
      hi: 'ब्राजील का LGPD ब्राजील में लोगों के डेटा प्रोसेसिंग पर लागू होता है — दस कानूनी आधार, अधिकार, DPO की नियुक्ति और ANPD द्वारा ब्राजील के राजस्व के 2% तक जुर्माना। अंतरराष्ट्रीय ट्रांसफर adequacy, SCC, BCR या विशेष सहमति पर आधारित।',
      ja: 'ブラジルLGPDは国内の個人データ処理に適用され、10の法的根拠、本人の権利、DPO設置、ANPDによるブラジル売上の2%までの制裁を定めます。越境移転は十分性、標準契約条項、BCR、特定の同意によります。',
      zh: '巴西LGPD适用于处理巴西境内个人数据的活动，设十项合法性基础、数据主体权利、DPO要求及ANPD处罚（最高为巴西营收的2%）。跨境传输依据充分性认定、标准合同条款、约束性公司规则或特定同意。',
      pt: 'A LGPD brasileira aplica-se a qualquer tratamento de dados de pessoas no Brasil, com dez bases legais, direitos dos titulares, encarregado (DPO) e sanções da ANPD de até 2% do faturamento no Brasil. Transferências usam adequação, cláusulas contratuais, BCR ou consentimento específico.',
    },
    sections: [
      {
        heading: 'Legal Bases and Governance Duties',
        content: 'LGPD legal bases include consent, contract performance, legal obligation, legitimate interest, credit protection, and health or research uses. Legitimate interest requires a balancing test documented in a legitimate-interest assessment. Controllers must keep records of processing, appoint an encarregado (DPO) and publish a privacy notice in Portuguese. Sensitive data (health, biometrics, religion, political opinion) needs specific bases.',
        guidanceBullets: [
          'Document legitimate-interest assessments in Portuguese for each use case.',
          'Appoint an encarregado and publish the contact channel.',
          'Translate notices and policies: regulators and consumers expect Portuguese.',
        ],
      },
      {
        heading: 'Incidents, Transfers and Enforcement',
        content: 'Security incidents that may cause relevant risk must be reported to ANPD and affected data subjects within three business days. ANPD’s 2024 international-transfer regulation recognises adequacy decisions, standard contractual clauses, binding corporate rules and specific consent, with a requirement to verify the level of protection. Enforcement has included fines, warnings and sanctions in the pandemic and health-data sectors.',
        guidanceBullets: [
          'Keep an incident template in Portuguese and a three-day timeline owner.',
          'Use ANPD’s contractual clauses rather than ad hoc wording.',
          'Review marketing and cookie flows for LGPD-compliant consent.',
        ],
      },
      {
        heading: 'Transferencia Internacional de Dados Pessoais',
        content: `A transferencia internacional de dados pessoais sob a LGPD (Lei Geral de Protecao de Dados, Lei 13.709/2018) exige uma base legal especifica: decisao de adequacao da ANPD, clausulas contratuais especificas, clausulas-padrao contratuais, normas corporativas globais ou consentimento especifico e destacado. A ANPD e a autoridade nacional competente e pode suspender transferencias que nao atendam aos requisitos.`,
        guidanceBullets: [
          'Mapear cada fluxo de dados pessoais que sai do Brasil e identificar a base de transferencia aplicavel.',
          'Usar clausulas-padrao contratuais aprovadas pela ANPD quando nao houver decisao de adequacao.',
          'Manter o inventario de transferencias e a avaliacao de impacto atualizados.',
        ],
      },
    ],
  },
  {
    id: 'kb-privacy-china-pipl',
    title: 'China’s PIPL, Data Security Law and Cross-Border Data Rules',
    category: 'Data Protection',
    jurisdiction: 'China',
    tags: ['pipl', 'china', 'cac', 'data security law', 'cross border', 'security assessment', 'standard contract', 'generative ai'],
    summary: 'PIPL plus the Data Security Law and CSL create consent, separate-consent, localisation and outbound-transfer duties supervised by the CAC.',
    localizedSummaries: {
      en: 'China’s Personal Information Protection Law requires informed consent, separate consent for sensitive data and outbound transfers, and a local representative for foreign processors. Outbound data follows one of three routes: CAC security assessment, standard contract filing, or certification. The Data Security Law adds data-classification duties and the CSL covers network operators.',
      es: 'La PIPL china exige consentimiento informado, consentimiento separado para datos sensibles y transferencias, y representante local. La salida de datos sigue una de tres vías: evaluación de seguridad del CAC, contrato estándar registrado o certificación. La DSL añade clasificación de datos y la CSL regula operadores de red.',
      fr: 'La PIPL impose un consentement éclairé, un consentement distinct pour les données sensibles et les transferts, et un représentant local. Les sorties de données passent par l’évaluation du CAC, le contrat standard enregistré ou la certification. La DSL ajoute la classification des données, la CSL encadre les opérateurs réseau.',
      de: 'Chinas PIPL verlangt informierte Einwilligung, gesonderte Einwilligung für sensible Daten und Auslandstransfers sowie einen lokalen Vertreter. Ausfuhren laufen über CAC-Sicherheitsprüfung, registrierten Standardvertrag oder Zertifizierung. Das DSL ergänzt Datenklassifizierung, das CSL regelt Netzbetreiber.',
      hi: 'चीन का PIPL सूचित सहमति, संवेदनशील डेटा व विदेशी ट्रांसफर के लिए अलग सहमति, और विदेशी प्रोसेसर के लिए स्थानीय प्रतिनिधि चाहता है। डेटा भेजने के तीन रास्ते: CAC सुरक्षा मूल्यांकन, मानक अनुबंध का पंजीकरण, या प्रमाणन। DSL में डेटा वर्गीकरण और CSL में नेटवर्क ऑपरेटर शामिल।',
      ja: '中国PIPLはインフォームドコンセント、機微データと越境移転への個別同意、外国事業者の現地代表者を要求します。越境移転はCAC安全評価・標準契約の届出・認証のいずれかです。DSLはデータ分類、CSLはネットワーク運営者を規律します。',
      zh: '中国《个人信息保护法》要求告知同意、敏感信息与出境单独同意，境外处理者须设境内代表。数据出境三条路径：CAC安全评估、标准合同备案或认证。《数据安全法》要求数据分类分级，《网络安全法》规范网络运营者。',
      pt: 'A PIPL chinesa exige consentimento informado, consentimento separado para dados sensíveis e transferências, e representante local para processadores estrangeiros. A saída de dados segue avaliação do CAC, contrato-padrão registrado ou certificação. A DSL trata classificação de dados e a CSL os operadores de rede.',
    },
    sections: [
      {
        heading: 'Consent, Separate Consent and Localisation',
        content: 'PIPL requires a clear purpose, minimum scope and separate consent for sensitive personal information, sharing with third parties, public disclosure and outbound transfer. Large processors and "important data" handlers face localisation duties and annual audits. Critical information infrastructure operators must store personal data in China and pass a security assessment before any export.',
        guidanceBullets: [
          'Separate consent screens for sensitive data, third-party sharing and exports: bundled consent is invalid.',
          'Classify data as general, important or core before designing storage.',
          'Appoint a local representative and record it in your privacy notice if you have no Chinese entity.',
        ],
      },
      {
        heading: 'Outbound Transfers and Generative AI Rules',
        content: 'Export routes are a CAC security assessment (for important data, CIIOs or large volumes), a filed standard contract with a PIPIA, or certification. China’s generative AI measures require security assessments and algorithm filing for public services, content moderation, labelling of synthetic content and respect for IP and personal data. Providers must also ensure training data lawfulness and respond to unlawful content within set times.',
        guidanceBullets: [
          'Run a personal-information protection impact assessment for every export route.',
          'File algorithms and models before launching a public generative AI service in China.',
          'Localise content moderation and complaint handling; foreign moderation teams alone usually fail.',
        ],
      },
    ],
  },
  {
    id: 'kb-privacy-canada-australia',
    title: 'Privacy Law in Canada and Australia (PIPEDA, Law 25, Privacy Act)',
    category: 'Data Protection',
    jurisdiction: 'Canada/Australia',
    tags: ['pipeda', 'quebec law 25', 'australia privacy act', 'apps', 'oaic', 'opc', 'breach notification', 'consent'],
    summary: 'PIPEDA and Quebec’s Law 25 govern Canadian processing, while Australia’s Privacy Act and APPs set notice, consent and breach rules with a 2024–2026 reform programme.',
    localizedSummaries: {
      en: 'Canada’s PIPEDA requires meaningful consent, limited collection and breach reporting for serious harm; Quebec’s Law 25 adds privacy-by-default, confidentiality incidents and biometrics rules. Australia’s Privacy Act and Australian Privacy Principles require notice, consent and notifiable data breach reporting, with statutory tort and higher penalties after recent reforms.',
      es: 'La PIPEDA canadiense exige consentimiento significativo y notificación de brechas con riesgo grave; la Ley 25 de Quebec añade privacidad por defecto y reglas de biometría. La Privacy Act australiana y los APPs exigen aviso, consentimiento y notificación de brechas, con nuevas sanciones y un ilícito estatutario.',
      fr: 'La PIPEDA exige un consentement éclairé et la notification des atteintes graves ; la Loi 25 du Québec ajoute la confidentialité par défaut et un encadrement de la biométrie. La Privacy Act australienne et les APPs imposent avis, consentement et notification des violations, avec sanctions renforcées.',
      de: 'Kanadas PIPEDA verlangt aussagekräftige Einwilligung und Meldung schwerwiegender Vorfälle; Quebecs Gesetz 25 ergänzt Privacy-by-default und Biometrieregeln. Australiens Privacy Act und APPs verlangen Information, Einwilligung und Meldung von Datenschutzverletzungen, mit höheren Bußgeldern nach den Reformen.',
      hi: 'कनाडा का PIPEDA सार्थक सहमति और गंभीर हानि वाली ब्रीच की सूचना चाहता है; क्यूबेक का Law 25 privacy-by-default व बायोमेट्रिक नियम जोड़ता है। ऑस्ट्रेलिया का Privacy Act व APPs सूचना, सहमति और notifiable breach रिपोर्टिंग अनिवार्य करते हैं, हाल के सुधारों के बाद भारी जुर्माने।',
      ja: 'カナダPIPEDAは実効的な同意と重大な漏えいの報告を求め、ケベック法25はプライバシー・バイ・デフォルトと生体情報規制を追加します。豪Privacy ActとAPPsは通知・同意・報告義務を定め、改革で制裁が強化されました。',
      zh: '加拿大PIPEDA要求有效同意与严重泄露报告；魁北克第25号法新增默认隐私与生物识别规则。澳大利亚《隐私法》与APPs要求告知、同意与可通报数据泄露，改革后罚则与法定侵权责任加强。',
      pt: 'A PIPEDA canadense exige consentimento significativo e comunicação de incidentes com risco sério; a Lei 25 do Quebec adiciona privacidade por padrão e regras de biometria. A Privacy Act australiana e os APPs exigem aviso, consentimento e notificação de incidentes, com sanções ampliadas.',
    },
    sections: [
      {
        heading: 'Consent Standards and Children’s Data',
        content: 'PIPEDA consent must be understandable and cannot be bundled; Quebec requires consent to be clear, free and informed, with privacy settings at the most protective level by default. Australia treats consent as needing to be voluntary and informed, and the OAIC has taken action over bundled consent and unclear privacy policies. All three regimes scrutinise children’s data and require age-appropriate handling.',
        guidanceBullets: [
          'Do not bundle marketing and service consent; keep opt-outs as easy as opt-ins.',
          'Set privacy defaults to the most protective setting for Quebec users.',
          'Add age gates and parental consent flows where you knowingly process children’s data.',
        ],
      },
      {
        heading: 'Breach Reporting and Enforcement Trends',
        content: 'Canada’s breach reporting applies where there is a real risk of significant harm, with records kept for 24 months. Quebec requires confidential-incident registers and prompt notification. Australia’s Notifiable Data Breaches scheme requires assessment within 30 days and notification to the OAIC and affected individuals. Australian reforms have introduced a statutory tort for serious invasions of privacy and increased penalties, and the OAIC has pursued automated-decision transparency.',
        guidanceBullets: [
          'Keep an incident register with assessment dates and decisions.',
          'Document automated decision-making that significantly affects individuals.',
          'Review cross-border disclosures: both regimes require transparency about offshore storage.',
        ],
      },
    ],
  },
  {
    id: 'kb-privacy-us-states',
    title: 'US State Privacy and AI Laws (CCPA/CPRA, Colorado AI Act and Others)',
    category: 'Data Protection',
    jurisdiction: 'US',
    tags: ['ccpa', 'cpra', 'colorado ai act', 'state privacy', 'ftc', 'coppa', 'sensitive data', 'opt out', 'breach',
      'A company uses customer data to train a commercial AI model. What legal issues arise?'],
    summary: 'No single federal privacy law: state comprehensive laws, the Colorado AI Act and FTC enforcement shape US obligations for apps and AI.',
    localizedSummaries: {
      en: 'The US has no general federal privacy statute; a growing set of state comprehensive laws (starting with California’s CCPA/CPRA) grant access, deletion, correction and opt-out rights. Colorado’s AI Act adds duties for developers and deployers of high-risk AI systems, and the FTC enforces unfair or deceptive practices under Section 5.',
      es: 'EE. UU. no tiene ley federal general: las leyes estatales (CCPA/CPRA en California y otras) otorgan derechos de acceso, supresión y opt-out. La ley de IA de Colorado añade deberes para sistemas de alto riesgo y la FTC aplica la Sección 5 sobre prácticas engañosas.',
      fr: 'Pas de loi fédérale générale : les lois étatiques (CCPA/CPRA en Californie et autres) donnent accès, suppression, rectification et opt-out. La loi IA du Colorado ajoute des obligations pour les systèmes à haut risque, et la FTC sanctionne les pratiques déloyales (Section 5).',
      de: 'Die USA haben kein allgemeines Bundesdatenschutzgesetz; Landesgesetze (CCPA/CPRA in Kalifornien u. a.) gewähren Auskunft, Löschung, Berichtigung und Opt-out. Colorados KI-Gesetz ergänzt Pflichten für Hochrisiko-KI, die FTC ahndet unlautere Praktiken nach Section 5.',
      hi: 'अमेरिका में सामान्य संघीय प्राइवेसी कानून नहीं है; राज्य कानून (कैलिफोर्निया CCPA/CPRA सहित) एक्सेस, डिलीशन, सुधार और opt-out अधिकार देते हैं। कोलोराडो AI Act हाई-रिस्क AI के लिए दायित्व जोड़ता है, और FTC धारा 5 के तहत भ्रामक व्यवहार पर कार्रवाई करता है।',
      ja: '米国に一般的な連邦プライバシー法はなく、州法（カリフォルニアCCPA/CPRA等）が開示・削除・訂正・オプトアウトの権利を定めます。コロラドAI法は高リスクAIの義務を追加し、FTCは第5条で不公正・欺瞞的行為を規制します。',
      zh: '美国没有统一的联邦隐私法；各州综合立法（加州CCPA/CPRA等）赋予访问、删除、更正与退出权。科罗拉多AI法为高风险AI的开发与部署者设定义务，FTC依第5条查处不公平或欺骗性行为。',
      pt: 'Os EUA não têm lei federal geral de privacidade; leis estaduais (CCPA/CPRA na Califórnia e outras) dão direitos de acesso, exclusão, correção e opt-out. A lei de IA do Colorado impõe deveres a sistemas de alto risco, e a FTC aplica a Seção 5 contra práticas enganosas.',
    },
    sections: [
      {
        heading: 'Consumer Rights and Opt-Outs',
        content: 'California requires notice at collection, a privacy policy, rights to know, delete, correct and limit use of sensitive data, and opt-outs for sale, sharing and targeted advertising, signalled through the Global Privacy Control. Other states follow similar models with different thresholds, cure periods and universal opt-out requirements. Enforcement is by state attorneys general and, in California, the Privacy Protection Agency.',
        guidanceBullets: [
          'Honour Global Privacy Control signals and provide an opt-out link in the footer.',
          'Map sensitive data (precise location, biometrics, health) and limit its use.',
          'Keep a data inventory so you can answer access and deletion requests within statutory deadlines.',
        ],
      },
      {
        heading: 'AI Duties and Federal Enforcement',
        content: 'Colorado’s AI Act requires developers and deployers of high-risk AI systems to use reasonable care, conduct impact assessments, disclose AI use and provide consumer appeal rights, with duties phased in after 2026. The FTC has warned against unsubstantiated AI claims, biased automated decisions and deceptive data practices, and uses Section 5 plus the Fair Credit Reporting Act and COPPA where relevant.',
        guidanceBullets: [
          'Do not claim your model is "accurate" or "unbiased" without evidence.',
          'Document risk assessments and human review for consequential decisions (credit, housing, employment).',
          'Check whether your product is a consumer report under the FCRA before automating eligibility decisions.',
        ],
      },
    ],
  },
  {
    id: 'kb-cross-border-transfers',
    title: 'Cross-Border Data Transfers: SCCs, IDTA, DPF and Impact Assessments',
    category: 'Data Protection',
    jurisdiction: 'EU/UK/US',
    tags: ['scc', 'standard contractual clauses', 'idta', 'data privacy framework', 'tia', 'schrems ii', 'bcr', 'transfer impact assessment'],
    summary: 'How to move personal data out of the EU/UK lawfully after Schrems II, and which mechanism fits which destination.',
    localizedSummaries: {
      en: 'Exporting personal data from the EU or UK requires an adequacy decision, standard contractual clauses (2021/914), the UK IDTA or Addendum, binding corporate rules or a narrow derogation. Since Schrems II, each transfer needs a transfer impact assessment covering local surveillance law and supplementary measures.',
      es: 'Exportar datos desde la UE o el Reino Unido requiere decisión de adecuación, cláusulas contractuales tipo (2021/914), IDTA/Addendum británico, normas corporativas vinculantes o una excepción concreta. Desde Schrems II se exige una evaluación de impacto de la transferencia y medidas suplementarias.',
      fr: 'Exporter des données depuis l’UE ou le Royaume-Uni exige une décision d’adéquation, des clauses contractuelles types (2021/914), l’IDTA/Addendum britannique, des règles internes contraignantes ou une dérogation étroite. Depuis Schrems II, une analyse d’impact du transfert et des mesures complémentaires sont nécessaires.',
      de: 'Der Export personenbezogener Daten aus EU oder UK braucht Angemessenheitsbeschluss, Standardvertragsklauseln (2021/914), UK IDTA/Addendum, BCR oder enge Ausnahme. Seit Schrems II ist eine Transfer-Folgenabschätzung mit Ergänzungsmaßnahmen erforderlich.',
      hi: 'EU/UK से डेटा भेजने के लिए adequacy decision, मानक अनुबंध खंड (2021/914), UK IDTA/Addendum, BCR या संकीर्ण छूट जरूरी है। Schrems II के बाद हर ट्रांसफर के लिए transfer impact assessment और पूरक उपाय चाहिए।',
      ja: 'EU・英国からの移転には十分性認定、標準契約条項（2021/914）、UK IDTA/Addendum、BCR、または限定的な例外が必要です。Schrems II以降、移転影響評価と補完的措置が求められます。',
      zh: '从欧盟或英国输出个人数据，需充分性认定、2021/914标准合同条款、英国IDTA/Addendum、约束性公司规则或狭窄例外。Schrems II后每次传输都需做传输影响评估并采取补充措施。',
      pt: 'Exportar dados da UE ou do Reino Unido exige decisão de adequação, cláusulas contratuais padrão (2021/914), IDTA/Addendum britânico, BCR ou derrogação estreita. Desde Schrems II, cada transferência requer avaliação de impacto e medidas suplementares.',
    },
    sections: [
      {
        heading: 'Choosing the Mechanism',
        content: 'Adequacy is simplest where it exists — the EU has adopted decisions for the UK, Japan, Korea, Canada (commercial), Israel, Switzerland, the US under the Data Privacy Framework and others. Otherwise use the 2021 SCCs, choosing the correct module (controller-controller, controller-processor, processor-processor, processor-controller). The UK uses the IDTA or the Addendum to the SCCs, and the EU-US DPF requires self-certification with the US Department of Commerce.',
        guidanceBullets: [
          'Check the destination against current adequacy lists before relying on a mechanism.',
          'Pick the right SCC module; a wrong module undermines the whole transfer.',
          'Re-certify annually under the DPF and keep the privacy policy consistent with the commitment.',
        ],
      },
      {
        heading: 'Transfer Impact Assessments and Supplementary Measures',
        content: 'A TIA documents the data categories, the destination’s surveillance and access laws, the practical likelihood of government access, and the supplementary measures adopted: strong encryption with keys held in the EEA, pseudonymisation, split processing, transparency reports and challenge procedures. Regulators expect the assessment to be specific to the vendor and the data, not a template.',
        guidanceBullets: [
          'Write a TIA per vendor and per data category, and review it annually or on legal change.',
          'Prefer EU-region hosting with EU key management where the data is sensitive.',
          'Keep evidence that government requests are challenged and reported.',
        ],
      },
    ],
  },
  {
    id: 'kb-noncompete-mobility',
    title: 'Non-Competes, Employee Mobility and Trade-Secret Protection',
    category: 'Employment',
    jurisdiction: 'US/UK/EU/India',
    tags: ['non compete', 'non solicit', 'garden leave', 'restraint of trade', 'employee mobility', 'trade secret', 'ftc rule', 'injunction'],
    summary: 'Non-compete enforceability varies sharply by jurisdiction; protecting know-how through confidentiality, garden leave and technical controls is more reliable.',
    localizedSummaries: {
      en: 'The US Federal Trade Commission’s 2024 non-compete rule was set aside by a federal court and the agency dropped its appeals, so state law governs: California, Minnesota, Oklahoma and North Dakota largely ban non-competes, while others allow them with thresholds. The UK and EU require reasonableness and consideration; India’s section 27 voids post-employment restraints but protects confidentiality.',
      es: 'La regla de la FTC de 2024 fue anulada por un tribunal federal y la agencia retiró sus apelaciones, por lo que manda la ley estatal: California, Minnesota, Oklahoma y Dakota del Norte prohíben las no competencias. Reino Unido y UE exigen razonabilidad; la sección 27 india anula restricciones tras el empleo pero protege la confidencialidad.',
      fr: 'La règle FTC de 2024 a été annulée par un tribunal fédéral et l’agence a renoncé à ses appels : le droit étatique s’applique (Californie, Minnesota, Oklahoma, Dakota du Nord les interdisent). Royaume-Uni et UE exigent un caractère raisonnable ; l’article 27 indien annule les restrictions post-emploi mais protège la confidentialité.',
      de: 'Die FTC-Regel von 2024 wurde von einem Bundesgericht aufgehoben und die Behörde verzichtete auf Rechtsmittel; es gilt Landesrecht (Kalifornien, Minnesota, Oklahoma, North Dakota verbieten Wettbewerbsverbote weitgehend). UK und EU verlangen Angemessenheit; Indiens Section 27 nichtigt nachvertragliche Wettbewerbsverbote, schützt aber Vertraulichkeit.',
      hi: 'अमेरिकी FTC का 2024 non-compete नियम संघीय अदालत ने रद्द किया और एजेंसी ने अपील नहीं की, इसलिए राज्य कानून लागू है: कैलिफोर्निया, मिनेसोटा, ओक्लाहोमा, नॉर्थ डकोटा में लगभग पूर्ण प्रतिबंध। UK/EU में तर्कसंगतता जरूरी; भारत की धारा 27 नौकरी बाद की रोक रद्द करती है पर गोपनीयता बचाती है।',
      ja: '米FTCの2024年競業避止規則は連邦地裁に無効とされ、控訴も取り下げられたため州法が適用されます（カリフォルニア、ミネソタ、オクラホマ、ノースダコタはほぼ禁止）。英国・EUは合理性を要求し、インド第27条は退職後の制限を無効とするが秘密保持は保護します。',
      zh: '美国FTC 2024年竞业限制规则被联邦法院撤销且未上诉，故适用州法：加州、明尼苏达、俄克拉荷马、北达科他基本禁止。英国与欧盟要求合理性；印度第27条使离职后限制无效，但保护保密义务。',
      pt: 'A regra da FTC de 2024 foi anulada por tribunal federal e a agência desistiu dos recursos, valendo a lei estadual: Califórnia, Minnesota, Oklahoma e Dakota do Norte praticamente proíbem. Reino Unido e UE exigem razoabilidade; a seção 27 indiana anula restrições pós-emprego, mas protege confidencialidade.',
    },
    sections: [
      {
        heading: 'Enforceability and Drafting',
        content: 'Where non-competes are allowed, courts require a legitimate protectable interest, reasonable scope, duration and geography, and consideration (payment, garden leave or equity). Overbroad clauses are often blue-penciled or voided entirely. Non-solicitation of customers and employees, confidentiality clauses and invention assignment survive more often than broad non-competes, and choice-of-law clauses cannot override mandatory local rules.',
        guidanceBullets: [
          'Prefer confidentiality, non-solicit and invention-assignment clauses over broad non-competes.',
          'Use garden leave or notice periods in the UK and EU instead of long restraints.',
          'Do not assume a Delaware choice-of-law clause defeats California’s ban for California employees.',
        ],
      },
      {
        heading: 'Protecting Know-How in Practice',
        content: 'Trade-secret protection depends on reasonable measures: access control, need-to-know, logging, exit interviews, device management and vendor agreements. Departing-employee disputes are won with evidence of what was accessed and when. In China and Germany, employers can obtain preliminary injunctions quickly where misappropriation is well documented, while US cases often turn on the Defend Trade Secrets Act’s definition of reasonable measures.',
        guidanceBullets: [
          'Run a documented exit checklist: revoke access, collect devices, confirm obligations.',
          'Log access to source-code repositories and model weights by user and date.',
          'Send periodic confidentiality reminders so the secret is demonstrably protected.',
        ],
      },
    ],
  },
  {
    id: 'kb-ai-governance-standards',
    title: 'AI Governance: EU AI Act Timeline, NIST AI RMF, ISO 42001',
    category: 'AI & Data',
    jurisdiction: 'Global',
    tags: ['ai act', 'digital omnibus', 'gpai', 'nist ai rmf', 'iso 42001', 'governance', 'model card', 'audit'],
    summary: 'Which AI obligations apply now, what the EU timeline actually is after the Digital Omnibus, and how to build a governance programme that satisfies audits.',
    localizedSummaries: {
      en: 'The EU AI Act entered into force in August 2024; prohibitions and AI literacy applied from February 2025, general-purpose model duties and governance from August 2025, and most rules including Article 50 transparency from 2 August 2026. The Digital Omnibus moved standalone high-risk obligations to 2 December 2027 and embedded-product high-risk to 2 August 2028.',
      es: 'El Reglamento europeo de IA entró en vigor en agosto de 2024; prohibiciones y alfabetización desde febrero de 2025, obligaciones de modelos de propósito general desde agosto de 2025 y la mayoría de reglas (incluido el artículo 50) desde el 2 de agosto de 2026. El Ómnibus Digital trasladó la IA de alto riesgo al 2 de diciembre de 2027 y los productos al 2 de agosto de 2028.',
      fr: 'Le règlement européen sur l’IA est en vigueur depuis août 2024 ; interdictions et littératie depuis février 2025, obligations des modèles généraux depuis août 2025, et la plupart des règles (dont l’article 50) depuis le 2 août 2026. L’omnibus numérique a repoussé le haut risque au 2 décembre 2027 et les produits au 2 août 2028.',
      de: 'Die EU-KI-Verordnung gilt seit August 2024; Verbote und KI-Kompetenz ab Februar 2025, Pflichten für General-Purpose-Modelle ab August 2025, die meisten Regeln inkl. Art. 50 ab 2. August 2026. Der Digital Omnibus verschob Hochrisiko-KI auf 2. Dezember 2027 und eingebettete Produkte auf 2. August 2028.',
      hi: 'EU AI Act अगस्त 2024 में लागू हुआ; प्रतिबंध व AI साक्षरता फरवरी 2025 से, GPAI मॉडल दायित्व अगस्त 2025 से, और अधिकांश नियम (अनुच्छेद 50 सहित) 2 अगस्त 2026 से। Digital Omnibus ने हाई-रिस्क AI को 2 दिसंबर 2027 और उत्पाद-एम्बेडेड को 2 अगस्त 2028 कर दिया।',
      ja: 'EU AI規則は2024年8月に発効し、禁止行為とAIリテラシーは2025年2月、汎用AIモデルの義務は2025年8月、第50条を含む大部分は2026年8月2日から適用。デジタル・オムニバスにより高リスクAIは2027年12月2日、組込み製品は2028年8月2日に延期されました。',
      zh: '欧盟AI法案2024年8月生效：禁止性行为与AI素养自2025年2月适用，通用模型义务自2025年8月，多数规则（含第50条）自2026年8月2日适用。数字综合法案将独立高风险系统推迟至2027年12月2日、嵌入式产品推迟至2028年8月2日。',
      pt: 'O Regulamento europeu de IA entrou em vigor em agosto de 2024; proibições e literacia desde fevereiro de 2025, deveres de modelos de uso geral desde agosto de 2025, e a maioria das regras (incluindo o artigo 50) desde 2 de agosto de 2026. O Omnibus Digital adiou o alto risco para 2 de dezembro de 2027 e produtos para 2 de agosto de 2028.',
    },
    sections: [
      {
        heading: 'What Applies Today and What Is Coming',
        content: 'Providers of general-purpose models must publish training-content summaries, respect copyright opt-outs and provide technical documentation, with enforcement powers active since August 2026. High-risk systems face risk management, data governance, logging, human oversight and conformity assessment from December 2027. GPAI models placed on the market before August 2025 had until August 2027 to comply. Fines reach 7% of global turnover for prohibited practices.',
        guidanceBullets: [
          'Classify each product against the AI Act tiers now, and record the reasoning.',
          'Prepare technical documentation and a training-content summary even if your model is low-risk.',
          'Map the 2027 high-risk deadline into your roadmap for conformity assessment.',
        ],
      },
      {
        heading: 'Management-System Standards and Audits',
        content: 'ISO/IEC 42001 provides a certifiable AI management system, and the NIST AI Risk Management Framework gives a voluntary structure (govern, map, measure, manage) widely used in US procurement. Model cards, system cards, evaluation logs, red-team results and human-oversight records are the artefacts auditors and enterprise customers ask for, and they map closely onto AI Act documentation duties.',
        guidanceBullets: [
          'Adopt one governance framework and map it to AI Act, NIST and customer questionnaires.',
          'Keep evaluation and red-team evidence versioned per model release.',
          'Assign named accountability for AI risk, not just a policy document.',
        ],
      },
    ],
  },
  {
    id: 'kb-product-security-cra-sbom',
    title: 'Software Product Security Law: EU CRA, NIS2 and SBOM Duties',
    category: 'Commercial',
    jurisdiction: 'EU/Global',
    tags: ['cyber resilience act', 'cra', 'sbom', 'nis2', 'vulnerability', 'secure by design', 'product liability', 'supply chain'],
    summary: 'The EU Cyber Resilience Act makes security a market-access requirement for products with digital elements, with reporting from 2026 and full duties from 2027.',
    localizedSummaries: {
      en: 'The EU Cyber Resilience Act (Regulation 2024/2847) applies to products with digital elements placed on the EU market. Vulnerability and incident reporting duties apply from 11 September 2026 and the main obligations from 11 December 2027: secure-by-design, vulnerability handling, security updates for the support period, a software bill of materials and CE marking.',
      es: 'El Reglamento europeo de ciberresiliencia (2024/2847) se aplica a productos con elementos digitales en el mercado de la UE. La notificación de vulnerabilidades e incidentes rige desde el 11 de septiembre de 2026 y las obligaciones principales desde el 11 de diciembre de 2027, con SBOM y marcado CE.',
      fr: 'Le règlement européen sur la cyber-résilience (2024/2847) s’applique aux produits comportant des éléments numériques mis sur le marché de l’UE. La notification des vulnérabilités s’applique dès le 11 septembre 2026 et les obligations principales au 11 décembre 2027 : sécurité dès la conception, mises à jour, SBOM et marquage CE.',
      de: 'Der EU Cyber Resilience Act (VO 2024/2847) gilt für Produkte mit digitalen Elementen auf dem EU-Markt. Meldepflichten für Schwachstellen gelten ab 11. September 2026, die Hauptpflichten ab 11. Dezember 2027: Security by Design, Schwachstellenmanagement, Updates, SBOM und CE-Kennzeichnung.',
      hi: 'EU Cyber Resilience Act (2024/2847) EU बाजार में आने वाले डिजिटल उत्पादों पर लागू है। कमजोरियों व घटनाओं की रिपोर्टिंग 11 सितंबर 2026 से और मुख्य दायित्व 11 दिसंबर 2027 से: secure-by-design, vulnerability handling, अपडेट, SBOM और CE मार्किंग।',
      ja: 'EUサイバーレジリエンス法（2024/2847）はEU市場に投入されるデジタル要素を持つ製品に適用されます。脆弱性・インシデント報告は2026年9月11日から、主要義務（セキュア・バイ・デザイン、脆弱性対応、サポート期間の更新、SBOM、CEマーキング）は2027年12月11日からです。',
      zh: '欧盟《网络弹性法案》（2024/2847）适用于投放欧盟市场含数字要素的产品。漏洞与事件报告自2026年9月11日适用，主要义务自2027年12月11日适用：安全设计、漏洞处理、支持期内更新、SBOM与CE标志。',
      pt: 'O Regulamento europeu de Ciberresiliência (2024/2847) aplica-se a produtos com elementos digitais no mercado da UE. A comunicação de vulnerabilidades aplica-se desde 11 de setembro de 2026 e as obrigações principais desde 11 de dezembro de 2027: secure-by-design, gestão de vulnerabilidades, atualizações, SBOM e marcação CE.',
    },
    sections: [
      {
        heading: 'Scope and Obligations',
        content: 'The CRA covers firmware, operating systems, apps and connected devices, with heavier duties for important and critical products (firewalls, password managers, industrial systems). Manufacturers must design to reduce vulnerabilities, ship secure defaults, maintain a support period, publish security updates, coordinate vulnerability disclosure and produce technical documentation. Importers and distributors must verify compliance, and open-source stewards have lighter but real duties.',
        guidanceBullets: [
          'Start an SBOM and a vulnerability-handling process now: the documentation burden is the hard part.',
          'Define the support period explicitly in product documentation and contracts.',
          'Check whether your product falls in the important or critical category — conformity assessment differs.',
        ],
      },
      {
        heading: 'Interaction with NIS2 and Liability Rules',
        content: 'NIS2 imposes risk-management and incident-reporting duties on essential and important entities, including software vendors serving critical sectors. The revised Product Liability Directive extends liability to software and to failures to provide updates. Together with the CRA, these rules push security obligations into contracts, procurement questionnaires and insurance, so engineering evidence (SBOM, pen-test results, patch SLAs) becomes commercially decisive.',
        guidanceBullets: [
          'Align incident reporting channels with NIS2 timelines and the CRA’s 24-hour early warning.',
          'Add patch SLAs and disclosure terms to enterprise contracts.',
          'Keep evidence of security testing and update delivery for liability defence.',
        ],
      },
    ],
  },
  {
    id: 'kb-university-tech-transfer',
    title: 'University Tech Transfer, Spin-Outs and Bayh-Dole',
    category: 'Contracts',
    jurisdiction: 'US/Global',
    tags: ['tech transfer', 'bayh dole', 'spin out', 'material transfer agreement', 'university licence', 'publicly funded', 'exclusive licence'],
    summary: 'How publicly funded research becomes a product: Bayh-Dole rules in the US, university licence terms, and alternatives in other countries.',
    localizedSummaries: {
      en: 'In the US, the Bayh-Dole Act lets universities and contractors own inventions made with federal funding while the government keeps a licence and march-in rights. Spin-outs usually take an exclusive licence with milestone, diligence and equity terms, plus a material transfer agreement for research materials.',
      es: 'En EE. UU., la Bayh-Dole Act permite a universidades y contratistas titular las invenciones con financiación federal, conservando el gobierno una licencia y derechos de march-in. Las spin-outs suelen tomar licencia exclusiva con hitos, diligence y equity, más un acuerdo de transferencia de materiales.',
      fr: 'Aux États-Unis, le Bayh-Dole Act permet aux universités et contractants de détenir les inventions financées par l’État, le gouvernement conservant une licence et des march-in rights. Les spin-outs prennent une licence exclusive avec jalons, diligence et equity, plus un accord de transfert de matériel.',
      de: 'In den USA erlaubt der Bayh-Dole Act Universitäten und Auftragnehmern, mit Bundesmitteln gemachte Erfindungen zu halten; die Regierung behält Lizenz und March-in-Rechte. Spin-outs nehmen meist exklusive Lizenzen mit Meilensteinen, Diligence und Equity sowie Materialtransfervereinbarungen.',
      hi: 'अमेरिका में Bayh-Dole Act के तहत संघीय फंडिंग से बने आविष्कारों का स्वामित्व विश्वविद्यालय/ठेकेदार के पास रहता है, सरकार के पास लाइसेंस व march-in अधिकार। स्पिन-आउट आमतौर पर milestone, diligence व equity शर्तों वाला exclusive licence और MTA लेते हैं।',
      ja: '米国ではBayh-Dole法により、連邦資金による発明は大学・受託者が保有し、政府はライセンスとマーチイン権を留保します。スピンアウトは通常、マイルストーン・デューデリジェンス・株式条件付きの独占ライセンスとMTAを締結します。',
      zh: '美国《拜杜法案》允许大学和承包方拥有联邦资助产生的发明，政府保留许可与介入权（march-in）。衍生公司通常取得带里程碑、勤勉义务与股权条款的独占许可，并签署材料转移协议。',
      pt: 'Nos EUA, o Bayh-Dole Act permite que universidades e contratados detenham invenções com financiamento federal, mantendo o governo licença e march-in rights. Spin-outs costumam obter licença exclusiva com marcos, diligence e equity, além de acordo de transferência de material.',
    },
    sections: [
      {
        heading: 'Licence Terms and Diligence',
        content: 'University licences typically grant exclusivity by field and territory, require milestone payments, annual minimums, patent-cost reimbursement, diligence obligations and a royalty or equity stake. They often include a reservation of rights for research and a publication review period. Founders should check invention-assignment obligations and whether the university already granted rights to a sponsor or industry partner.',
        guidanceBullets: [
          'Negotiate field-of-use exclusivity rather than global exclusivity to reduce cost.',
          'Clear sponsor and collaborator rights before incorporating the company.',
          'Budget for patent prosecution costs the licence will pass through to you.',
        ],
      },
      {
        heading: 'Bayh-Dole Duties and Non-US Models',
        content: 'US recipients must disclose inventions to the funding agency within two months of disclosure to the technology-transfer office, elect title, file patents and prefer US manufacturing for exclusive licensees, subject to waivers. The government retains a non-exclusive licence and march-in rights, which have been the subject of policy debate. Outside the US, many countries follow professor-privilege models (Sweden, Germany historically) or state ownership rules (India), so ownership may sit with the inventor.',
        guidanceBullets: [
          'Check whether your jurisdiction follows institutional ownership or professor privilege before founding.',
        ],
      },
    ],
  },
];
