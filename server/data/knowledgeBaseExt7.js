/**
 * Extended curated knowledge base, part 7.
 * India focus: patent prosecution and working statements, trademarks, software
 * copyright, designs, trade secrets, DPDP Rules 2025, IT Act intermediaries,
 * SEP/FRAND and competition, startup/employment IP, public procurement and
 * enforcement practice.
 */

export const KNOWLEDGE_BASE_PART_7 = [
  {
    id: 'kb-india-software-patent',
    title: 'Software Patents in India: Section 3(k), CRI Guidelines and Technical Effect',
    category: 'Patents',
    jurisdiction: 'India',
    tags: ['india', 'section 3k', 'cri guidelines', 'software patent', 'ferid allani', 'technical effect', 'computer programme per se', 'startup rebate'],
    summary: 'How Indian examiners apply Section 3(k) to software and AI claims, the evidence that survives, and the filing route for startups.',
    localizedSummaries: {
      en: 'Section 3(k) of the Indian Patents Act excludes mathematical methods, business methods, algorithms and computer programmes "per se". The 2017 CRI Guidelines and Delhi High Court orders (Ferid Allani, Microsoft Technology Licensing) accept software claims that show a technical effect or technical contribution, usually by reciting hardware interaction, improved performance or a concrete technical problem solved.',
      es: 'La sección 3(k) excluye métodos matemáticos, de negocio, algoritmos y programas "per se". Las Directrices CRI de 2017 y tribunales de Delhi (Ferid Allani) aceptan reivindicaciones de software que demuestren un efecto técnico, normalmente con interacción de hardware o mejora de rendimiento concreta.',
      fr: 'La section 3(k) exclut méthodes mathématiques, méthodes commerciales, algorithmes et programmes « en tant que tels ». Les lignes directrices CRI 2017 et la Haute Cour de Delhi (Ferid Allani) acceptent les revendications montrant un effet technique, souvent via une interaction matérielle ou une amélioration de performance.',
      de: 'Section 3(k) schließt mathematische Verfahren, Geschäftsmethoden, Algorithmen und Computerprogramme „als solche“ aus. Die CRI-Guidelines 2017 und der Delhi High Court (Ferid Allani) akzeptieren Ansprüche mit technischem Effekt, meist durch Hardware-Interaktion oder konkrete Leistungsverbesserung.',
      hi: 'भारतीय पेटेंट अधिनियम की धारा 3(k) गणितीय व व्यावसायिक तरीकों, एल्गोरिदम और "केवल कंप्यूटर प्रोग्राम" को बाहर रखती है। 2017 CRI दिशानिर्देश और दिल्ली उच्च न्यायालय (Ferid Allani) ऐसे दावे स्वीकार करते हैं जिनमें तकनीकी प्रभाव दिखे — हार्डवेयर सहयोग या प्रदर्शन सुधार के रूप में।',
      ja: 'インド特許法第3条(k)は数学的方法・ビジネス方法・アルゴリズム・「プログラムそれ自体」を除外します。2017年CRIガイドラインとデリー高等裁（Ferid Allani）は、ハードウェア連携や性能改善など技術的効果を示すクレームを認めています。',
      zh: '印度专利法第3(k)条排除数学方法、商业方法、算法与“计算机程序本身”。2017年CRI指南与德里高等法院（Ferid Allani案）认可体现技术效果的软件权利要求，通常通过硬件交互或具体性能改进来体现。',
      pt: 'A seção 3(k) exclui métodos matemáticos, de negócios, algoritmos e programas "como tais". As Diretrizes CRI de 2017 e a High Court de Delhi (Ferid Allani) aceitam reivindicações com efeito técnico, geralmente via interação de hardware ou melhoria concreta de desempenho.',
    },
    sections: [
      {
        heading: 'What Survives Examination',
        content: 'Indian examiners object under 3(k) to claims that read as an algorithm implemented on a general-purpose computer. Successful applications claim a system with cooperating hardware modules, describe a technical problem in the specification (latency, memory, bandwidth, sensor control, fault tolerance) and show the technical effect in the description. Claims to a "computer program product" or "computer readable medium" alone are usually objected to, so applicants prefer system and method claims with structural features.',
        guidanceBullets: [
          'Draft system claims with processor, memory and interface modules, not only a method of processing data.',
          'Put the technical problem and the measured improvement in the complete specification.',
          'Respond to 3(k) objections with the technical effect argument and, where relevant, the CRI Guidelines paragraphs on technical contribution.',
        ],
      },
      {
        heading: 'Filing Route, Timelines and Startup Benefits',
        content: 'A provisional specification followed by a complete specification within 12 months secures the filing date while the product is being built. Publication occurs at 18 months (early publication can be requested), examination must be requested within 48 months of priority, and the first examination report response is due within 6 months, extendable by 3. Startups and small entities get an 80% fee concession on patents and can use expedited examination under the Startup IP facilitation scheme.',
        guidanceBullets: [
          'File the provisional before a public demo or app-store release: India has no general grace period.',
          'Claim startup status on Form 1 with DPIIT recognition to cut official fees by 80%.',
          'Use expedited examination where a launch or funding round depends on a granted patent.',
        ],
      },
    ],
  },
  {
    id: 'kb-india-patent-prosecution-working',
    title: 'Indian Patent Prosecution, Form 27 and Compulsory Licensing',
    category: 'Patents',
    jurisdiction: 'India',
    tags: ['india', 'form 27', 'working statement', 'compulsory licence', 'section 84', 'pre-grant opposition', 'post-grant', 'bolar', 'pct 31 months'],
    summary: 'The Indian prosecution timeline, opposition windows, the three-year Form 27 working statement, and when a compulsory licence can be sought.',
    localizedSummaries: {
      en: 'After grant, every patentee and every licensee must file Form 27 stating whether the invention is worked commercially in India. Since the Patents (Amendment) Rules 2024 it is filed once per block of three financial years, within six months after the block ends (30 September), with extensions of three and then six months. Failure can attract a penalty and supports a compulsory-licence application under Section 84 after three years from grant.',
      es: 'Tras la concesión, cada titular y licenciatario debe presentar el Formulario 27 indicando si la invención se explota comercialmente en India. Desde las Reglas de 2024 se presenta una vez cada tres ejercicios fiscales, dentro de seis meses (30 de septiembre), con prórrogas de tres y luego seis meses. El incumplimiento puede sancionarse y respaldar una licencia obligatoria (sección 84).',
      fr: 'Après la délivrance, chaque titulaire et licencié doit déposer le formulaire 27 indiquant si l’invention est exploitée commercialement en Inde. Depuis les règles de 2024, dépôt une fois par bloc de trois exercices, dans les six mois (30 septembre), avec prorogations de trois puis six mois. Le défaut peut être sanctionné et appuyer une licence obligatoire (article 84).',
      de: 'Nach Erteilung müssen Patentinhaber und jeder Lizenznehmer Form 27 einreichen, ob die Erfindung in Indien kommerziell genutzt wird. Seit den Patent Rules 2024 einmal pro Dreijahresblock, binnen sechs Monaten (30. September), verlängerbar um drei und dann sechs Monate. Versäumnis kann bestraft werden und eine Zwangslizenz nach Section 84 stützen.',
      hi: 'पेटेंट मिलने के बाद हर पेटेंटधारक और लाइसेंसी को Form 27 देना होता है कि आविष्कार भारत में व्यावसायिक रूप से काम में लिया जा रहा है या नहीं। 2024 नियमों के बाद यह हर तीन वित्त वर्ष में एक बार, अवधि समाप्ति के 6 माह में (30 सितंबर) देना है, 3+6 माह की छूट संभव। न देने पर जुर्माना और धारा 84 के तहत अनिवार्य लाइसेंस का आधार बन सकता है।',
      ja: '特許付与後、特許権者と各ライセンシーはインドで商業的に実施しているかをForm 27で提出します。2024年規則以降は3会計年度ごとに1回、期間終了後6か月以内（9月30日）で、3か月＋6か月の延長が可能です。未提出は制裁の対象となり、第84条の強制実施権の根拠になり得ます。',
      zh: '授权后，专利权人及各被许可人须提交Form 27说明发明是否在印度商业实施。依据2024年修订规则，改为每三个财政年度提交一次，期间结束后六个月内（9月30日），可延期三个月再加六个月。未提交可能受罚，并成为第84条强制许可的依据。',
      pt: 'Após a concessão, o titular e cada licenciado devem apresentar o Form 27 informando se a invenção é explorada comercialmente na Índia. Desde as Regras de 2024, uma vez por bloco de três exercícios, em seis meses (30 de setembro), com prorrogações de três e seis meses. O descumprimento gera multa e apoia licença compulsória (seção 84).',
    },
    sections: [
      {
        heading: 'Prosecution and Opposition Windows',
        content: 'A PCT application enters India within 31 months of priority; a Paris Convention filing within 12 months. The application is published at 18 months, request for examination is due within 48 months, and the first examination report must be answered within 6 months (extendable by 3). Pre-grant opposition can be filed after publication and before grant, and since the 2024 rules the opponent must show a prima facie case. Post-grant opposition is available to any person interested within one year of grant.',
        guidanceBullets: [
          'Calendar the 31-month PCT deadline and the 48-month examination request — both are non-extendable.',
          'Track pre-grant representations during prosecution and prepare a technical response early.',
          'Keep the granted claims and the product mapping current for working statements and licensing.',
        ],
      },
      {
        heading: 'Working Statements, Compulsory Licences and Bolar',
        content: 'Form 27 has no official fee and may cover related patents of the same patentee, but each licensee carries its own filing duty. A compulsory licence under Section 84 can be requested after three years from grant if the invention is not worked in India, is not available at a reasonable price, or does not meet demand; non-working statements are evidence in that analysis. Section 107A (Bolar) allows use of a patented invention for regulatory approval, and Section 92A allows export compulsory licences for certain pharmaceuticals.',
        guidanceBullets: [
          'Diarise the 30 September deadline for each block and file even when the answer is "not worked".',
          'Put a Form 27 obligation on licensees in the licence agreement, with a copy to you.',
          'Review working statements before any funding round: they are public and diligence teams read them.',
        ],
      },
    ],
  },
  {
    id: 'kb-india-trademark',
    title: 'Trademark Filing and Enforcement in India',
    category: 'Trademarks',
    jurisdiction: 'India',
    tags: ['india', 'trade marks act 1999', 'class 9', 'class 42', 'opposition', 'madrid', 'well-known mark', 'passing off', 'brand squatting'],
    summary: 'Indian trademark practice for software brands: classes, examination, opposition, Madrid designations, well-known marks and passing off.',
    localizedSummaries: {
      en: 'India follows first-to-file with use rights protected through passing off. Software brands file in class 9 (downloadable software) and class 42 (SaaS and development services), often with class 35 for business services. Examination takes months, publication opens a four-month opposition window, and registration lasts ten years, renewable indefinitely.',
      es: 'India aplica first-to-file y protege el uso mediante passing off. Las marcas de software se registran en clase 9 y 42 (y a veces 35). El examen tarda meses, la publicación abre cuatro meses de oposición y el registro dura diez años, renovable indefinidamente.',
      fr: 'L’Inde applique le first-to-file et protège l’usage par le passing off. Les marques logicielles se déposent en classes 9 et 42 (parfois 35). L’examen prend des mois, la publication ouvre quatre mois d’opposition, l’enregistrement dure dix ans renouvelables.',
      de: 'Indien folgt First-to-File; Nutzung wird über Passing off geschützt. Softwaremarken werden in Klasse 9 und 42 (teils 35) angemeldet. Die Prüfung dauert Monate, die Veröffentlichung eröffnet vier Monate Opposition, die Eintragung gilt zehn Jahre und ist verlängerbar.',
      hi: 'भारत में first-to-file लागू है और उपयोग को passing off से बचाया जाता है। सॉफ्टवेयर ब्रांड क्लास 9 (डाउनलोडेबल सॉफ्टवेयर) और क्लास 42 (SaaS/डेवलपमेंट) में फाइल होते हैं, कभी-कभी क्लास 35 में भी। जांच में महीने लगते हैं, प्रकाशन पर 4 माह का विरोध, पंजीकरण 10 वर्ष और अनिश्चितकाल तक नवीकरणीय।',
      ja: 'インドは先願主義で、使用はパッシング・オフで保護されます。ソフトウェアブランドは第9類と第42類（場合により第35類）で出願します。審査に数か月、公告後4か月の異議期間、登録は10年で更新可能です。',
      zh: '印度采用先申请原则，使用通过仿冒（passing off）保护。软件品牌在第9类与第42类申请（有时第35类）。审查需数月，公告后四个月异议期，注册十年可续展。',
      pt: 'A Índia adota first-to-file e protege o uso por passing off. Marcas de software registram-se nas classes 9 e 42 (às vezes 35). O exame leva meses, a publicação abre quatro meses de oposição e o registro dura dez anos, renovável.',
    },
    sections: [
      {
        heading: 'Filing Strategy for Software Companies',
        content: 'File before launch, because a squatter who files first can force an opposition or a rectification fight. Use the TM-A online form, claim prior use honestly with dated evidence, and consider the Madrid Protocol (India joined in 2013) for multi-country filings based on the Indian application. Descriptive names for software features are refused; coined or arbitrary names are easier to register and to enforce.',
        guidanceBullets: [
          'Search the Indian register and the market for confusingly similar app names before filing.',
          'Keep invoices, app-store listing dates and advertising spend as prior-use evidence.',
          'Record the mark with Indian Customs to block counterfeit imports of hardware bundles.',
        ],
      },
      {
        heading: 'Opposition, Rectification and Passing Off',
        content: 'Opposition is filed within four months of advertisement, with a counter-statement by the applicant and evidence rounds thereafter. Rectification or cancellation can be filed before the Registrar or the High Court. Passing off needs goodwill, misrepresentation and damage; Indian courts routinely grant ex parte injunctions against similarly named apps, domains and packaging, and the Delhi High Court IP Division hears appeals and original suits.',
        guidanceBullets: [
          'Monitor the Trade Marks Journal for confusingly similar marks in classes 9, 35 and 42.',
          'Take screenshots and user-confusion evidence early; injunction applications move faster with it.',
          'Consider a well-known mark declaration for brands with substantial Indian recognition.',
        ],
      },
    ],
  },
  {
    id: 'kb-india-copyright-software',
    title: 'Software Copyright in India: Registration, Assignment and Exceptions',
    category: 'Copyright',
    jurisdiction: 'India',
    tags: ['india', 'copyright act 1957', 'section 2(o)', 'registration', 'assignment', 'section 52', 'tpm', 'section 65a', 'moral rights'],
    summary: 'Software is a literary work under Indian copyright law; registration is optional but decisive in disputes, and assignment and exceptions have specific rules.',
    localizedSummaries: {
      en: 'Indian copyright exists automatically and software is protected as a literary work under Section 2(o) of the Copyright Act 1957. Registration with the Copyright Office is optional and evidentiary, takes several months and requires source-code deposit. Economic rights can be assigned in writing, while moral rights remain with the author.',
      es: 'El derecho de autor existe automáticamente y el software es obra literaria según la sección 2(o) de la Ley de 1957. El registro es opcional y probatorio, tarda meses y exige depósito del código. Los derechos patrimoniales se ceden por escrito; los morales permanecen con el autor.',
      fr: 'Le droit d’auteur naît automatiquement ; le logiciel est une œuvre littéraire (section 2(o), loi de 1957). L’enregistrement est facultatif et probatoire, prend des mois et exige un dépôt du code. Les droits patrimoniaux se cèdent par écrit ; les droits moraux restent à l’auteur.',
      de: 'Urheberrecht entsteht automatisch; Software ist ein Schriftwerk nach Section 2(o) des Copyright Act 1957. Die Registrierung ist optional und beweisrelevant, dauert Monate und verlangt eine Quellcode-Hinterlegung. Vermögensrechte sind schriftlich übertragbar, Urheberpersönlichkeitsrechte bleiben beim Autor.',
      hi: 'भारत में कॉपीराइट स्वतः बनता है और सॉफ्टवेयर Copyright Act 1957 की धारा 2(o) के तहत साहित्यिक कृति है। कॉपीराइट कार्यालय में पंजीकरण वैकल्पिक पर साक्ष्य के रूप में उपयोगी है, महीनों लेता है और सोर्स कोड जमा करना होता है। आर्थिक अधिकार लिखित में हस्तांतरित होते हैं, नैतिक अधिकार लेखक के पास रहते हैं।',
      ja: '著作権は自動発生し、ソフトウェアは1957年著作権法第2条(o)の言語著作物として保護されます。登録は任意ですが証拠価値があり、数か月とソースコードの供託が必要です。財産的権利は書面で譲渡でき、著作者人格権は著者に残ります。',
      zh: '印度著作权自动产生，软件依1957年《著作权法》第2(o)条作为文字作品受保护。登记为自愿但具证据效力，需数月并提交源代码。经济权利可书面转让，精神权利仍属作者。',
      pt: 'O direito autoral surge automaticamente e software é obra literária pela seção 2(o) da Lei de 1957. O registro é opcional e probatório, leva meses e exige depósito do código. Direitos patrimoniais podem ser cedidos por escrito; os morais ficam com o autor.',
    },
    sections: [
      {
        heading: 'Registration and Ownership',
        content: 'Registration is filed on Form XIV with the Copyright Office, with a statement of particulars and the work itself; software deposits normally include source-code extracts rather than the full proprietary codebase. Employment contracts usually make the employer the owner of work created in the course of employment, but contractor code needs an explicit assignment. Assignment must be in writing and signed, and should identify the rights, duration and territory.',
        guidanceBullets: [
          'Register each major release and keep a hash of the deposited code.',
          'Use a written assignment for every contractor and freelancer, not only an invoice.',
          'Record the chain of title before a funding round or acquisition.',
        ],
      },
      {
        heading: 'Exceptions, TPMs and Moral Rights',
        content: 'Section 52 lists fair-dealing exceptions (private study, criticism, reporting) and a specific exception for certain transient or incidental storage. Section 65A criminalises circumvention of technological protection measures, with narrow exceptions, so security research and interoperability work needs legal review. Moral rights under Section 57 (attribution and integrity) survive assignment, though waivers are possible in limited form.',
        guidanceBullets: [
          'Do not rely on fair dealing for commercial copying of code or documentation.',
          'Document TPM research exemptions before publishing vulnerability research.',
          'Include an attribution clause in licences to manage moral-rights claims.',
        ],
      },
    ],
  },
  {
    id: 'kb-india-designs-gui',
    title: 'Design Registration in India: GUIs, Icons and Product Shapes',
    category: 'Designs',
    jurisdiction: 'India',
    tags: ['india', 'designs act 2000', 'gui design', 'icon', 'locarno', 'novelty', '10 years', 'design piracy'],
    summary: 'Designs Act 2000 protects the appearance of articles; GUI and icon filings are possible but examined strictly for novelty and functionality.',
    localizedSummaries: {
      en: 'The Designs Act 2000 protects the shape, configuration, pattern, ornamentation or composition of lines or colours applied to an article, judged by the eye. A design must be new or original and not dictated solely by function. Registration lasts ten years, extendable by five, and design piracy is actionable before the High Court.',
      es: 'La Ley de Diseños de 2000 protege forma, configuración, patrón u ornamentación aplicada a un artículo, apreciada por la vista. Debe ser nueva u original y no dictada solo por la función. El registro dura diez años, ampliable cinco, y la piratería se persigue ante el Tribunal Superior.',
      fr: 'La loi de 2000 protège forme, configuration, motif ou ornementation appliqués à un article, appréciés par l’œil. Le dessin doit être nouveau ou original et non dicté uniquement par la fonction. L’enregistrement dure dix ans (+5) et la contrefaçon se poursuit devant la High Court.',
      de: 'Der Designs Act 2000 schützt Form, Konfiguration, Muster oder Verzierung eines Erzeugnisses nach dem Augenschein. Das Design muss neu oder originell und nicht rein funktional sein. Schutz zehn Jahre (+5), Designpiraterie ist vor dem High Court klagbar.',
      hi: 'Designs Act 2000 किसी वस्तु के आकार, संरचना, पैटर्न या सजावट को नेत्र-परीक्षण के आधार पर बचाता है। डिज़ाइन नया/मौलिक हो और पूर्णतः कार्य-आधारित न हो। पंजीकरण 10 वर्ष (+5 विस्तार), उल्लंघन पर उच्च न्यायालय में वाद संभव।',
      ja: '2000年意匠法は物品の形状・構成・模様・装飾を視覚基準で保護します。新規または独創的で、機能のみに起因しないことが必要です。登録は10年（5年延長可）、意匠侵害は高等裁で訴えられます。',
      zh: '2000年《外观设计法》以视觉判断保护物品的形状、构造、图案或装饰。须新颖或独创且非纯功能性。保护期十年（可延长五年），外观设计侵权可诉至高等法院。',
      pt: 'A Lei de Desenhos de 2000 protege forma, configuração, padrão ou ornamento aplicado a um artigo, por apreciação visual. Deve ser novo ou original e não apenas funcional. O registro dura dez anos (+5) e a pirataria é acionável na High Court.',
    },
    sections: [
      {
        heading: 'What Can Be Registered',
        content: 'Applications are filed on Form 1 with representations of the article and the class under the Locarno classification; software icons and screen layouts have been registered where the representation shows a concrete article or a display screen with a clear visual claim. Examiners refuse designs that are purely functional, contrary to public order, or lacking novelty against prior designs and public disclosures. A design must be filed before any public disclosure in India.',
        guidanceBullets: [
          'File before launch: India has no grace period for designs.',
          'Show the design applied to a specific article or screen; avoid abstract patterns.',
          'Search the Indian design register and the Locarno class before filing.',
        ],
      },
      {
        heading: 'Term, Piracy and Overlap with Copyright',
        content: 'Registration gives ten years from the filing date, extendable by five years on application. Section 22 allows a suit for piracy, with damages or account of profits, and courts can grant injunctions and order delivery-up. Copyright in an artistic work can also protect a logo separately, so brand assets are often covered by both trademark and design, with careful attention to the ten-year design term versus the indefinite trademark term.',
        guidanceBullets: [
          'Diarise the ten-year renewal; a lapsed design cannot be revived retroactively.',
          'Pair design registration with trademark filing for logos and mascots.',
          'Keep dated design files for unregistered-protection arguments.',
        ],
      },
    ],
  },
  {
    id: 'kb-india-trade-secrets',
    title: 'Trade Secrets and Confidentiality in India (No Dedicated Statute)',
    category: 'Trade Secrets',
    jurisdiction: 'India',
    tags: ['india', 'trade secret', 'breach of confidence', 'section 27', 'contract act', 'nda', 'bnc 2023', 'employee mobility'],
    summary: 'India protects trade secrets through contract, equity and criminal law rather than a dedicated statute, so the NDA and access controls do most of the work.',
    localizedSummaries: {
      en: 'India has no standalone trade-secret statute. Protection comes from breach-of-confidence actions in equity, contract law (with Section 27 of the Contract Act voiding restraints of trade), and criminal provisions for theft or breach of trust. Practical protection depends on NDAs, access control and documented confidentiality measures.',
      es: 'India no tiene ley específica de secretos comerciales. La protección se basa en acciones de breach of confidence, derecho contractual (la sección 27 anula las restricciones al comercio) y normas penales. En la práctica depende de NDAs, control de acceso y medidas documentadas.',
      fr: 'L’Inde n’a pas de loi autonome sur les secrets d’affaires. La protection repose sur l’action pour breach of confidence, le droit des contrats (la section 27 annule les restrictions commerciales) et le droit pénal. En pratique : NDA, contrôle d’accès et mesures documentées.',
      de: 'Indien hat kein eigenständiges Geschäftsgeheimnisgesetz. Schutz kommt aus Breach-of-Confidence-Klagen, Vertragsrecht (Section 27 nichtigt Wettbewerbsbeschränkungen) und Strafrecht. Praktisch entscheiden NDAs, Zugriffskontrolle und dokumentierte Maßnahmen.',
      hi: 'भारत में अलग ट्रेड सीक्रेट कानून नहीं है। संरक्षण breach of confidence मुकदमे, अनुबंध कानून (धारा 27 व्यापार-प्रतिबंध रद्द करती है) और आपराधिक प्रावधानों से मिलता है। व्यवहार में NDA, एक्सेस कंट्रोल और दस्तावेज़ी गोपनीयता उपाय निर्णायक हैं।',
      ja: 'インドには独立した営業秘密法がありません。保護はbreach of confidence訴訟、契約法（第27条は競業制限を無効化）、刑法によります。実務上はNDA、アクセス制御、記録された秘密管理が鍵です。',
      zh: '印度没有单独的商业秘密法。保护依赖违反保密义务之诉、合同法（第27条使竞业限制无效）与刑法规定。实务中取决于保密协议、访问控制与有记录的保密措施。',
      pt: 'A Índia não tem lei autônoma de segredos comerciais. A proteção vem de ações de breach of confidence, direito contratual (a seção 27 anula restrições) e direito penal. Na prática, dependem de NDAs, controle de acesso e medidas documentadas.',
    },
    sections: [
      {
        heading: 'What Courts Enforce',
        content: 'Indian courts protect confidential information where the information is confidential, communicated in circumstances importing confidence, and misused. Remedies include injunctions, delivery-up and damages. Confidentiality obligations survive termination, but a post-employment restraint on using general skill and knowledge is void under Section 27, so clauses must be limited to genuinely confidential material. Non-solicitation clauses are more likely to be enforced than broad non-competes.',
        guidanceBullets: [
          'Define confidential information narrowly and mark it in practice.',
          'Draft confidentiality clauses to survive termination, without restraining ordinary skill.',
          'Use non-solicit clauses instead of broad post-employment non-competes.',
        ],
      },
      {
        heading: 'Criminal Routes and Evidence',
        content: 'Depending on the facts, employers use criminal breach of trust, dishonest misappropriation or cheating provisions under the Bharatiya Nyaya Sanhita 2023, and the Information Technology Act for unauthorised access to computer resources. Criminal complaints can create leverage but need documented evidence of access and misuse. Data-room logs, email trails, device forensics and exit-interview records are the practical proof.',
        guidanceBullets: [
          'Log access to source code, model weights and customer lists by user and timestamp.',
          'Preserve forensic images before confronting a departing employee.',
          'Keep NDAs signed at onboarding, not only at exit.',
        ],
      },
    ],
  },
  {
    id: 'kb-india-dpdp-2025',
    title: 'India DPDP Act 2023 and DPDP Rules 2025: Compliance Timeline',
    category: 'Data Protection',
    jurisdiction: 'India',
    tags: ['india', 'dpdp act', 'dpdp rules 2025', 'data fiduciary', 'consent manager', 'data protection board', 'breach', 'children data', 'significant data fiduciary',
      'A company uses customer data to train a commercial AI model. What legal issues arise?'],
    summary: 'What the DPDP Act and the Rules notified on 13 November 2025 require, and the phased dates: consent managers from November 2026, main duties from May 2027.',
    localizedSummaries: {
      en: 'The Digital Personal Data Protection Act 2023 applies to digital personal data processed in India and to processing outside India linked to offering goods or services here. The DPDP Rules 2025 were notified on 13 November 2025 in three phases: the Data Protection Board and definitions immediately, consent-manager registration from 13 November 2026, and notice, security, breach reporting, retention, children’s data and data-principal rights from 13 May 2027.',
      es: 'La DPDP Act 2023 aplica a datos digitales procesados en India y a tratamientos ligados a ofrecer bienes o servicios aquí. Las Reglas DPDP 2025 se notificaron el 13 de noviembre de 2025 en tres fases: Junta y definiciones de inmediato, registro de consent managers desde el 13 de noviembre de 2026, y obligaciones principales desde el 13 de mayo de 2027.',
      fr: 'La DPDP Act 2023 s’applique aux données numériques traitées en Inde et aux traitements liés à l’offre de biens ou services en Inde. Les règles DPDP 2025 ont été notifiées le 13 novembre 2025 en trois phases : Board et définitions immédiatement, enregistrement des consent managers dès le 13 novembre 2026, obligations principales dès le 13 mai 2027.',
      de: 'Der DPDP Act 2023 gilt für digitale personenbezogene Daten in Indien und für Verarbeitung im Zusammenhang mit dortigen Angeboten. Die DPDP Rules 2025 wurden am 13. November 2025 in drei Phasen notifiziert: Board und Definitionen sofort, Consent-Manager ab 13. November 2026, Kernpflichten ab 13. Mai 2027.',
      hi: 'DPDP अधिनियम 2023 भारत में डिजिटल व्यक्तिगत डेटा और भारत में सामान/सेवा देने से जुड़ी विदेशी प्रोसेसिंग पर लागू है। DPDP नियम 2025 (13 नवंबर 2025) तीन चरणों में लागू: बोर्ड व परिभाषाएँ तुरंत, consent manager पंजीकरण 13 नवंबर 2026 से, और मुख्य दायित्व (नोटिस, सुरक्षा, ब्रीच रिपोर्टिंग, बच्चों का डेटा, अधिकार) 13 मई 2027 से।',
      ja: 'DPDP法2023はインドで処理されるデジタル個人データと、インドでの商品・サービス提供に関連する処理に適用されます。DPDP規則2025は2025年11月13日に告示され、3段階で施行：委員会と定義は即時、同意マネージャー登録は2026年11月13日、通知・安全管理・漏えい報告・子どもデータ・本人の権利は2027年5月13日からです。',
      zh: '《DPDP法》2023适用于在印度处理的数字个人数据及与在印度提供商品或服务相关的外理活动。DPDP规则2025于2025年11月13日公布，分三阶段生效：保护委员会与定义即时、同意管理人登记自2026年11月13日、通知/安全/泄露报告/儿童数据/数据主体权利自2027年5月13日。',
      pt: 'A DPDP Act 2023 aplica-se a dados pessoais digitais processados na Índia e a tratamentos ligados à oferta de bens ou serviços aqui. As DPDP Rules 2025 foram notificadas em 13 de novembro de 2025 em três fases: Conselho e definições imediatamente, consent managers em 13 de novembro de 2026, e obrigações principais em 13 de maio de 2027.',
    },
    sections: [
      {
        heading: 'Consent, Notice and Data-Principal Rights',
        content: 'Processing needs consent or a listed legitimate use, and consent must be free, specific, informed, unconditional and unambiguous with a clear affirmative action. Notices must be in plain language and offer withdrawal. Data principals get access, correction, erasure and grievance-redressal rights, and nomination rights in case of death or incapacity. Consent managers are registered intermediaries that let individuals manage consent across fiduciaries.',
        guidanceBullets: [
          'Build a granular consent screen with withdrawal as easy as consent.',
          'Publish a plain-language notice and a grievance channel with a named officer.',
          'Do not bundle consent with terms of service; it must be unbundled and specific.',
        ],
      },
      {
        heading: 'Security, Breach Reporting and Children’s Data',
        content: 'Data fiduciaries must implement reasonable security safeguards, report personal-data breaches to the Data Protection Board and affected data principals, keep logs and erase data once the purpose is served. The Rules set the breach-intimation mechanics, require verifiable parental consent for children’s data and ban tracking or targeted advertising directed at children. Significant data fiduciaries face additional duties including DPIAs, audits and algorithmic due diligence, and penalties can reach ₹250 crore.',
        guidanceBullets: [
          'Prepare a breach playbook with the Board-intimation format before May 2027.',
          'Treat under-18 users as children: no behavioural tracking or targeted ads.',
          'Assess whether you may be a significant data fiduciary once thresholds are notified.',
        ],
      },
    ],
  },
  {
    id: 'kb-india-it-act-intermediaries',
    title: 'India IT Act, Intermediary Rules 2021 and CERT-In Directions',
    category: 'Data Protection',
    jurisdiction: 'India',
    tags: ['india', 'it act 2000', 'section 79', 'intermediary rules 2021', 'grievance officer', 'cert-in', 'takedown', 'deepfake', 'safe harbour'],
    summary: 'Safe harbour under Section 79 depends on due diligence: the 2021 Intermediary Rules, takedown timelines, grievance officers and CERT-In incident reporting.',
    localizedSummaries: {
      en: 'Section 79 of the IT Act 2000 gives intermediaries safe harbour only if they follow due diligence under the Intermediary Guidelines 2021: publish rules, appoint a grievance officer and nodal contact, acknowledge complaints in 24 hours and resolve in 15 days, and act on court or government orders. CERT-In’s 2022 directions add six-hour incident reporting and 180-day log retention.',
      es: 'La sección 79 otorga puerto seguro solo con la debida diligencia de las Reglas 2021: publicar normas, nombrar grievance officer, acusar recibo en 24 horas, resolver en 15 días y cumplir órdenes judiciales o gubernamentales. Las directivas CERT-In 2022 exigen reportar incidentes en seis horas y conservar logs 180 días.',
      fr: 'La section 79 n’offre le safe harbour qu’avec la diligence des règles 2021 : publier des règles, désigner un grievance officer, accuser réception sous 24 h, résoudre sous 15 jours et exécuter les décisions judiciaires ou gouvernementales. Les directives CERT-In 2022 imposent un signalement sous six heures et 180 jours de logs.',
      de: 'Section 79 gewährt Safe Harbour nur bei Sorgfalt nach den Intermediary Rules 2021: Regeln veröffentlichen, Grievance Officer benennen, Beschwerden in 24 Stunden bestätigen, in 15 Tagen lösen, Gerichts- oder Regierungsanordnungen befolgen. CERT-In-Richtlinien 2022 verlangen Meldung binnen sechs Stunden und 180 Tage Logs.',
      hi: 'IT Act की धारा 79 सुरक्षा तभी देती है जब Intermediary Rules 2021 का पालन हो: नियम प्रकाशित करें, grievance officer नियुक्त करें, शिकायत 24 घंटे में स्वीकार और 15 दिनों में निपटाएँ, तथा अदालत/सरकारी आदेश मानें। CERT-In के 2022 निर्देशों में 6 घंटे में घटना रिपोर्टिंग और 180 दिन लॉग रखना जरूरी है।',
      ja: 'IT法第79条のセーフハーバーは2021年仲介者規則の遵守が条件です：規約公表、苦情担当者と連絡先の指定、24時間以内の受付確認、15日以内の解決、裁判所・政府命令への対応。CERT-Inの2022年指示は6時間以内のインシデント報告と180日間のログ保存を求めます。',
      zh: 'IT法第79条的避风港以遵守2021年中介规则为前提：公布规则、指定申诉官与联络人、24小时内确认投诉、15日内解决、执行法院或政府命令。CERT-In 2022指令要求6小时内报告事件并保留180天日志。',
      pt: 'A seção 79 concede safe harbour apenas com a diligência das Regras de 2021: publicar termos, nomear grievance officer, confirmar reclamações em 24 horas, resolver em 15 dias e cumprir ordens judiciais ou do governo. As diretrizes CERT-In 2022 exigem comunicação de incidentes em seis horas e retenção de logs por 180 dias.',
    },
    sections: [
      {
        heading: 'Due Diligence That Preserves Safe Harbour',
        content: 'Intermediaries must publish terms of use and a privacy policy, make reasonable efforts to prevent users from hosting unlawful content, and act within 36 hours on complaints about content covered by the rules. Significant social media intermediaries face additional duties: chief compliance officer, nodal contact and resident grievance officer in India, monthly compliance reports and traceability of first originators for serious offences. Safe harbour is lost for non-compliance or for active participation in the offence.',
        guidanceBullets: [
          'Appoint the officers and publish their details on the site.',
          'Keep a complaint register with acknowledgement and resolution timestamps.',
          'Do not edit or endorse user content: active participation defeats safe harbour.',
        ],
      },
      {
        heading: 'CERT-In Directions, Takedowns and Synthetic Content',
        content: 'CERT-In’s April 2022 directions require reporting of specified cyber incidents within six hours of notice, maintaining logs for 180 days within India, synchronising systems to NIST/NPL time and retaining user registration data. Section 69A blocking orders and court injunctions must be complied with, and MeitY advisories require platforms to label or remove synthetically generated deceptive content; the exact amendment text should be checked at meity.gov.in before relying on it.',
        guidanceBullets: [
          'Wire incident detection to a six-hour reporting process with named owners.',
          'Host 180 days of logs in India where the directions apply to you.',
          'Add synthetic-content labelling and a fast deepfake complaint path.',
        ],
      },
    ],
  },
  {
    id: 'kb-india-sep-frand-competition',
    title: 'SEP/FRAND and Competition Law in India',
    category: 'Patents',
    jurisdiction: 'India',
    tags: ['india', 'sep', 'frand', 'cci', 'ericsson', 'intex', 'abuse of dominance', 'competition act', 'royalty', 'injunction'],
    summary: 'Indian FRAND disputes combine patent infringement suits with Competition Commission proceedings over abuse of dominance by SEP holders.',
    localizedSummaries: {
      en: 'India has no SEP-specific statute. SEP holders sue for infringement in the High Courts, and implementers complain to the Competition Commission of India alleging abuse of dominance under Section 4 of the Competition Act. Delhi High Court decisions in Ericsson v Intex and related cases discussed FRAND obligations, and the CCI has examined royalty demands and injunction threats as possible abuse.',
      es: 'India no tiene ley específica de SEP. Los titulares demandan por infracción en los Tribunales Superiores y los implementadores acuden a la CCI alegando abuso de posición dominante (sección 4). Las decisiones del Tribunal Superior de Delhi en Ericsson c. Intex abordaron obligaciones FRAND, y la CCI examinó cánones y amenazas de injunction como posible abuso.',
      fr: 'L’Inde n’a pas de loi SEP spécifique. Les titulaires agissent en contrefaçon devant les High Courts, les implementeurs saisissent la CCI pour abus de position dominante (section 4). Les décisions de la High Court de Delhi (Ericsson c. Intex) traitent des obligations FRAND, et la CCI a examiné redevances et menaces d’injonction comme abus possibles.',
      de: 'Indien hat kein SEP-spezifisches Gesetz. Inhaber klagen auf Verletzung vor den High Courts, Implementierer beschweren sich bei der CCI wegen Missbrauchs einer marktbeherrschenden Stellung (Section 4). Delhi-High-Court-Entscheidungen (Ericsson v Intex) behandelten FRAND-Pflichten; die CCI prüfte Lizenzforderungen und Injunctions als möglichen Missbrauch.',
      hi: 'भारत में SEP के लिए अलग कानून नहीं है। धारक उच्च न्यायालयों में उल्लंघन का दावा करते हैं और लागूकर्ता प्रतिस्पर्धा आयोग (CCI) में धारा 4 के तहत प्रभुत्व के दुरुपयोग की शिकायत करते हैं। Ericsson v Intex जैसे दिल्ली उच्च न्यायालय के फैसलों में FRAND दायित्वों पर चर्चा हुई।',
      ja: 'インドにSEP専用法はありません。権利者は高等裁で侵害訴訟を提起し、実施者は競争法第4条の支配的立場濫用としてCCIに申し立てます。Ericsson対Intexなどのデリー高等裁判断はFRAND義務を論じ、CCIはロイヤルティ要求や差止め威嚇を濫用の可能性として審査しました。',
      zh: '印度无SEP专门立法。权利人向高等法院提起侵权诉讼，实施者则依《竞争法》第4条向印度竞争委员会（CCI）投诉滥用市场支配地位。德里高等法院Ericsson诉Intex等案讨论了FRAND义务，CCI曾审查许可费要求与禁令威胁是否构成滥用。',
      pt: 'A Índia não tem lei específica de SEP. Titulares litigam por violação nos High Courts e implementadores reclamam à CCI por abuso de posição dominante (seção 4). Decisões da High Court de Delhi (Ericsson v Intex) discutiram obrigações FRAND, e a CCI examinou royalties e ameaças de liminar como possível abuso.',
    },
    sections: [
      {
        heading: 'How Disputes Actually Run',
        content: 'SEP owners typically file infringement suits seeking injunctions and damages, while implementers file competition complaints and counterclaims that the patent is invalid or not essential. Indian courts have granted interim injunctions on the condition of royalty deposits, and have examined whether the royalty base should be the smallest saleable unit. The Competition (Amendment) Act 2023 changed CCI procedure and introduced deal-value thresholds, and the CCI has an active digital-markets practice.',
        guidanceBullets: [
          'Negotiate in writing and keep a documented FRAND offer and counter-offer trail.',
          'Budget for a parallel competition complaint; it often shapes the injunction outcome.',
          'Check essentiality with claim charts rather than accepting the licensor’s portfolio list.',
        ],
      },
      {
        heading: 'Practical Licensing Notes for Indian Implementers',
        content: 'Royalties are usually calculated per device or per unit shipped into India, with currency and tax clauses that matter because of withholding tax on royalties. Licence agreements should address which entity grants the licence, whether affiliates and contract manufacturers are covered, and how audits and confidentiality work. Export sales from India may need separate coverage from the patentee’s other national rights.',
        guidanceBullets: [
          'Cover contract manufacturers and affiliates explicitly in the licence grant.',
          'Model withholding tax and GST treatment before signing a per-unit royalty.',
          'Keep shipment data ready: audits are common and disputes turn on unit counts.',
        ],
      },
    ],
  },
  {
    id: 'kb-india-startup-employment-ip',
    title: 'Startup IP, Founder and Employee Ownership in India',
    category: 'Employment',
    jurisdiction: 'India',
    tags: ['india', 'startup india', 'dpiit', 'employee invention', 'esop', 'founder agreement', 'section 27', 'fee rebate', 'sipp'],
    summary: 'Indian law has no statutory employer-ownership rule for inventions, so founder, employee and contractor assignments carry the ownership chain.',
    localizedSummaries: {
      en: 'India lacks a statutory provision that automatically assigns employee inventions to the employer, unlike the UK or Japan. Ownership therefore depends on the appointment letter, IP assignment deed and contractor agreements. DPIIT-recognised startups get an 80% patent fee rebate, expedited examination and a 50% trademark rebate, which makes early filing realistic for small teams.',
      es: 'India no tiene una norma que ceda automáticamente las invenciones del empleado al empleador, a diferencia del Reino Unido o Japón. La titularidad depende del contrato, la cesión de PI y los acuerdos con contratistas. Las startups reconocidas por DPIIT obtienen 80% de descuento en tasas de patente y 50% en marcas.',
      fr: 'L’Inde n’a pas de règle légale cédant automatiquement les inventions des salariés à l’employeur, contrairement au Royaume-Uni ou au Japon. La titularité dépend du contrat, d’un acte de cession de PI et des contrats de prestataires. Les startups reconnues DPIIT obtiennent 80 % de réduction sur les brevets et 50 % sur les marques.',
      de: 'Indien kennt keine gesetzliche automatische Übertragung von Arbeitnehmererfindungen auf den Arbeitgeber (anders als UK oder Japan). Eigentum folgt aus Arbeitsvertrag, IP-Abtretung und Dienstleisterverträgen. DPIIT-anerkannte Startups erhalten 80 % Gebührennachlass bei Patenten und 50 % bei Marken.',
      hi: 'भारत में कर्मचारी के आविष्कार स्वतः कंपनी को मिलने का कोई वैधानिक प्रावधान नहीं है (UK/जापान जैसा)। स्वामित्व नियुक्ति पत्र, IP assignment deed और contractor अनुबंध पर निर्भर है। DPIIT-मान्य स्टार्टअप को पेटेंट फीस में 80% और ट्रेडमार्क में 50% छूट मिलती है।',
      ja: 'インドには英国・日本のような職務発明の法定承継規定がありません。権利帰属は雇用契約・IP譲渡証書・業務委託契約次第です。DPIIT認定スタートアップは特許手数料80%減、商標50%減の優遇を受けられます。',
      zh: '印度没有类似英国或日本的职务发明法定归属规则，权属取决于聘用合同、知识产权转让契据与外包协议。DPIIT认定的初创企业可享专利费用减免80%、商标减免50%。',
      pt: 'A Índia não tem regra legal que transfira automaticamente invenções do empregado ao empregador, ao contrário do Reino Unido ou Japão. A titularidade depende do contrato, da cessão de PI e dos contratos de terceiros. Startups reconhecidas pelo DPIIT têm 80% de desconto em patentes e 50% em marcas.',
    },
    sections: [
      {
        heading: 'Documenting the Ownership Chain',
        content: 'Founders should sign a founders’ agreement with IP assignment, vesting and exit terms, and every employee should sign an appointment letter with a present-assignment clause covering inventions, code, designs and data created in the course of employment. Contractors and agencies need separate assignment deeds, because paying an invoice does not transfer copyright. ESOP grants should be documented under the Companies Act and SEBI regulations where applicable.',
        guidanceBullets: [
          'Use "hereby assigns" language, not a promise to assign in future.',
          'Get assignments from interns, freelancers and design agencies, not only full-time staff.',
          'Keep the IP schedule updated for due diligence.',
        ],
      },
      {
        heading: 'Startup Benefits and Restraints',
        content: 'DPIIT recognition unlocks the Startup India IP rebate, expedited patent examination under the SIPP scheme and access to facilitators who draft and file at reduced cost. Post-employment restraints are void under Section 27 of the Contract Act, so retention strategies should use confidentiality, non-solicitation, garden leave and equity vesting instead of non-competes. Tax and FEMA issues arise when IP is transferred to or from a foreign parent.',
        guidanceBullets: [
          'Apply for DPIIT recognition before filing: the rebate applies prospectively.',
          'Use vesting and non-solicitation instead of unenforceable non-competes.',
          'Get a FEMA and valuation check before transferring IP to an overseas entity.',
        ],
      },
    ],
  },
  {
    id: 'kb-india-public-procurement-oss',
    title: 'Government Procurement and Open-Source Policy in India',
    category: 'Contracts',
    jurisdiction: 'India',
    tags: ['india', 'gem', 'gfr 2017', 'make in india', 'oss policy', 'meity', 'source code', 'public procurement', 'tender'],
    summary: 'Indian tenders often demand source code and full IP ownership; the MeitY OSS policy and GFR rules give vendors arguments and options.',
    localizedSummaries: {
      en: 'Indian government tenders frequently require full ownership of custom software, source-code deposit and unlimited usage rights. The MeitY Policy on Adoption of Open Source Software (2015) requires government departments to prefer OSS and to release custom-built software under OSS licences unless exempted, and GFR 2017 sets procurement rules including mandatory GeM listing for many categories.',
      es: 'Las licitaciones indias suelen exigir propiedad total del software a medida, depósito del código y derechos ilimitados. La política MeitY de 2015 obliga a preferir OSS y liberar software a medida bajo licencia OSS salvo excepción, y las GFR 2017 fijan reglas de contratación, incluida la publicación en GeM.',
      fr: 'Les appels d’offres indiens exigent souvent la pleine propriété du logiciel sur mesure, le dépôt du code et des droits illimités. La politique MeitY 2015 impose de préférer l’OSS et de publier le code sur mesure sous licence OSS sauf exemption, et les GFR 2017 fixent les règles d’achat, dont GeM.',
      de: 'Indische Ausschreibungen verlangen oft volles Eigentum an Individualsoftware, Quellcode-Hinterlegung und unbeschränkte Rechte. Die MeitY-OSS-Policy 2015 verlangt OSS-Vorrang und OSS-Lizenzierung von Individualsoftware (außer Ausnahmen); GFR 2017 regelt Beschaffung inklusive GeM.',
      hi: 'भारतीय सरकारी टेंडर अक्सर कस्टम सॉफ्टवेयर का पूर्ण स्वामित्व, सोर्स कोड जमा और असीमित उपयोग अधिकार मांगते हैं। MeitY की OSS नीति (2015) विभागों को OSS को प्राथमिकता और कस्टम सॉफ्टवेयर OSS लाइसेंस में जारी करने को कहती है; GFR 2017 खरीद नियम (GeM सहित) तय करता है।',
      ja: 'インドの政府入札は、受託開発ソフトの完全所有権、ソースコード預託、無制限利用権を求めることが多いです。MeitYのOSS政策（2015）はOSS優先と受託開発ソフトのOSSライセンス公開を求め、GFR 2017がGeM掲載などの調達ルールを定めます。',
      zh: '印度政府招标常要求定制软件的完全所有权、源代码托管与无限制使用权。MeitY《开放源代码软件采用政策》（2015）要求优先采用OSS并将定制软件以OSS许可发布（除豁免外），GFR 2017规定采购规则，包括GeM平台强制上架。',
      pt: 'Editais indianos costumam exigir propriedade total do software sob medida, depósito do código e direitos ilimitados. A política OSS do MeitY (2015) pede preferência por OSS e publicação sob licença OSS, e as GFR 2017 definem regras de compra, incluindo GeM.',
    },
    sections: [
      {
        heading: 'Reading the Tender Before You Bid',
        content: 'Check the IP clause, source-code clause, escrow requirement, liquidated damages, payment milestones and whether the buyer demands assignment of background IP. Many tenders also require local presence, MSME or startup status, and GeM registration. Where OSS components are used, ensure the tender does not require you to warrant that you can licence code you do not own.',
        guidanceBullets: [
          'Declare background IP and third-party OSS in the technical bid.',
          'Offer a licence-back or escrow instead of outright assignment where possible.',
          'Check MSME/startup exemptions before quoting EMD and fees.',
        ],
      },
      {
        heading: 'Using the OSS Policy and Negotiating Ownership',
        content: 'The MeitY OSS policy supports arguments that custom software should be released under an open licence, but departments can seek exemptions on security or confidentiality grounds. In practice, negotiate a licence that grants the government perpetual, irrevocable rights for its own use while you retain ownership and the right to commercialise; offer source-code escrow for continuity. Public-sector undertakings and defence buyers usually insist on stricter terms.',
        guidanceBullets: [
          'Quote the OSS policy in your deviation note and propose an OSS or dual-licence model.',
          'Use escrow to answer continuity concerns instead of transferring ownership.',
          'Get legal review on indemnities for third-party OSS in government contracts.',
        ],
      },
    ],
  },
  {
    id: 'kb-india-ip-enforcement',
    title: 'IP Enforcement in India: Courts, Injunctions and Customs',
    category: 'Enforcement',
    jurisdiction: 'India',
    tags: ['india', 'delhi high court ip division', 'commercial courts', 'anton piller', 'ex parte injunction', 'ipab', 'customs', 'damages', 'criminal',
      'A former employee copied company source code before leaving. What can the company do?'],
    summary: 'Where Indian IP suits are filed, how fast interim relief arrives, and the evidence that decides injunction and damages claims.',
    localizedSummaries: {
      en: 'IP disputes are heard by commercial courts and High Courts, with the Delhi High Court’s IP Division handling many technology cases. Interim injunctions, Anton Piller-style search orders and ex parte relief are available where infringement and balance of convenience are shown. The IPAB was abolished in 2021, so appeals go to the High Courts.',
      es: 'Los litigios de PI se ven en tribunales comerciales y Tribunales Superiores, con la División de PI del Tribunal Superior de Delhi. Hay medidas cautelares, órdenes de registro tipo Anton Piller y resoluciones ex parte si se acredita infracción y conveniencia. El IPAB se suprimió en 2021 y las apelaciones van a los Tribunales Superiores.',
      fr: 'Les litiges PI sont jugés par les tribunaux commerciaux et les High Courts, la division PI de Delhi traitant de nombreux dossiers technologiques. Des injonctions provisoires, ordonnances de type Anton Piller et décisions ex parte sont possibles. L’IPAB a été supprimé en 2021 ; les appels vont aux High Courts.',
      de: 'IP-Streitigkeiten entscheiden Commercial Courts und High Courts; die IP Division des Delhi High Court bearbeitet viele Technologiefälle. Einstweilige Verfügungen, Anton-Piller-Durchsuchungen und Ex-parte-Entscheidungen sind möglich. Das IPAB wurde 2021 abgeschafft; Berufungen gehen an die High Courts.',
      hi: 'IP विवाद वाणिज्य न्यायालयों और उच्च न्यायालयों में चलते हैं; दिल्ली उच्च न्यायालय की IP डिवीजन कई टेक मामले देखती है। उल्लंघन व सुविधा-संतुलन सिद्ध होने पर अंतरिम निषेधाज्ञा, Anton Piller जैसे सर्च ऑर्डर और ex parte आदेश मिलते हैं। IPAB 2021 में समाप्त, अपील उच्च न्यायालयों में।',
      ja: 'IP紛争は商事裁判所と高等裁が担当し、デリー高等裁のIP部門が多くの技術案件を扱います。侵害と便宜の均衡が示されれば、暫定差止め、Anton Piller型の捜索命令、ex parte救済が可能です。IPABは2021年に廃止され、控訴は高等裁へ向かいます。',
      zh: '知识产权纠纷由商事法院与高等法院审理，德里高等法院知识产权庭处理大量技术案件。证明侵权与利益平衡后可获临时禁令、Anton Piller式搜查令及单方救济。IPAB已于2021年废除，上诉至高等法院。',
      pt: 'Disputas de PI tramitam em tribunais comerciais e High Courts, com a Divisão de PI de Delhi em muitos casos de tecnologia. Liminares, ordens de busca tipo Anton Piller e decisões ex parte são possíveis. O IPAB foi extinto em 2021; recursos vão aos High Courts.',
    },
    sections: [
      {
        heading: 'Interim Relief and Evidence',
        content: 'Indian courts grant ex parte injunctions quickly where a registered right and clear copying are shown, often within days for software and trademark piracy. Anton Piller orders allow seizure of evidence and infringing goods, and courts appoint local commissioners to record evidence. Plaintiffs should bring registration certificates, source-code comparisons, screenshots, purchase evidence and, for confidentiality, a request for in-camera or sealed-cover proceedings.',
        guidanceBullets: [
          'Prepare an evidence bundle before filing: comparisons, logs and purchase receipts.',
          'Ask for a local commissioner where the defendant may destroy evidence.',
          'Request confidentiality club protection before disclosing source code.',
        ],
      },
      {
        heading: 'Damages, Criminal Routes and Customs',
        content: 'Damages are awarded on actual loss, account of profits or a notional licence fee; Indian courts have granted punitive damages in blatant counterfeiting cases. Criminal complaints are available for trademark and copyright offences under the Bharatiya Nyaya Sanhita and the Copyright Act, and customs recordal lets rights holders block infringing imports. Appeals from commercial courts go to the High Court, and commercial suits have statutory case-management timelines.',
        guidanceBullets: [
          'Quantify losses with licensing comparables and sales data, not estimates.',
          'Record marks and copyrights with Indian Customs to stop imports at the border.',
          'Use mediation or court-annexed settlement where speed matters more than precedent.',
        ],
      },
    ],
  },
];
