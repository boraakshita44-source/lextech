/**
 * Provenance registry for the curated knowledge base.
 *
 * Every built-in document must resolve to at least one primary source here.
 * The RAG engine refuses to cite a chunk whose document has no source record,
 * and tests assert that each document resolves to an https URL. That is what
 * keeps grounded answers traceable instead of "trust me" prose.
 *
 * Sources are deliberately specific: each entry points at the page, section,
 * statute or filing guide that actually backs the document, not at an office
 * homepage. A shared homepage link across many answers is indistinguishable
 * from a placeholder, so generic roots are only used where no stable deep link
 * exists, and never twice for unrelated documents.
 */

const USPTO_MPEP_2106 = {
  label: 'USPTO MPEP § 2106 – Patent Subject Matter Eligibility',
  url: 'https://www.uspto.gov/web/offices/pac/mpep/s2106.html',
};
const ALICE = {
  label: 'Alice Corp. v. CLS Bank Int’l, 573 U.S. 208 (2014)',
  url: 'https://supreme.justia.com/cases/federal/us/573/208/',
};
const USPTO_AI_2024 = {
  label: 'USPTO 2024 Guidance Update on Patent Subject Matter Eligibility (AI)',
  url: 'https://www.federalregister.gov/documents/2024/02/13/2024-02637/2024-guidance-update-on-patent-subject-matter-eligibility',
};
const EPO_GUIDELINES = {
  label: 'EPO Guidelines for Examination, Part G-II, 3.6 – Programs for computers',
  url: 'https://www.epo.org/en/legal/guidelines-epc',
};
const EPO_CASE_LAW = {
  label: 'EPO Boards of Appeal – Case Law (Comvik, T 641/00)',
  url: 'https://www.epo.org/en/legal/case-law',
};
const INDIA_PATENTS_ACT = {
  label: 'The Patents Act, 1970 (as amended) – India Code',
  url: 'https://www.indiacode.nic.in/handle/123456789/1392',
};
const INDIA_PATENTS_RULES = {
  label: 'IP India – Patents Rules and examination resources',
  url: 'https://ipindia.gov.in/resource/patents-resources-rules',
};
const INDIA_CRI_GUIDELINES = {
  label: 'IP India – Guidelines for Examination of Computer Related Inventions (CRIs), 2017',
  url: 'https://ipindia.gov.in/frontend/pdf/patents/guidelines/Revised%20Guidelines%20for%20Examination%20of%20Computer-related%20Inventions%20%28CRIs%29%20-%202017.pdf',
};
const INDIA_CRI_RESOURCES = {
  label: 'IP India – CRI guidelines and illustrative examples (including 2025 update)',
  url: 'https://ipindia.gov.in/resource/patents-resources-guidelines',
};
const WIPO_PCT = {
  label: 'WIPO Patent Cooperation Treaty (PCT)',
  url: 'https://www.wipo.int/pct/en/',
};
const OSI_LICENSES = {
  label: 'Open Source Initiative – Approved Licenses',
  url: 'https://opensource.org/licenses',
};
const GNU_AGPL = {
  label: 'GNU Affero General Public License v3.0',
  url: 'https://www.gnu.org/licenses/agpl-3.0.html',
};
const APACHE_2 = {
  label: 'Apache License, Version 2.0',
  url: 'https://www.apache.org/licenses/LICENSE-2.0',
};
const SPDX = { label: 'SPDX – Software Package Data Exchange', url: 'https://spdx.dev/' };
const CYCLONEDX = { label: 'CycloneDX SBOM Standard', url: 'https://cyclonedx.org/' };
const OPENCHAIN = {
  label: 'OpenChain ISO/IEC 5230 – Open Source License Compliance',
  url: 'https://www.openchainproject.org/',
};
const GPL_ENFORCEMENT = {
  label: 'Software Freedom Conservancy – Copyleft Compliance',
  url: 'https://sfconservancy.org/copyleft-compliance/',
};
const GOOGLE_ORACLE = {
  label: 'Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021)',
  url: 'https://supreme.justia.com/cases/federal/us/593/18-956/',
};
const USCO_AI = {
  label: 'U.S. Copyright Office – Copyright and Artificial Intelligence',
  url: 'https://www.copyright.gov/ai/',
};
const USCO_AI_REGISTRATION = {
  label: 'U.S. Copyright Office – Registration guidance for works containing AI-generated material',
  url: 'https://www.federalregister.gov/documents/2023/03/16/2023-05321/copyright-registration-guidance-works-containing-material-generated-by-artificial-intelligence',
};
const USCO_REGISTRATION = {
  label: 'U.S. Copyright Office – Registration of Copyright (Circular 1)',
  url: 'https://www.copyright.gov/circs/circ01.pdf',
};
const USCO_CIRC61 = {
  label: 'U.S. Copyright Office – Circular 61, Copyright Registration of Computer Programs',
  url: 'https://www.copyright.gov/circs/circ61.pdf',
};
const USCO_DURATION = {
  label: 'U.S. Copyright Office – Duration of copyright',
  url: 'https://www.copyright.gov/help/faq/faq-duration.html',
};
const US_512 = {
  label: '17 U.S.C. § 512 – Limitations on liability relating to material online',
  url: 'https://www.law.cornell.edu/uscode/text/17/512',
};
const US_411 = {
  label: '17 U.S.C. § 411 – Registration as prerequisite to infringement suit',
  url: 'https://www.law.cornell.edu/uscode/text/17/411',
};
const DTSA = {
  label: '18 U.S.C. § 1836 – Defend Trade Secrets Act',
  url: 'https://www.law.cornell.edu/uscode/text/18/1836',
};
const EU_TRADE_SECRETS = {
  label: 'Directive (EU) 2016/943 – Trade Secrets',
  url: 'https://eur-lex.europa.eu/eli/dir/2016/943/oj',
};
const NICE = { label: 'WIPO Nice Classification', url: 'https://www.wipo.int/classifications/nice/en/' };
const MADRID = { label: 'WIPO Madrid System', url: 'https://www.wipo.int/madrid/en/' };
const UDRP = {
  label: 'ICANN Uniform Domain-Name Dispute-Resolution Policy',
  url: 'https://www.icann.org/resources/pages/udrp-2012-02-25-en',
};
const USPTO_TM = {
  label: 'USPTO – Trademark registration process',
  url: 'https://www.uspto.gov/trademarks/basics',
};
const USPTO_TTAB = {
  label: 'USPTO Trademark Trial and Appeal Board (TTAB)',
  url: 'https://www.uspto.gov/trademarks/ttab',
};
const USPTO_MADRID = {
  label: 'USPTO – Madrid Protocol filing',
  url: 'https://www.uspto.gov/ip-policy/international-protection/madrid-protocol',
};
const EUIPO_OPPOSITION = {
  label: 'EUIPO – Trade mark opposition proceedings',
  url: 'https://www.euipo.europa.eu/en/trade-marks/after-applying/opposition',
};
const EUIPO_DESIGNS = {
  label: 'EUIPO – Registered Community designs',
  url: 'https://www.euipo.europa.eu/en/designs',
};
const INDIA_TM_ACT = {
  label: 'The Trade Marks Act, 1999 – IP India',
  url: 'https://ipindia.gov.in/tm-act-1999',
};
const INDIA_TM_RULES = {
  label: 'Trade Marks Rules, 2017 – IP India',
  url: 'https://ipindia.gov.in/tm-rules-2017',
};
const INDIA_TM_REG = { label: 'IP India – Trade Marks Registry', url: 'https://ipindia.gov.in/page-content/about-trade-marks-registry' };
const EU_DSM = {
  label: 'Directive (EU) 2019/790 – Digital Single Market (Art. 4 TDM)',
  url: 'https://eur-lex.europa.eu/eli/dir/2019/790/oj',
};
const EU_AI_ACT = {
  label: 'Regulation (EU) 2024/1689 – Artificial Intelligence Act',
  url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
};
const GDPR = {
  label: 'Regulation (EU) 2016/679 – General Data Protection Regulation',
  url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
};
const EU_SCC = {
  label: 'European Commission – Standard Contractual Clauses',
  url: 'https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en',
};
const INDIA_DPDP_ACT_PDF = {
  label: 'The Digital Personal Data Protection Act, 2023 – Gazette text (MeitY)',
  url: 'https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf',
};
const INDIA_DPDP_RULES = {
  label: 'Digital Personal Data Protection Rules, 2025 – G.S.R. 846(E)',
  url: 'https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf',
};
const INDIA_DPDP_CODE = {
  label: 'The Digital Personal Data Protection Act, 2023 – India Code',
  url: 'https://www.indiacode.nic.in/bitstream/123456789/22037/1/a2023-22.pdf',
};
const US_112 = {
  label: '35 U.S.C. § 112 – Specification and claims',
  url: 'https://www.law.cornell.edu/uscode/text/35/112',
};
const US_101 = {
  label: '35 U.S.C. § 101 – Inventions patentable',
  url: 'https://www.law.cornell.edu/uscode/text/35/101',
};
const UK_PATENTS_ACT = {
  label: 'UK Patents Act 1977, s.39 – Right to employees’ inventions',
  url: 'https://www.legislation.gov.uk/ukpga/1977/37/section/39',
};
const JPO_EMPLOYEE_INVENTIONS = {
  label: 'Japan Patent Act, Art. 35 – employee inventions (Japanese Law Translation)',
  url: 'https://www.japaneselawtranslation.go.jp/en/laws/view/3113',
};
const UPC = { label: 'Unified Patent Court', url: 'https://www.unified-patent-court.org/' };
const USITC = { label: 'U.S. International Trade Commission – Section 337', url: 'https://www.usitc.gov/intellectual_property.htm' };
const EPO_OPPOSITION = {
  label: 'EPO – Opposition and limitation',
  url: 'https://www.epo.org/en/legal',
};

