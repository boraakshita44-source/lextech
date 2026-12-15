/**
 * Multilingual detection, cross-lingual IP & Tech concept expansion,
 * and localized response scaffolding for 8 supported languages.
 */

export const SUPPORTED_LANGUAGES = [
  { code: 'auto', name: 'Auto-Detect', nativeName: 'Auto-Detect', flag: '🌐' },
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇧🇷' },
];

/**
 * Cross-lingual concept lexicon mapping terms in EN, ES, FR, DE, HI, JA, ZH, PT
 * to canonical domain concepts for cross-lingual RAG retrieval.
 */
export const CROSS_LINGUAL_CONCEPTS = [
  {
    canonical: 'software patent patentability technical effect alice section 3k',
    terms: [
      'software patent', 'patentability', 'patentable', 'patent', 'alice', 'section 101', 'section 3(k)', '3k', 'epo', 'technical effect',
      'patente de software', 'patentabilidad', 'patente', 'efecto técnico', 'invención implementada por computadora',
      'brevet logiciel', 'brevetabilité', 'brevet', 'effet technique', 'programme d ordinateur',
      'softwarepatent', 'patentierbarkeit', 'patent', 'technischer effekt', 'computerimplementierte erfindung',
      'सॉफ्टवेयर पेटेंट', 'पेटेंट', 'तकनीकी प्रभाव', 'धारा 3(k)', 'अधिकार',
      'ソフトウェア特許', '特許', '特許性', '技術的効果', 'プログラム特許',
      '软件专利', '专利', '可专利性', '技术效果', '计算机程序专利',
      'patente de software', 'patenteabilidade', 'patente', 'efeito técnico',
    ],
  },
  {
    canonical: 'open source license gpl agpl mit apache copyleft permissive sbom compliance',
    terms: [
      'open source', 'oss', 'gpl', 'agpl', 'lgpl', 'mit', 'apache', 'bsd', 'mpl', 'copyleft', 'permissive', 'sbom', 'saas loophole',
      'código abierto', 'licencia', 'copyleft', 'permisiva', 'licencias open source',
      'open source', 'logiciel libre', 'licence', 'copyleft', 'permissive',
      'open source', 'quelloffen', 'lizenz', 'copyleft', 'freizügige lizenz',
      'ओपन सोर्स', 'लाइसेंस', 'कॉपीलेफ्ट', 'मुक्त स्रोत',
      'オープンソース', 'ライセンス', 'コピーレフト', 'パーミッシブ', '利用許諾',
      '开源', '开源许可证', '许可证', '传染性', '宽松许可证',
      'código aberto', 'licença', 'copyleft', 'permissiva',
    ],
  },
  {
    canonical: 'copyright api fair use google oracle ai generated code authorship clean room',
    terms: [
      'copyright', 'api', 'fair use', 'google oracle', 'ai generated', 'llm', 'copilot', 'authorship', 'clean room', 'dmca',
      'derechos de autor', 'uso justo', 'código generado por ia', 'autoría humana', 'propiedad intelectual de ia',
      'droit d auteur', 'usage loyal', 'code généré par ia', 'paternité', 'ia générative',
      'urheberrecht', 'ki generierter code', 'urheberschaft', 'schnittstelle',
      'कॉपीराइट', 'एआई कोड', 'उचित उपयोग', 'मानव स्वामित्व',
      '著作権', 'フェアユース', 'ai生成コード', '生成ai', '著作者',
      '版权', '著作权', '合理使用', 'ai生成代码', '人类作者身份',
      'direitos autorais', 'uso justo', 'código gerado por ia', 'autoria',
    ],
  },
  {
    canonical: 'trade secret nda confidential proprietary algorithm weights dtsa protection',
    terms: [
      'trade secret', 'nda', 'confidentiality', 'proprietary', 'algorithm', 'model weights', 'dtsa', 'reverse engineering',
      'secreto comercial', 'confidencialidad', 'acuerdo de confidencialidad', 'algoritmo', 'secretos empresariales',
      'secret d affaires', 'secret commercial', 'confidentialité', 'algorithme',
      'geschäftsgeheimnis', 'geheimhaltungsvereinbarung', 'vertraulichkeit', 'algorithmus',
      'व्यापार रहस्य', 'गोपनीयता', 'एनडीए', 'एल्गोरिदम',
      '営業秘密', '秘密保持契約', '機密情報', 'アルゴリズム', 'ノウハウ',
      '商业秘密', '保密协议', '专有算法', '模型权重', '机密',
      'segredo comercial', 'sigilo', 'acordo de confidencialidade', 'algoritmo',
    ],
  },
  {
    canonical: 'trademark brand saas domain name nice classification class 9 class 42 udrp',
    terms: [
      'trademark', 'brand', 'domain', 'udrp', 'nice class', 'class 9', 'class 42', 'madrid protocol', 'app name',
      'marca registrada', 'marca', 'nombre de dominio', 'clase 42', 'clase 9',
      'marque', 'nom de domaine', 'marque déposée', 'classe 42',
      'marke', 'markenrecht', 'domainname', 'klasse 42',
      'ट्रेडमार्क', 'ब्रांड', 'डोमेन नाम',
      '商標', 'ブランド', 'ドメイン名', '第42類', '第9類',
      '商标', '品牌', '域名', '第42类', '第9类',
      'marca registrada', 'marca', 'domínio', 'classe 42',
    ],
  },
  {
    canonical: 'contractor assignment piia work made for hire saas agreement indemnity due diligence',
    terms: [
      'contractor', 'freelancer', 'freelance developer', 'assignment', 'piia', 'work for hire', 'work made for hire', 'owns source code', 'source code ownership', 'ownership agreement', 'ip ownership', 'indemnification', 'saas contract', 'due diligence', 'startup ip',
      'contratista', 'cesión de derechos', 'contrato saas', 'diligencia debida', 'propiedad de código',
      'prestataire', 'cession de droits', 'contrat saas', 'audit pi',
      'auftragnehmer', 'rechteübertragung', 'saas vertrag', 'ip due diligence',
      'ठेकेदार', 'असाइनमेंट', 'स्टार्टअप आईपी', 'अनुबंध',
      '業務委託', '権利譲渡', '職務発明', 'saas契約', 'デューデリジェンス',
      '外包', '知识产权归属', '职务作品', 'saas合同', '尽职调查',
      'contratado', 'cessão de direitos', 'contrato saas', 'due diligence',
    ],
  },
  {
    canonical: 'patent revocation invalidation post-grant opposition granted patent challenge evidence',
    terms: [
      'revocation', 'revoke', 'revoking', 'invalidation', 'invalidate', 'post-grant', 'post grant',
      'granted patent', 'challenge patent', 'patent dispute',
    ],
  },
  {
    canonical: 'prior art freedom to operate fto provisional pct patent search',
    terms: [
      'prior art', 'freedom to operate', 'fto', 'provisional', 'pct', 'patent search', 'wipo', 'filing strategy',
      'estado de la técnica', 'libertad de operación', 'solicitud provisional', 'búsqueda de patentes',
      'état de la technique', 'liberté d exploitation', 'demande provisoire', 'recherche d antériorité',
      'stand der technik', 'freedom to operate', 'provisorische anmeldung', 'patentrecherche',
      'पूर्व कला', 'पेटेंट खोज', 'पीसीटी',
      '先行技術', 'クリアランス調査', '仮出願', '特許調査',
      '现有技术', '自由实施', '临时申请', '专利检索',
      'estado da técnica', 'liberdade de operação', 'busca de patentes',
    ],
  },
  {
    // Platform enforcement: a terminated channel or a copyright strike is a
    // platform procedure (strikes, removal requests, counter notifications,
    // appeals), not a general copyright-law question. Phrase-level terms keep
    // "terminated" in an employment question from matching this concept.
    canonical:
      'youtube copyright strike copyright removal request counter notification retraction channel termination appeal reinstatement',
    terms: [
      'youtube', 'youtube channel', 'copyright strike', 'copyright strikes', 'three copyright strikes',
      'copyright removal request', 'counter notification', 'counter-notification', 'retraction',
      'channel termination', 'channel terminated', 'terminated channel', 'strike appeal', 'reinstatement',
      'canal de youtube', 'canal terminado', 'cancelación del canal', 'advertencia por derechos de autor',
      'contranotificación', 'restablecer el canal',
      'chaîne youtube', 'chaîne résiliée', 'avertissement pour atteinte au droit d’auteur',
      'contre-notification', 'rétablir la chaîne',
      'youtube-kanal', 'kanal gesperrt', 'urheberrechtsverwarnung', 'gegendarstellung',
      'wiederherstellung des kanals',
      'यूट्यूब चैनल', 'कॉपीराइट स्ट्राइक', 'चैनल समाप्त', 'काउंटर नोटिफिकेशन', 'चैनल बहाल',
      'youtubeチャンネル', '著作権ストライク', '異議申立て', '削除されたチャンネル', 'カウンターノーティフィケーション',
      'youtube频道', '版权警示', '版权警告', '频道被终止', '反向通知', '恢复频道',
      'canal do youtube', 'canal encerrado', 'advertência de direitos autorais', 'contranotificação',
      'restabelecer o canal',
    ],
  },
  {
    canonical: 'dataset database sui generis gdpr training data scraping eu data act',
    terms: [
      'dataset', 'database', 'training data', 'scraping', 'sui generis', 'text and data mining', 'tdm', 'eu ai act',
      'base de datos', 'datos de entrenamiento', 'minería de texto y datos', 'scraping',
      'base de données', 'données d entraînement', 'fouille de textes',
      'datenbank', 'trainingsdaten', 'text und data mining',
      'डेटासेट', 'डेटाबेस', 'प्रशिक्षण डेटा',
      'データベース', '学習データ', 'テキストデータマイニング',
      '数据库', '训练数据', '文本与数据挖掘', '爬虫',
      'banco de dados', 'dados de treinamento', 'mineração de dados',
    ],
  },
  {
    canonical: 'independent invention first to file priority conflicting applications novelty priority date same technology',
    terms: [
      'independent invention', 'independently develop', 'same technology', 'first to file', 'first inventor to file',
      'priority', 'priority date', 'conflicting applications', 'novelty', 'who gets the patent', 'right of priority',
      'paris convention', 'article 4', 'section 11', 'section 13', '35 usc 102', 'article 60', 'article 54',
      'invención independiente', 'primero en presentar', 'prioridad', 'solicitudes en conflicto',
      'invention indépendante', 'premier déposant', 'priorité',
      'unabhängige erfindung', 'first to file', 'priorität',
      'स्वतंत्र आविष्कार', 'पहला फाइलर', 'प्राथमिकता',
      '独立発明', '先願主義', '優先権',
      '独立发明', '先申请原则', '优先权',
      'invenção independente', 'primeiro a depositar', 'prioridade',
    ],
  },
];

