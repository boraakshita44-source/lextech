/**
 * Extended curated knowledge base, part 5.
 * Copyright and AI: training-data exceptions, AI output ownership, open model
 * weights, database rights, registration formalities, notice-and-takedown,
 * synthetic content rules, OSS business models and API protection.
 */

export const KNOWLEDGE_BASE_PART_5 = [
  {
    id: 'kb-ai-training-data-copyright',
    title: 'Copyright and AI Training Data Across Jurisdictions',
    category: 'AI & Data',
    jurisdiction: 'Global',
    tags: ['ai training', 'tdm', 'fair use', 'opt-out', 'dsm directive', 'article 30-4', 'scraping', 'llm', 'dataset'],
    summary: 'Which jurisdictions have a text-and-data-mining exception, how opt-outs work, and what risk remains for model builders and their customers.',
    localizedSummaries: {
      en: 'Training an AI model on copyrighted works is lawful in some jurisdictions under a text-and-data-mining or fair-use doctrine, and unlawful or uncertain elsewhere. The EU allows TDM with a machine-readable opt-out, Japan has a broad Article 30-4 exception, the US analyses fair use case by case, and India and the UK have no general exception.',
      es: 'Entrenar modelos con obras protegidas es lícito en algunas jurisdicciones (minería de textos, uso justo) e incierto en otras. La UE permite TDM con opt-out legible por máquina, Japón tiene la excepción amplia del art. 30-4, EE. UU. aplica fair use caso por caso, e India y el Reino Unido carecen de excepción general.',
      fr: 'L’entraînement sur des œuvres protégées est licite dans certains pays (fouille de textes, fair use) et incertain ailleurs. L’UE autorise la TDM avec opt-out lisible par machine, le Japon applique l’article 30-4, les États-Unis raisonnent au cas par cas, l’Inde et le Royaume-Uni n’ont pas d’exception générale.',
      de: 'Das Training mit geschützten Werken ist in einigen Ländern zulässig (Text- und Data-Mining, Fair Use), anderswo unklar. Die EU erlaubt TDM mit maschinenlesbarem Opt-out, Japan hat die weite Ausnahme des Art. 30-4, die USA prüfen Fair Use im Einzelfall, Indien und UK haben keine allgemeine Ausnahme.',
      hi: 'कॉपीराइट वाले डेटा पर AI मॉडल ट्रेन करना कुछ देशों में वैध है (TDM या fair use) और कहीं अस्पष्ट। EU में मशीन-पठनीय opt-out के साथ TDM allowed है, जापान में अनुच्छेद 30-4 की व्यापक छूट, अमेरिका में केस-दर-केस fair use, जबकि भारत और ब्रिटेन में सामान्य छूट नहीं है।',
      ja: '著作物でのAI学習は、国によりTDM・フェアユースで適法な場合と不明確な場合があります。EUは機械可読なオプトアウト付きTDMを認め、日本は第30条の4の広い例外、米国は個別にフェアユース判断、インドと英国は一般的例外がありません。',
      zh: '用受版权保护的作品训练AI，在部分法域依据文本数据挖掘或合理使用属合法，在另一些法域则不确定。欧盟允许TDM但须尊重机器可读的退出声明，日本有第30-4条宽泛例外，美国逐案判断合理使用，印度与英国无一般例外。',
      pt: 'Treinar modelos com obras protegidas é lícito em algumas jurisdições (mineração de textos, fair use) e incerto em outras. A UE permite TDM com opt-out legível por máquina, o Japão tem a exceção ampla do art. 30-4, os EUA analisam fair use caso a caso, e Índia e Reino Unido não têm exceção geral.',
    },
    sections: [
      {
        heading: 'The Three Main Regimes',
        content: 'The EU Copyright in the Digital Single Market Directive articles 3 and 4 allow TDM for research and commercial purposes respectively, but the commercial exception applies only if the rightsholder has not reserved the use in a machine-readable way. Japan’s Copyright Act article 30-4 permits use for information analysis without a rightsholder opt-out, subject to not unreasonably prejudicing the rightsholder. In the US, fair use under 17 U.S.C. § 107 turns on purpose, nature, amount and market effect, and courts have split on whether training is transformative.',
        guidanceBullets: [
          'Honour robots.txt, licence metadata and dataset terms: they are the practical form of an opt-out in the EU.',
          'Keep dataset provenance records (source, licence, date, snapshot hash) for every training run.',
          'Do not assume a US fair-use win protects you in the EU, Japan or India — the analysis is territorial.',
        ],
      },
      {
        heading: 'Practical Risk Management for Builders and Buyers',
        content: 'Model builders face infringement claims from authors, publishers and stock libraries, while customers increasingly ask for indemnities and training-data disclosures. Mitigations include licensed or public-domain corpora, synthetic data, output filters that avoid reproducing protected expression, and contractual allocation of risk. The EU AI Act requires providers of general-purpose models to publish a training-content summary, which makes provenance documentation a compliance obligation as well as a litigation defence.',
        guidanceBullets: [
          'Prefer licensed corpora for commercial models; keep unlicensed crawling for research with no redistribution.',
          'Add output filters against memorised text and known protected snippets.',
          'Document training-content summaries and retain them for regulators and enterprise customers.',
        ],
      },
    ],
  },
  {
    id: 'kb-ai-output-ownership',
    title: 'Who Owns AI-Generated Code, Text and Images',
    category: 'AI & Data',
    jurisdiction: 'Global',
    tags: ['ai authorship', 'ai output', 'human authorship', 'thaler', 'li v liu', 'computer generated', 'cdpa 9(3)', 'ownership',
      'An AI-generated logo is being used as a business trademark. Is that okay?'],
    summary: 'AI output is generally not protectable by copyright without human authorship, so ownership claims must rest on the human contribution and on contract; machine learning models can be protected by patents or trade secrets rather than copyright.',
    localizedSummaries: {
      en: 'Copyright offices and courts in the US, EU and UK require human authorship, so purely machine-generated output is unprotected. A human who selects, arranges or substantially edits the output may own the resulting work. China has recognised copyright in an AI-generated image where a person made creative choices, and contracts usually allocate output ownership to the customer.',
      es: 'Las oficinas y tribunales de EE. UU., la UE y el Reino Unido exigen autoría humana, por lo que el resultado puramente automático no está protegido. Quien selecciona, ordena o edita sustancialmente puede ser autor. China reconoció derechos en una imagen generada por IA con aportes creativos humanos, y los contratos suelen asignar la titularidad al cliente.',
      fr: 'Les offices et tribunaux (États-Unis, UE, Royaume-Uni) exigent une authorship humaine : une sortie purement automatique n’est pas protégée. Celui qui sélectionne, arrange ou édite substantiellement peut être auteur. La Chine a reconnu un droit sur une image générée par IA avec choix humains, et les contrats attribuent souvent la titularité au client.',
      de: 'Ämter und Gerichte in USA, EU und UK verlangen menschliche Urheberschaft; rein maschinell erzeugte Ergebnisse sind ungeschützt. Wer Ausgaben auswählt, anordnet oder wesentlich bearbeitet, kann Rechteinhaber sein. China erkannte Urheberrecht an einem KI-Bild mit menschlichen Gestaltungsentscheidungen an; Verträge weisen Ergebnisse oft dem Kunden zu.',
      hi: 'अमेरिका, EU और ब्रिटेन में मानव लेखकत्व जरूरी है, इसलिए केवल मशीन से बना आउटपुट कॉपीराइट से सुरक्षित नहीं होता। जो इंसान आउटपुट चुनता, व्यवस्थित करता या उसमें रचनात्मक संपादन करता है, वह अधिकार रख सकता है। चीन ने मानवीय रचनात्मकता वाली AI छवि पर कॉपीराइट माना है, और अनुबंध अक्सर स्वामित्व ग्राहक को देते हैं।',
      ja: '米国・EU・英国は人間の著作者性を要求するため、完全に機械生成された出力は保護されません。選択・配列・実質的編集を行った人間が権利者となり得ます。中国は人間の創作的選択があるAI画像の著作権を認め、契約では顧客に権利を帰属させるのが通例です。',
      zh: '美国、欧盟和英国要求人类作者身份，纯机器生成内容不受版权保护；对输出进行选择、编排或实质性编辑的人可主张权利。中国已认可有人类创作选择的AI图片可受版权保护，合同通常将输出归属约定给客户。',
      pt: 'Escritórios e tribunais nos EUA, UE e Reino Unido exigem autoria humana, então saída puramente automática não é protegida. Quem seleciona, organiza ou edita substancialmente pode ser titular. A China reconheceu direito autoral em imagem gerada por IA com escolhas humanas, e contratos geralmente atribuem a titularidade ao cliente.',
    },
    sections: [
      {
        heading: 'What the Offices and Courts Actually Said',
        content: 'The US Copyright Office’s AI reports (2023–2025) confirm that prompts alone do not make a human an author, while human-authored expression arranged with AI assistance can be registered with the AI material disclosed. Thaler v Perlmutter rejected machine authorship. In the UK, CDPA section 9(3) provides for computer-generated works with the author being the person who made the arrangements, though the scope is narrow. China’s Beijing Internet Court recognised copyright in an AI-generated image in Li v Liu (2023), focusing on the user’s creative input.',
        guidanceBullets: [
          'Disclose AI-generated material in registrations instead of claiming full human authorship.',
          'Record prompt iterations, selections and edits: they are the evidence of human contribution.',
          'Do not rely on output ownership if your contract is silent — add an assignment clause.',
        ],
      },
      {
        heading: 'Contracting and Product Implications',
        content: 'Most enterprise AI terms assign output to the customer but disclaim warranties that the output is unique or non-infringing, because similar prompts can produce similar results. For software, AI-generated code may be uncopyrightable in part, may embed third-party snippets, and may carry licence contamination risk. Teams should scan generated code, keep a human review step, and avoid claiming exclusive rights over purely generated assets.',
        guidanceBullets: [
          'Add a clause allocating output ownership and requiring the customer to verify before relying on exclusivity.',
          'Scan AI-generated code for licence headers and known snippets before shipping.',
          'Do not build a brand or product identity solely on unprotectable AI-generated assets.',
        ],
      },
    ],
  },
  {
    id: 'kb-open-model-weights-licenses',
    title: 'Licensing Open Model Weights, Datasets and AI Assets',
    category: 'AI & Data',
    jurisdiction: 'Global',
    tags: ['model weights', 'llama license', 'gemma', 'apache 2.0', 'openrail', 'osd', 'open source ai', 'dataset license', 'cc by'],
    summary: 'Model weights are not source code: licences range from Apache 2.0 to community licences with use restrictions, and the OSI definition of open-source AI is contested.',
    localizedSummaries: {
      en: 'Open model releases mix code licences (often Apache 2.0) with separate weight licences such as the Llama Community Licence or OpenRAIL, which add acceptable-use and scale restrictions. Those restrictions mean the model is not "open source" under the OSI definition, even when the weights are downloadable.',
      es: 'Las publicaciones de modelos mezclan licencias de código (a menudo Apache 2.0) con licencias de pesos como Llama Community Licence u OpenRAIL, que añaden restricciones de uso y escala. Por eso el modelo no es "open source" según la OSI aunque los pesos sean descargables.',
      fr: 'Les publications de modèles combinent licences de code (souvent Apache 2.0) et licences de poids comme Llama Community Licence ou OpenRAIL, avec restrictions d’usage et d’échelle. Le modèle n’est donc pas « open source » au sens de l’OSI même si les poids sont téléchargeables.',
      de: 'Open-Model-Release kombiniert Code-Lizenzen (oft Apache 2.0) mit separaten Gewichts-Lizenzen wie Llama Community Licence oder OpenRAIL, die Nutzungs- und Größengrenzen setzen. Damit ist das Modell nach OSI-Definition nicht „Open Source“, auch wenn die Gewichte herunterladbar sind.',
      hi: 'खुले मॉडल में कोड लाइसेंस (अक्सर Apache 2.0) और अलग वेट-लाइसेंस (Llama Community Licence, OpenRAIL) होते हैं जो उपयोग व पैमाने पर शर्तें लगाते हैं। इसलिए OSI परिभाषा में वह "open source" नहीं है, चाहे वेट डाउनलोड योग्य हों।',
      ja: 'オープンモデルはコードライセンス（多くはApache 2.0）と、Llama Community LicenceやOpenRAILのような重み専用ライセンスを組み合わせ、利用や規模に制限を課します。そのため重みが入手可能でもOSI定義の「オープンソース」ではありません。',
      zh: '开放模型发布通常混合代码许可（多为Apache 2.0）与单独的权重许可（如Llama社区许可、OpenRAIL），后者附加使用与规模限制。因此即便权重可下载，按OSI定义也不算“开源”。',
      pt: 'Lançamentos de modelos abertos combinam licença de código (geralmente Apache 2.0) com licença de pesos como Llama Community Licence ou OpenRAIL, que impõem restrições de uso e escala. Por isso o modelo não é "open source" pela definição da OSI, mesmo com pesos baixáveis.',
    },
    sections: [
      {
        heading: 'Reading the Licence Stack',
        content: 'A model release usually has three layers: the training or inference code, the weights, and the training data or dataset card. Each may carry a different licence, and the most restrictive term governs the combined use. Llama’s community licence allows commercial use below a monthly-active-user threshold and requires attribution and naming rules; Gemma uses a similar prohibited-use policy; Mistral and Qwen releases often use Apache 2.0. Dataset licences (CC BY, CC BY-NC, CC0, ODC-BY) travel with the data and can block commercial training.',
        guidanceBullets: [
          'Record every layer’s licence and version; a model card alone is not a licence.',
          'Check the acceptable-use policy: many restrict surveillance, medical advice or military use.',
          'Keep attribution notices in your product and documentation where the licence requires it.',
        ],
      },
      {
        heading: 'Compliance Duties in Practice',
        content: 'Using restricted weights in a commercial product can breach the licence even when the code is permissive, and some licences terminate automatically on breach. Enterprises increasingly require a bill of materials covering models, versions, hashes and licences, mirroring SBOM practice for software. If you fine-tune or distil, check whether the licence carries a copyleft-like or naming obligation that extends to derivatives.',
        guidanceBullets: [
          'Maintain an AI bill of materials (model, version, hash, licence, dataset) per release.',
          'Review naming and attribution duties before branding a derivative model.',
          'Get legal sign-off before using non-commercial or research-only weights in a paid product.',
        ],
      },
    ],
  },
  {
    id: 'kb-database-rights-scraping',
    title: 'Database Rights, Web Scraping and Data Licensing',
    category: 'AI & Data',
    jurisdiction: 'EU/UK/Global',
    tags: ['database right', 'sui generis', 'scraping', 'hiq', 'linkedin', 'terms of service', 'odbl', 'dataset licence'],
    summary: 'The EU and UK grant a sui generis database right that the US does not, and scraping disputes turn on contract terms, trespass and data protection as much as copyright.',
    localizedSummaries: {
      en: 'The EU Database Directive gives a sui generis right to the maker of a database who made a substantial investment in obtaining, verifying or presenting the contents, lasting 15 years and renewable on substantial new investment. The US has no equivalent right, so scraping cases there rely on contract, computer-misuse and privacy law.',
      es: 'La Directiva europea de bases de datos otorga un derecho sui generis al fabricante que invirtió sustancialmente en obtener, verificar o presentar el contenido, por 15 años y renovable con nueva inversión. EE. UU. carece de ese derecho, por lo que allí se litiga con contratos, acceso no autorizado y privacidad.',
      fr: 'La directive européenne sur les bases de données accorde un droit sui generis au fabricant ayant investi substantiellement dans l’obtention, la vérification ou la présentation des données, pour 15 ans, renouvelable. Les États-Unis n’ont pas d’équivalent : les litiges reposent sur le contrat, l’accès non autorisé et la vie privée.',
      de: 'Die EU-Datenbankrichtlinie gewährt dem Hersteller ein sui-generis-Recht, der wesentlich in Beschaffung, Überprüfung oder Darstellung investiert hat – 15 Jahre, verlängerbar. Die USA kennen kein solches Recht; dort stützen sich Fälle auf Vertrag, Computer-Misuse und Datenschutz.',
      hi: 'EU डेटाबेस निर्देश उस निर्माता को sui generis अधिकार देता है जिसने डेटा जुटाने, सत्यापित करने या प्रस्तुत करने में पर्याप्त निवेश किया हो — 15 वर्ष, नए निवेश पर नवीकरणीय। अमेरिका में ऐसा अधिकार नहीं, वहाँ अनुबंध, अनधिकृत पहुँच और प्राइवेसी कानून चलते हैं।',
      ja: 'EUデータベース指令は、内容の取得・検証・提示に実質的投資をした製作者に15年間（新たな投資で更新可能）のスイ・ジェネリス権を認めます。米国に同種の権利はなく、スクレイピング紛争は契約・不正アクセス・プライバシー法で処理されます。',
      zh: '欧盟数据库指令赋予在数据获取、核实或呈现上有实质性投资的制作者特殊权利（sui generis），保护期15年并可因新投资续展。美国无对应权利，抓取争议主要靠合同、非法访问与隐私法解决。',
      pt: 'A Diretiva Europeia de Bases de Dados concede direito sui generis ao fabricante que investiu substancialmente na obtenção, verificação ou apresentação do conteúdo, por 15 anos e renovável. Os EUA não têm direito equivalente; disputas de scraping usam contrato, acesso não autorizado e privacidade.',
    },
    sections: [
      {
        heading: 'What the Database Right Covers',
        content: 'The sui generis right protects the investment in the collection, not the individual facts, and it applies to extraction and re-utilisation of a substantial part. Repeated extraction of insubstantial parts can still infringe. UK law retained an equivalent right after Brexit with a 15-year term. In the US, Feist v Rural Telephone established that effort alone does not create copyright, so compilations are thin, and hiQ v LinkedIn showed that scraping public data is not automatically unlawful — but the case was ultimately resolved on contract and settlement.',
        guidanceBullets: [
          'Check whether your training or analytics dataset was extracted from an EU/UK database.',
          'Document your own substantial investment if you want to claim the right over your data.',
          'Do not assume "publicly available" means free to reuse: terms of service and robots.txt still bind.',
        ],
      },
      {
        heading: 'Scraping, Terms and Data Protection',
        content: 'Scraping disputes usually combine breach of contract, trespass to chattels, circumvention of technical measures and data-protection claims if personal data is involved. GDPR requires a lawful basis for processing scraped personal data, and several EU regulators have fined scrapers. The EU Data Act adds rules on access to and use of connected-product data, and the AI Act’s training-content summary forces providers to describe their sources.',
        guidanceBullets: [
          'Prefer licensed feeds and APIs over scraping where the data matters commercially.',
          'If you scrape personal data, run a DPIA and keep a lawful-basis record per source.',
          'Respect rate limits and authentication: circumventing them strengthens the other side’s claim.',
        ],
      },
    ],
  },
  {
    id: 'kb-software-copyright-registration',
    title: 'Registering Copyright in Source Code (US, China, India, EU)',
    category: 'Copyright',
    jurisdiction: 'US/China/India/EU',
    tags: ['copyright registration', 'source code', 'deposit', 'circular 61', 'cpcc', 'india copyright', 'berne', 'evidence'],
    summary: 'Registration is optional under Berne but decides who can sue and how fast, and each office has its own deposit and redaction rules for source code.',
    localizedSummaries: {
      en: 'Copyright exists automatically under the Berne Convention, but registration changes enforcement: US registration is a prerequisite to suing for US works, China’s CPCC registration is strong evidence of ownership, and India’s registration is optional yet useful. The EU has no registration system at all.',
      es: 'El derecho de autor existe automáticamente (Convenio de Berna), pero el registro cambia la observancia: en EE. UU. es requisito para demandar, en China el registro CPCC es prueba fuerte de titularidad y en India es opcional pero útil. La UE no tiene registro.',
      fr: 'Le droit d’auteur naît automatiquement (Berne), mais l’enregistrement change l’application : aux États-Unis il conditionne l’action en justice, en Chine le registre CPCC constitue une preuve forte, en Inde il est facultatif mais utile. L’UE n’a pas de registre.',
      de: 'Urheberrecht entsteht automatisch (RBÜ), doch die Registrierung beeinflusst die Durchsetzung: In den USA ist sie Klagevoraussetzung, in China ist die CPCC-Registrierung starker Eigentumsnachweis, in Indien optional aber nützlich. Die EU kennt kein Register.',
      hi: 'बर्न कन्वेंशन के तहत कॉपीराइट स्वतः बनता है, पर पंजीकरण प्रवर्तन बदल देता है: अमेरिका में मुकदमे की शर्त, चीन में CPCC पंजीकरण मजबूत सबूत, भारत में वैकल्पिक पर उपयोगी। EU में पंजीकरण प्रणाली नहीं है।',
      ja: 'ベルヌ条約により著作権は自動発生しますが、登録が執行に影響します。米国は訴訟の前提、中国のCPCC登録は強力な権利証拠、インドは任意だが有用、EUには登録制度がありません。',
      zh: '伯尔尼公约下著作权自动产生，但登记影响维权：美国登记是起诉前提，中国CPCC登记是权属的有力证据，印度为自愿但有用，欧盟没有登记制度。',
      pt: 'O direito autoral surge automaticamente (Berna), mas o registro muda a execução: nos EUA é requisito para processar, na China o registro CPCC é prova forte, na Índia é opcional mas útil. A UE não tem registro.',
    },
    sections: [
      {
        heading: 'Deposit and Redaction Rules',
        content: 'The US Copyright Office (Circular 61) allows deposit of the first and last 25 pages of source code, with redacted trade-secret portions, and treats the registration as covering the deposited authorship. China’s Copyright Protection Center accepts full source code and documentation and is widely used by software companies. India’s Copyright Office accepts a copy of the work with an application and fees. Because deposit copies become part of the record, redaction policy matters: never deposit secrets you cannot afford to disclose.',
        guidanceBullets: [
          'Register each major release, not only the first version, so later code is covered.',
          'Redact trade secrets consistently with your internal policy before deposit.',
          'Keep hashes and build metadata proving the deposited code matches the shipped binary.',
        ],
      },
      {
        heading: 'Using Registration in Disputes and Deals',
        content: 'A registration certificate shifts the burden of proof and enables statutory damages and attorney fees in the US if registration precedes infringement or occurs within three months of publication. In China, a software copyright registration is routinely the first exhibit in enforcement and administrative complaints. Investors and acquirers treat a clean chain of title and registrations as diligence evidence, especially where contractors wrote code.',
        guidanceBullets: [
          'Assign contractor and freelancer code in writing before registration.',
          'Record registrations in your IP schedule with version, date and deposit hash.',
          'Time US registration to precede any known or likely infringement.',
        ],
      },
    ],
  },
  {
    id: 'kb-notice-takedown-dsa',
    title: 'Notice-and-Takedown: DMCA, EU DSA and India IT Rules',
    category: 'Copyright',
    jurisdiction: 'US/EU/India',
    tags: ['dmca', '512', 'counter notice', 'dsa', 'article 17', 'it rules 2021', 'takedown', 'repeat infringer', 'app store'],
    summary: 'How to send and defend takedown notices across the main regimes, and what platforms must do to keep safe-harbour protection.',
    localizedSummaries: {
      en: 'The US DMCA section 512 gives hosts a safe harbour if they respond expeditiously to notices and maintain a repeat-infringer policy; the EU Digital Services Act adds transparency, notice-and-action and complaint duties; India’s IT Rules 2021 require grievance officers and time-bound action. A bad-faith notice can itself create liability.',
      es: 'La sección 512 de la DMCA otorga puerto seguro si el hosting actúa con rapidez ante avisos y aplica política de reincidentes; el DSA europeo añade transparencia y reclamaciones; las IT Rules indias exigen responsable de quejas y plazos. Un aviso de mala fe puede generar responsabilidad.',
      fr: 'La section 512 du DMCA offre un safe harbour si l’hébergeur agit rapidement et applique une politique de récidive ; le DSA européen ajoute transparence et procédure de recours ; les IT Rules indiennes imposent un grievance officer et des délais. Un avis de mauvaise foi peut engager la responsabilité.',
      de: 'DMCA § 512 gewährt Safe Harbour bei zügiger Reaktion und Repeat-Infringer-Policy; der EU-DSA ergänzt Transparenz und Beschwerdewege; Indiens IT Rules 2021 verlangen Grievance Officer und Fristen. Bösgläubige Meldungen können selbst haftbar machen.',
      hi: 'अमेरिकी DMCA धारा 512 तेज़ कार्रवाई और repeat-infringer नीति पर सुरक्षा देती है; EU DSA पारदर्शिता व शिकायत प्रक्रिया जोड़ता है; भारत के IT Rules 2021 शिकायत अधिकारी और समय-सीमा अनिवार्य करते हैं। दुर्भावनापूर्ण नोटिस स्वयं जिम्मेदारी बना सकता है।',
      ja: '米国DMCA第512条は迅速な対応とリピート侵害者ポリシーでセーフハーバーを与え、EUのDSAは透明性と異議申立てを追加し、インドIT規則2021は苦情担当者と期限を要求します。悪意の通知は自らの責任となり得ます。',
      zh: '美国DMCA第512条在及时处理和重复侵权政策下提供避风港；欧盟DSA增加透明度与申诉机制；印度IT规则2021要求申诉官与时限。恶意通知本身可能引发责任。',
      pt: 'A seção 512 do DMCA dá safe harbour se o host agir rapidamente e mantiver política de reincidentes; o DSA da UE adiciona transparência e reclamações; as IT Rules indianas exigem grievance officer e prazos. Notificação de má-fé pode gerar responsabilidade.',
    },
    sections: [
      {
        heading: 'Sending a Notice That Works',
        content: 'A DMCA notice must identify the work, the infringing material and its location, provide contact information, state good-faith belief and accuracy under penalty of perjury, and be signed. The target may file a counter-notice, after which the host restores the material in 10 to 14 business days unless the claimant sues. Section 512(f) allows recovery against knowingly false notices, and platforms increasingly require notices through a web form that records the submitter.',
        guidanceBullets: [
          'Collect evidence (URLs, timestamps, screenshots) before sending; keep the notice factual.',
          'Consider a licence offer or a platform dispute process before a formal notice.',
          'Track counter-notices: failing to sue after one means the content returns.',
        ],
      },
      {
        heading: 'Platform Duties and Repeat Infringers',
        content: 'Under the DSA, intermediary duties scale with size: notice-and-action mechanisms, statements of reasons, transparency reporting and, for very large platforms, systemic risk assessments and audits. Article 17 of the DSM Directive makes online content-sharing platforms liable unless they make best efforts to obtain authorisation and prevent re-upload of identified works. In India, the IT Rules require publishing grievance officer details, acknowledging complaints within 24 hours and resolving within 15 days, with faster timelines for certain content.',
        guidanceBullets: [
          'Publish a clear IP policy, a designated agent and a repeat-infringer termination rule.',
          'Log every notice, decision and appeal: regulators now ask for this data.',
          'Do not auto-remove without review where the claim is contestable — over-removal creates its own exposure.',
        ],
      },
    ],
  },
  {
    id: 'kb-synthetic-content-deepfakes',
    title: 'Synthetic Content, Deepfakes and AI Labelling Duties',
    category: 'AI & Data',
    jurisdiction: 'Global',
    tags: ['deepfake', 'ai labelling', 'article 50', 'transparency', 'china labelling', 'provenance', 'c2pa', 'watermark'],
    summary: 'New duties to label AI-generated content, prohibit non-consensual intimate deepfakes, and embed machine-readable provenance in outputs.',
    localizedSummaries: {
      en: 'Several regimes now require AI-generated or manipulated content to be marked. The EU AI Act Article 50 transparency duties apply from 2 August 2026, with a transition to 2 December 2026 for systems already on the market, and its amended prohibitions on non-consensual intimate deepfakes and CSAM apply from 2 December 2026. China requires labelling of synthetic content, and many US states criminalise deceptive deepfakes.',
      es: 'Varios regímenes exigen marcar contenido generado por IA. El artículo 50 del Reglamento europeo de IA se aplica desde el 2 de agosto de 2026 (transición al 2 de diciembre de 2026), y sus prohibiciones sobre deepfakes íntimos no consentidos y CSAM desde el 2 de diciembre de 2026. China exige etiquetado y varios estados de EE. UU. penalizan deepfakes engañosos.',
      fr: 'Plusieurs régimes imposent de marquer les contenus générés par IA. L’article 50 du règlement européen sur l’IA s’applique depuis le 2 août 2026 (transition au 2 décembre 2026) et ses interdictions de deepfakes intimes non consentis et de CSAM depuis le 2 décembre 2026. La Chine impose un étiquetage, plusieurs États américains pénalisent les deepfakes trompeurs.',
      de: 'Mehrere Regime verlangen die Kennzeichnung KI-generierter Inhalte. Art. 50 der EU-KI-Verordnung gilt seit 2. August 2026 (Übergang bis 2. Dezember 2026), die geänderten Verbote nicht einverständlicher intimer Deepfakes und CSAM seit 2. Dezember 2026. China verlangt Kennzeichnung, viele US-Bundesstaaten bestrafen täuschende Deepfakes.',
      hi: 'कई देश AI-निर्मित सामग्री पर लेबल अनिवार्य कर रहे हैं। EU AI Act का अनुच्छेद 50 2 अगस्त 2026 से लागू (2 दिसंबर 2026 तक संक्रमण), और गैर-सहमति वाले intime deepfake व CSAM पर प्रतिबंध 2 दिसंबर 2026 से। चीन में लेबलिंग जरूरी, अमेरिका के कई राज्य भ्रामक deepfake पर दंड देते हैं।',
      ja: 'AI生成コンテンツへの表示義務が各国で始まっています。EU AI Act第50条は2026年8月2日から適用（既存システムは2026年12月2日まで移行）、非同意の性的ディープフェイクとCSAMの禁止は2026年12月2日から。中国はラベリングを義務化し、米国各州も詐欺的ディープフェイクを処罰します。',
      zh: '多国要求对AI生成内容进行标识。欧盟AI法案第50条自2026年8月2日适用（存量系统过渡至2026年12月2日），未经同意的私密深度伪造与CSAM禁令自2026年12月2日生效。中国要求合成内容标识，美国多州将欺骗性深度伪造入刑。',
      pt: 'Vários regimes exigem marcar conteúdo gerado por IA. O artigo 50 do Regulamento europeu de IA aplica-se desde 2 de agosto de 2026 (transição até 2 de dezembro de 2026), e as proibições de deepfakes íntimos sem consentimento e CSAM desde 2 de dezembro de 2026. A China exige rotulagem; vários estados dos EUA criminalizam deepfakes enganosos.',
    },
    sections: [
      {
        heading: 'What Must Be Marked and How',
        content: 'Article 50 requires providers of generative systems to mark outputs in a machine-readable format detectable as artificially generated, and deployers of deepfakes to disclose that the content is artificially generated. Provenance standards such as C2PA content credentials and watermarking are the practical implementation, though no single technique is robust against cropping or re-encoding. China’s labelling rules require both explicit labels and implicit metadata for synthetic content.',
        guidanceBullets: [
          'Embed provenance metadata at generation time and preserve it through your pipeline.',
          'Show a visible disclosure for realistic human likenesses, audio clones and news-like content.',
          'Keep an audit log linking generated assets to the model, prompt and user.',
        ],
      },
      {
        heading: 'Prohibitions, Liability and Product Design',
        content: 'Non-consensual intimate imagery and child sexual abuse material are prohibited outright, and several jurisdictions criminalise them regardless of intent to publish. Voice and likeness cloning needs consent and, in many US states, a licence under right-of-publicity law. Platforms face duties to remove such content quickly, and payment processors and app stores impose their own policies, so product features (cloning, face swap, nudes) carry commercial as well as legal risk.',
        guidanceBullets: [
          'Block or require verification for prompts that target real people without consent.',
          'Add abuse-reporting and fast-removal paths, and preserve evidence for law enforcement requests.',
          'Check app-store and payment-processor policies before shipping generative media features.',
        ],
      },
    ],
  },
  {
    id: 'kb-oss-business-models-licensing',
    title: 'Open-Source Business Models: AGPL, SSPL, BUSL and Open Core',
    category: 'Open Source',
    jurisdiction: 'Global',
    tags: ['agpl', 'sspl', 'busl', 'elastic license', 'open core', 'dual licensing', 'cla', 'dco', 'commercial open source'],
    summary: 'Comparing copyleft, source-available and open-core models, and the contribution, trademark and compliance duties each one creates.',
    localizedSummaries: {
      en: 'Open-source business models differ in how much freedom they give users. AGPL closes the SaaS loophole by requiring source release to network users, SSPL and the Elastic Licence restrict offering the software as a service, and BUSL delays open-source rights for a set period. Open core keeps the core permissive and sells enterprise features.',
      es: 'Los modelos abiertos difieren en la libertad que dan. La AGPL obliga a liberar el código a usuarios de red, SSPL y Elastic Licence restringen ofrecer el software como servicio, y BUSL retrasa los derechos open source. El open core mantiene el núcleo permisivo y vende funciones empresariales.',
      fr: 'Les modèles open source diffèrent par la liberté accordée. L’AGPL impose la publication du code aux utilisateurs réseau, SSPL et Elastic Licence limitent l’offre en SaaS, BUSL diffère les droits open source. L’open core garde un cœur permissif et vend des fonctions entreprise.',
      de: 'Open-Source-Geschäftsmodelle unterscheiden sich in der gewährten Freiheit. AGPL schließt die SaaS-Lücke, SSPL und Elastic Licence beschränken den Service-Betrieb, BUSL verzögert Open-Source-Rechte. Open Core hält den Kern permissiv und verkauft Enterprise-Funktionen.',
      hi: 'ओपन-सोर्स बिजनेस मॉडल अलग-अलग स्वतंत्रता देते हैं। AGPL नेटवर्क उपयोगकर्ताओं को सोर्स देने की शर्त लगाता है, SSPL और Elastic Licence सॉफ्टवेयर को सेवा के रूप में बेचने पर रोक लगाते हैं, BUSL कुछ वर्षों तक ओपन-सोर्स अधिकार रोकता है। Open core में मुख्य भाग अनुमतिप्रद और एंटरप्राइज़ फीचर भुगतान वाले।',
      ja: 'オープンソースのビジネスモデルは自由度が異なります。AGPLはネットワーク利用者へのソース開示を要求し、SSPLとElastic LicenseはSaaS提供を制限し、BUSLは一定期間オープンソース化を遅らせます。オープンコアは中核を寛容なライセンスにし、企業向け機能を販売します。',
      zh: '开源商业模式给予的自由度不同：AGPL要求向网络用户开放源码，SSPL与Elastic许可限制将软件作为服务提供，BUSL在一定期限内延迟开源权利，开放核心则保持核心宽松许可并销售企业功能。',
      pt: 'Modelos open source diferem na liberdade concedida. A AGPL fecha a brecha do SaaS exigindo código aos usuários de rede, SSPL e Elastic Licence restringem oferecer o software como serviço, e a BUSL adia direitos open source. O open core mantém o núcleo permissivo e vende recursos enterprise.',
    },
    sections: [
      {
        heading: 'Copyleft, Source-Available and Their Consequences',
        content: 'AGPL v3 section 13 requires that users interacting with a modified version over a network be offered the corresponding source, which is why managed-service providers isolate AGPL components. SSPL and the Elastic Licence are not OSI-approved because they restrict commercial service use. BUSL converts to an open-source licence after a change date, typically three to four years, and forbids production use that competes with the licensor.',
        guidanceBullets: [
          'Map every AGPL dependency and keep it in a separately deployable service if you do not want to publish your code.',
          'Do not describe source-available products as "open source" — it is a licence-compliance and marketing risk.',
          'Read the change date and the competing-service clause before building on BUSL code.',
        ],
      },
      {
        heading: 'Governance: CLA, DCO and Trademarks',
        content: 'A contributor licence agreement lets the project owner relicense or dual-license contributions, while a developer certificate of origin only certifies provenance. Trademark policy is separate from the code licence: an open-source licence does not grant rights to your name, so projects need explicit trademark guidelines to stop forks from confusing users. Open-core projects must also keep the boundary between open and proprietary code clean to avoid licence contamination.',
        guidanceBullets: [
          'Use a CLA if you plan to sell commercial licences of the same code.',
          'Publish a trademark policy covering forks, package names and app-store listings.',
          'Keep proprietary enterprise modules in a separate repository and process.',
        ],
      },
    ],
  },
  {
    id: 'kb-api-interface-protection',
    title: 'Protecting APIs, Protocols and Software Interfaces',
    category: 'Copyright',
    jurisdiction: 'US/EU/UK/India',
    tags: ['api copyright', 'google v oracle', 'interface', 'interoperability', 'sas institute', 'eu software directive', 'protocol', 'reverse engineering'],
    summary: 'APIs and protocols are hard to protect: US fair use, EU interoperability rules and UK case law limit claims over functional interfaces.',
    localizedSummaries: {
      en: 'In Google v Oracle the US Supreme Court assumed the Java API declarations were copyrightable but held that Google’s reimplementation was fair use, so API compatibility alone is a weak basis for exclusivity. EU law protects software expression but allows decompilation for interoperability, and UK courts have refused protection for functional interfaces.',
      es: 'En Google v Oracle el Tribunal Supremo asumió que las declaraciones de la API Java eran protegibles pero consideró el uso justo, por lo que la compatibilidad por sí sola no da exclusividad. La ley europea permite la descompilación para interoperabilidad y los tribunales británicos niegan protección a interfaces funcionales.',
      fr: 'Dans Google v Oracle, la Cour suprême a supposé les déclarations d’API protégeables mais a retenu le fair use : la compatibilité seule fonde mal l’exclusivité. Le droit européen autorise la décompilation pour interopérabilité et les tribunaux britanniques refusent la protection des interfaces fonctionnelles.',
      de: 'In Google v Oracle nahm der Supreme Court Urheberrecht an den Java-API-Deklarationen an, bejahte aber Fair Use: reine API-Kompatibilität begründet kaum Exklusivität. EU-Recht erlaubt Dekompilierung für Interoperabilität, UK-Gerichte verneinen Schutz funktionaler Schnittstellen.',
      hi: 'Google v Oracle में अमेरिकी सुप्रीम कोर्ट ने माना कि Java API घोषणाएँ कॉपीराइट योग्य हो सकती हैं, पर Google का पुनःकार्यान्वयन fair use है — यानी केवल API अनुकूलता से विशेषाधिकार नहीं बनता। EU कानून इंटरऑपरेबिलिटी के लिए डीकंपाइल की अनुमति देता है।',
      ja: 'Google対Oracleで米最高裁はJava API宣言の著作権性を前提としつつフェアユースを認め、API互換性だけでは独占的権利の根拠になりにくいとしました。EU法は相互運用性のための逆コンパイルを認め、英国裁判所は機能的インターフェースの保護を否定しています。',
      zh: '在Google v Oracle案中，美国最高法院假定Java API声明可受版权保护，但认定谷歌的重新实现属合理使用，因此仅靠API兼容难以主张排他权。欧盟法允许为互操作性进行反编译，英国法院拒绝对功能性接口提供保护。',
      pt: 'Em Google v Oracle, a Suprema Corte assumiu que as declarações da API Java eram protegíveis, mas reconheceu fair use, então compatibilidade de API sozinha não dá exclusividade. O direito da UE permite descompilação para interoperabilidade e tribunais britânicos negam proteção a interfaces funcionais.',
    },
    sections: [
      {
        heading: 'What Can Still Be Protected',
        content: 'Copyright protects the expressive code implementing an API, not the functional behaviour, and patents can cover novel technical methods exposed through an interface if they meet eligibility rules. Trade secrets can protect the implementation while the interface is published, and trademarks protect the SDK’s name and logos. Documentation, example code and SDK wrappers carry their own copyright and licence terms.',
        guidanceBullets: [
          'Claim the internal implementation and data structures, not only the endpoint list.',
          'Publish interfaces under clear terms so third-party developers know what they may build.',
          'Use patents for genuinely novel protocol mechanics, not for REST resource naming.',
        ],
      },
      {
        heading: 'Interoperability, Reverse Engineering and Contracts',
        content: 'EU Software Directive article 6 permits decompilation for interoperability under conditions, and article 5 permits observation and testing. Licence terms that forbid reverse engineering are enforceable in many jurisdictions but cannot override mandatory interoperability rights in the EU. In India, copyright protects the code and contract law governs access, while the Competition Commission has examined refusal-to-license conduct in digital markets.',
        guidanceBullets: [
          'Separate public APIs from private ones and keep the private surface authenticated.',
          'Do not rely on EULAs alone to block interoperability where EU law grants a right.',
          'Monitor antitrust interest in API access and self-preferencing in your market.',
        ],
      },
    ],
  },
  {
    id: 'kb-academic-publishing-ip',
    title: 'Academic Publishing, Preprints and IP in Research Collaboration',
    category: 'Contracts',
    jurisdiction: 'Global',
    tags: ['preprint', 'publisher copyright', 'open access', 'tech transfer', 'mta', 'embargo', 'conference paper', 'research collaboration'],
    summary: 'How publication affects patent novelty, what authors sign away in publishing agreements, and how to structure research collaborations.',
    localizedSummaries: {
      en: 'Publishing before filing destroys novelty in absolute-novelty jurisdictions, so a patent application must precede the paper, poster or thesis defence. Publishing agreements often transfer copyright to the publisher, while funders may require open access. Research collaborations need written terms on background IP, results and publication rights.',
      es: 'Publicar antes de presentar la solicitud destruye la novedad en países de novedad absoluta: la patente debe preceder al artículo o tesis. Los contratos editoriales suelen ceder el copyright y los financiadores pueden exigir acceso abierto. Las colaboraciones necesitan términos escritos sobre IP previa, resultados y publicación.',
      fr: 'Publier avant le dépôt détruit la nouveauté dans les pays à nouveauté absolue : le brevet doit précéder l’article ou la thèse. Les contrats d’édition cèdent souvent le copyright, les financeurs peuvent exiger l’accès ouvert. Les collaborations exigent des clauses sur PI antérieure, résultats et publication.',
      de: 'Veröffentlichung vor der Anmeldung zerstört die Neuheit in Ländern mit absoluter Neuheit; das Patent muss vor Artikel, Poster oder Disputation eingereicht sein. Verlagsverträge übertragen oft das Urheberrecht, Förderer verlangen Open Access. Kooperationen brauchen Regelungen zu Hintergrund-IP, Ergebnissen und Publikationsrechten.',
      hi: 'फाइलिंग से पहले प्रकाशन absolute-novelty देशों में नवीनता खत्म कर देता है, इसलिए पेटेंट आवेदन पेपर/थीसिस से पहले होना चाहिए। प्रकाशक अनुबंध अक्सर कॉपीराइट ले लेते हैं, फंडर open access मांग सकते हैं। सहयोग में background IP, परिणाम और प्रकाशन अधिकार लिखित में तय करें।',
      ja: '出願前の公表は絶対新規性の国では新規性を失わせるため、論文・ポスター・学位審査より前に特許出願が必要です。出版契約は著作権を出版社へ移転することが多く、資金提供者はオープンアクセスを要求します。共同研究では背景IP・成果・公表権を書面で定めます。',
      zh: '在绝对新颖性法域，申请前发表会破坏新颖性，因此专利申请须先于论文、海报或答辩。出版合同常将版权转让给出版社，资助方可能要求开放获取。合作研究须书面约定背景知识产权、成果归属与发表权。',
      pt: 'Publicar antes do depósito destrói a novidade em jurisdições de novidade absoluta; o pedido deve preceder artigo, pôster ou defesa. Contratos editoriais geralmente transferem o direito autoral e financiadores podem exigir acesso aberto. Colaborações precisam de termos sobre PI prévia, resultados e publicação.',
    },
    sections: [
      {
        heading: 'Publication, Novelty and Grace Periods',
        content: 'The US, Canada and Australia offer limited grace periods for inventor disclosures, but the EPO, China, India and most of Latin America apply absolute novelty, so a published paper before filing is fatal. Conference deadlines therefore need a patent-filing plan: file a provisional or priority application before submitting the camera-ready paper, and keep posters, thesis depositions and code releases on the same schedule.',
        guidanceBullets: [
          'Add a patent check to the paper-submission workflow, not after acceptance.',
          'Treat thesis defence, preprint posting and demo videos as public disclosures.',
          'Use confidentiality agreements for industry reviewers and collaborators.',
        ],
      },
      {
        heading: 'Publishing Contracts and Collaboration Terms',
        content: 'Traditional publishing agreements assign copyright to the publisher and grant the author limited reuse rights; open-access options usually shift cost to the author or funder. Consortia and funders increasingly require CC BY or immediate deposit. In collaborations, background IP stays with its owner, foreground IP is allocated by contribution, and publication rights must respect confidentiality and patent timing.',
        guidanceBullets: [
          'Read the assignment clause: it may block reuse of figures in your own product or patent.',
          'Negotiate a publication delay for industry-funded projects until filings are made.',
          'Record each contributor’s IP ownership and licence in a consortium agreement.',
        ],
      },
    ],
  },
  {
    id: 'kb-content-licensing-collective',
    title: 'Content Licensing: Stock Media, Music, Fonts and Collective Management',
    category: 'Copyright',
    jurisdiction: 'Global',
    tags: ['stock photos', 'creative commons', 'music licence', 'collective management', 'sync licence', 'font licence', 'image rights', 'attribution'],
    summary: 'The licence chain for images, audio, fonts and video in software products, and how collective management societies affect usage.',
    localizedSummaries: {
      en: 'Every asset shipped in a product needs a documented licence. Stock libraries grant limited licences that often exclude resale, trademarks and sensitive use; Creative Commons licences require attribution and, for NC or ND variants, restrict commercial use or modification; music needs both composition and recording rights, usually through collective management or direct sync licences; fonts are licensed per seat, app or embedding.',
      es: 'Cada recurso del producto necesita licencia documentada. Los bancos de imágenes excluyen reventa o uso sensible; Creative Commons exige atribución y limita uso comercial (NC) o modificación (ND); la música requiere derechos de composición y grabación; las fuentes se licencian por puesto, app o incrustación.',
      fr: 'Chaque élément livré exige une licence documentée. Les banques d’images excluent revente et usages sensibles ; Creative Commons impose l’attribution et limite le commercial (NC) ou la modification (ND) ; la musique requiert droits de composition et d’enregistrement ; les polices sont licenciées par poste, app ou incorporation.',
      de: 'Jede gelieferte Ressource braucht eine dokumentierte Lizenz. Stockbibliotheken schließen Weiterverkauf und sensible Nutzung aus; Creative Commons verlangt Namensnennung und begrenzt kommerzielle Nutzung (NC) oder Bearbeitung (ND); Musik braucht Rechte an Komposition und Aufnahme; Fonts werden pro Arbeitsplatz, App oder Einbettung lizenziert.',
      hi: 'उत्पाद में हर एसेट के लिए दस्तावेज़ी लाइसेंस जरूरी है। स्टॉक लाइब्रेरी पुनर्विक्रय व संवेदनशील उपयोग रोकती हैं; Creative Commons में attribution जरूरी और NC/ND में व्यावसायिक उपयोग या बदलाव पर रोक; संगीत में composition व recording दोनों अधिकार; फॉन्ट सीट/ऐप/embedding के हिसाब से लाइसेंस।',
      ja: '製品に含める全アセットに文書化されたライセンスが必要です。ストック素材は再販や敏感な用途を除外し、Creative Commonsは表示を要求しNC・NDは商用利用や改変を制限します。音楽は作曲と録音の両権利、フォントは席数・アプリ・埋め込み単位の許諾です。',
      zh: '产品中每个素材都需要有据可查的许可。图库许可通常排除转售与敏感用途；CC许可要求署名，NC/ND限制商业使用或修改；音乐需同时取得词曲与录音权利；字体按席位、应用或嵌入方式授权。',
      pt: 'Todo ativo do produto precisa de licença documentada. Bancos de imagens excluem revenda e usos sensíveis; Creative Commons exige atribuição e limita uso comercial (NC) ou modificação (ND); música exige direitos de composição e gravação; fontes são licenciadas por usuário, app ou incorporação.',
    },
    sections: [
      {
        heading: 'Building a Clean Asset Pipeline',
        content: 'The safest pipeline records, for each asset, the source, licence name and version, licence file, attribution text, download date and the person who added it. Assets pulled from the web without a recorded licence are the most common cause of takedown notices and acquisition findings. AI-generated assets add a separate question: the tool’s terms govern commercial use, and the output may not be protectable.',
        guidanceBullets: [
          'Store the licence text alongside the asset, not just a URL that can change.',
          'Prefer CC0 or commercially licensed assets for marketing and product UI.',
          'Audit fonts and icon sets: embedding in an app or PDF often needs an extended licence.',
        ],
      },
      {
        heading: 'Music, Video and Collective Rights',
        content: 'Synchronising music to video requires a sync licence from the composition owner and a master-use licence from the recording owner; collective management organisations can cover performance and some reproduction rights but rarely sync. User-generated content features need a licence from the user, plus a policy for infringing uploads. Broadcast, streaming and in-app playback each trigger different rights, and territorial collecting societies differ.',
        guidanceBullets: [
          'Clear sync and master rights in writing before publishing a launch video.',
          'Add terms giving you a licence to host and display user content, with a takedown process.',
          'Check whether your territory requires a local collecting society licence for background music.',
        ],
      },
    ],
  },
];
