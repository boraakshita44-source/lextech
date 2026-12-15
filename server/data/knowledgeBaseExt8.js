/**
 * Extended curated knowledge base, part 8.
 * Commercialisation and lifecycle topics: patent licensing and technology
 * transfer, trademark opposition and enforcement, copyright fair use and
 * reverse engineering, IP due diligence, copyright duration and the public
 * domain, and the Madrid System for international trademark registration.
 */

export const KNOWLEDGE_BASE_PART_8 = [
  {
    id: 'kb-patent-licensing-tech-transfer',
    title: 'Patent Licensing and Technology Transfer Agreements',
    category: 'Patents',
    jurisdiction: 'Global',
    tags: ['patent licensing', 'technology transfer', 'royalty', 'field of use', 'grant-back', 'cross-license', 'milestone payment', 'exclusive licence', 'march-in rights'],
    summary: 'How patent and technology licences are structured: royalty models, field-of-use and territorial limits, grant-back and improvement clauses, cross-licences, milestone payments, and the antitrust limits on tying and exclusive grants.',
    localizedSummaries: {
      en: 'A patent licence permits use of a patented invention without transferring ownership. Key terms are the grant (exclusive, sole or non-exclusive), field of use, territory, term, royalty basis (percentage of net sales, per unit, lump sum or milestone) and improvement or grant-back obligations. Exclusive licences must be recorded at the patent office in most countries to bind third parties. Antitrust rules limit tying, mandatory grant-backs and no-challenge clauses.',
      es: 'Una licencia de patente permite usar la invención sin transferir la titularidad. Sus claves son la concesión (exclusiva, única o no exclusiva), el campo de uso, el territorio, el plazo, la base de la regalía (porcentaje de ventas netas, por unidad, suma fija o hitos) y las obligaciones de mejoras o retrocesión. Las licencias exclusivas deben inscribirse en la oficina de patentes para oponerse a terceros. La competencia limita el tying, las retrocesiones obligatorias y las cláusulas de no impugnación.',
      fr: 'Une licence de brevet autorise l’exploitation de l’invention sans transfert de propriété. Les clauses clés sont la concession (exclusive, unique ou non exclusive), le domaine d’application, le territoire, la durée, l’assiette de la redevance (pourcentage du chiffre d’affaires, prix unitaire, forfait ou jalons) et les obligations d’amélioration ou de rétrocession. Les licences exclusives doivent être inscrites au registre pour être opposables. Le droit de la concurrence encadre le tying, les rétrocessions obligatoires et les clauses de non-contestation.',
      de: 'Eine Patentlizenz erlaubt die Nutzung der Erfindung ohne Eigentumsübertragung. Zentrale Regelungen sind Art der Einräumung (ausschließlich, alleinig, einfach), Nutzungsbereich, Territorium, Laufzeit, Lizenzbasis (Umsatzbeteiligung, Stücklizenz, Pauschale, Meilensteine) sowie Verbesserungs- und Rücklizenzpflichten. Ausschließliche Lizenzen müssen für Wirkung gegen Dritte meist beim Patentamt eingetragen werden. Kartellrecht begrenzt Koppelung, Zwangs-Rücklizenzen und Nichtangriffsklauseln.',
      hi: 'पेटेंट लाइसेंस स्वामित्व हस्तांतरित किए बिना आविष्कार के उपयोग की अनुमति देता है। मुख्य शर्तें हैं ग्रांट का प्रकार (exclusive, sole, non-exclusive), field of use, क्षेत्र, अवधि, रॉयल्टी आधार (नेट सेल्स का प्रतिशत, प्रति यूनिट, एकमुश्त, माइलस्टोन) और सुधार/grant-back दायित्व। अधिकांश देशों में exclusive licence को पेटेंट कार्यालय में दर्ज कराना जरूरी है। प्रतिस्पर्धा कानून tying, अनिवार्य grant-back और no-challenge क्लॉज को सीमित करता है।',
      ja: '特許ライセンスは所有権を移転せずに発明の実施を許諾します。主要条件は、許諾形態（独占・単独・非独占）、実施分野、地域、期間、ロイヤルティ基準（売上比率・個数単価・一時金・マイルストーン）、改良やgrant-back義務です。多くの国では独占ライセンスは第三者対抗のため特許庁登録が必要です。競争法はタイイング、強制的grant-back、不争条項を制限します。',
      zh: '专利许可允许实施受保护的发明而不转移所有权。核心条款包括许可类型（独占、排他、普通）、使用领域、地域、期限、许可费基础（净销售额提成、按件计费、一次性付款、里程碑），以及改进或回授义务。多数国家要求独占许可在专利局登记才能对抗第三人。反垄断法限制搭售、强制回授和不质疑条款。',
      pt: 'A licença de patente permite usar a invenção sem transferir a titularidade. As cláusulas centrais são o tipo de concessão (exclusiva, única ou não exclusiva), o campo de uso, o território, o prazo, a base do royalty (percentual das vendas líquidas, por unidade, valor fixo ou marcos) e as obrigações de melhorias ou retrolicença. Licenças exclusivas devem ser averbadas para valer contra terceiros. O direito da concorrência limita tying, retrolicenças obrigatórias e cláusulas de não contestação.',
    },
    sections: [
      {
        heading: 'Anatomy of a Patent Licence',
        content: `| Clause | What it controls | Typical options |
|---|---|---|
| Grant | Who may practice the invention | Exclusive, sole or non-exclusive |
| Field of use | Which products or markets are licensed | Split by application, industry, device class or customer |
| Territory | Where licensed acts are permitted | Country by country, tied to patent coverage |
| Royalty | How the licensor is paid | Running royalty, per unit, lump sum, milestone plus running, minimum annual royalty |
| Improvements | Who owns later developments | Grant-back, assignment or no obligation |
| Termination | When the licence ends | Breach, insolvency, validity challenge, missed milestones |`,
        guidanceBullets: [
          "Define net sales precisely, including deductions for returns, taxes and discounts; royalty disputes are usually definitional.",
          "Record exclusive licences with the patent office, or they may not bind infringers or later assignees.",
          "Keep the licensed patents in a schedule and update it as rights grant, lapse or are added.",
        ],
      },
      {
        heading: 'Technology Transfer and Know-How',
        content: `Technology transfer bundles patents with know-how, source code, documentation, training and support. Know-how is protected as a trade secret and survives only while confidentiality is maintained, so the agreement needs confidentiality, security and audit obligations. Several countries regulate technology transfer: China requires registration of technology import contracts, India has historically required filings for certain payments, and the EU Technology Transfer Block Exemption Regulation gives safe harbour to some licences between undertakings below market-share thresholds.`,
        guidanceBullets: [
          "Separate the patent licence from the know-how licence so that lapse of one does not destroy the other.",
          "Escrow source code and technical documentation for business-critical licensed technology.",
          "Check local registration and withholding-tax rules before signing a cross-border transfer.",
        ],
      },
      {
        heading: 'Antitrust Limits and Cross-Licences',
        content: `Competition authorities scrutinise tying, mandatory exclusive grant-backs, no-challenge clauses and price coordination between licensees. In the US the agencies apply a rule-of-reason analysis. In the EU the TTBER sets market-share safe harbours and blacklists hardcore restrictions. Cross-licences and patent pools are common in standardised technologies and must offer FRAND terms where the patents are standard-essential. Compulsory licences remain available in most countries for non-working, public-health emergencies or anti-competitive abuse.`,
        guidanceBullets: [
          "Do not condition a licence on the licensee buying unrelated products or taking unrelated patents.",
          "Keep grant-back obligations non-exclusive to reduce antitrust exposure.",
          "For standard-essential patents, commit to FRAND before joining a pool and document the royalty stack.",
        ],
      },
    ],
  },
  {
    id: 'kb-trademark-opposition-enforcement',
    title: 'Trademark Opposition, Cancellation and Infringement Remedies',
    category: 'Trademarks',
    jurisdiction: 'US/EU/India',
    tags: ['trademark opposition', 'cancellation', 'likelihood of confusion', 'infringement', 'trademark remedies', 'dilution', 'ttab', 'euipo', 'ipab',
      'What happens if someone registers my trademark before me?',
      'A business wants to enforce its trademark in multiple countries. How?'],
    summary: 'How third parties challenge trademark applications and registrations, and what remedies a brand owner can obtain: opposition procedures, cancellation and revocation grounds, likelihood-of-confusion and dilution tests, and damages, injunctions and customs measures.',
    localizedSummaries: {
      en: 'A trademark application can be opposed after publication, and a registration can later be cancelled or revoked. The central infringement test is likelihood of confusion; famous marks can also rely on dilution. Remedies include injunctions, damages or an account of profits, delivery-up and destruction, and border measures. Oppositions are usually cheaper and faster than litigation, so they are the first enforcement tool.',
      es: 'Una solicitud de marca puede oponerse tras su publicación y un registro puede cancelarse o revocarse después. El criterio central de infracción es el riesgo de confusión; las marcas renombradas pueden invocar también la dilución. Los remedios incluyen medidas cautelares, daños o rendición de beneficios, entrega y destrucción, y medidas en frontera. La oposición suele ser más barata y rápida que el litigio.',
      fr: 'Une demande de marque peut être opposée après publication, et un enregistrement peut ensuite être annulé ou révoqué. Le critère central de contrefaçon est le risque de confusion ; les marques renommées peuvent aussi invoquer la dilution. Les remèdes comprennent les injonctions, les dommages-intérêts ou la reddition de comptes, la remise et la destruction, et les mesures douanières. L’opposition est généralement moins coûteuse et plus rapide qu’un procès.',
      de: 'Gegen eine Markenanmeldung kann nach der Veröffentlichung Widerspruch erhoben werden; eine Eintragung kann später gelöscht oder verfallen. Zentraler Verletzungsmaßstab ist die Verwechslungsgefahr; bekannte Marken können sich auch auf Verwässerung stützen. Rechtsfolgen sind Unterlassung, Schadensersatz oder Gewinnherausgabe, Vernichtung und Grenzbeschlagnahme. Widerspruchsverfahren sind meist günstiger und schneller als Klagen.',
      hi: 'प्रकाशन के बाद ट्रेडमार्क आवेदन पर opposition की जा सकती है और पंजीकरण बाद में cancellation या revocation से हटाया जा सकता है। उल्लंघन का मुख्य मानदंड likelihood of confusion है; प्रसिद्ध मार्क dilution पर भी भरोसा कर सकते हैं। उपायों में injunction, हर्जाना या मुनाफे का हिसाब, वस्तु की सुपुर्दगी व नष्टीकरण और सीमा शुल्क उपाय शामिल हैं। Opposition आमतौर पर मुकदमे से सस्ती और तेज होती है।',
      ja: '商標出願は公開後に異議を申し立てられ、登録も後に取消または無効にされ得ます。侵害の中心基準は混同の虞であり、著名商標は希釈化も主張できます。救済には差止め、損害賠償または利益返還、廃棄、水際措置が含まれます。異議申立ては訴訟より安価で迅速なため、最初の執行手段となります。',
      zh: '商标申请公告后可被提出异议，注册后也可被撤销或宣告无效。侵权的核心标准是混淆可能性；驰名商标还可主张淡化。救济包括禁令、损害赔偿或利润返还、交付销毁以及边境措施。异议程序通常比诉讼更便宜快捷，是首选的执法工具。',
      pt: 'Um pedido de marca pode sofrer oposição após a publicação, e o registro pode ser posteriormente anulado ou caducado. O critério central de infração é a probabilidade de confusão; marcas famosas podem invocar diluição. As medidas incluem tutela inibitória, perdas e danos ou prestação de contas, apreensão e destruição, e medidas na fronteira. A oposição costuma ser mais barata e rápida que o litígio.',
    },
    sections: [
      {
        heading: 'Opposition and Cancellation Procedures',
        content: `| Forum | Opposition window | Cancellation grounds |
|---|---|---|
| USPTO TTAB | 30 days from publication, extendable to 90 days | Abandonment, genericness, fraud, likelihood of confusion, descriptiveness |
| EUIPO | 3 months from publication | Absolute and relative grounds, bad faith, revocation for non-use |
| India | 4 months from advertisement, extendable by 1 month | Absolute and relative grounds, non-use for 5 years, rectification |
| UK IPO | 2 months from publication, extendable to 3 | Absolute and relative grounds, revocation for non-use |`,
        guidanceBullets: [
          "Monitor the official journal for similar applications; opposition deadlines are short and rarely recoverable.",
          "Plead the strongest single ground first; multiple weak grounds raise costs and dilute the case.",
          "Prove use of the earlier mark, since non-use can defeat an opposition in the EU and UK.",
        ],
      },
      {
        heading: 'Likelihood of Confusion and Dilution',
        content: `Infringement analysis combines similarity of the marks visually, phonetically and conceptually, similarity of goods or services, and the distinctiveness of the earlier mark, assessed globally from the perspective of the average consumer. For famous marks, dilution by blurring or tarnishment can substitute for confusion. Descriptive and nominative fair use allow honest references to another brand. Cybersquatting is handled under the UDRP.`,
        guidanceBullets: [
          "Keep evidence of actual confusion such as surveys, complaints and misdirected emails; it is persuasive but not required.",
          "For dilution, document fame with sales, advertising spend and media coverage.",
          "Clear new names against both registered marks and unregistered use in the key markets.",
        ],
      },
      {
        heading: 'Remedies and Border Measures',
        content: `| Remedy | Effect | Notes |
|---|---|---|
| Preliminary injunction | Stops ongoing use before trial | Needs urgency, strong merits and usually a damages undertaking |
| Permanent injunction | Bans the infringing use | Scope varies after eBay v MercExchange |
| Damages or account of profits | Compensates the owner | Profits may be the better measure where lost sales are unprovable |
| Delivery-up and destruction | Removes infringing goods | Often ordered with an injunction |
| Border measures | Customs detain counterfeit goods | Requires a recorded mark and a customs application in many countries |
| Criminal complaint | Penal sanctions for counterfeiting | Available in India, the EU and the US for certain counterfeits |`,
        guidanceBullets: [
          "Record the mark with customs in the EU, India and other key markets to enable detention.",
          "Send a cease-and-desist letter first where the jurisdiction expects notice before damages.",
          "Consider an account of profits when the infringer’s sales are easier to prove than your lost sales.",
        ],
      },
    ],
  },
  {
    id: 'kb-copyright-fair-use-exceptions',
    title: 'Copyright Fair Use, Fair Dealing and Software Reverse Engineering',
    category: 'Copyright',
    jurisdiction: 'US/UK/India/EU',
    tags: ['fair use', 'fair dealing', 'reverse engineering', 'interoperability', 'sega', 'google v oracle', 'decompilation', 'section 107', 'section 52'],
    summary: 'When copying software, documentation or training data is excused: US fair use including Google v Oracle, UK and India fair dealing, EU interoperability exceptions, and the case law on reverse engineering and decompilation.',
    localizedSummaries: {
      en: 'US fair use is a four-factor test applied case by case: purpose and character, nature of the work, amount used and market effect. Google v Oracle held that reimplementing Java API declarations for interoperability was fair use. The UK, India and the EU use narrower enumerated exceptions but expressly permit decompilation and copying for interoperability, backup, testing and security research. Contract terms can override some statutory exceptions, so the licence matters.',
      es: 'El fair use estadounidense aplica cuatro factores caso por caso: propósito, naturaleza de la obra, cantidad usada y efecto en el mercado. Google v Oracle consideró fair use reimplementar las declaraciones de API de Java para interoperar. Reino Unido, India y la UE usan excepciones taxativas más estrechas, pero permiten expresamente la descompilación y la copia para interoperabilidad, copia de seguridad, pruebas e investigación de seguridad. Las condiciones contractuales pueden limitar algunas excepciones.',
      fr: 'Le fair use américain applique quatre facteurs au cas par cas : but et caractère, nature de l’œuvre, quantité utilisée et effet sur le marché. Google v Oracle a jugé que réimplémenter les déclarations d’API Java pour l’interopérabilité relevait du fair use. Le Royaume-Uni, l’Inde et l’UE appliquent des exceptions énumérées plus étroites, mais autorisent la décompilation et la copie pour l’interopérabilité, la sauvegarde, les tests et la recherche en sécurité. Les clauses contractuelles peuvent restreindre certaines exceptions.',
      de: 'Fair Use in den USA prüft vier Faktoren im Einzelfall: Zweck und Charakter, Art des Werkes, Umfang der Nutzung und Marktwirkung. Google v Oracle sah die Neuimplementierung von Java-API-Deklarationen für Interoperabilität als Fair Use. UK, Indien und die EU nutzen engere, abschließend aufgezählte Ausnahmen, erlauben aber Dekompilierung und Vervielfältigung für Interoperabilität, Sicherung, Tests und Sicherheitsforschung. Vertragsklauseln können manche Ausnahmen abbedingen.',
      hi: 'अमेरिकी fair use चार कारकों का केस-दर-केस परीक्षण है: उद्देश्य व प्रकृति, कार्य की प्रकृति, प्रयुक्त मात्रा और बाजार प्रभाव। Google v Oracle में interoperability के लिए Java API declarations दोबारा लागू करना fair use माना गया। यूके, भारत और EU में सीमित अपवाद हैं, लेकिन interoperability, backup, testing और security research के लिए decompilation व प्रतिलिपि की अनुमति है। अनुबंध की शर्तें कुछ अपवादों को सीमित कर सकती हैं।',
      ja: '米国のフェアユースは、目的・性格、著作物の性質、利用した量、市場への影響の4要素で個別に判断します。Google v Oracleは、相互運用性のためにJava API宣言を再実装する行為をフェアユースと認めました。英国・インド・EUは限定列挙の例外を採りますが、相互運用性、バックアップ、テスト、セキュリティ研究のための逆コンパイルと複製は明示的に認めています。契約条項が法定例外を制限する場合があります。',
      zh: '美国合理使用按四要素逐案判断：使用目的与性质、作品性质、使用数量和市场影响。Google v Oracle 认定为实现互操作性而重新实现 Java API 声明属于合理使用。英国、印度和欧盟采用范围更窄的列举式例外，但明确允许为互操作性、备份、测试和安全研究进行反编译和复制。合同条款可能限制某些法定例外。',
      pt: 'O fair use americano aplica quatro fatores caso a caso: propósito e caráter, natureza da obra, quantidade usada e efeito no mercado. Google v Oracle considerou fair use reimplementar declarações de API Java para interoperabilidade. Reino Unido, Índia e UE usam exceções enumeradas mais estreitas, mas permitem expressamente descompilação e cópia para interoperabilidade, backup, testes e pesquisa de segurança. Cláusulas contratuais podem restringir algumas exceções legais.',
    },
    sections: [
      {
        heading: 'US Fair Use Applied to Software',
        content: `| Factor | What courts examine | Software application |
|---|---|---|
| Purpose and character | Commercial versus transformative use | Reimplementation for interoperability leans transformative; a wholesale clone does not |
| Nature of the work | Factual versus creative, published or not | Functional code and APIs receive thinner protection |
| Amount used | Qualitative and quantitative | Copying only declarations and necessary structure is favoured |
| Market effect | Harm to existing and potential markets | Absence of a licensing market for the copied elements supports fair use |`,
        guidanceBullets: [
          "Google v Oracle turned on the necessity of the copied declarations for interoperability and on the absence of a market Sun had developed.",
          "Copy only what interoperability requires; extra copying weakens the defence.",
          "Fair use is a defence, not a permission: you may still be sued and must bear the cost.",
        ],
      },
      {
        heading: 'UK, EU and India: Enumerated Exceptions',
        content: `These jurisdictions have no general fair use doctrine. The UK permits fair dealing for research and private study, criticism, review, news reporting and parody, and the Software Regulations permit decompilation for interoperability and for observing, studying or testing a program. The EU Software Directive allows decompilation for interoperability and backup copies. India’s Copyright Act section 52 lists specific exceptions, including copies or adaptations of a computer program to use it for the purpose supplied, and backup copies.`,
        guidanceBullets: [
          "Decompilation for interoperability must be limited to the parts needed and must not produce a substantially similar program.",
          "The interoperability exception does not cover copying for feature parity without reverse engineering.",
          "Document the purpose of every copy; Indian exceptions are read narrowly.",
        ],
      },
      {
        heading: 'Security Research, AI Training and Contracts',
        content: `Security research and vulnerability disclosure often rely on fair use or an express exception, and the EU Cyber Resilience Act and national laws increasingly protect good-faith research. Training AI models is analysed differently: US fair use is unsettled, the EU text-and-data-mining exception can be opted out of by rightsholders, and Japan has a broad analysis exception. EULAs commonly prohibit reverse engineering and benchmarking; where a statutory exception applies, a contractual prohibition may be unenforceable, but the position varies by country.`,
        guidanceBullets: [
          "For AI training, prefer licensed or public-domain corpora over an uncertain fair-use defence.",
          "Honour machine-readable opt-outs for text and data mining in the EU.",
          "For security research, follow coordinated disclosure and check whether a safe-harbour policy applies.",
        ],
      },
    ],
  },
  {
    id: 'kb-ip-due-diligence',
    title: 'IP Due Diligence for Fundraising, M&A and IPO',
    category: 'Transactions',
    jurisdiction: 'Global',
    tags: ['ip due diligence', 'chain of title', 'm&a', 'investment', 'ipo', 'assignments', 'encumbrances', 'fto', 'representations and warranties'],
    summary: 'What investors, acquirers and underwriters check in an IP audit: chain of title and assignments, encumbrances and licences, freedom to operate, open-source exposure, registered versus unregistered rights, and the representations that end up in the deal documents.',
    localizedSummaries: {
      en: 'IP due diligence verifies that the target owns or may use everything material to the business. Core checks are chain of title through founder, employee and contractor assignments; encumbrances such as security interests, exclusive licences and options; freedom to operate against third-party patents; open-source licence exposure; and the status and scope of registered rights. Gaps become indemnities, holdbacks or price reductions in the deal.',
      es: 'La due diligence de PI verifica que el objetivo posee o puede usar todo lo esencial. Los controles clave son la cadena de titularidad mediante cesiones de fundadores, empleados y contratistas; las cargas como garantías, licencias exclusivas y opciones; la libertad de operación frente a patentes de terceros; la exposición a licencias open source; y el estado y alcance de los derechos registrados. Las lagunas se convierten en indemnizaciones, retenciones o ajustes de precio.',
      fr: 'La due diligence PI vérifie que la cible détient ou peut utiliser tout ce qui est essentiel. Les contrôles clés sont la chaîne de titularité via les cessions des fondateurs, salariés et prestataires ; les sûretés, licences exclusives et options ; la liberté d’exploitation vis-à-vis des brevets tiers ; l’exposition aux licences open source ; et le statut et la portée des droits enregistrés. Les lacunes deviennent des garanties, retenues ou ajustements de prix.',
      de: 'IP-Due-Diligence prüft, ob das Zielunternehmen alle wesentlichen Rechte besitzt oder nutzen darf. Kernprüfungen sind die Titelkette über Abtretungen von Gründern, Arbeitnehmern und Auftragnehmern; Belastungen wie Sicherheiten, ausschließliche Lizenzen und Optionen; Freedom to Operate gegenüber Fremdpatenten; Open-Source-Risiken; sowie Status und Umfang registrierter Rechte. Lücken werden zu Freistellungen, Einbehalten oder Kaufpreisanpassungen.',
      hi: 'IP due diligence सत्यापित करता है कि लक्ष्य कंपनी व्यवसाय के लिए आवश्यक सभी अधिकारों की स्वामी है या उनका उपयोग कर सकती है। मुख्य जाँचें हैं chain of title (संस्थापक, कर्मचारी, ठेकेदार assignments), encumbrances (security interest, exclusive licence, options), तीसरे पक्ष के पेटेंट के विरुद्ध freedom to operate, open-source licence जोखिम, और पंजीकृत अधिकारों की स्थिति व दायरा। कमियाँ indemnity, holdback या मूल्य कटौती बन जाती हैं।',
      ja: 'IPデューデリジェンスは、対象企業が事業に必要な権利を保有または使用できることを確認します。主要項目は、創業者・従業員・外注先からの譲渡による権利の連鎖、担保や独占ライセンスなどの負担、第三者特許に対する実施自由、オープンソースライセンスのリスク、登録権利のstatusと範囲です。不備は表明保証、留保、価格調整につながります。',
      zh: '知识产权尽职调查核实目标公司是否拥有或有权使用业务所需的一切权利。核心核查包括：通过创始人、员工和承包商转让形成的权利链；担保、独占许可和期权等权利负担；针对第三方专利的实施自由；开源许可风险；以及注册权利的状态与范围。缺陷会转化为赔偿、留存或价格调整。',
      pt: 'A due diligence de PI verifica se a empresa-alvo detém ou pode usar tudo o que é essencial. As verificações centrais são a cadeia de titularidade por cessões de fundadores, empregados e prestadores; os ônus como garantias, licenças exclusivas e opções; a liberdade de operação frente a patentes de terceiros; a exposição a licenças open source; e a situação e o escopo dos direitos registrados. Lacunas viram indenizações, retenções ou ajustes de preço.',
    },
    sections: [
      {
        heading: 'Chain of Title and Assignments',
        content: `Every founder, employee and contractor who contributed code, designs, content or inventions should have assigned their rights in writing. In many countries employee inventions vest in the employer by statute, but contractors and founders are different, and moral rights cannot always be assigned. University spin-outs need the institution’s assignment or an exclusive licence. Missing assignments are the most common and most expensive finding, because they cannot be fixed retroactively.`,
        guidanceBullets: [
          "Collect signed IP assignment agreements from every contributor, including contributors to internal forks.",
          "Check that assignments cover all jurisdictions and future works, and include a moral-rights waiver where permitted.",
          "For university technology, confirm the assignment or licence from the technology transfer office.",
        ],
      },
      {
        heading: 'Encumbrances, Licences and Open Source',
        content: `A registered right may be encumbered by a security interest, an exclusive licence, an option or a settlement covenant. Exclusive licensees may have standing to sue and can block a sale. Open-source exposure is assessed with software composition analysis: copyleft licences such as GPL, AGPL and SSPL can require source disclosure or restrict SaaS use, while permissive licences impose notice and attribution duties. AI components add model-weight licences with acceptable-use restrictions.`,
        guidanceBullets: [
          "Run composition analysis over the whole repository, including transitive dependencies and vendored code.",
          "Map copyleft and source-available licences to the products they affect and quantify the exposure.",
          "Include model and dataset licences in the AI bill of materials for the diligence pack.",
        ],
      },
      {
        heading: 'Freedom to Operate and Deal Terms',
        content: `Diligence checks whether the business can operate without infringing third-party rights: a freedom-to-operate search for patents in the key markets, trademark clearance for the brand, and copyright review for content and datasets. Registered rights are checked for status, scope, ownership, maintenance fees and pending oppositions or invalidations. Findings are allocated through representations and warranties, specific indemnities, escrow or holdback, and conditions to closing. IP is often the largest single warranty in a technology deal.`,
        guidanceBullets: [
          "Commission a focused freedom-to-operate search for the core product in revenue-generating markets.",
          "Check annuity and renewal payments, and flag rights that lapse soon after closing.",
          "Negotiate a specific indemnity for known IP risks instead of relying on general warranties.",
        ],
      },
    ],
  },
  {
    id: 'kb-copyright-duration-public-domain',
    title: 'Copyright Duration, Renewal and the Public Domain',
    category: 'Copyright',
    jurisdiction: 'Global',
    tags: ['copyright term', 'public domain', 'life plus 70', 'orphan works', 'renewal', 'berne convention', 'duration', 'expiry'],
    summary: 'How long copyright lasts in major jurisdictions, which works are already in the public domain, how renewal and formalities affect older works, and what orphan-works rules allow.',
    localizedSummaries: {
      en: 'The Berne Convention sets a minimum term of the author’s life plus 50 years, but the US, EU, UK and many others use life plus 70. Works made for hire and anonymous works follow different rules, such as 95 years from publication or 120 years from creation in the US. Older US works may have entered the public domain for failure to renew or to comply with formalities. Orphan works can sometimes be used under specific statutory schemes.',
      es: 'El Convenio de Berna fija un mínimo de vida del autor más 50 años, pero EE. UU., la UE, el Reino Unido y muchos otros aplican vida más 70. Las obras por encargo y anónimas siguen otras reglas, como 95 años desde la publicación o 120 desde la creación en EE. UU. Obras antiguas estadounidenses pueden estar en dominio público por falta de renovación o de formalidades. Las obras huérfanas pueden usarse bajo regímenes específicos.',
      fr: 'La Convention de Berne fixe un minimum de vie de l’auteur plus 50 ans, mais les États-Unis, l’UE, le Royaume-Uni et beaucoup d’autres appliquent vie plus 70 ans. Les œuvres de commande et anonymes suivent d’autres règles, par exemple 95 ans depuis la publication ou 120 depuis la création aux États-Unis. D’anciennes œuvres américaines peuvent être tombées dans le domaine public faute de renouvellement ou de formalités. Les œuvres orphelines peuvent être utilisées sous des régimes spécifiques.',
      de: 'Die Berner Übereinkunft setzt mindestens Schutz bis 50 Jahre nach dem Tod des Urhebers; USA, EU, UK und viele andere gewähren 70 Jahre. Auftrags- und anonyme Werke folgen anderen Regeln, etwa 95 Jahre ab Veröffentlichung oder 120 Jahre ab Schöpfung in den USA. Ältere US-Werke können wegen fehlender Verlängerung oder Formalitäten gemeinfrei sein. Verwaiste Werke sind teils nach besonderen Regelungen nutzbar.',
      hi: 'बर्न कन्वेंशन में न्यूनतम अवधि लेखक के जीवनकाल + 50 वर्ष है, लेकिन अमेरिका, EU, ब्रिटेन और कई अन्य देश जीवन + 70 वर्ष लागू करते हैं। Work made for hire और anonymous कार्यों के नियम अलग हैं, जैसे अमेरिका में प्रकाशन से 95 वर्ष या निर्माण से 120 वर्ष। पुराने अमेरिकी कार्य renewal या formalities न होने से public domain में जा सकते हैं। Orphan works कुछ कानूनों के तहत सीमित उपयोग हो सकते हैं।',
      ja: 'ベルヌ条約の最低保護期間は著作者の死後50年ですが、米国・EU・英国など多くの国は死後70年です。職務著作や匿名著作は別ルールで、米国では公表から95年または創作から120年です。古い米国著作物は更新手続や方式不備によりパブリックドメインとなっている場合があります。孤児著作物は特定の法制度の下で利用できることがあります。',
      zh: '《伯尔尼公约》规定的最低保护期是作者终身加50年，但美国、欧盟、英国等多数国家采用终身加70年。职务作品和匿名作品规则不同，例如美国为发表后95年或创作后120年。较早的美国作品可能因未续展或未履行手续而进入公有领域。孤儿作品在特定法定机制下有时可以使用。',
      pt: 'A Convenção de Berna fixa prazo mínimo de vida do autor mais 50 anos, mas EUA, UE, Reino Unido e muitos outros adotam vida mais 70 anos. Obras por encomenda e anônimas seguem regras distintas, como 95 anos da publicação ou 120 da criação nos EUA. Obras americanas antigas podem ter caído em domínio público por falta de renovação ou de formalidades. Obras órfãs podem ser usadas sob regimes específicos.',
    },
    sections: [
      {
        heading: 'Term by Jurisdiction',
        content: `| Jurisdiction | General term | Special rules |
|---|---|---|
| United States | Life plus 70 for works created after 1978 | 95 years from publication for works made for hire and anonymous works; older works could be renewed, and failure to renew put many in the public domain |
| European Union | Life plus 70 | Photographs, sound recordings and performances have separate terms |
| United Kingdom | Life plus 70 | Crown copyright and published editions differ |
| India | Life plus 60 | Photographs, films and sound recordings: 60 years from publication |
| Japan | Life plus 70, 50 for authors who died before 2018 | Transitional rules apply |`,
        guidanceBullets: [
          "Do not assume a work is free because the author died long ago; the term runs from the end of the calendar year of death.",
          "Check the law of the country of use, not only the country of creation.",
          "For older US works, check renewal records before relying on public-domain status.",
        ],
      },
      {
        heading: 'Public Domain, Orphan Works and Formalities',
        content: `A work enters the public domain when its term expires or when the right was never validly obtained, for example US works published without notice or not renewed. Public-domain status is territorial: a work free in one country may still be protected in another. Orphan works, whose owner cannot be identified or located, may be used under schemes such as the EU Orphan Works Directive for cultural institutions, or national licensing regimes, but commercial use usually requires a diligent search and a risk assessment.`,
        guidanceBullets: [
          "Keep a diligent-search record before using an orphan work.",
          "Use copyright office records, collective management databases and archives for ownership searches.",
          "Remember that translations and adaptations of public-domain works are themselves protected.",
        ],
      },
      {
        heading: 'Practical Planning for Products',
        content: `Treat copyright duration as a launch risk: logos, fonts, icons, sample code, documentation and training data each carry their own terms. A register of assets with source, licence and expiry reduces later risk. Content licensed for a fixed term may need replacement before expiry, and public-domain content should be documented with the reasoning behind the determination.`,
        guidanceBullets: [
          "Maintain a content register with licence, term and evidence of public-domain status.",
          "Avoid building a brand identity on works whose status depends on an uncertain renewal search.",
          "Set reminders for licensed assets that expire during the product lifecycle.",
        ],
      },
    ],
  },
  {
    id: 'kb-madrid-trademark-international',
    title: 'Madrid System: International Trademark Registration',
    category: 'Trademarks',
    jurisdiction: 'Global',
    tags: ['madrid system', 'wipo', 'international registration', 'basic mark', 'designated contracting party', 'central attack', 'office of origin', 'madrid protocol',
      'A business wants to enforce its trademark in multiple countries. How?'],
    summary: 'How the Madrid System works: filing through the office of origin, the basic mark requirement, designation of contracting parties, examination by each designated office, central attack during the five-year dependency period, and renewal.',
    localizedSummaries: {
      en: 'The Madrid System lets an applicant obtain trademark protection in many countries through a single international application filed with the office of origin and administered by WIPO. The application must be based on a basic mark already filed or registered at home, and for five years the international registration depends on that basic mark, known as central attack. Each designated office examines under its own law and may refuse protection. Renewal is every ten years through WIPO.',
      es: 'El Sistema de Madrid permite obtener protección en muchos países mediante una única solicitud internacional presentada ante la oficina de origen y administrada por la OMPI. Debe basarse en una marca básica ya presentada o registrada en el país de origen y, durante cinco años, el registro internacional depende de esa marca, lo que se conoce como ataque central. Cada oficina designada examina según su ley y puede denegar la protección. La renovación es cada diez años ante la OMPI.',
      fr: 'Le Système de Madrid permet d’obtenir une protection dans de nombreux pays par une seule demande internationale déposée auprès de l’office d’origine et administrée par l’OMPI. Elle doit être fondée sur une marque de base déjà déposée ou enregistrée au niveau national, et pendant cinq ans l’enregistrement international dépend de cette marque, ce que l’on appelle l’attaque centrale. Chaque office désigné examine selon sa loi et peut refuser la protection. Le renouvellement a lieu tous les dix ans auprès de l’OMPI.',
      de: 'Das Madrider System ermöglicht Markenschutz in vielen Ländern über eine einzige internationale Anmeldung beim Ursprungsamt, verwaltet von der WIPO. Sie muss auf einer bereits angemeldeten oder eingetragenen Basismarke beruhen; fünf Jahre lang hängt die internationale Registrierung von dieser Basismarke ab, bekannt als Central Attack. Jedes benannte Amt prüft nach eigenem Recht und kann den Schutz verweigern. Die Verlängerung erfolgt alle zehn Jahre bei der WIPO.',
      hi: 'मैड्रिड प्रणाली से एक अंतरराष्ट्रीय आवेदन द्वारा कई देशों में ट्रेडमार्क संरक्षण मिलता है, जो office of origin में दायर होता है और WIPO द्वारा प्रशासित होता है। यह घरेलू स्तर पर पहले से दायर या पंजीकृत basic mark पर आधारित होना चाहिए, और पाँच वर्ष तक अंतरराष्ट्रीय पंजीकरण उस basic mark पर निर्भर रहता है, जिसे central attack कहते हैं। प्रत्येक designated office अपने कानून के अनुसार जाँच करता है और संरक्षण अस्वीकार कर सकता है। नवीनीकरण हर दस वर्ष में WIPO के माध्यम से होता है।',
      ja: 'マドリッド制度では、本国官庁に出願しWIPOが管理する単一の国際出願により多数国で商標保護を取得できます。本国で既に出願・登録済みの基礎商標が必要で、5年間は国際登録が基礎商標に依存します。これをセントラルアタックと呼びます。指定官庁は自国法で審査し、保護を拒絶することがあります。更新はWIPOを通じて10年ごとです。',
      zh: '马德里体系允许通过向原属局提交、由 WIPO 管理的单一国际申请在多个国家获得商标保护。申请必须基于已在本国提交或注册的基础商标，且五年内国际注册依赖于该基础商标，称为中心打击。每个被指定局依本国法审查，可驳回保护。续展通过 WIPO 每十年办理一次。',
      pt: 'O Sistema de Madrid permite obter proteção em vários países por meio de um único pedido internacional depositado no escritório de origem e administrado pela OMPI. Deve basear-se em uma marca básica já depositada ou registrada no país de origem e, por cinco anos, o registro internacional depende dessa marca, o chamado ataque central. Cada escritório designado examina conforme sua lei e pode recusar a proteção. A renovação é a cada dez anos pela OMPI.',
    },
    sections: [
      {
        heading: 'Filing Route and Basic Mark',
        content: `| Step | What happens |
|---|---|
| Basic mark | Applicant files or registers a mark at the office of origin |
| International application | Filed through the office of origin in one language, listing designated parties and goods or services |
| WIPO formal examination | Formalities, classification and fees are checked |
| Publication | Mark is published in the WIPO Gazette |
| National examination | Each designated office examines under its own law and may issue a provisional refusal |
| Grant or refusal | Protection is granted or refused per designated party |`,
        guidanceBullets: [
          "File the basic mark first; the international application cannot precede it.",
          "Choose the office of origin carefully, because it affects fees, language and dependency risk.",
          "Use the Nice classification precisely; overly broad specifications attract objections.",
        ],
      },
      {
        heading: 'Central Attack and the Five-Year Dependency',
        content: `For five years from the international registration date, the registration depends on the basic mark. If the basic mark is cancelled, revoked or invalidated, the international registration falls with it, which is the central attack. The applicant can transform the international registration into national applications in the designated parties and keep the original filing date. After five years the international registration becomes independent.`,
        guidanceBullets: [
          "Do not rely on a weak or vulnerable basic mark for a valuable international portfolio.",
          "Consider direct national filings in key markets to avoid dependency.",
          "If a central attack occurs, use the transformation procedure promptly to keep the filing dates.",
        ],
      },
      {
        heading: 'Examination, Refusals and Renewal',
        content: `Each designated office applies its own substantive law. Common provisional refusals are for descriptiveness, lack of distinctiveness, conflict with earlier marks and specification issues. Refusals are answered through local agents within each office’s deadline; silence within the period means protection is granted. The international registration is renewed every ten years through WIPO, and some designated parties also require individual renewal fees. Subsequent designations can add countries after filing.`,
        guidanceBullets: [
          "Appoint local agents for designated parties likely to object before deadlines run.",
          "Track provisional refusals centrally, because deadlines differ by office.",
          "Use subsequent designation to add markets as the business expands.",
        ],
      },
    ],
  },
  {
    id: 'kb-mobile-app-store-ip',
    title: 'Mobile App Store IP: Apple App Store and Google Play Policies',
    category: 'Trademarks',
    jurisdiction: 'Global',
    tags: ['mobile app', 'app store', 'udrp', 'trademark', 'copyright', 'sbom', 'nice class 9', 'nice class 42',
      'Someone copied my mobile application. What can I do?'],
    summary: 'IP clearance for mobile apps on the Apple App Store and Google Play: trademark classes, copyright in binaries, privacy and SBOM disclosures, and UDRP handle and domain disputes.',
    localizedSummaries: {
      en: 'Apple and Google require IP clearance before an app is published. Clear the name in Nice class 9 for downloadable software and class 42 for SaaS and APIs, because descriptive names are refused. Copyright in the binary stays with the developer, but copyleft licences can require source disclosure when the binary is distributed. Both stores increasingly ask for a software bill of materials, and UDRP procedures resolve domain and handle disputes over app names.',
      es: 'Apple y Google exigen una depuración de PI antes de publicar. Hay que registrar el nombre en la clase 9 de Niza para software descargable y en la clase 42 para SaaS y API, porque los nombres descriptivos se rechazan. El copyright del binario es del desarrollador, pero las licencias copyleft pueden exigir revelar el código al distribuir el binario. Ambas tiendas piden cada vez más una lista de materiales de software, y los procedimientos UDRP resuelven disputas de dominios y nombres de usuario.',
      fr: 'Apple et Google exigent une verification de PI avant publication. Il faut proteger le nom en classe 9 de Nice pour les logiciels telechargeables et en classe 42 pour le SaaS et les API, car les noms descriptifs sont refuses. Le droit d auteur du binaire reste au developpeur, mais les licences copyleft peuvent imposer la communication du code source lors de la distribution. Les deux magasins demandent de plus en plus une nomenclature logicielle, et les procedures UDRP tranchent les litiges de domaine et de nom d utilisateur.',
      de: 'Apple und Google verlangen eine IP-Pruefung vor der Veroeffentlichung. Der Name muss in Nice-Klasse 9 fuer herunterladbare Software und in Klasse 42 fuer SaaS und APIs geschuetzt werden, weil beschreibende Namen zurueckgewiesen werden. Das Urheberrecht am Binary bleibt beim Entwickler, aber Copyleft-Lizenzen koennen die Offenlegung des Quellcodes verlangen. Beide Stores verlangen zunehmend eine Software-Stueckliste, und UDRP-Verfahren entscheiden Domain- und Handle-Streitigkeiten.',
      hi: 'Apple aur Google app publish karne se pehle IP clearance maangte hain. Naam ko Nice class 9 (downloadable software) aur class 42 (SaaS aur APIs) mein register karna chahiye, kyunki descriptive naam reject hote hain. Binary ka copyright developer ke paas rehta hai, lekin copyleft licence binary distribute karne par source disclosure maang sakti hai. Dono stores software bill of materials maang rahe hain, aur UDRP domain aur handle vivaad hal karta hai.',
      ja: 'AppleとGoogleは公開前のIPクリアランスを求めます。ダウンロード可能なソフトウェアはニース第9類、SaaSとAPIは第42類で名称を保護する必要があり、説明的な名称は拒絶されます。バイナリの著作権は開発者に帰属しますが、コピーレフトライセンスは配布時にソース開示を要求することがあります。両ストアはソフトウェア部品表を求める傾向にあり、UDRPがドメインとハンドルの紛争を処理します。',
      zh: '苹果和谷歌要求应用上架前完成知识产权清查。名称应在尼斯第9类（可下载软件）和第42类（SaaS 与 API）注册，描述性名称会被驳回。二进制文件的版权归开发者所有，但 copyleft 许可在分发二进制时可能要求披露源代码。两大商店日益要求软件物料清单，UDRP 程序处理域名和账号名称争议。',
      pt: 'Apple e Google exigem clearance de PI antes da publicacao. O nome deve ser protegido na classe 9 de Nice para software baixavel e na classe 42 para SaaS e APIs, porque nomes descritivos sao recusados. O direito autoral do binario permanece com o desenvolvedor, mas licencas copyleft podem exigir divulgacao do codigo ao distribuir o binario. As duas lojas pedem cada vez mais uma lista de materiais de software, e o UDRP resolve disputas de dominio e de nome de usuario.',
    },
    sections: [
      {
        heading: 'Apple App Store Requirements',
        content: `| Requirement | Details |
|---|---|
| Trademark clearance | The app name must not infringe existing marks; search USPTO TESS, EUIPO eSearch and the WIPO Global Brand Database |
| Copyright in the binary | The bundle is owned by the developer, but GPL and AGPL components can require source disclosure |
| Privacy | A privacy policy is required, disclosing data collection, third-party SDKs and retention |
| Content rules | No illegal or hateful content, and all assets must be original or licensed |
| SBOM | Increasingly requested for security review, listing third-party libraries and licences |`,
        guidanceBullets: [
          'Search the name before launch: rebranding after review rejection is expensive.',
          'Audit GPL and AGPL components and decide whether source must be published.',
          'Generate an SPDX or CycloneDX bill of materials for each submission.',
        ],
      },
      {
        heading: 'Google Play Requirements',
        content: `| Requirement | Details |
|---|---|
| Trademark clearance | Similar clearance as Apple; merely descriptive words such as phone or chat are commonly refused |
| Copyright in the binary | The developer owns the APK or AAB and must not include unauthorised third-party code |
| Play Console disclosure | Declare paid services and in-app purchases and advertise accurately |
| Safety | No malware, declared permissions, and no unauthorised access |
| SBOM | Recommended rather than mandatory, and it reduces rejection risk |`,
        guidanceBullets: [
          'Google enforces more strictly against apps that overstate functionality.',
          'Keep source available for AGPL components in case of review.',
          'Maintain a current bill of materials to speed up review.',
        ],
      },
      {
        heading: 'UDRP and Handle Disputes',
        content: `| Dispute | Process | Outcome |
|---|---|
| Domain name | UDRP arbitration, usually 30 to 60 days; the complainant shows bad-faith registration, superior rights and interference with the mark | Transfer or denial |
| Social-media handle | Platform dispute process using similar criteria | Transfer or deletion |
| App name | Store review policies first, then external UDRP if needed | Rename or retained name |`,
        guidanceBullets: [
          'Register the mark before launch to establish superior rights.',
          'Monitor confusingly similar app names and handles, because early action is cheaper.',
          'Preserve evidence of first use and marketing spend for any dispute.',
        ],
      },
    ],
  },
];