const STOPWORDS_BY_LANG = {
  en: ['the', 'is', 'are', 'can', 'we', 'our', 'what', 'how', 'should', 'does', 'under', 'with', 'for', 'about', 'and', 'this', 'that'],
  es: ['qué', 'cómo', 'cuál', 'para', 'sobre', 'entre', 'puedo', 'tengo', 'código', 'patente', 'licencia', 'derechos', 'secreto', 'marca', 'usar', 'necesitamos'],
  fr: ['quel', 'quelle', 'comment', 'pour', 'dans', 'avec', 'logiciel', 'brevet', 'licence', 'droit', 'auteur', 'secret', 'marque', 'utiliser', 'sont'],
  de: ['wie', 'was', 'welche', 'für', 'über', 'kann', 'ich', 'wir', 'und', 'ein', 'eine', 'lizenz', 'urheberrecht', 'geheimnis', 'marke', 'beim', 'ist'],
  pt: ['qual', 'como', 'para', 'sobre', 'posso', 'código', 'patente', 'licença', 'direitos', 'segredo', 'marca', 'entre', 'precisamos'],
};

/**
 * Detects language from script ranges (Devanagari, Japanese Kana/Kanji, Hanzi)
 * and Latin-script keyword heuristics.
 */
export function detectLanguage(text) {
  if (!text || typeof text !== 'string') return 'en';
  const trimmed = text.trim();

  // Devanagari (Hindi)
  if (/[\u0900-\u097F]/.test(trimmed)) return 'hi';
  // Hiragana / Katakana (Japanese)
  if (/[\u3040-\u309F\u30A0-\u30FF]/.test(trimmed)) return 'ja';
  // CJK Unified Ideographs without Kana -> Chinese
  if (/[\u4E00-\u9FFF]/.test(trimmed)) return 'zh';

  const lower = trimmed.toLowerCase();
  // Distinct characters first
  if (/[¿¡ñ]/.test(lower)) return 'es';
  if (/[äöüß]/.test(lower)) return 'de';
  if (/[ãõç]/.test(lower)) return 'pt';
  if (/[àâæçéèêëîïôœùûüÿ]/i.test(lower)) {
    // Disambiguate French vs Spanish/Portuguese accented vowels
    const frScore = countHits(lower, STOPWORDS_BY_LANG.fr);
    const esScore = countHits(lower, STOPWORDS_BY_LANG.es);
    const ptScore = countHits(lower, STOPWORDS_BY_LANG.pt);
    if (frScore >= esScore && frScore >= ptScore && frScore > 0) return 'fr';
    if (ptScore > esScore && ptScore > 0) return 'pt';
    if (esScore > 0) return 'es';
  }

  const scores = {
    en: countHits(lower, STOPWORDS_BY_LANG.en),
    es: countHits(lower, STOPWORDS_BY_LANG.es),
    fr: countHits(lower, STOPWORDS_BY_LANG.fr),
    de: countHits(lower, STOPWORDS_BY_LANG.de),
    pt: countHits(lower, STOPWORDS_BY_LANG.pt),
  };

  let bestLang = 'en';
  let bestScore = 0;
  for (const [lang, score] of Object.entries(scores)) {
    if (score > bestScore) {
      bestScore = score;
      bestLang = lang;
    }
  }
  return bestScore >= 1 ? bestLang : 'en';
}

