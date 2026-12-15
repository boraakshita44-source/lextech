/**
 * Extended curated knowledge base, part 10.
 * Platform enforcement: YouTube copyright strikes, removal requests, counter
 * notifications and terminated-channel appeals.
 *
 * Every statement here mirrors the official YouTube Help pages recorded in
 * server/data/sources.js. Platform policy is described as platform policy, not
 * as statute; the one statutory reference (17 U.S.C. § 512(g)(2)(C)) is labelled
 * as US copyright law and kept separate from YouTube's own process.
 */

export const KNOWLEDGE_BASE_PART_10 = [
  {
    id: 'kb-youtube-copyright-strikes',
    title: 'YouTube Copyright Strikes, Removal Requests & Counter Notifications (Official Policy)',
    category: 'Platform Enforcement',
    jurisdiction: 'Global',
    tags: [
      'youtube',
      'youtube channel',
      'copyright strike',
      'three copyright strikes',
      'copyright removal request',
      'counter notification',
      'retraction',
      'copyright school',
      'channel termination',
      'reinstatement',
      'takedown',
      'appeal',
    ],
    summary:
      'How YouTube applies copyright strikes, how a strike is resolved (retraction, counter notification, or 90-day expiry after Copyright School), the three-strike termination threshold, and the official steps for submitting a counter notification and recovering a terminated channel.',
    localizedSummaries: {
      en: 'On YouTube a copyright strike means a video was removed after a legal copyright removal request. One or two strikes can expire 90 days after you complete Copyright School; you can also resolve a strike with a retraction from the claimant or a valid counter notification. Three copyright strikes within 90 days put the account and associated channels at risk of termination. A counter notification is a legal request filed in YouTube Studio (Content → filter Copyright → Removed → Restrictions → See details → Take action → Submit a counter notification); YouTube shares it with the claimant, who has 10 US business days to show evidence of legal action, after which the content may be reinstated. Reinstatement is never guaranteed and depends on the claimant and YouTube review.',
      es: 'En YouTube, una advertencia por derechos de autor (copyright strike) significa que un vídeo fue retirado tras una solicitud legal de retirada. Una o dos advertencias caducan a los 90 días si completas Copyright School; también puedes resolverlas con una retractación del reclamante o una contranotificación válida. Tres advertencias en 90 días exponen la cuenta y los canales asociados a la cancelación. La contranotificación se presenta en YouTube Studio (Contenido → filtro Copyright → Retirado → Restricciones → Ver detalles → Tomar medidas → Enviar contranotificación); YouTube la comparte con el reclamante, que tiene 10 días hábiles de EE. UU. para aportar pruebas de acción legal, tras lo cual el contenido puede restablecerse. El restablecimiento no está garantizado.',
      fr: 'Sur YouTube, un avertissement pour atteinte au droit d’auteur (copyright strike) signifie qu’une vidéo a été retirée à la suite d’une demande légale de retrait. Un ou deux avertissements expirent après 90 jours si vous suivez Copyright School ; vous pouvez aussi les résoudre par une rétractation du titulaire ou une contre-notification valable. Trois avertissements en 90 jours exposent le compte et les chaînes associées à une résiliation. La contre-notification se dépose dans YouTube Studio (Contenu → filtre Copyright → Retiré → Restrictions → Voir les détails → Agir → Envoyer une contre-notification) ; YouTube la transmet au titulaire, qui dispose de 10 jours ouvrables américains pour produire une preuve d’action judiciaire, après quoi le contenu peut être rétabli. Le rétablissement n’est jamais garanti.',
      de: 'Bei YouTube bedeutet ein Copyright-Strike, dass ein Video nach einer rechtlichen Löschanfrage entfernt wurde. Ein oder zwei Strikes verfallen 90 Tage nach Abschluss der Copyright School; alternativ lösen eine Rücknahme durch den Rechteinhaber oder eine gültige Gegendarstellung den Strike auf. Drei Strikes innerhalb von 90 Tagen gefährden das Konto und verknüpfte Kanäle (Sperrung). Die Gegendarstellung wird in YouTube Studio eingereicht (Inhalte → Filter Copyright → Entfernt → Einschränkungen → Details ansehen → Maßnahme → Gegendarstellung einreichen). YouTube leitet sie an den Rechteinhaber weiter, der 10 US-Werktage Zeit hat, eine gerichtliche Maßnahme nachzuweisen; danach kann der Inhalt wiederhergestellt werden. Eine Wiederherstellung ist nie garantiert.',
      hi: 'YouTube पर कॉपीराइट स्ट्राइक का अर्थ है कि किसी वीडियो को कानूनी कॉपीराइट रिमूवल रिक्वेस्ट के बाद हटाया गया। एक या दो स्ट्राइक Copyright School पूरा करने के 90 दिन बाद समाप्त हो सकते हैं; शिकायतकर्ता की retraction या वैध counter notification से भी स्ट्राइक हल हो सकता है। 90 दिनों में तीन स्ट्राइक पर खाता और जुड़े चैनल समाप्ति के जोखिम में आते हैं। Counter notification YouTube Studio में दाखिल होता है (Content → Copyright फ़िल्टर → Removed → Restrictions → See details → Take action → Submit a counter notification); YouTube इसे शिकायतकर्ता को भेजता है, जिसके पास कानूनी कार्रवाई का प्रमाण देने के लिए 10 अमेरिकी कार्य-दिवस होते हैं, जिसके बाद सामग्री बहाल हो सकती है। बहाली की कोई गारंटी नहीं है।',
      ja: 'YouTubeの著作権ストライクは、法的な著作権削除申請により動画が削除された状態を指します。ストライクが1〜2回なら、Copyright Schoolを完了してから90日で失効します。権利者による撤回（retraction）や有効な異議申立て（counter notification）でも解決できます。90日以内に3回のストライクがあると、アカウントと関連チャンネルが削除の対象になります。異議申立てはYouTube Studioで提出します（コンテンツ → Copyrightで絞り込み → 削除済み → 制限 → 詳細 → 対応する → 異議申立てを送信）。YouTubeはこれを権利者に共有し、権利者は10米国営業日以内に法的措置の証拠を提示できます。その後コンテンツが復元される場合がありますが、復元は保証されません。',
      zh: '在 YouTube，版权警示（copyright strike）意味着视频因合法的版权移除请求而被删除。一至两次警示在完成 Copyright School 后 90 天可失效；也可通过权利人撤回请求或提交有效的反向通知来解决。90 天内累计三次版权警示，账号及关联频道可能被终止。反向通知需在 YouTube Studio 提交（内容 → 按版权筛选 → 已移除 → 限制 → 查看详情 → 采取措施 → 提交反向通知）；YouTube 会将其转交权利人，权利人须在 10 个美国工作日内提供已采取法律行动的证据，之后内容可能被恢复。恢复从不被保证。',
      pt: 'No YouTube, uma advertência de direitos autorais (copyright strike) significa que um vídeo foi removido após uma solicitação legal de remoção. Uma ou duas advertências expiram 90 dias após concluir a Copyright School; também é possível resolvê-las com uma retratação do reclamante ou uma contranotificação válida. Três advertências em 90 dias colocam a conta e os canais associados em risco de encerramento. A contranotificação é enviada no YouTube Studio (Conteúdo → filtro Copyright → Removido → Restrições → Ver detalhes → Tomar providências → Enviar contranotificação); o YouTube a encaminha ao reclamante, que tem 10 dias úteis dos EUA para apresentar prova de ação judicial, após o que o conteúdo pode ser restabelecido. O restabelecimento nunca é garantido.',
    },
    sections: [
      {
        heading: 'Copyright Strikes vs Claims vs Community Guidelines Strikes',
        content:
          'YouTube separates three enforcement tracks. A copyright claim (Content ID) usually monetises or restricts a video while the uploader keeps it live. A Community Guidelines strike is a platform-rules penalty. A copyright strike is different from both: it means the content was removed because of a legal copyright removal request, which YouTube reviews and, if it appears valid, must honour to comply with copyright law. Official strike notifications are emailed from no-reply@youtube.com and explain the reason and the resolution options. A single video can only carry one copyright strike at a time. Content can also be removed for reasons other than copyright.',
        guidanceBullets: [
          'Check the notification email from no-reply@youtube.com before filing anything: it names the removed content and the resolution options for that specific strike.',
          'Do not treat a Content ID claim as a strike. A claim restricts or monetises; a strike removes content and counts toward termination.',
          'Keep your own record of licences, permissions and upload dates for every asset in a disputed video, including background music.',
        ],
      },
      {
        heading: 'Three-Strike Termination Threshold and Per-Strike Effects',
        content:
          'The escalation is cumulative. With one copyright strike YouTube removes the content; you can complete Copyright School so the strike expires in 90 days, otherwise it stays active. Two strikes follow the same steps, and the 90-day expiry still applies only if Copyright School was completed. Three copyright strikes within 90 days put your account, together with any associated channels, at risk of termination; uploaded content becomes inaccessible and you cannot create new YouTube channels. After termination you can still sign in to YouTube Studio to see the reinstatement options available for that channel. Copyright strikes expire 90 days after Copyright School only when the channel has fewer than three strikes.',
        guidanceBullets: [
          'Count strikes by date: three strikes inside any 90-day window is the termination threshold, so an old strike that is close to expiring still counts until it does.',
          'Complete Copyright School immediately after a first or second strike; without it the strike does not expire on the 90-day schedule.',
          'Do not delete or hide the channel or open new channels to work around a strike — associated channels are terminated together.',
        ],
      },
      {
        heading: 'Resolving a Strike: Retraction, Counter Notification or 90-Day Expiry',
        content:
          'YouTube lists three ways to resolve a copyright strike: (1) wait 90 days after completing Copyright School and let the strike expire, if the channel has fewer than three strikes; (2) ask the claimant for a retraction, which is the fastest route when the claimant agrees the request was a mistake; (3) submit a valid counter notification, which is a legal request to reinstate content removed by a copyright removal request. A counter notification is appropriate only where you believe the removal was a mistake or misidentification, including content that qualifies for an exception such as fair use, fair dealing or the public domain. If you do not believe the removal was a mistake, YouTube’s own guidance is to wait out the 90 days or seek a retraction instead.',
        guidanceBullets: [
          'Ask for a retraction first when the claimant is reachable and the dispute is factual: a retraction resolves the strike without a legal process.',
          'Only file a counter notification if you can explain, concretely, why the removal was a mistake or misidentification.',
          'Never submit false information or fabricated documentation: misuse of the process can itself lead to account termination and legal consequences.',
        ],
      },
      {
        heading: 'Submitting a Copyright Counter Notification in YouTube Studio',
        content:
          'For videos, a counter notification is submitted in YouTube Studio: open Content, filter by Copyright, find the video whose visibility is "Removed", hover the Copyright restriction, click See details, then under "Content used" choose Take action → Submit a counter notification. You confirm the requirements, enter contact information (complete physical address and full legal name — not a company or channel name), give a concise rationale explaining why the removal was a mistake or misidentification, accept the legal statements, and sign with your full legal name. If several videos were removed under the same removal request and you dispute all of them, they can be included in one counter notification. Alternatives are email to copyright@youtube.com (contact info, statement to the claimant, links to the content, legal statements and signature in the body, not as an attachment), fax or postal mail. Non-video content such as channel banner images is submitted by email, fax or mail. The counter notification is legally shared with the claimant; an authorised representative such as an attorney may file on the uploader’s behalf.',
        guidanceBullets: [
          'Use your full legal name and a complete physical address — a company or channel name in those fields is a defective notification.',
          'Include every video removed under the same removal request in one counter notification instead of filing several.',
          'If personal information is a concern, have an authorised representative such as an attorney submit on your behalf by email, fax or mail.',
        ],
      },
      {
        heading: 'What Happens After a Counter Notification (10 US Business Days)',
        content:
          'YouTube forwards the counter notification to the claimant, who has 10 US business days to reply with evidence that legal action has been taken — for example an action seeking a court order to restrain the allegedly infringing activity, which must request an injunction and not merely damages. If the claimant does not reply within 10 US business days, the content at issue may be reinstated to YouTube. YouTube may re-remove content if evidence of legal action arrives after that window or after reinstatement; in those cases copyright strikes are not applied while legal action is ongoing but may be reassessed after a court decision. Filing a counter notification begins a legal process and includes consent to jurisdiction, so it is not an informal complaint. Separately, US copyright statute 17 U.S.C. § 512(g)(2)(C) requires restoration of the material not less than 10 and not more than 14 business days after the counter notification, unless the copyright owner files a court action; that statutory window governs the hosting safe harbour, while YouTube’s published 10 US business day claimant-response window is the platform process.',
        guidanceBullets: [
          'Do not expect an instant restore: the 10 US business day claimant-response window runs first, and reinstatement after it is discretionary ("may be reinstated").',
          'If the claimant sues, the strike is not applied while litigation is ongoing but can be reassessed after the court decision.',
          'Distinguish the platform window (10 US business days for the claimant to respond) from the statutory §512(g) restore window (10–14 business days absent a court action).',
        ],
      },
      {
        heading: 'Recovering a Terminated Channel After Copyright Strikes',
        content:
          'When a channel is terminated for copyright strikes, two official routes remain. First, counter notification: YouTube states that the counter-notification process is still available to creators with terminated channels after signing in to YouTube Studio, and it can also be filed by email, fax or postal mail. Second, retraction: you can contact the claimant directly and ask them to retract the removal request. A termination caused by a link to another terminated channel is appealed in YouTube Studio or through the suspended-account form. There is no guaranteed recovery: reinstatement depends on the claimant’s response and YouTube’s review, and YouTube publishes no fixed deadline for the review outcome. If the channel stays terminated, content can no longer be downloaded from YouTube, but you retain the ability to download your Google data.',
        guidanceBullets: [
          'Sign in to YouTube Studio with the terminated account: reinstatement options for that channel are shown there, and counter notifications can still be filed.',
          'Approach the claimant for a retraction in parallel with any counter notification; the retraction resolves the strike without waiting for the 10-day window.',
          'Plan for the possibility of no restoration: export your Google data, because channel content is no longer downloadable after termination.',
        ],
      },
    ],
  },
  {
    id: 'kb-youtube-channel-termination-appeals',
    title: 'Terminated YouTube Channels: Appeal, Review Status & Reinstatement (Official Process)',
    category: 'Platform Enforcement',
    jurisdiction: 'Global',
    tags: [
      'youtube',
      'channel termination',
      'terminated channel',
      'termination appeal',
      'begin review',
      'youtube studio',
      'reinstatement',
      'circumvention',
      'community guidelines strike',
      'suspended account',
    ],
    summary:
      'The official YouTube process for appealing a terminated channel: where the appeal is filed, the one-year window and two-appeal limit, how to check review status, the circumvention prohibition, and what the policy does not guarantee.',
    localizedSummaries: {
      en: 'A terminated YouTube channel can be appealed in YouTube Studio: open the channel appeal page, click Begin Review, review the stated reason, choose Start Appeal, then give a contact email and explain why the termination was wrong. Creators have up to one year from the termination date to appeal and may submit only two appeals in that period; if the in-product flow is unavailable, the suspended-account form is the fallback. You can check the anticipated review time in YouTube Studio and the outcome arrives by email. Termination also triggers a circumvention prohibition: you may not create, use or acquire other channels, or let a terminated creator use yours. YouTube does not promise reinstatement, and revenue is withheld after termination.',
      es: 'Un canal de YouTube cancelado puede apelarse en YouTube Studio: abre la página de apelación, pulsa Begin Review, revisa el motivo, elige Start Appeal y facilita un correo de contacto explicando por qué la cancelación fue incorrecta. Hay hasta un año desde la fecha de cancelación y solo dos apelaciones en ese periodo; si el flujo en el producto no está disponible, el formulario de cuentas suspendidas es la alternativa. El tiempo estimado de revisión se consulta en YouTube Studio y el resultado llega por correo. La cancelación también activa la prohibición de elusión: no puedes crear, usar ni adquirir otros canales. YouTube no garantiza la restauración y las ganancias se retienen.',
      fr: 'Une chaîne YouTube résiliée peut être contestée dans YouTube Studio : ouvrez la page de recours, cliquez sur Begin Review, vérifiez le motif, choisissez Start Appeal, puis indiquez un e-mail de contact et expliquez pourquoi la résiliation est erronée. Le créateur dispose d’un an à compter de la résiliation et de deux recours seulement sur cette période ; si le parcours intégré est indisponible, le formulaire pour comptes suspendus sert de recours. Le délai de traitement estimé est visible dans YouTube Studio et la décision arrive par e-mail. La résiliation entraîne aussi l’interdiction de contournement : ne créez pas, n’utilisez pas et n’acquérez pas d’autres chaînes. YouTube ne garantit pas le rétablissement et retient les revenus.',
      de: 'Ein gesperrter YouTube-Kanal kann in YouTube Studio angefochten werden: Seite für Kanal-Einspruch öffnen, Begin Review anklicken, Sperrgrund prüfen, Start Appeal wählen, Kontakt-E-Mail angeben und begründen, warum die Sperrung falsch war. Es gilt eine Frist von einem Jahr ab Sperrung und es sind nur zwei Einsprüche in diesem Zeitraum möglich; ist der integrierte Ablauf nicht verfügbar, dient das Formular für gesperrte Konten als Fallback. Die erwartete Prüfdauer steht in YouTube Studio, das Ergebnis kommt per E-Mail. Die Sperrung löst zudem ein Umgehungsverbot aus: keine neuen Kanäle erstellen, nutzen oder erwerben. Eine Wiederherstellung ist nicht garantiert, Einnahmen werden einbehalten.',
      hi: 'समाप्त किए गए YouTube चैनल के विरुद्ध YouTube Studio में अपील की जा सकती है: चैनल अपील पेज खोलें, Begin Review पर क्लिक करें, समाप्ति का कारण देखें, Start Appeal चुनें, संपर्क ईमेल दें और बताएं कि समाप्ति गलत क्यों थी। समाप्ति की तारीख से एक वर्ष तक अपील करने और उस अवधि में केवल दो अपील दाखिल करने की अनुमति है; इन-प्रोडक्ट फ़्लो उपलब्ध न हो तो suspended-account फ़ॉर्म विकल्प है। अनुमानित समीक्षा समय YouTube Studio में दिखता है और परिणाम ईमेल से आता है। समाप्ति के साथ circumvention प्रतिबंध भी लगता है: अन्य चैनल बनाना, उपयोग करना या खरीदना मना है। बहाली की गारंटी नहीं है और कमाई रोक ली जाती है।',
      ja: '削除されたYouTubeチャンネルはYouTube Studioで異議申立てできます。チャンネル異議申立てページを開き、Begin Reviewをクリックし、削除理由を確認してStart Appealを選び、連絡先メールと削除が誤りである理由を入力します。削除日から1年以内に限り申し立てでき、その期間中の申立ては2回までです。製品内の手続きが使えない場合は停止アカウント用フォームを利用します。想定審査期間はYouTube Studioで確認でき、結果はメールで通知されます。削除時には回避行為の禁止も適用され、他のチャンネルの作成・使用・取得は認められません。復元は保証されず、収益は留保されます。',
      zh: '被终止的 YouTube 频道可在 YouTube Studio 申诉：打开频道申诉页面，点击 Begin Review，查看终止原因，选择 Start Appeal，填写联系邮箱并说明终止为何有误。创作者须在终止之日起一年内申诉，且该期间最多提交两次申诉；若产品内流程不可用，可使用停用账号表单。预计审核时间可在 YouTube Studio 查看，结果通过电子邮件通知。终止同时触发规避禁令：不得创建、使用或收购其他频道。YouTube 不保证恢复，收益会被扣留。',
      pt: 'Um canal do YouTube encerrado pode ser contestado no YouTube Studio: abra a página de recurso do canal, clique em Begin Review, revise o motivo, escolha Start Appeal, informe um e-mail de contato e explique por que o encerramento foi incorreto. O criador tem até um ano a partir da data do encerramento e pode enviar apenas dois recursos nesse período; se o fluxo no produto não estiver disponível, o formulário de contas suspensas é a alternativa. O prazo estimado de análise aparece no YouTube Studio e o resultado chega por e-mail. O encerramento também ativa a proibição de contorno: não crie, use nem adquira outros canais. O restabelecimento não é garantido e a receita é retida.',
    },
    sections: [
      {
        heading: 'Termination Notice, Access and Revenue Consequences',
        content:
          'A terminated channel receives an email explaining the reason, and the termination is also visible when signing in to YouTube Studio. Access to the Studio dashboard and most features is lost, but signing in still shows information about the termination and the available options. YouTube Partner Program participants stop being entitled to earn revenue once the channel is terminated, and YouTube may withhold unpaid earnings and refund advertisers or viewers where appropriate. Content uploaded to a terminated channel becomes inaccessible and can no longer be downloaded from YouTube, although the creator can still download their Google data. Termination reasons include repeated Community Guidelines or Terms of Service violations across content types, a single case of severe abuse, or a channel dedicated to a policy violation.',
        guidanceBullets: [
          'Sign in to YouTube Studio with the terminated account to read the exact termination reason before writing an appeal.',
          'Export your Google data early: channel content cannot be downloaded once the channel is terminated.',
          'Treat revenue as frozen, not merely delayed: terminated Partner Program channels lose the entitlement to earn.',
        ],
      },
      {
        heading: 'Filing a Channel Termination Appeal in YouTube Studio',
        content:
          'The official appeal flow runs on a computer in YouTube Studio: open the channel appeal page, click Begin Review below the termination information (a re-authentication or verification step may be required), review the reason for termination, click Next, select Start Appeal, click Next, provide a contact email address and explain the reason for the appeal, then click Submit. If that flow cannot be used, the suspended-account contact form is the documented fallback. Creators have up to one year from the date the channel was terminated to appeal, can submit only two appeals within that one-year period, and there is a limit on how many times a single termination can be appealed. The appeal outcome arrives by email; an accepted appeal returns the creator to the Studio dashboard, while a rejected appeal signs them out once the decision is accepted. Automated replies may be sent when an appeal duplicates one already reviewed or exceeds the appeal limit.',
        guidanceBullets: [
          'Use the Studio appeal flow first and keep the fallback form for cases where that flow is unavailable.',
          'Write a factual appeal: identify the specific videos or claims at issue and explain why each was wrongly actioned.',
          'Do not spend both appeals at once — the one-year window allows only two, and duplicate submissions can trigger automated replies.',
        ],
      },
      {
        heading: 'Checking Appeal Status and Review Timing',
        content:
          'After submitting, the appeal confirmation in YouTube Studio shows the anticipated review time for that appeal. YouTube notifies the creator of the outcome by email. No fixed turnaround is promised beyond the indication shown in the product, and the decision is made by YouTube review rather than by the claimant. Because the appeal system is discretionary, the practical preparation is documentary: keep the strike emails, the removal request references, licences and permissions, and a dated list of the disputed uploads ready to attach to any follow-up.',
        guidanceBullets: [
          'Check the anticipated review time in YouTube Studio rather than relying on an assumed deadline.',
          'Watch the account email for the outcome, including the spam folder, and keep the appeal reference.',
          'Prepare licences, permissions and dated upload records before appealing, not after a rejection.',
        ],
      },
      {
        heading: 'Circumvention and Linked-Channel Terminations',
        content:
          'A terminated creator is prohibited from using, possessing or creating any other YouTube channel, and from letting another terminated creator use their channel to bypass termination. The prohibition covers existing channels, new channels that are created or acquired, and channels in which the terminated creator is repeatedly or prominently featured. Where a channel was terminated because it was linked to another terminated channel, the owner may appeal directly in YouTube Studio if they believe the termination was wrong, or use the suspended-account form. Copyright-based terminations are handled through the counter-notification and retraction routes described in the copyright-strike document.',
        guidanceBullets: [
          'Do not open a replacement channel while terminated: circumvention can extend the enforcement to the new channel and to channels featuring you.',
          'If the termination came from a link to another terminated channel, appeal in YouTube Studio and explain the ownership or control relationship.',
          'For copyright-strike terminations, use the counter-notification and retraction routes instead of a general termination appeal alone.',
        ],
      },
      {
        heading: 'No Guaranteed Reinstatement: What the Policy Does Not Promise',
        content:
          'YouTube publishes a process, not a recovery guarantee. Nothing in the official documentation promises that an appeal or counter notification will restore a channel, states a success rate, or fixes a deadline for the final decision. Reinstatement after a counter notification is expressed as "may be reinstated" and depends on the claimant failing to show legal action within 10 US business days, with re-removal possible if evidence of legal action arrives later. A termination appeal depends on YouTube’s review of the stated reason. Advice that promises recovery within a set number of days, a guaranteed reinstatement, or a paid service that restores terminated channels is not supported by YouTube policy.',
        guidanceBullets: [
          'Do not rely on a promised reinstatement date: the only published timing is the claimant’s 10 US business day window and the review estimate shown in Studio.',
          'Be sceptical of paid "channel recovery" services that guarantee restoration; the official routes are free and run through YouTube Studio.',
          'If the channel is not restored, preserve evidence and Google data exports for any separate legal claim against the claimant.',
        ],
      },
    ],
  },
];