// India-specific primary sources, kept in one place so every India answer can
// cite the exact statute or filing page rather than a ministry homepage.
const INDIA_COPYRIGHT_ACT = {
  label: 'The Copyright Act, 1957 (as amended) – India Code',
  url: 'https://www.indiacode.nic.in/bitstream/123456789/1367/1/A195714.pdf',
};
const INDIA_COPYRIGHT_OFFICE = {
  label: 'Copyright Office of India – registration of works',
  url: 'https://copyright.gov.in/',
};
const INDIA_DESIGNS_ACT = {
  label: 'The Designs Act, 2000 – India Code',
  url: 'https://www.indiacode.nic.in/bitstream/123456789/1917/1/A2000-16.pdf',
};
const INDIA_DESIGNS_RULES = {
  label: 'IP India – Designs Rules, 2001 and design examination resources',
  url: 'https://ipindia.gov.in/designs-resources-rules',
};
const INDIA_CONTRACT_ACT = {
  label: 'The Indian Contract Act, 1872 (s.27 restraint of trade) – India Code',
  url: 'https://www.indiacode.nic.in/handle/123456789/2187',
};
const INDIA_IT_ACT = {
  label: 'The Information Technology Act, 2000 – India Code',
  url: 'https://www.indiacode.nic.in/handle/123456789/1999',
};
const INDIA_IT_RULES = {
  label: 'IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 – MeitY text',
  url: 'https://www.meity.gov.in/static/uploads/2026/02/550681ab908f8afb135b0ad42816a1c9.pdf',
};
const INDIA_COMPETITION_ACT = {
  label: 'The Competition Act, 2002 (s.4 abuse of dominance) – India Code',
  url: 'https://www.indiacode.nic.in/bitstream/123456789/2010/7/A2003-12.pdf',
};
const INDIA_BNS = {
  label: 'The Bharatiya Nyaya Sanhita, 2023 – India Code',
  url: 'https://www.indiacode.nic.in/handle/123456789/20062',
};
const INDIA_OSS_POLICY = {
  label: 'MeitY – Policy on Adoption of Open Source Software for Government of India',
  url: 'https://www.meity.gov.in/static/uploads/2024/02/policy_on_adoption_of_oss.pdf',
};
const INDIA_FORM27_FAQ = {
  label: 'IP India – FAQs on Form 27 (26 August 2024)',
  url: 'https://ipindia.gov.in/storage/uploads/docs-operator/94d05658-d671-43d5-aa70-180390d8ed86.pdf',
};
const CERT_IN_DIRECTIONS = {
  label: 'CERT-In – Directions under s.70B(6) of the IT Act (28 April 2022)',
  url: 'https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf',
};
const STARTUP_INDIA_IPR = {
  label: 'Startup India – IPR facilitation and fee concessions',
  url: 'https://www.startupindia.gov.in/',
};
// Official YouTube Help pages. Platform policy, not statute: they describe
// YouTube's own strikes, takedowns, counter-notification and appeal process.
const YOUTUBE_COPYRIGHT_STRIKES = {
  label: 'YouTube Help – Understand copyright strikes',
  url: 'https://support.google.com/youtube/answer/2814000',
};
const YOUTUBE_COUNTER_NOTIFICATION = {
  label: 'YouTube Help – Submit a copyright counter notification',
  url: 'https://support.google.com/youtube/answer/2807684',
};
const YOUTUBE_RESPOND_COUNTER = {
  label: 'YouTube Help – Respond to a counter notification',
  url: 'https://support.google.com/youtube/answer/12497556',
};
const YOUTUBE_RETRACTION = {
  label: 'YouTube Help – Retract a copyright removal request',
  url: 'https://support.google.com/youtube/answer/2807691',
};
const YOUTUBE_TERMINATIONS = {
  label: 'YouTube Help – Channel or account terminations',
  url: 'https://support.google.com/youtube/answer/2802168',
};
const META_COPYRIGHT = {
  label: 'Meta Help Center – Copyright',
  url: 'https://www.facebook.com/help/400284870081969',
};
const INSTAGRAM_COPYRIGHT = {
  label: 'Instagram Help Center – Copyright',
  url: 'https://help.instagram.com/126382350847838',
};
const GITHUB_DMCA = {
  label: 'GitHub Docs – DMCA takedown policy',
  url: 'https://docs.github.com/en/site-policy/content-removal-policies/dmca-takedown-policy',
};
const GITHUB_COUNTER_NOTICE = {
  label: 'GitHub Docs – Submitting a DMCA counter notice',
  url: 'https://docs.github.com/en/site-policy/content-removal-policies/submitting-a-dmca-counter-notice',
};