function countHits(lowerText, words) {
  let count = 0;
  for (const w of words) {
    const regex = new RegExp(`(^|\\s|[.,?!¿¡'"])${escapeRegExp(w)}($|\\s|[.,?!'"])`, 'i');
    if (regex.test(lowerText)) count += 1;
  }
  return count;
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Expands a multilingual query with canonical English + domain tokens so
 * cross-lingual retrieval accurately matches both localized and English KB chunks.
 */
/**
 * Jurisdiction lexicon: the place a question is about, written the way users
 * actually write it in the eight supported languages. Retrieval uses it to boost
 * documents for the named jurisdiction, so "चीन में सॉफ्टवेयर पेटेंट" reaches the
 * China document and not only the EU/India one.
 */
export const JURISDICTION_LEXICON = [
  { region: 'china', terms: ['china', 'chinese', 'cnipa', '中国', '中國', 'चीन', 'chine', 'porcelana', 'kitajska'] },
  { region: 'japan', terms: ['japan', 'japanese', 'jpo', '日本', 'जापान', 'japon', 'japón', 'japão'] },
  { region: 'korea', terms: ['korea', 'korean', 'kipo', '한국', '韓国', 'कोरिया', 'corée', 'corea', 'coreia'] },
  { region: 'india', terms: ['india', 'indian', 'भारत', 'इंडिया', '印度', 'インド', 'inde', 'índia'] },
  { region: 'us', terms: ['united states', 'usa', 'u.s.', 'america', 'अमेरिका', '美国', 'アメリカ', 'estados unidos', 'états-unis', 'vereinigte staaten'] },
  { region: 'eu', terms: ['european union', 'europe', 'european', 'eu', 'europa', 'यूरोप', '欧洲', 'ヨーロッパ', 'europeia'] },
  { region: 'uk', terms: ['united kingdom', 'uk', 'britain', 'british', 'england', 'ब्रिटेन', '英国', 'イギリス', 'royaume-uni', 'vereinigtes königreich', 'reino unido'] },
  { region: 'canada', terms: ['canada', 'canadian', 'कनाडा', '加拿大', 'カナダ', 'canadá'] },
  { region: 'australia', terms: ['australia', 'australian', 'ऑस्ट्रेलिया', '澳大利亚', 'オーストラリア', 'austrália'] },
  { region: 'brazil', terms: ['brazil', 'brazilian', 'brasil', 'ब्राज़ील', '巴西', 'ブラジル'] },
  { region: 'mexico', terms: ['mexico', 'mexican', 'méxico', 'मेक्सिको', '墨西哥', 'メキシコ'] },
  { region: 'singapore', terms: ['singapore', 'सिंगापुर', '新加坡', 'シンガポール', 'singapura'] },
  { region: 'malaysia', terms: ['malaysia', 'मलेशिया', '马来西亚', 'マレーシア', 'malásia'] },
  { region: 'indonesia', terms: ['indonesia', 'इंडोनेशिया', '印度尼西亚', 'インドネシア'] },
  { region: 'thailand', terms: ['thailand', 'थाईलैंड', '泰国', 'タイ', 'tailândia'] },
  { region: 'vietnam', terms: ['vietnam', 'viet nam', 'वियतनाम', '越南', 'ベトナム', 'vietnã'] },
  { region: 'uae', terms: ['uae', 'emirates', 'dubai', 'संयुक्त अरब अमीरात', '阿联酋', 'uae'] },
  { region: 'saudi', terms: ['saudi', 'saudi arabia', 'सऊदी', '沙特', 'サウジ'] },
  { region: 'africa', terms: ['africa', 'african', 'अफ्रीका', '非洲', 'アフリカ', 'áfrica', 'aripo', 'oapi'] },
  { region: 'germany', terms: ['germany', 'german', 'deutschland', 'जर्मनी', '德国', 'ドイツ', 'alemania', 'allemagne', 'alemanha'] },
  { region: 'france', terms: ['france', 'french', 'फ्रांस', '法国', 'フランス', 'francia', 'frança'] },
  { region: 'spain', terms: ['spain', 'spanish', 'españa', 'स्पेन', '西班牙', 'スペイン', 'espanha'] },
  { region: 'israel', terms: ['israel', 'इज़राइल', '以色列', 'イスラエル'] },
  { region: 'switzerland', terms: ['switzerland', 'swiss', 'स्विट्ज़रलैंड', '瑞士', 'スイス', 'suíça'] },
];

/**
 * Whole-word term match. Plain `includes` made short terms match inside longer
 * words ("capital" contains "api"), which created phantom concept matches.
 */
export function containsTerm(haystack, term) {
  const text = String(haystack || '').toLowerCase();
  const needle = String(term || '').toLowerCase().trim();
  if (!needle) return false;
  if (!/^[a-z0-9 .()\-]+$/.test(needle)) return text.includes(needle);
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const bounded = new RegExp(`(^|[^\\p{L}\\p{N}])${escaped}($|[^\\p{L}\\p{N}])`, 'u');
  if (bounded.test(text)) return true;
  // Longer terms also match as a word prefix, so "agpl" finds "AGPLv3" and
  // "patent" finds "patents". Short terms stay strict: "api" must not match
  // inside "capital".
  if (needle.length >= 4) return text.includes(needle);
  return false;
}

export function detectJurisdictionTokens(query) {
  const raw = String(query || '');
  const found = [];
  // Jurisdiction names must match as whole words only. Using the looser
  // prefix fallback from containsTerm caused short region names such as "inde"
  // (French for India) to match inside ordinary words like "independently",
  // falsely pinning a global question to one country.
  const strictContainsTerm = (haystack, term) => {
    const text = String(haystack || '').toLowerCase();
    const needle = String(term || '').toLowerCase().trim();
    if (!needle) return false;
    if (!/^[a-z0-9 .()\-]+$/.test(needle)) return text.includes(needle);
    const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const bounded = new RegExp(`(^|[^\\p{L}\\p{N}])${escaped}($|[^\\p{L}\\p{N}])`, 'u');
    return bounded.test(text);
  };
  for (const entry of JURISDICTION_LEXICON) {
    if (entry.terms.some((term) => strictContainsTerm(raw, term))) found.push(entry.region);
  }
  // "in the US" is the most common way to name the United States, but a bare
  // lowercase "us" is the pronoun, so the abbreviation is matched only in its
  // uppercase or dotted form.
  if (!found.includes('us') && (/\bUS\b/.test(raw) || /\bU\.S\./.test(raw))) {
    found.push('us');
  }
  return found;
}

export function expandMultilingualQuery(query) {
  const lower = query.toLowerCase();
  const matchedConcepts = [];
  const expansionTokens = [];

  for (const concept of CROSS_LINGUAL_CONCEPTS) {
    const matchedTerms = concept.terms.filter((term) => containsTerm(query, term));
    if (matchedTerms.length > 0) {
      matchedConcepts.push({
        canonical: concept.canonical,
        matchedTerms,
      });
      expansionTokens.push(concept.canonical);
    }
  }

  return {
    originalQuery: query,
    expandedQuery: `${query} ${expansionTokens.join(' ')}`.trim(),
    matchedConcepts,
    regionTokens: detectJurisdictionTokens(query),
  };
}

export const RESPONSE_TEMPLATES = {
  en: {
    summaryHeader: 'Grounded IP & Tech Guidance',
    keyFindingsHeader: 'Retrieved Guidance & Legal-Technical Analysis',
    checklistHeader: 'Recommended Engineering & IP Action Steps',
    sourcesHeader: 'Grounded Knowledge Sources',
    noMatch: 'No high-confidence match was found in the current knowledge base for this exact query. Try broadening the jurisdiction filter or uploading custom documents in the Knowledge Base tab.',
    disclaimer: 'Informational guidance based on retrieved IP & software-tech references — not formal legal counsel. Consult a qualified IP attorney for filing or litigation decisions.',
    jurisdictionLabel: 'Jurisdiction Scope',
  },
  es: {
    summaryHeader: 'Orientación Fundamentada en PI y Tecnología',
    keyFindingsHeader: 'Análisis Técnico-Jurídico Recuperado',
    checklistHeader: 'Pasos Recomendados de Ingeniería y Propiedad Intelectual',
    sourcesHeader: 'Fuentes de Conocimiento Recuperadas',
    noMatch: 'No se encontraron coincidencias de alta confianza en la base de conocimiento actual. Pruebe ampliar el filtro de jurisdicción o subir documentos propios.',
    disclaimer: 'Orientación informativa basada en referencias de PI y tecnología recuperadas (RAG) — no constituye asesoría legal formal.',
    jurisdictionLabel: 'Alcance Jurisdiccional',
  },
  fr: {
    summaryHeader: 'Conseils Fondés en Propriété Intellectuelle & Tech',
    keyFindingsHeader: 'Analyse Juridico-Technique Extraite',
    checklistHeader: 'Actions Recommandées (Ingénierie & PI)',
    sourcesHeader: 'Sources de Connaissances Exploitées',
    noMatch: 'Aucune correspondance à haute confiance trouvée dans la base actuelle. Essayez d’élargir la juridiction ou d’importer des documents.',
    disclaimer: 'Information documentaire issue de la recherche RAG — ne remplace pas un conseil juridique formel auprès d’un avocat ou conseil en PI.',
    jurisdictionLabel: 'Juridiction',
  },
  de: {
    summaryHeader: 'Fundierte IP- & Tech-Orientierung',
    keyFindingsHeader: 'Abgerufene Rechtlich-Technische Analyse',
    checklistHeader: 'Empfohlene Engineering- & IP-Schritte',
    sourcesHeader: 'Verwendete Wissensquellen',
    noMatch: 'Keine hochrelevanten Treffer in der aktuellen Wissensbasis gefunden. Erweitern Sie den Jurisdiktionsfilter oder laden Sie eigene Dokumente hoch.',
    disclaimer: 'Informative RAG-gestützte Orientierung zu IP & Software — ersetzt keine individuelle Rechtsberatung durch einen Patent- oder Fachanwalt.',
    jurisdictionLabel: 'Rechtsraum',
  },
  hi: {
    summaryHeader: 'सॉफ्टवेयर और तकनीकी बौद्धिक संपदा (IP) मार्गदर्शन',
    keyFindingsHeader: 'पुनर्प्राप्त कानूनी-तकनीकी विश्लेषण',
    checklistHeader: 'अनुशंसित इंजीनियरिंग और IP कदम',
    sourcesHeader: 'आधारभूत ज्ञान स्रोत',
    noMatch: 'वर्तमान ज्ञानकोश में इस प्रश्न के लिए उच्च-विश्वास वाला मिलान नहीं मिला। कृपया क्षेत्राधिकार फ़िल्टर बदलें या अपने दस्तावेज़ अपलोड करें।',
    disclaimer: 'यह RAG ज्ञानकोश पर आधारित सूचनात्मक मार्गदर्शन है — औपचारिक कानूनी सलाह नहीं। पंजीकरण या विवाद के लिए योग्य IP वकील से परामर्श लें।',
    jurisdictionLabel: 'क्षेत्राधिकार',
  },
  ja: {
    summaryHeader: 'ソフトウェア・技術分野の知的財産（IP）ガイダンス',
    keyFindingsHeader: '検索された法的・技術的分析',
    checklistHeader: '推奨されるエンジニアリング・知財アクション',
    sourcesHeader: '根拠となるナレッジソース',
    noMatch: '現在のナレッジベースで高い一致度を持つ情報が見つかりませんでした。管轄フィルタを広げるか、独自ドキュメントを追加してください。',
    disclaimer: 'RAG検索に基づく情報提供であり、正式な法的助言ではありません。出願や紛争対応は弁理士・弁護士へご相談ください。',
    jurisdictionLabel: '対象管轄',
  },
  zh: {
    summaryHeader: '软件与科技领域知识产权（IP）检索增强指南',
    keyFindingsHeader: '检索到的法律与技术分析',
    checklistHeader: '建议的工程与知识产权合规步骤',
    sourcesHeader: '参考知识库来源',
    noMatch: '当前知识库中未找到高置信度匹配结果。请尝试放宽司法管辖区筛选或上传自定义文档。',
    disclaimer: '以上内容基于检索增强生成（RAG）知识库提供信息参考，不构成正式法律意见。具体专利或诉讼事宜请咨询专业知识产权律师。',
    jurisdictionLabel: '适用法域',
  },
  pt: {
    summaryHeader: 'Orientação Fundamentada em PI e Tecnologia',
    keyFindingsHeader: 'Análise Técnico-Jurídica Recuperada',
    checklistHeader: 'Próximos Passos de Engenharia e PI',
    sourcesHeader: 'Fontes de Conhecimento Utilizadas',
    noMatch: 'Nenhuma correspondência de alta confiança encontrada na base atual. Amplie o filtro de jurisdição ou adicione documentos personalizados.',
    disclaimer: 'Orientação informativa baseada em recuperação RAG de PI e software — não constitui aconselhamento jurídico formal.',
    jurisdictionLabel: 'Jurisdição',
  },
};
