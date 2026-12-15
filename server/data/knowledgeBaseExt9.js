/**
 * Extended curated knowledge base, part 9.
 * SaaS contract mechanics and trademark registration in the EU and India.
 */

export const KNOWLEDGE_BASE_PART_9 = [
  {
    id: 'kb-saas-sla-escrow',
    title: 'SaaS Contracts: SLAs, Service Credits and Source-Code Escrow',
    category: 'Contracts',
    jurisdiction: 'Global',
    tags: ['saas', 'sla', 'uptime', 'service credits', 'escrow', 'business continuity', 'termination assistance', 'data export', 'availability'],
    summary: 'How SaaS agreements allocate availability risk: SLA definitions and exclusions, service credits, source-code and data escrow, business-continuity duties, and exit assistance.',
    localizedSummaries: {
      en: 'A SaaS SLA defines availability, how it is measured, the exclusions and the remedy, usually service credits rather than termination. Credits are often the exclusive remedy, so a customer that needs continuity should negotiate escrow and termination assistance. Source-code escrow releases the code on insolvency or sustained failure; data escrow and export rights protect the customer data. Exit clauses should cover export format, deletion and transition support.',
      es: 'Un SLA de SaaS define la disponibilidad, cómo se mide, las exclusiones y el remedio, normalmente créditos de servicio y no la terminación. Los créditos suelen ser el remedio exclusivo, por lo que quien necesita continuidad debe negociar escrow y asistencia en la terminación. El escrow de código se libera por insolvencia o fallo prolongado; el escrow de datos y los derechos de exportación protegen los datos del cliente. La cláusula de salida debe cubrir formato, borrado y apoyo a la transición.',
      fr: 'Un SLA SaaS définit la disponibilité, sa mesure, les exclusions et le remède, généralement des crédits de service et non la résiliation. Les crédits étant souvent le remède exclusif, un client qui a besoin de continuité doit négocier un escrow et une assistance à la résiliation. L’escrow de code est libéré en cas d’insolvabilité ou de défaillance prolongée ; l’escrow de données et les droits d’export protègent les données du client. La clause de sortie doit couvrir le format, la suppression et l’accompagnement de la transition.',
      de: 'Ein SaaS-SLA definiert Verfügbarkeit, Messung, Ausnahmen und Rechtsfolge, meist Service Credits statt Kündigung. Da Credits oft die ausschließliche Rechtsfolge sind, sollte Kontinuität durch Escrow und Beendigungsunterstützung abgesichert werden. Source-Code-Escrow wird bei Insolvenz oder anhaltendem Ausfall freigegeben; Daten-Escrow und Exportrechte schützen die Kundendaten. Exit-Klauseln sollten Format, Löschung und Übergangshilfe regeln.',
      hi: 'SaaS SLA उपलब्धता, उसका मापन, अपवाद और उपाय परिभाषित करता है, जो आमतौर पर service credits होता है, समाप्ति नहीं। क्रेडिट अक्सर एकमात्र उपाय होते हैं, इसलिए निरंतरता चाहने वाले ग्राहक को escrow और termination assistance पर बातचीत करनी चाहिए। Source-code escrow दिवालियापन या लगातार विफलता पर जारी होता है; data escrow और export अधिकार ग्राहक डेटा की रक्षा करते हैं। Exit क्लॉज में फॉर्मेट, डिलीशन और ट्रांज़िशन सपोर्ट होना चाहिए।',
      ja: 'SaaSのSLAは可用性、その測定方法、除外事由、救済を定め、救済は通常サービス クレジットで解除ではありません。クレジットが唯一の救済となることが多いため、継続性が必要な顧客はエスクローと終了支援を交渉すべきです。ソースコード エスクローは倒産や長期障害で開示され、データ エスクローとエクスポート権は顧客データを保護します。退出条項では形式、削除、移行支援を定めます。',
      zh: 'SaaS 服务水平协议规定可用性、计量方式、除外情形和救济，救济通常是服务抵扣而非解约。由于抵扣常为唯一救济，需要业务连续性的客户应争取源代码托管和终止协助。源代码托管在供应商破产或持续故障时释放；数据托管和导出权保护客户数据。退出条款应涵盖导出格式、删除和迁移支持。',
      pt: 'Um SLA de SaaS define disponibilidade, forma de medição, exclusões e remédio, geralmente créditos de serviço e não rescisão. Como os créditos costumam ser o remédio exclusivo, quem precisa de continuidade deve negociar escrow e assistência na rescisão. O escrow de código é liberado em insolvência ou falha prolongada; o escrow de dados e os direitos de exportação protegem os dados do cliente. A cláusula de saída deve cobrir formato, exclusão e apoio à transição.',
    },
    sections: [
      {
        heading: 'SLA Design and Service Credits',
        content: `| Element | What to pin down |
|---|---|
| Availability target | Monthly uptime percentage, measured at the service boundary |
| Measurement | Monitoring source, sampling interval, planned-maintenance windows |
| Exclusions | Force majeure, customer misuse, third-party network failures |
| Remedy | Service credits as a percentage of monthly fees, with a cap |
| Escalation | Root-cause report, remediation plan, repeated-failure termination right |`,
        guidanceBullets: [
          "Make credits a remedy that accrues automatically rather than on request.",
          "Negotiate a termination right for repeated failure, because credits alone rarely cover business loss.",
          "Define planned maintenance windows and require notice for emergency maintenance.",
        ],
      },
      {
        heading: 'Source-Code and Data Escrow',
        content: `Escrow puts source code, build instructions and dependencies with a neutral agent, released to the customer on trigger events such as insolvency, cessation of business or sustained SLA failure. Data escrow or a contractual export right protects customer data. Verification matters more than the deposit: an unverified deposit is often incomplete or unbuildable.`,
        guidanceBullets: [
          "Require annual verification that the deposited code builds and matches production.",
          "List the dependencies, build scripts and third-party licences that must be included.",
          "Define release triggers, the release process and who may receive the deposit.",
        ],
      },
      {
        heading: 'Exit, Portability and Transition',
        content: `| Clause | Purpose |
|---|---|
| Data export | Machine-readable export in a stated format, at stated frequency |
| Retention and deletion | Retention window after termination, certified deletion |
| Transition assistance | Reasonable support for a defined period, at stated rates |
| Licence to use | Right to use the software for migration only |`,
        guidanceBullets: [
          "Test the export before signing: a right to export is worthless if the format is unusable.",
          "Set a deletion deadline and require written certification.",
          "Price transition assistance up front so exit is not held hostage.",
        ],
      },
    ],
  },
  {
    id: 'kb-trademark-eu-india',
    title: 'Trademark Registration and Enforcement in the EU and India',
    category: 'Trademarks',
    jurisdiction: 'EU/India',
    tags: ['euipo', 'european union trademark', 'india trademark', 'madrid', 'opposition', 'renewal', 'class 9', 'class 42', 'passing off',
      'What happens if someone registers my trademark before me?'],
    summary: 'Filing routes, examination, opposition and renewal for trademarks in the EU and India, plus enforcement through infringement actions, passing off and customs measures.',
    localizedSummaries: {
      en: 'An EU trademark is a single right covering all member states, examined by EUIPO and published for a three-month opposition; it must be used within five years or risk revocation. In India, a trademark is filed with the Trade Marks Registry, examined, advertised in the Journal and open to opposition for four months. Both last ten years and are renewable. Enforcement runs through infringement and passing-off actions, with customs recordal available in both.',
      es: 'La marca de la UE es un derecho único para todos los Estados miembros, examinado por la EUIPO y publicado para oposición de tres meses; debe usarse en cinco años o puede revocarse. En India se presenta ante el Registro de Marcas, se examina, se publica en el Diario y admite oposición durante cuatro meses. Ambas duran diez años y son renovables. La defensa se ejerce por infracción y passing off, con registro en aduanas en ambos.',
      fr: 'La marque de l’UE est un droit unique couvrant tous les États membres, examiné par l’EUIPO et publié pour une opposition de trois mois ; elle doit être exploitée dans les cinq ans sous peine de déchéance. En Inde, la demande est déposée au Registre des marques, examinée, publiée au Journal et ouverte à opposition pendant quatre mois. Les deux durent dix ans et sont renouvelables. L’exécution passe par l’action en contrefaçon et en passing off, avec enregistrement douanier.',
      de: 'Die EU-Marke ist ein einheitliches Recht für alle Mitgliedstaaten, geprüft vom EUIPO und drei Monate zur Opposition veröffentlicht; sie muss binnen fünf Jahren benutzt werden. In Indien wird die Marke beim Markenregister angemeldet, geprüft, im Journal veröffentlicht und vier Monate zur Opposition gestellt. Beide laufen zehn Jahre und sind verlängerbar. Die Durchsetzung erfolgt über Verletzungs- und Passing-off-Klagen sowie Grenzbeschlagnahme.',
      hi: 'EU ट्रेडमार्क सभी सदस्य देशों के लिए एकल अधिकार है, EUIPO द्वारा जाँचा जाता है और तीन महीने के opposition के लिए प्रकाशित होता है; पाँच वर्ष में उपयोग न होने पर revocation का जोखिम है। भारत में आवेदन Trade Marks Registry में होता है, जाँच, Journal में प्रकाशन और चार महीने की opposition होती है। दोनों दस वर्ष के हैं और नवीनीकरण योग्य। प्रवर्तन infringement और passing off से होता है, दोनों में customs recordal उपलब्ध है।',
      ja: 'EU商標は全加盟国をカバーする単一の権利で、EUIPOが審査し3か月間の異議申立てのために公開されます。5年以内に使用しないと取消のリスクがあります。インドでは商標登録庁に出願し、審査、商標公報での公告、4か月の異議申立てを経ます。いずれも10年で更新可能です。執行は侵害およびパッシング・オフ訴訟と水際措置によります。',
      zh: '欧盟商标是覆盖所有成员国的单一权利，由 EUIPO 审查并公告三个月供异议；连续五年不使用可能被撤销。印度商标向商标注册处申请，经审查、在商标公告上公告并开放四个月异议。两者有效期均为十年且可续展。执法通过侵权和不正当竞争（passing off）诉讼以及海关备案进行。',
      pt: 'A marca da UE é um direito único para todos os Estados-membros, examinado pelo EUIPO e publicado para oposição de três meses; deve ser usada em cinco anos sob risco de caducidade. Na Índia, o pedido é feito no Registro de Marcas, examinado, publicado no Jornal e aberto a oposição por quatro meses. Ambas duram dez anos e são renováveis. A aplicação se dá por ação de infração e passing off, com registro aduaneiro.',
    },
    sections: [
      {
        heading: 'EU Route: EUTM and Madrid',
        content: `| Stage | Detail |
|---|---|
| Filing | Single application to EUIPO, or via Madrid designating the EU |
| Examination | Absolute grounds only; earlier rights are raised in opposition |
| Publication and opposition | Three months from publication |
| Use requirement | Genuine use within five years, or the mark becomes vulnerable to revocation |
| Term | Ten years, renewable indefinitely |`,
        guidanceBullets: [
          "File in every class you actually use or intend to use within five years.",
          "Monitor the EUIPO Bulletin and oppose confusingly similar marks within three months.",
          "Keep dated use evidence by territory in case of a non-use challenge.",
        ],
      },
      {
        heading: 'India Route',
        content: `| Stage | Detail |
|---|---|
| Filing | Form TM-A with the Trade Marks Registry, per class |
| Examination | Report issued with objections; response within one month, extendable |
| Publication | Advertised in the Trade Marks Journal |
| Opposition | Four months from advertisement, extendable by one month |
| Term | Ten years, renewable; use required to defend against rectification |`,
        guidanceBullets: [
          "Search the Indian register and common-law use before filing.",
          "Respond to examination reports promptly; extensions are short.",
          "Keep invoices and advertising showing use in India from launch.",
        ],
      },
      {
        heading: 'Enforcement and Border Measures',
        content: `| Tool | EU | India |
|---|---|---|
| Infringement action | National courts and EUIPO invalidity actions | District courts and commercial courts |
| Passing off | Available for unregistered rights | Well developed, often pleaded with infringement |
| Customs | EU customs application and AFA | Customs recordal with IP India |
| Criminal | National criminal provisions vary | Criminal remedies for falsification |`,
        guidanceBullets: [
          "Record the mark with customs in both markets to enable detention of counterfeits.",
          "Send a cease-and-desist letter before litigation where the jurisdiction expects notice.",
          "Preserve evidence of confusion and of the mark’s reputation for passing-off claims.",
        ],
      },
    ],
  },
];