export const DOC_SOURCES = {
  // --- Core documents ---
  'kb-sw-patent-us-alice': [ALICE, USPTO_MPEP_2106, US_101, USPTO_AI_2024],
  'kb-sw-patent-epo-india': [EPO_GUIDELINES, EPO_CASE_LAW, INDIA_PATENTS_ACT],
  'kb-oss-licensing-matrix': [OSI_LICENSES, GNU_AGPL, APACHE_2, SPDX, CYCLONEDX],
  'kb-copyright-apis-ai-code': [GOOGLE_ORACLE, USCO_AI_REGISTRATION, USCO_CIRC61],
  'kb-trade-secrets-software': [DTSA, EU_TRADE_SECRETS],
  'kb-trademarks-saas-brands': [NICE, MADRID, UDRP, USPTO_TM],
  'kb-tech-contracts-startup-ip': [USCO_CIRC61, OPENCHAIN],
  'kb-datasets-tdm-eu-ai-act': [EU_DSM, EU_AI_ACT, GDPR],
  'kb-prior-art-fto-strategy': [WIPO_PCT, USPTO_MPEP_2106],

  // --- Extended documents ---
  'kb-patent-pct-national-phase': [WIPO_PCT, EPO_GUIDELINES],
  'kb-patent-claims-drafting': [US_112, EPO_GUIDELINES],
  'kb-copyright-registration-us': [US_411, USCO_REGISTRATION, US_512],
  'kb-employee-invention-ownership': [UK_PATENTS_ACT, JPO_EMPLOYEE_INVENTIONS, INDIA_PATENTS_ACT],
  'kb-oss-audit-ma': [OPENCHAIN, SPDX, CYCLONEDX, OSI_LICENSES],
  'kb-license-compatibility': [OSI_LICENSES, GNU_AGPL, APACHE_2],
  'kb-dmca-takedown': [US_512, US_411],
  'kb-gdpr-ai-compliance': [GDPR, EU_SCC, EU_AI_ACT],
  'kb-india-dpdp-act': [INDIA_DPDP_ACT_PDF, INDIA_DPDP_RULES, INDIA_DPDP_CODE],
  'kb-eu-ai-act-risk-tiers': [EU_AI_ACT],
  'kb-trademark-us-prosecution': [USPTO_TM, USPTO_MADRID, NICE],
  'kb-trademark-eu-india': [EUIPO_OPPOSITION, INDIA_TM_ACT, MADRID],
  'kb-nda-negotiation': [DTSA, EU_TRADE_SECRETS],
  'kb-patent-enforcement': [USITC, UPC, EPO_OPPOSITION],
  'kb-saas-sla-escrow': [
    { label: 'ISO/IEC 27001 – Information security management systems', url: 'https://www.iso.org/standard/27001' },
    { label: 'NIST SP 800-53 Rev. 5 – Security and Privacy Controls', url: 'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final' },
    EU_SCC,
  ],
  'kb-oss-enforcement': [GPL_ENFORCEMENT, GNU_AGPL, OPENCHAIN],

  // --- Part 4: patents and designs by jurisdiction ---
  'kb-software-patent-china': [
    { label: 'CNIPA – Patent Law of the PRC and Examination Guidelines', url: 'https://english.cnipa.gov.cn/' },
    { label: 'WIPO Lex – China Patent Law (2020 amendment)', url: 'https://www.wipo.int/wipolex/en/members/profile/CN' },
  ],
  'kb-software-patent-japan': [
    { label: 'JPO – Examination Guidelines for Patent and Utility Model', url: 'https://www.jpo.go.jp/e/system/laws/rule/guideline/patent/tukujitu_kijun/index.html' },
    JPO_EMPLOYEE_INVENTIONS,
  ],
  'kb-software-patent-korea': [
    { label: 'KIPO – Examination guidelines for computer-related inventions', url: 'https://www.kipo.go.kr/en/' },
    { label: 'WIPO Lex – Republic of Korea IP legislation', url: 'https://www.wipo.int/wipolex/en/members/profile/KR' },
  ],
  'kb-software-patent-uk': [
    { label: 'UK Patents Act 1977, s.1(2) – excluded subject matter', url: 'https://www.legislation.gov.uk/ukpga/1977/37/section/1' },
    { label: 'UKIPO – Examination guide for computer-related inventions', url: 'https://www.gov.uk/government/organisations/intellectual-property-office' },
  ],
  'kb-software-patent-canada': [
    { label: 'Patent Act (R.S.C., 1985, c. P-4), s.27(8)', url: 'https://laws-lois.justice.gc.ca/eng/acts/P-4/' },
    { label: 'CIPO – Manual of Patent Office Practice', url: 'https://ised-isde.canada.ca/site/canadian-intellectual-property-office/en' },
  ],
  'kb-software-patent-australia': [
    { label: 'IP Australia – Patents Act 1990 and examination practice', url: 'https://www.ipaustralia.gov.au/patents' },
    { label: 'Commissioner of Patents v Aristocrat Technologies [2022] FCAFC 172 (AustLII)', url: 'https://www.austlii.edu.au/cgi-bin/viewdoc/au/cases/cth/FCAFC/2022/172.html' },
  ],
  'kb-software-protection-latam': [
    { label: 'Brazil – Industrial Property Law (Lei 9.279/96), art. 10', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9279.htm' },
    { label: 'Brazil – Software Law (Lei 9.609/98)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9609.htm' },
    { label: 'INPI Brazil – computer program registration', url: 'https://www.gov.br/inpi/' },
    { label: 'INDAUTOR Mexico – copyright registration', url: 'https://www.indautor.gob.mx/' },
  ],
  'kb-ip-gcc-middle-east': [
    { label: 'UAE Federal Decree-Law No. 11 of 2021 on IP', url: 'https://uaelegislation.gov.ae/en' },
    { label: 'Saudi Authority for Intellectual Property (SAIP)', url: 'https://www.saip.gov.sa/en/' },
    { label: 'GCC Patent Office', url: 'https://www.gccpo.org/' },
  ],
  'kb-ip-africa': [
    { label: 'ARIPO – Harare Protocol', url: 'https://www.aripo.org/' },
    { label: 'OAPI – Bangui Agreement', url: 'https://www.oapi.int/' },
    { label: 'South Africa – IP legislation (WIPO Lex)', url: 'https://www.wipo.int/wipolex/en/members/profile/ZA' },
    { label: 'Kenya Industrial Property Institute', url: 'https://kipi.go.ke/' },
  ],
  'kb-sep-frand': [
    { label: 'CJEU – Huawei Technologies v ZTE, C-170/13', url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62013CJ0170' },
    { label: 'European Commission – Standard Essential Patents', url: 'https://digital-strategy.ec.europa.eu/en/policies/standard-essential-patents' },
    { label: 'ETSI – IPR policy and FRAND declarations', url: 'https://www.etsi.org/intellectual-property-rights' },
  ],
  'kb-designs-utility-models-gui': [
    { label: 'WIPO Hague System for industrial designs', url: 'https://www.wipo.int/hague/en/' },
    EUIPO_DESIGNS,
    { label: 'USPTO – Design patents', url: 'https://www.uspto.gov/patents/basics/apply/design-patent' },
  ],
  'kb-ai-inventorship': [
    { label: 'EPO – DABUS/AI inventorship decisions', url: 'https://www.epo.org/en/legal/case-law' },
    { label: 'USPTO – 2024 Guidance on AI and inventorship', url: 'https://www.federalregister.gov/documents/2024/02/13/2024-02637/2024-guidance-update-on-patent-subject-matter-eligibility' },
    { label: 'UK Supreme Court – Thaler v Comptroller-General', url: 'https://www.supremecourt.uk/cases/uksc-2021-0201' },
  ],

  // --- Part 5: copyright, AI and open licensing ---
  'kb-ai-training-data-copyright': [
    { label: 'EU DSM Directive 2019/790, arts. 3–4 (TDM)', url: 'https://eur-lex.europa.eu/eli/dir/2019/790/oj' },
    USCO_AI,
    { label: 'Japan – Copyright Act art. 30-4 (information analysis), WIPO Lex', url: 'https://www.wipo.int/wipolex/en/members/profile/JP' },
  ],
  'kb-ai-output-ownership': [
    USCO_AI_REGISTRATION,
    { label: 'UK CDPA 1988, s.9(3) – computer-generated works', url: 'https://www.legislation.gov.uk/ukpga/1988/48/section/9' },
    USCO_AI,
  ],
  'kb-open-model-weights-licenses': [
    { label: 'Open Source Initiative – Open Source AI Definition', url: 'https://opensource.org/ai/open-source-ai-definition' },
    { label: 'Meta Llama – community licence', url: 'https://www.llama.com/llama-licenses/' },
    APACHE_2,
    { label: 'Creative Commons – licence chooser', url: 'https://creativecommons.org/choose/' },
  ],
  'kb-database-rights-scraping': [
    { label: 'EU Database Directive 96/9/EC', url: 'https://eur-lex.europa.eu/eli/dir/1996/9/oj' },
    { label: 'hiQ Labs v LinkedIn – EFF case file', url: 'https://www.eff.org/issues/coders/reverse-engineering-faq' },
  ],
  'kb-software-copyright-registration': [
    USCO_CIRC61,
    { label: 'China Copyright Protection Center – software registration', url: 'https://www.ccopyright.com.cn/' },
    INDIA_COPYRIGHT_OFFICE,
  ],
  'kb-notice-takedown-dsa': [
    { label: '17 U.S.C. § 512 – DMCA notice and takedown', url: 'https://www.law.cornell.edu/uscode/text/17/512' },
    { label: 'EU Digital Services Act (Regulation 2022/2065)', url: 'https://eur-lex.europa.eu/eli/reg/2022/2065/oj' },
    INDIA_IT_RULES,
  ],
  'kb-synthetic-content-deepfakes': [
    { label: 'EU AI Act (Regulation 2024/1689), Article 50', url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
    { label: 'European Commission – AI Act application timeline', url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai' },
    { label: 'C2PA – Content Credentials', url: 'https://c2pa.org/' },
  ],
  'kb-oss-business-models-licensing': [
    { label: 'SPDX – Business Source License 1.1', url: 'https://spdx.org/licenses/BUSL-1.1.html' },
    { label: 'SPDX – Server Side Public License 1.0', url: 'https://spdx.org/licenses/SSPL-1.0.html' },
    GNU_AGPL,
  ],
  'kb-api-interface-protection': [
    GOOGLE_ORACLE,
    { label: 'EU Software Directive 2009/24/EC, arts. 5–6 (decompilation)', url: 'https://eur-lex.europa.eu/eli/dir/2009/24/oj' },
  ],
  'kb-academic-publishing-ip': [
    { label: 'WIPO – Technology transfer and IP commercialization', url: 'https://www.wipo.int/technology-transfer/en' },
    { label: 'SPARC – author rights and open access', url: 'https://sparcopen.org/our-work/author-rights/' },
  ],
  'kb-content-licensing-collective': [
    { label: 'Creative Commons – licences and attribution', url: 'https://creativecommons.org/licenses/' },
    { label: 'WIPO – copyright and related rights', url: 'https://www.wipo.int/copyright/en/' },
  ],

  // --- Part 6: privacy, mobility, security and public procurement ---
  'kb-privacy-japan-korea': [
    { label: 'Japan – Personal Information Protection Commission (APPI)', url: 'https://www.ppc.go.jp/en/legal/' },
    { label: 'Korea – Personal Information Protection Commission (PIPA)', url: 'https://www.pipc.go.kr/eng/' },
  ],
  'kb-privacy-asean': [
    { label: 'Singapore – PDPC, Personal Data Protection Act', url: 'https://www.pdpc.gov.sg/overview-of-pdpa/the-legislation/personal-data-protection-act' },
    { label: 'Malaysia – Personal Data Protection Department', url: 'https://www.pdp.gov.my/' },
    { label: 'Thailand – Personal Data Protection Committee', url: 'https://www.pdpc.or.th/' },
  ],
  'kb-privacy-brazil-lgpd': [
    { label: 'Brazil – Lei Geral de Proteção de Dados (Lei 13.709/2018)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm' },
    { label: 'ANPD – Autoridade Nacional de Proteção de Dados', url: 'https://www.gov.br/anpd/' },
  ],
  'kb-privacy-china-pipl': [
    { label: 'China – Personal Information Protection Law (official text)', url: 'https://www.cac.gov.cn/2021-08/20/c_1631050028355286.htm' },
    { label: 'Cyberspace Administration of China (CAC)', url: 'https://www.cac.gov.cn/' },
  ],
  'kb-privacy-canada-australia': [
    { label: 'PIPEDA (S.C. 2000, c. 5)', url: 'https://laws-lois.justice.gc.ca/eng/acts/P-8.6/' },
    { label: 'Quebec – Law 25 (private sector privacy)', url: 'https://www.quebec.ca/gouvernement/ministere/cybersecurite-numerique' },
    { label: 'Australia – OAIC, Privacy Act and APPs', url: 'https://www.oaic.gov.au/privacy/australian-privacy-principles' },
  ],
  'kb-privacy-us-states': [
    { label: 'California – CCPA/CPRA (Attorney General)', url: 'https://oag.ca.gov/privacy/ccpa' },
    { label: 'Colorado AI Act (SB24-205)', url: 'https://leg.colorado.gov/bills/sb24-205' },
    { label: 'U.S. Federal Trade Commission – privacy and AI enforcement', url: 'https://www.nist.gov/privacy-framework' },
  ],
  'kb-cross-border-transfers': [
    { label: 'European Commission – 2021 Standard Contractual Clauses', url: 'https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en' },
    { label: 'EDPB – Recommendations on supplementary measures', url: 'https://www.edpb.europa.eu/our-work-tools/our-documents/recommendations/recommendations-012020-measures-supplement-transfer_en' },
    { label: 'EU-US Data Privacy Framework', url: 'https://www.dataprivacyframework.gov/' },
  ],
  'kb-noncompete-mobility': [
    { label: 'U.S. FTC – Non-Compete Rule', url: 'https://www.federalregister.gov/documents/2024/05/07/2024-09171/non-compete-clause-rule' },
    INDIA_CONTRACT_ACT,
    DTSA,
  ],
  'kb-ai-governance-standards': [
    { label: 'EU AI Act (Regulation 2024/1689)', url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
    { label: 'European Commission – AI Act application timeline', url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai' },
    { label: 'NIST – AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
    { label: 'ISO/IEC 42001 – AI management system', url: 'https://www.iso.org/standard/42001' },
  ],
  'kb-product-security-cra-sbom': [
    { label: 'EU Cyber Resilience Act (Regulation 2024/2847)', url: 'https://eur-lex.europa.eu/eli/reg/2024/2847/oj' },
    { label: 'NIS2 Directive (EU) 2022/2555', url: 'https://eur-lex.europa.eu/eli/dir/2022/2555/oj' },
    { label: 'CISA – Software Bill of Materials', url: 'https://www.cisa.gov/sbom' },
  ],
  'kb-university-tech-transfer': [
    { label: '35 U.S.C. ch. 18 – Bayh-Dole (Patent Rights in Inventions Made with Federal Assistance)', url: 'https://www.law.cornell.edu/uscode/text/35/part-II/chapter-18' },
    { label: 'AUTM – what technology transfer is', url: 'https://autm.net/' },
  ],

  // --- Part 7: India ---
  'kb-india-software-patent': [INDIA_PATENTS_ACT, INDIA_CRI_GUIDELINES, INDIA_CRI_RESOURCES],
  'kb-india-patent-prosecution-working': [INDIA_PATENTS_RULES, INDIA_FORM27_FAQ, INDIA_PATENTS_ACT],
  'kb-india-trademark': [INDIA_TM_ACT, INDIA_TM_RULES, INDIA_TM_REG],
  'kb-india-copyright-software': [INDIA_COPYRIGHT_ACT, INDIA_COPYRIGHT_OFFICE],
  'kb-india-designs-gui': [INDIA_DESIGNS_ACT, INDIA_DESIGNS_RULES],
  'kb-india-trade-secrets': [INDIA_CONTRACT_ACT, INDIA_BNS],
  'kb-india-dpdp-2025': [INDIA_DPDP_ACT_PDF, INDIA_DPDP_RULES, INDIA_DPDP_CODE],
  'kb-india-it-act-intermediaries': [INDIA_IT_ACT, INDIA_IT_RULES, CERT_IN_DIRECTIONS],
  'kb-india-sep-frand-competition': [
    INDIA_COMPETITION_ACT,
    { label: 'Competition Commission of India – abuse of dominance enforcement', url: 'https://www.cci.gov.in/' },
  ],
  'kb-india-startup-employment-ip': [STARTUP_INDIA_IPR, INDIA_CONTRACT_ACT],
  'kb-india-public-procurement-oss': [
    INDIA_OSS_POLICY,
    { label: 'Department of Expenditure – General Financial Rules, 2017', url: 'https://doe.gov.in/' },
    { label: 'Government e-Marketplace (GeM)', url: 'https://gem.gov.in/' },
  ],
  'kb-india-ip-enforcement': [INDIA_PATENTS_ACT, INDIA_TM_REG, INDIA_COPYRIGHT_ACT],

  'kb-government-contracts-ip': [
    { label: 'FAR 52.227-14 – Rights in Data—General', url: 'https://www.acquisition.gov/far/52.227-14' },
    { label: 'DFARS 252.227-7013 – Rights in Technical Data', url: 'https://www.acquisition.gov/dfars' },
  ],

  'kb-patent-licensing-tech-transfer': [
    { label: 'WIPO – Technology transfer and IP licensing', url: 'https://www.wipo.int/technology-transfer/en' },
    { label: 'EU Technology Transfer Block Exemption Regulation 316/2014', url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32014R0316' },
    { label: 'US DOJ Antitrust Division – IP and antitrust guidance', url: 'https://www.justice.gov/atr' },
  ],
  'kb-trademark-opposition-enforcement': [USPTO_TTAB, EUIPO_OPPOSITION, INDIA_TM_REG],
  'kb-copyright-fair-use-exceptions': [
    { label: 'US Copyright Office – Fair Use Index', url: 'https://www.copyright.gov/fair-use/' },
    { label: 'Google LLC v. Oracle America, Inc. (2021) – Supreme Court opinion', url: 'https://www.supremecourt.gov/opinions/20pdf/18-956_d18f.pdf' },
    { label: 'UK IPO – Exceptions to copyright', url: 'https://www.gov.uk/guidance/exceptions-to-copyright' },
  ],
  'kb-ip-due-diligence': [
    { label: 'WIPO – IP audit and due diligence tools for business', url: 'https://www.wipo.int/en/web/business' },
    { label: 'USPTO – Patent search and assignment records', url: 'https://www.uspto.gov/patents/search' },
    { label: 'EUIPO – Designs in the EU and IP economics', url: 'https://www.euipo.europa.eu/en/designs' },
  ],
  'kb-copyright-duration-public-domain': [
    USCO_DURATION,
    { label: 'WIPO Berne Convention for the Protection of Literary and Artistic Works', url: 'https://www.wipo.int/treaties/en/ip/berne/' },
    { label: 'EU Directive 2006/116/EC – term of protection', url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32006L0116' },
  ],
  'kb-madrid-trademark-international': [
    MADRID,
    { label: 'WIPO – Madrid System Guide', url: 'https://www.wipo.int/edocs/pubdocs/en/wipo-pub-455-2024-en-guide-to-the-madrid-system-international-registration-of-marks-under-the-madrid-protocol.pdf' },
    USPTO_MADRID,
  ],
  'kb-mobile-app-store-ip': [
    { label: 'Apple App Store Review Guidelines', url: 'https://developer.apple.com/app-store/review/guidelines/' },
    { label: 'Google Play Developer Policy Center', url: 'https://play.google.com/about/developer-content-policy/' },
    UDRP,
  ],

  // --- Part 10: platform enforcement (YouTube) ---
  'kb-youtube-copyright-strikes': [
    YOUTUBE_COPYRIGHT_STRIKES,
    YOUTUBE_COUNTER_NOTIFICATION,
    YOUTUBE_RESPOND_COUNTER,
    YOUTUBE_RETRACTION,
    US_512,
  ],
  'kb-youtube-channel-termination-appeals': [
    YOUTUBE_TERMINATIONS,
    YOUTUBE_COPYRIGHT_STRIKES,
    YOUTUBE_COUNTER_NOTIFICATION,
  ],
  'kb-instagram-meta-copyright': [META_COPYRIGHT, INSTAGRAM_COPYRIGHT, US_512],
  'kb-github-dmca': [GITHUB_DMCA, GITHUB_COUNTER_NOTICE, US_512],
  'kb-ai-ml-patent-eligibility': [USPTO_MPEP_2106, USPTO_AI_2024, ALICE, EPO_GUIDELINES, INDIA_PATENTS_ACT, INDIA_CRI_GUIDELINES],
  'kb-patent-opposition-challenge': [INDIA_PATENTS_ACT, EPO_OPPOSITION, WIPO_PCT],
  'kb-software-patent-filing-india': [INDIA_PATENTS_ACT, INDIA_PATENTS_RULES, INDIA_CRI_GUIDELINES],
  'kb-trademark-online-infringement-enforcement': [USPTO_TM, EUIPO_OPPOSITION, INDIA_TM_REG, UDRP],
  'kb-trademark-registration-india-brand': [INDIA_TM_ACT, INDIA_TM_RULES, INDIA_TM_REG, NICE, MADRID],
  'kb-patent-prosecution-guide': [
    { label: 'USPTO – Patent prosecution and office actions', url: 'https://www.uspto.gov/patents/basics' },
    { label: 'EPO – Applying for a patent', url: 'https://www.epo.org/en/applying' },
    { label: 'WIPO – Patent Prosecution Highway', url: 'https://www.wipo.int/pct/en/' },
  ],
  'kb-software-patent-india-3k': [INDIA_PATENTS_ACT, INDIA_CRI_GUIDELINES, INDIA_CRI_RESOURCES],
  'kb-enterprise-ai-governance': [
    { label: 'EU Artificial Intelligence Act (Regulation 2024/1689)', url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
    { label: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
    { label: 'OECD AI Principles', url: 'https://oecd.ai/en/ai-principles' },
  ],
  'kb-mobile-software-patent-examples': [
    USPTO_MPEP_2106,
    USPTO_AI_2024,
    EPO_GUIDELINES,
    INDIA_CRI_GUIDELINES,
  ],

  // --- Part 13: conflicting independent inventions ---
  'kb-wipo-first-to-file-priority': [
    { label: 'WIPO – Patent priority and the Paris Convention', url: 'https://www.wipo.int/priority/en/' },
    WIPO_PCT,
  ],
  'kb-paris-convention-article4-priority': [
    { label: 'WIPO – Paris Convention for the Protection of Industrial Property', url: 'https://www.wipo.int/treaties/en/ip/paris/' },
    { label: 'WIPO – Paris Convention Article 4 (right of priority)', url: 'https://www.wipo.int/priority/en/' },
  ],
  'kb-india-patents-act-11-13-priority-novelty': [INDIA_PATENTS_ACT, INDIA_PATENTS_RULES],
  'kb-us-patent-act-102-novelty': [
    { label: '35 U.S.C. § 102 – Conditions for patentability; novelty', url: 'https://www.law.cornell.edu/uscode/text/35/102' },
    US_101,
  ],
  'kb-epc-article-60-54-novelty': [
    { label: 'European Patent Convention – Article 54 (Novelty)', url: 'https://www.epo.org/en/legal/epc/2020/a54.html' },
    { label: 'European Patent Convention – Article 60 (Right to a European patent)', url: 'https://www.epo.org/en/legal/epc/2020/a60.html' },
  ],

  // --- Part 14: copyright ownership and infringement remedies ---
  'kb-copyright-ownership-software': [
    INDIA_COPYRIGHT_ACT,
    { label: '17 U.S.C. § 101 – Definitions (work made for hire)', url: 'https://www.law.cornell.edu/uscode/text/17/101' },
    { label: '17 U.S.C. § 201 – Ownership of copyright', url: 'https://www.law.cornell.edu/uscode/text/17/201' },
    { label: '17 U.S.C. § 204 – Execution of transfers of copyright ownership', url: 'https://www.law.cornell.edu/uscode/text/17/204' },
    { label: 'UK Copyright, Designs and Patents Act 1988', url: 'https://www.legislation.gov.uk/ukpga/1988/48/contents' },
    { label: 'WIPO – Copyright', url: 'https://www.wipo.int/copyright/en/' },
  ],
  'kb-copyright-infringement-remedies': [
    US_512,
    { label: '17 U.S.C. § 1201 – Circumvention of copyright protection systems', url: 'https://www.law.cornell.edu/uscode/text/17/1201' },
    INDIA_COPYRIGHT_ACT,
    { label: 'UK Copyright, Designs and Patents Act 1988 – remedies', url: 'https://www.legislation.gov.uk/ukpga/1988/48/contents' },
    { label: 'WIPO – Copyright enforcement', url: 'https://www.wipo.int/copyright/en/' },
  ],
};

/**
 * Sources for one document. Documents may also carry their own `sources`
 * (used for user uploads that declare a reference), but built-in docs always
 * fall back to the curated registry.
 *
 * Only https URLs on real hosts survive: a placeholder host or a non-https
 * link would render as a broken "source" in the answer, which is worse than
 * showing one fewer reference.
 */
const PLACEHOLDER_HOSTS = new Set(['example.com', 'example.org', 'example.net', 'localhost', '127.0.0.1']);

function isUsableSource(source) {
  if (!source || typeof source.url !== 'string' || !source.label) return false;
  let parsed;
  try {
    parsed = new URL(source.url);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:') return false;
  if (PLACEHOLDER_HOSTS.has(parsed.hostname.toLowerCase())) return false;
  return true;
}

export function sourcesForDoc(doc = {}) {
  const inline = Array.isArray(doc.sources) ? doc.sources.filter(isUsableSource) : [];
  const list = inline.length > 0 ? inline : (DOC_SOURCES[doc.id] || []).filter(isUsableSource);
  const seen = new Set();
  const unique = [];
  for (const source of list) {
    const key = `${source.url}|${source.label}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(source);
  }
  return unique;
}

export function documentsWithoutSources(docs = []) {
  return docs.filter((doc) => sourcesForDoc(doc).length === 0).map((doc) => doc.id);
}
