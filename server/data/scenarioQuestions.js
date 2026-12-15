export const SCENARIO_QUESTION_BANK = [
  {
    "question": "Two startups independently invent the same medical device and file patent applications in different countries. Who gets the patent?",
    "topic": "Patents",
    "subtopic": "Conflicting applications",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-wipo-first-to-file-priority",
      "kb-paris-convention-article4-priority",
      "kb-us-patent-act-102-novelty",
      "kb-epc-article-60-54-novelty",
      "kb-india-patents-act-11-13-priority-novelty"
    ],
    "expectedPrinciples": "First-to-file/first-inventor-to-file; priority date; novelty",
    "answerOutline": "Identify earlier priority date; later application refused or narrowed",
    "exceptions": "Entitlement proceedings; grace periods",
    "difficulty": "Hard",
    "id": "scenario-001"
  },
  {
    "question": "An inventor publicly demonstrates an invention before filing a patent application. Can they still patent it?",
    "topic": "Patents",
    "subtopic": "Novelty and grace period",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-prior-art-fto-strategy",
      "kb-us-patent-act-102-novelty",
      "kb-sw-patent-us-alice"
    ],
    "expectedPrinciples": "Public disclosure as prior art; US one-year grace period; absolute novelty elsewhere",
    "answerOutline": "Assess disclosure date and jurisdiction; file quickly",
    "exceptions": "US grace period; experimental use",
    "difficulty": "Medium",
    "id": "scenario-002"
  },
  {
    "question": "An employee develops a new technology using company resources but outside assigned duties. Who owns it?",
    "topic": "Patents",
    "subtopic": "Employee inventions",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-employee-invention-ownership",
      "kb-india-startup-employment-ip",
      "kb-noncompete-mobility"
    ],
    "expectedPrinciples": "Scope of employment; statutory compensation; contract terms",
    "answerOutline": "Review employment agreement and local statute",
    "exceptions": "Moonlighting; university IP",
    "difficulty": "Medium",
    "id": "scenario-003"
  },
  {
    "question": "A company discovers that a competitor has filed a patent covering its existing product. What can it do?",
    "topic": "Patents",
    "subtopic": "Freedom to operate",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-prior-art-fto-strategy",
      "kb-patent-enforcement",
      "kb-patent-opposition-challenge"
    ],
    "expectedPrinciples": "FTO; invalidity; design-around; opposition",
    "answerOutline": "Search claims; consider invalidity or redesign",
    "exceptions": "Laches; estoppel",
    "difficulty": "Hard",
    "id": "scenario-004"
  },
  {
    "question": "An inventor files in India and later wants international protection. What are the deadlines?",
    "topic": "Patents",
    "subtopic": "Priority and PCT",
    "jurisdiction": "India/Global",
    "relevantDocs": [
      "kb-patent-pct-national-phase",
      "kb-paris-convention-article4-priority",
      "kb-wipo-first-to-file-priority"
    ],
    "expectedPrinciples": "12-month priority; 30/31-month national phase",
    "answerOutline": "File PCT within 12 months; enter national phase",
    "exceptions": "Missing priority window",
    "difficulty": "Medium",
    "id": "scenario-005"
  },
  {
    "question": "A startup discovers that its patent application overlaps with an earlier unpublished application. What happens?",
    "topic": "Patents",
    "subtopic": "Conflicting applications",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-india-patents-act-11-13-priority-novelty",
      "kb-us-patent-act-102-novelty",
      "kb-epc-article-60-54-novelty"
    ],
    "expectedPrinciples": "Earlier effective filing date destroys novelty",
    "answerOutline": "Amend claims or abandon overlapping scope",
    "exceptions": "Entitlement; derivation",
    "difficulty": "Hard",
    "id": "scenario-006"
  },
  {
    "question": "Can an inventor claim priority from an earlier foreign application?",
    "topic": "Patents",
    "subtopic": "Priority",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-paris-convention-article4-priority",
      "kb-patent-pct-national-phase",
      "kb-wipo-first-to-file-priority"
    ],
    "expectedPrinciples": "Paris Convention Article 4; 12-month period; same invention",
    "answerOutline": "File within priority period with correct claim",
    "exceptions": "New matter; defective priority",
    "difficulty": "Medium",
    "id": "scenario-007"
  },
  {
    "question": "What is the difference between first-to-file and first-to-invent?",
    "topic": "Patents",
    "subtopic": "Priority systems",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-wipo-first-to-file-priority",
      "kb-us-patent-act-102-novelty"
    ],
    "expectedPrinciples": "First-to-file vs first-to-invent; evidence",
    "answerOutline": "Explain statutory shift under AIA",
    "exceptions": "Grace periods",
    "difficulty": "Easy",
    "id": "scenario-008"
  },
  {
    "question": "Can two different companies patent similar inventions?",
    "topic": "Patents",
    "subtopic": "Novelty",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-wipo-first-to-file-priority",
      "kb-us-patent-act-102-novelty",
      "kb-epc-article-60-54-novelty"
    ],
    "expectedPrinciples": "Novelty over earlier filings; claim scope",
    "answerOutline": "Compare claims and priority dates",
    "exceptions": "Improvement patents",
    "difficulty": "Medium",
    "id": "scenario-009"
  },
  {
    "question": "Can an earlier-filed but later-published patent application affect another application?",
    "topic": "Patents",
    "subtopic": "Prior art",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-india-patents-act-11-13-priority-novelty",
      "kb-us-patent-act-102-novelty",
      "kb-epc-article-60-54-novelty"
    ],
    "expectedPrinciples": "Secret prior art; Article 54(3); 102(a)(2)",
    "answerOutline": "Explain intervening application effect",
    "exceptions": "Publication timing",
    "difficulty": "Hard",
    "id": "scenario-010"
  },
  {
    "question": "Can I patent an AI-based fraud detection system?",
    "topic": "Patents",
    "subtopic": "AI patentability",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-ai-ml-patent-eligibility",
      "kb-ai-inventorship",
      "kb-sw-patent-us-alice",
      "kb-sw-patent-epo-india"
    ],
    "expectedPrinciples": "Technical effect; Alice two-step; CRI guidelines",
    "answerOutline": "Draft technical improvements and benchmarks",
    "exceptions": "Abstract idea",
    "difficulty": "Medium",
    "id": "scenario-011"
  },
  {
    "question": "Can software or an algorithm be patented?",
    "topic": "Patents",
    "subtopic": "Software patentability",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-sw-patent-us-alice",
      "kb-sw-patent-epo-india",
      "kb-india-software-patent",
      "kb-software-patent-uk"
    ],
    "expectedPrinciples": "Abstract idea; technical effect; excluded subject matter",
    "answerOutline": "Assess jurisdiction-specific rules",
    "exceptions": "Business methods",
    "difficulty": "Medium",
    "id": "scenario-012"
  },
  {
    "question": "Can AI be named as an inventor?",
    "topic": "Patents",
    "subtopic": "AI inventorship",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-ai-inventorship",
      "kb-ai-ml-patent-eligibility"
    ],
    "expectedPrinciples": "Human inventorship; DABUS; Thaler",
    "answerOutline": "Name human contributors; document AI assistance",
    "exceptions": "Jurisdiction variation",
    "difficulty": "Medium",
    "id": "scenario-013"
  },
  {
    "question": "Can machine learning models be protected by copyright or patents?",
    "topic": "Patents",
    "subtopic": "AI protection",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-ai-inventorship",
      "kb-ai-output-ownership",
      "kb-trade-secrets-software"
    ],
    "expectedPrinciples": "Patent vs copyright vs trade secret",
    "answerOutline": "Choose protection strategy",
    "exceptions": "Unprotectable weights",
    "difficulty": "Medium",
    "id": "scenario-014"
  },
  {
    "question": "Can training data create copyright infringement risks?",
    "topic": "Patents",
    "subtopic": "AI training data",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-ai-training-data-copyright",
      "kb-datasets-tdm-eu-ai-act"
    ],
    "expectedPrinciples": "TDM; fair use; opt-out",
    "answerOutline": "Assess data provenance and licences",
    "exceptions": "Territorial differences",
    "difficulty": "Medium",
    "id": "scenario-015"
  },
  {
    "question": "What are the patentability rules for business methods in the US?",
    "topic": "Patents",
    "subtopic": "Business methods",
    "jurisdiction": "US",
    "relevantDocs": [
      "kb-sw-patent-us-alice",
      "kb-ai-ml-patent-eligibility"
    ],
    "expectedPrinciples": "Alice; abstract idea; inventive concept",
    "answerOutline": "Draft technical solution",
    "exceptions": "Financial methods",
    "difficulty": "Medium",
    "id": "scenario-016"
  },
  {
    "question": "What is the standard for inventive step at the EPO?",
    "topic": "Patents",
    "subtopic": "Inventive step",
    "jurisdiction": "EU",
    "relevantDocs": [
      "kb-sw-patent-epo-india",
      "kb-ai-ml-patent-eligibility"
    ],
    "expectedPrinciples": "Problem-solution; Comvik; further technical effect",
    "answerOutline": "Frame technical problem",
    "exceptions": "Non-technical features",
    "difficulty": "Medium",
    "id": "scenario-017"
  },
  {
    "question": "How do I do a freedom to operate search before launch?",
    "topic": "Patents",
    "subtopic": "FTO",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-prior-art-fto-strategy",
      "kb-patent-enforcement"
    ],
    "expectedPrinciples": "FTO vs patentability; claims analysis",
    "answerOutline": "Search active patents; assess infringement",
    "exceptions": "Clearance opinions",
    "difficulty": "Medium",
    "id": "scenario-018"
  },
  {
    "question": "What happens in a pre-grant opposition?",
    "topic": "Patents",
    "subtopic": "Opposition",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-patent-opposition-challenge",
      "kb-india-patents-act-11-13-priority-novelty"
    ],
    "expectedPrinciples": "Pre-grant vs post-grant; evidence",
    "answerOutline": "File within window with evidence",
    "exceptions": "Revocation",
    "difficulty": "Medium",
    "id": "scenario-019"
  },
  {
    "question": "What happens if a patent applicant misses a priority deadline?",
    "topic": "Patents",
    "subtopic": "Priority",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-patent-pct-national-phase",
      "kb-paris-convention-article4-priority",
      "kb-wipo-first-to-file-priority"
    ],
    "expectedPrinciples": "Priority period; restoration; loss of date",
    "answerOutline": "Assess restoration options",
    "exceptions": "No general extension",
    "difficulty": "Hard",
    "id": "scenario-020"
  },
  {
    "question": "I hired a freelance developer to build my mobile application, but we never signed an IP ownership agreement. Who owns the source code?",
    "topic": "Copyright",
    "subtopic": "Ownership",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-copyright-ownership-software",
      "kb-tech-contracts-startup-ip",
      "kb-employee-invention-ownership"
    ],
    "expectedPrinciples": "Author is first owner; payment alone insufficient; written assignment",
    "answerOutline": "Freelancer likely owns; client has implied licence; execute assignment",
    "exceptions": "Work made for hire exceptions",
    "difficulty": "Medium",
    "id": "scenario-021"
  },
  {
    "question": "Does paying a freelancer automatically transfer copyright?",
    "topic": "Copyright",
    "subtopic": "Ownership",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-copyright-ownership-software",
      "kb-tech-contracts-startup-ip"
    ],
    "expectedPrinciples": "No automatic transfer; assignment required",
    "answerOutline": "Obtain written assignment",
    "exceptions": "Implied licence",
    "difficulty": "Easy",
    "id": "scenario-022"
  },
  {
    "question": "Who owns software developed by an employee?",
    "topic": "Copyright",
    "subtopic": "Ownership",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-copyright-ownership-software",
      "kb-employee-invention-ownership",
      "kb-india-startup-employment-ip"
    ],
    "expectedPrinciples": "Employee works in course of employment; contract terms",
    "answerOutline": "Review employment agreement",
    "exceptions": "Moonlighting; scope",
    "difficulty": "Medium",
    "id": "scenario-023"
  },
  {
    "question": "Can a company use software without owning copyright?",
    "topic": "Copyright",
    "subtopic": "Licensing",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-copyright-ownership-software",
      "kb-tech-contracts-startup-ip"
    ],
    "expectedPrinciples": "Implied licence; assignment; licence scope",
    "answerOutline": "Check licence terms; obtain assignment if needed",
    "exceptions": "Open-source terms",
    "difficulty": "Medium",
    "id": "scenario-024"
  },
  {
    "question": "Can a freelancer reuse code developed for a client?",
    "topic": "Copyright",
    "subtopic": "Ownership",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-copyright-ownership-software",
      "kb-tech-contracts-startup-ip"
    ],
    "expectedPrinciples": "Author retains rights unless assigned; licence limits",
    "answerOutline": "Review assignment and licence",
    "exceptions": "Background IP",
    "difficulty": "Medium",
    "id": "scenario-025"
  },
  {
    "question": "Is a verbal IP ownership agreement enforceable?",
    "topic": "Copyright",
    "subtopic": "Ownership",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-copyright-ownership-software",
      "kb-tech-contracts-startup-ip"
    ],
    "expectedPrinciples": "Written assignment requirement; estoppel",
    "answerOutline": "Reduce to writing",
    "exceptions": "Partial performance",
    "difficulty": "Medium",
    "id": "scenario-026"
  },
  {
    "question": "How can a client obtain copyright ownership after development?",
    "topic": "Copyright",
    "subtopic": "Ownership",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-copyright-ownership-software",
      "kb-tech-contracts-startup-ip"
    ],
    "expectedPrinciples": "Retroactive written assignment; moral rights",
    "answerOutline": "Execute assignment and register",
    "exceptions": "Future works",
    "difficulty": "Medium",
    "id": "scenario-027"
  },
  {
    "question": "Someone copied my website's source code and launched a competing website. What remedies are available?",
    "topic": "Copyright",
    "subtopic": "Infringement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-copyright-infringement-remedies",
      "kb-copyright-fair-use-exceptions",
      "kb-notice-takedown-dsa"
    ],
    "expectedPrinciples": "Injunction; damages; delivery up",
    "answerOutline": "Gather evidence; send takedown; consider litigation",
    "exceptions": "Fair use; de minimis",
    "difficulty": "Medium",
    "id": "scenario-028"
  },
  {
    "question": "My Instagram business account was disabled following a copyright complaint. How can I challenge it?",
    "topic": "Copyright",
    "subtopic": "Platform",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-instagram-meta-copyright",
      "kb-copyright-infringement-remedies",
      "kb-notice-takedown-dsa"
    ],
    "expectedPrinciples": "Platform appeal; counter-notice",
    "answerOutline": "Use platform process; keep records",
    "exceptions": "Repeat infringer",
    "difficulty": "Medium",
    "id": "scenario-029"
  },
  {
    "question": "Someone copied my mobile application. What can I do?",
    "topic": "Copyright",
    "subtopic": "Infringement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-copyright-infringement-remedies",
      "kb-mobile-app-store-ip",
      "kb-notice-takedown-dsa"
    ],
    "expectedPrinciples": "Copyright in code/UI; remedies; takedown",
    "answerOutline": "Document copying; takedown; legal action",
    "exceptions": "Idea/expression",
    "difficulty": "Medium",
    "id": "scenario-030"
  },
  {
    "question": "Can copying website design, images and source code constitute infringement?",
    "topic": "Copyright",
    "subtopic": "Infringement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-copyright-infringement-remedies",
      "kb-copyright-fair-use-exceptions"
    ],
    "expectedPrinciples": "Protected expression; substantial similarity",
    "answerOutline": "Compare expression; exclude ideas",
    "exceptions": "Scenes a faire",
    "difficulty": "Medium",
    "id": "scenario-031"
  },
  {
    "question": "What is the difference between copyright and trademark infringement?",
    "topic": "Copyright",
    "subtopic": "Infringement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-copyright-infringement-remedies",
      "kb-trademark-opposition-enforcement"
    ],
    "expectedPrinciples": "Copyright vs trademark subject matter and remedies",
    "answerOutline": "Identify right type; choose remedy",
    "exceptions": "Overlap",
    "difficulty": "Easy",
    "id": "scenario-032"
  },
  {
    "question": "How do DMCA takedown notices and counter-notices work?",
    "topic": "Copyright",
    "subtopic": "DMCA",
    "jurisdiction": "US",
    "relevantDocs": [
      "kb-copyright-infringement-remedies",
      "kb-notice-takedown-dsa",
      "kb-github-dmca"
    ],
    "expectedPrinciples": "Section 512; notice requirements; restoration",
    "answerOutline": "Send valid notice; counter-notice; sue if needed",
    "exceptions": "Bad-faith notices",
    "difficulty": "Medium",
    "id": "scenario-033"
  },
  {
    "question": "A former employee copied company source code before leaving. What can the company do?",
    "topic": "Copyright",
    "subtopic": "Infringement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-copyright-infringement-remedies",
      "kb-trade-secrets-software",
      "kb-india-ip-enforcement"
    ],
    "expectedPrinciples": "Copyright; trade secret; injunction",
    "answerOutline": "Forensic evidence; cease and desist; litigation",
    "exceptions": "Employment scope",
    "difficulty": "Hard",
    "id": "scenario-034"
  },
  {
    "question": "A designer creates a logo for a business without signing an ownership agreement. Who owns it?",
    "topic": "Copyright",
    "subtopic": "Ownership",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-copyright-ownership-software",
      "kb-trademarks-saas-brands"
    ],
    "expectedPrinciples": "Author ownership; assignment; trademark separate",
    "answerOutline": "Obtain assignment; register trademark",
    "exceptions": "Moral rights",
    "difficulty": "Medium",
    "id": "scenario-035"
  },
  {
    "question": "A YouTube creator receives a copyright strike for background music. What can they do?",
    "topic": "Copyright",
    "subtopic": "Platform",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-youtube-copyright-strikes",
      "kb-copyright-infringement-remedies"
    ],
    "expectedPrinciples": "Strikes; counter-notification; retraction",
    "answerOutline": "Dispute or replace music; counter-notice",
    "exceptions": "Repeat strikes",
    "difficulty": "Medium",
    "id": "scenario-036"
  },
  {
    "question": "A photographer discovers their images being sold on another website. What remedies exist?",
    "topic": "Copyright",
    "subtopic": "Infringement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-copyright-infringement-remedies",
      "kb-content-licensing-collective"
    ],
    "expectedPrinciples": "Injunction; damages; takedown",
    "answerOutline": "DMCA notice; demand; litigation",
    "exceptions": "Fair use",
    "difficulty": "Medium",
    "id": "scenario-037"
  },
  {
    "question": "A developer uses code from an online repository without checking its licence. What risks arise?",
    "topic": "Copyright",
    "subtopic": "Licensing",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-licensing-matrix",
      "kb-license-compatibility",
      "kb-oss-audit-ma"
    ],
    "expectedPrinciples": "License compliance; copyleft",
    "answerOutline": "Audit dependencies; remediate",
    "exceptions": "Accidental infringement",
    "difficulty": "Medium",
    "id": "scenario-038"
  },
  {
    "question": "Can I register copyright in source code in India?",
    "topic": "Copyright",
    "subtopic": "Registration",
    "jurisdiction": "India",
    "relevantDocs": [
      "kb-india-copyright-software",
      "kb-software-copyright-registration"
    ],
    "expectedPrinciples": "Registration optional but useful",
    "answerOutline": "File application with copy",
    "exceptions": "Deposit rules",
    "difficulty": "Easy",
    "id": "scenario-039"
  },
  {
    "question": "How long does copyright last?",
    "topic": "Copyright",
    "subtopic": "Duration",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-copyright-duration-public-domain",
      "kb-copyright-fair-use-exceptions"
    ],
    "expectedPrinciples": "Term; public domain",
    "answerOutline": "Check jurisdiction and authorship",
    "exceptions": "Renewal",
    "difficulty": "Easy",
    "id": "scenario-040"
  },
  {
    "question": "Can someone register my business name as a trademark?",
    "topic": "Trademarks",
    "subtopic": "Registration",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademarks-saas-brands",
      "kb-trademark-registration-india-brand",
      "kb-trademark-us-prosecution"
    ],
    "expectedPrinciples": "Distinctiveness; first-to-file; opposition",
    "answerOutline": "Search and file promptly",
    "exceptions": "Descriptive marks",
    "difficulty": "Medium",
    "id": "scenario-041"
  },
  {
    "question": "What happens if two businesses use the same brand name?",
    "topic": "Trademarks",
    "subtopic": "Infringement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademark-opposition-enforcement",
      "kb-trademarks-saas-brands"
    ],
    "expectedPrinciples": "Likelihood of confusion; priority",
    "answerOutline": "Assess use and registration; negotiate",
    "exceptions": "Coexistence",
    "difficulty": "Medium",
    "id": "scenario-042"
  },
  {
    "question": "Can I register my trademark internationally?",
    "topic": "Trademarks",
    "subtopic": "International",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-madrid-trademark-international",
      "kb-trademark-us-prosecution",
      "kb-trademark-eu-india"
    ],
    "expectedPrinciples": "Madrid Protocol; national filings",
    "answerOutline": "File base application then international",
    "exceptions": "Territoriality",
    "difficulty": "Medium",
    "id": "scenario-043"
  },
  {
    "question": "Can I protect my mobile application's name and logo?",
    "topic": "Trademarks",
    "subtopic": "Brand protection",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademarks-saas-brands",
      "kb-mobile-app-store-ip",
      "kb-trademark-registration-india-brand"
    ],
    "expectedPrinciples": "Classes 9 and 42; logo copyright",
    "answerOutline": "Clearance and filing",
    "exceptions": "Descriptive names",
    "difficulty": "Easy",
    "id": "scenario-044"
  },
  {
    "question": "What happens if someone registers my trademark before me?",
    "topic": "Trademarks",
    "subtopic": "Priority",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademark-opposition-enforcement",
      "kb-trademark-eu-india"
    ],
    "expectedPrinciples": "Opposition; cancellation; bad faith",
    "answerOutline": "Oppose or seek cancellation",
    "exceptions": "Honest concurrent use",
    "difficulty": "Hard",
    "id": "scenario-045"
  },
  {
    "question": "Can a domain name infringe trademark rights?",
    "topic": "Trademarks",
    "subtopic": "Domain",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademarks-saas-brands",
      "kb-trademark-online-infringement-enforcement",
      "kb-mobile-app-store-ip"
    ],
    "expectedPrinciples": "UDRP; likelihood of confusion",
    "answerOutline": "UDRP complaint; takedown",
    "exceptions": "Fair use",
    "difficulty": "Medium",
    "id": "scenario-046"
  },
  {
    "question": "Two startups launch products using similar brand names. What happens?",
    "topic": "Trademarks",
    "subtopic": "Infringement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademark-opposition-enforcement",
      "kb-trademarks-saas-brands"
    ],
    "expectedPrinciples": "Confusion; priority; remedies",
    "answerOutline": "Cease and desist; litigation",
    "exceptions": "Coexistence agreement",
    "difficulty": "Medium",
    "id": "scenario-047"
  },
  {
    "question": "A company discovers that someone registered its brand name in another country. What can it do?",
    "topic": "Trademarks",
    "subtopic": "Enforcement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademark-online-infringement-enforcement",
      "kb-madrid-trademark-international"
    ],
    "expectedPrinciples": "Territoriality; bad-faith registration",
    "answerOutline": "Oppose/cancel; UDRP",
    "exceptions": "Local use",
    "difficulty": "Hard",
    "id": "scenario-048"
  },
  {
    "question": "A competitor creates a confusingly similar logo. What remedies exist?",
    "topic": "Trademarks",
    "subtopic": "Infringement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademark-opposition-enforcement",
      "kb-trademark-online-infringement-enforcement"
    ],
    "expectedPrinciples": "Injunction; damages",
    "answerOutline": "Takedown; litigation",
    "exceptions": "Independent creation",
    "difficulty": "Medium",
    "id": "scenario-049"
  },
  {
    "question": "Someone registers a domain name identical to a famous brand. What can the brand owner do?",
    "topic": "Trademarks",
    "subtopic": "Domain",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademarks-saas-brands",
      "kb-trademark-online-infringement-enforcement"
    ],
    "expectedPrinciples": "UDRP; ACPA",
    "answerOutline": "File UDRP; seek transfer",
    "exceptions": "Legitimate interest",
    "difficulty": "Medium",
    "id": "scenario-050"
  },
  {
    "question": "A business wants to expand its trademark protection internationally. How?",
    "topic": "Trademarks",
    "subtopic": "International",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-madrid-trademark-international",
      "kb-trademark-us-prosecution"
    ],
    "expectedPrinciples": "Madrid; national filings",
    "answerOutline": "Base registration then international",
    "exceptions": "Territoriality",
    "difficulty": "Medium",
    "id": "scenario-051"
  },
  {
    "question": "A startup receives a cease-and-desist letter alleging trademark infringement. How should it respond?",
    "topic": "Trademarks",
    "subtopic": "Enforcement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademark-opposition-enforcement",
      "kb-trademarks-saas-brands"
    ],
    "expectedPrinciples": "Assess merits; negotiate; rebrand",
    "answerOutline": "Legal review; response letter",
    "exceptions": "Weak mark",
    "difficulty": "Medium",
    "id": "scenario-052"
  },
  {
    "question": "Can I protect a slogan as a trademark?",
    "topic": "Trademarks",
    "subtopic": "Registration",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademarks-saas-brands",
      "kb-trademark-us-prosecution"
    ],
    "expectedPrinciples": "Distinctiveness; slogan registration",
    "answerOutline": "File in relevant classes",
    "exceptions": "Descriptive slogan",
    "difficulty": "Easy",
    "id": "scenario-053"
  },
  {
    "question": "Is a trademark search necessary before launch?",
    "topic": "Trademarks",
    "subtopic": "Clearance",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademarks-saas-brands",
      "kb-trademark-us-prosecution"
    ],
    "expectedPrinciples": "Clearance; confusion risk",
    "answerOutline": "Search USPTO/EUIPO/WIPO",
    "exceptions": "Unregistered marks",
    "difficulty": "Easy",
    "id": "scenario-054"
  },
  {
    "question": "Can a trademark be cancelled for non-use?",
    "topic": "Trademarks",
    "subtopic": "Cancellation",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademark-opposition-enforcement",
      "kb-trademark-us-prosecution"
    ],
    "expectedPrinciples": "Non-use; revocation",
    "answerOutline": "Maintain use evidence",
    "exceptions": "Excusable non-use",
    "difficulty": "Medium",
    "id": "scenario-055"
  },
  {
    "question": "What is the difference between a trademark and a trade name?",
    "topic": "Trademarks",
    "subtopic": "Basics",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademarks-saas-brands",
      "kb-trademark-registration-india-brand"
    ],
    "expectedPrinciples": "Trademark vs trade name",
    "answerOutline": "Register mark; use consistently",
    "exceptions": "Unregistered rights",
    "difficulty": "Easy",
    "id": "scenario-056"
  },
  {
    "question": "Can I trademark a software feature name?",
    "topic": "Trademarks",
    "subtopic": "Registration",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademarks-saas-brands",
      "kb-trademark-us-prosecution"
    ],
    "expectedPrinciples": "Distinctiveness; class selection",
    "answerOutline": "File in classes 9/42",
    "exceptions": "Descriptive",
    "difficulty": "Medium",
    "id": "scenario-057"
  },
  {
    "question": "What happens if my trademark application is opposed?",
    "topic": "Trademarks",
    "subtopic": "Opposition",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademark-opposition-enforcement",
      "kb-trademark-eu-india"
    ],
    "expectedPrinciples": "Opposition procedure; evidence",
    "answerOutline": "Respond with evidence",
    "exceptions": "Settlement",
    "difficulty": "Medium",
    "id": "scenario-058"
  },
  {
    "question": "Can I use a competitor's trademark in comparative advertising?",
    "topic": "Trademarks",
    "subtopic": "Infringement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademark-opposition-enforcement",
      "kb-trademarks-saas-brands"
    ],
    "expectedPrinciples": "Nominative fair use; confusion",
    "answerOutline": "Assess jurisdiction rules",
    "exceptions": "Misleading ads",
    "difficulty": "Hard",
    "id": "scenario-059"
  },
  {
    "question": "How do I enforce a trademark online against counterfeit sellers?",
    "topic": "Trademarks",
    "subtopic": "Enforcement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademark-online-infringement-enforcement",
      "kb-trademark-opposition-enforcement"
    ],
    "expectedPrinciples": "Takedowns; injunctions",
    "answerOutline": "Platform notices; litigation",
    "exceptions": "Jurisdiction",
    "difficulty": "Medium",
    "id": "scenario-060"
  },
  {
    "question": "Can I commercially sell software that uses open-source libraries?",
    "topic": "Open Source",
    "subtopic": "Commercial use",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-licensing-matrix",
      "kb-oss-business-models-licensing",
      "kb-license-compatibility"
    ],
    "expectedPrinciples": "Permissive vs copyleft; attribution",
    "answerOutline": "Check each dependency licence",
    "exceptions": "Copyleft triggers",
    "difficulty": "Medium",
    "id": "scenario-061"
  },
  {
    "question": "Can AGPL code be used in commercial SaaS?",
    "topic": "Open Source",
    "subtopic": "AGPL",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-licensing-matrix",
      "kb-oss-business-models-licensing",
      "kb-license-compatibility"
    ],
    "expectedPrinciples": "AGPL network source obligation",
    "answerOutline": "Isolate or publish source",
    "exceptions": "Service boundary",
    "difficulty": "Medium",
    "id": "scenario-062"
  },
  {
    "question": "What happens if I violate an open-source licence?",
    "topic": "Open Source",
    "subtopic": "Enforcement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-enforcement",
      "kb-oss-licensing-matrix",
      "kb-oss-audit-ma"
    ],
    "expectedPrinciples": "Termination; cure; litigation",
    "answerOutline": "Remediate and document",
    "exceptions": "Copyright infringement",
    "difficulty": "Medium",
    "id": "scenario-063"
  },
  {
    "question": "Can a company change an open-source licence?",
    "topic": "Open Source",
    "subtopic": "Licensing",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-business-models-licensing",
      "kb-oss-licensing-matrix"
    ],
    "expectedPrinciples": "Relicensing; CLA; copyright ownership",
    "answerOutline": "Obtain all rights or use CLA",
    "exceptions": "Contributor rights",
    "difficulty": "Hard",
    "id": "scenario-064"
  },
  {
    "question": "What is the difference between MIT, GPL and Apache?",
    "topic": "Open Source",
    "subtopic": "Licences",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-licensing-matrix",
      "kb-license-compatibility"
    ],
    "expectedPrinciples": "Permissive vs copyleft; patent grant",
    "answerOutline": "Compare obligations",
    "exceptions": "Version differences",
    "difficulty": "Easy",
    "id": "scenario-065"
  },
  {
    "question": "Do I need to disclose source code when using an open-source dependency?",
    "topic": "Open Source",
    "subtopic": "Copyleft",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-licensing-matrix",
      "kb-license-compatibility"
    ],
    "expectedPrinciples": "GPL/AGPL triggers",
    "answerOutline": "Assess distribution/network use",
    "exceptions": "Permissive licences",
    "difficulty": "Medium",
    "id": "scenario-066"
  },
  {
    "question": "A SaaS startup uses AGPL-licensed code in its backend. What are the risks?",
    "topic": "Open Source",
    "subtopic": "AGPL",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-business-models-licensing",
      "kb-oss-licensing-matrix"
    ],
    "expectedPrinciples": "Source disclosure; service boundary",
    "answerOutline": "Isolate component or publish",
    "exceptions": "Internal use",
    "difficulty": "Medium",
    "id": "scenario-067"
  },
  {
    "question": "A company distributes a commercial application containing GPL dependencies. What must it do?",
    "topic": "Open Source",
    "subtopic": "GPL",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-licensing-matrix",
      "kb-license-compatibility"
    ],
    "expectedPrinciples": "Source disclosure; licence text",
    "answerOutline": "Provide source and notices",
    "exceptions": "Dynamic linking",
    "difficulty": "Medium",
    "id": "scenario-068"
  },
  {
    "question": "A developer incorporates MIT-licensed code into a proprietary product. Is that allowed?",
    "topic": "Open Source",
    "subtopic": "MIT",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-licensing-matrix",
      "kb-license-compatibility"
    ],
    "expectedPrinciples": "Permissive with attribution",
    "answerOutline": "Preserve notices",
    "exceptions": "Patent claims",
    "difficulty": "Easy",
    "id": "scenario-069"
  },
  {
    "question": "A company discovers that an outsourced developer included unlicensed code. What should it do?",
    "topic": "Open Source",
    "subtopic": "Compliance",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-audit-ma",
      "kb-oss-licensing-matrix"
    ],
    "expectedPrinciples": "Audit; remediation",
    "answerOutline": "Scan; replace; document",
    "exceptions": "Indemnity",
    "difficulty": "Hard",
    "id": "scenario-070"
  },
  {
    "question": "A business wants to change the licence of its open-source project. Can it?",
    "topic": "Open Source",
    "subtopic": "Relicensing",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-business-models-licensing",
      "kb-oss-audit-ma"
    ],
    "expectedPrinciples": "Copyright ownership; CLA",
    "answerOutline": "Check contributor rights",
    "exceptions": "Community backlash",
    "difficulty": "Hard",
    "id": "scenario-071"
  },
  {
    "question": "A company receives a demand to disclose source code due to licence violations. How should it respond?",
    "topic": "Open Source",
    "subtopic": "Enforcement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-enforcement",
      "kb-oss-audit-ma"
    ],
    "expectedPrinciples": "Cure; remediation; settlement",
    "answerOutline": "Assess claim; remediate",
    "exceptions": "Litigation",
    "difficulty": "Hard",
    "id": "scenario-072"
  },
  {
    "question": "Can I use open-source code in a mobile app?",
    "topic": "Open Source",
    "subtopic": "Mobile",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-licensing-matrix",
      "kb-mobile-app-store-ip"
    ],
    "expectedPrinciples": "Licence obligations; app store policies",
    "answerOutline": "Include notices; comply",
    "exceptions": "Copyleft",
    "difficulty": "Medium",
    "id": "scenario-073"
  },
  {
    "question": "Do I need an SBOM for my software product?",
    "topic": "Open Source",
    "subtopic": "SBOM",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-licensing-matrix",
      "kb-oss-audit-ma",
      "kb-product-security-cra-sbom"
    ],
    "expectedPrinciples": "SBOM; compliance",
    "answerOutline": "Generate SBOM per release",
    "exceptions": "Formats",
    "difficulty": "Easy",
    "id": "scenario-074"
  },
  {
    "question": "Can I dual-license my open-source project?",
    "topic": "Open Source",
    "subtopic": "Business model",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-business-models-licensing",
      "kb-oss-licensing-matrix"
    ],
    "expectedPrinciples": "Copyright ownership; CLA",
    "answerOutline": "Use CLA; separate repos",
    "exceptions": "Contributor rights",
    "difficulty": "Hard",
    "id": "scenario-075"
  },
  {
    "question": "What is copyleft?",
    "topic": "Open Source",
    "subtopic": "Concept",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-licensing-matrix",
      "kb-license-compatibility"
    ],
    "expectedPrinciples": "Copyleft; derivative works",
    "answerOutline": "Explain obligations",
    "exceptions": "Permissive",
    "difficulty": "Easy",
    "id": "scenario-076"
  },
  {
    "question": "Can I modify GPL code and keep it proprietary?",
    "topic": "Open Source",
    "subtopic": "GPL",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-licensing-matrix",
      "kb-license-compatibility"
    ],
    "expectedPrinciples": "Derivative work; source disclosure",
    "answerOutline": "Publish or avoid",
    "exceptions": "Internal use",
    "difficulty": "Medium",
    "id": "scenario-077"
  },
  {
    "question": "Are open-source licences enforceable in court?",
    "topic": "Open Source",
    "subtopic": "Enforcement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-enforcement",
      "kb-oss-licensing-matrix"
    ],
    "expectedPrinciples": "Enforceability; remedies",
    "answerOutline": "Document compliance",
    "exceptions": "Jurisdiction",
    "difficulty": "Medium",
    "id": "scenario-078"
  },
  {
    "question": "Can I use Apache 2.0 code in a proprietary SaaS?",
    "topic": "Open Source",
    "subtopic": "Apache",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-licensing-matrix",
      "kb-license-compatibility"
    ],
    "expectedPrinciples": "Permissive; patent grant",
    "answerOutline": "Preserve notices",
    "exceptions": "Patent retaliation",
    "difficulty": "Easy",
    "id": "scenario-079"
  },
  {
    "question": "What licence obligations apply to distributed binaries?",
    "topic": "Open Source",
    "subtopic": "Distribution",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-oss-licensing-matrix",
      "kb-oss-audit-ma"
    ],
    "expectedPrinciples": "Notice; source; SBOM",
    "answerOutline": "Ship notices",
    "exceptions": "SaaS exception",
    "difficulty": "Medium",
    "id": "scenario-080"
  },
  {
    "question": "A company trains an AI model using copyrighted books. Is that allowed?",
    "topic": "AI",
    "subtopic": "Training data",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-ai-training-data-copyright",
      "kb-datasets-tdm-eu-ai-act"
    ],
    "expectedPrinciples": "TDM; fair use; opt-out",
    "answerOutline": "Assess jurisdiction; provenance",
    "exceptions": "Territoriality",
    "difficulty": "Hard",
    "id": "scenario-081"
  },
  {
    "question": "An AI tool generates images similar to copyrighted artwork. What are the risks?",
    "topic": "AI",
    "subtopic": "Output infringement",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-ai-output-ownership",
      "kb-ai-training-data-copyright"
    ],
    "expectedPrinciples": "Output similarity; infringement",
    "answerOutline": "Filter outputs; review",
    "exceptions": "Style not protected",
    "difficulty": "Medium",
    "id": "scenario-082"
  },
  {
    "question": "A researcher claims that an AI system independently invented a new technology. Can it be patented?",
    "topic": "AI",
    "subtopic": "Inventorship",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-ai-inventorship",
      "kb-ai-ml-patent-eligibility"
    ],
    "expectedPrinciples": "Human inventorship",
    "answerOutline": "Name human contributors",
    "exceptions": "AI as tool",
    "difficulty": "Medium",
    "id": "scenario-083"
  },
  {
    "question": "A startup wants to patent its AI-based fraud detection system. Is it patentable?",
    "topic": "AI",
    "subtopic": "Patentability",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-ai-ml-patent-eligibility",
      "kb-sw-patent-us-alice",
      "kb-sw-patent-epo-india"
    ],
    "expectedPrinciples": "Technical effect; Alice",
    "answerOutline": "Draft technical improvements",
    "exceptions": "Abstract idea",
    "difficulty": "Medium",
    "id": "scenario-084"
  },
  {
    "question": "A company uses customer data to train a commercial AI model. What legal issues arise?",
    "topic": "AI",
    "subtopic": "Data protection",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-gdpr-ai-compliance",
      "kb-india-dpdp-2025",
      "kb-privacy-us-states"
    ],
    "expectedPrinciples": "Consent; data protection; transparency",
    "answerOutline": "Lawful basis; DPIA",
    "exceptions": "Anonymisation",
    "difficulty": "Hard",
    "id": "scenario-085"
  },
  {
    "question": "An AI-generated logo is being used as a business trademark. Is that okay?",
    "topic": "AI",
    "subtopic": "Trademark",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-ai-output-ownership",
      "kb-trademarks-saas-brands"
    ],
    "expectedPrinciples": "Human authorship; trademark distinctiveness",
    "answerOutline": "Ensure rights and distinctiveness",
    "exceptions": "Unprotectable assets",
    "difficulty": "Medium",
    "id": "scenario-086"
  },
  {
    "question": "Can AI-generated code be copyrighted?",
    "topic": "AI",
    "subtopic": "Copyright",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-ai-output-ownership",
      "kb-copyright-apis-ai-code"
    ],
    "expectedPrinciples": "Human authorship",
    "answerOutline": "Document human contribution",
    "exceptions": "Tool output",
    "difficulty": "Medium",
    "id": "scenario-087"
  },
  {
    "question": "Can I use copyrighted code to train an LLM?",
    "topic": "AI",
    "subtopic": "Training data",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-ai-training-data-copyright",
      "kb-datasets-tdm-eu-ai-act"
    ],
    "expectedPrinciples": "TDM; fair use; opt-out",
    "answerOutline": "Check licences and opt-outs",
    "exceptions": "Commercial use",
    "difficulty": "Hard",
    "id": "scenario-088"
  },
  {
    "question": "What are the risks of using AI coding assistants?",
    "topic": "AI",
    "subtopic": "Code generation",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-copyright-apis-ai-code",
      "kb-ai-output-ownership"
    ],
    "expectedPrinciples": "Contamination; authorship",
    "answerOutline": "Enterprise tiers; scanning",
    "exceptions": "License leakage",
    "difficulty": "Medium",
    "id": "scenario-089"
  },
  {
    "question": "Can an AI model be protected as a trade secret?",
    "topic": "AI",
    "subtopic": "Trade secret",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trade-secrets-software",
      "kb-ai-output-ownership"
    ],
    "expectedPrinciples": "Reasonable measures; secrecy",
    "answerOutline": "Access controls; NDAs",
    "exceptions": "Reverse engineering",
    "difficulty": "Medium",
    "id": "scenario-090"
  },
  {
    "question": "Do I need to label AI-generated content?",
    "topic": "AI",
    "subtopic": "Transparency",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-synthetic-content-deepfakes",
      "kb-enterprise-ai-governance"
    ],
    "expectedPrinciples": "Labelling duties",
    "answerOutline": "Implement provenance",
    "exceptions": "Jurisdiction variation",
    "difficulty": "Medium",
    "id": "scenario-091"
  },
  {
    "question": "Can a company be liable for AI output that infringes copyright?",
    "topic": "AI",
    "subtopic": "Liability",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-ai-output-ownership",
      "kb-copyright-infringement-remedies"
    ],
    "expectedPrinciples": "Output liability; indemnity",
    "answerOutline": "Filters; review; contract",
    "exceptions": "Fair use",
    "difficulty": "Hard",
    "id": "scenario-092"
  },
  {
    "question": "What IP rights exist in a trained model's weights?",
    "topic": "AI",
    "subtopic": "Protection",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trade-secrets-software",
      "kb-open-model-weights-licenses"
    ],
    "expectedPrinciples": "Trade secret; licence",
    "answerOutline": "Protect as secret or licence",
    "exceptions": "Copyright limits",
    "difficulty": "Medium",
    "id": "scenario-093"
  },
  {
    "question": "Can I patent a neural network architecture?",
    "topic": "AI",
    "subtopic": "Patentability",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-ai-ml-patent-eligibility",
      "kb-sw-patent-us-alice"
    ],
    "expectedPrinciples": "Technical improvement",
    "answerOutline": "Draft technical claims",
    "exceptions": "Abstract math",
    "difficulty": "Hard",
    "id": "scenario-094"
  },
  {
    "question": "Can AI-generated inventions receive patent protection?",
    "topic": "AI",
    "subtopic": "Patentability",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-ai-inventorship",
      "kb-ai-ml-patent-eligibility"
    ],
    "expectedPrinciples": "Human inventorship",
    "answerOutline": "Name human inventors",
    "exceptions": "Autonomous invention",
    "difficulty": "Medium",
    "id": "scenario-095"
  },
  {
    "question": "An Indian startup discovers that a US company is copying its patented technology. What can it do?",
    "topic": "International",
    "subtopic": "Enforcement",
    "jurisdiction": "India/US",
    "relevantDocs": [
      "kb-patent-enforcement",
      "kb-india-ip-enforcement",
      "kb-us-patent-act-102-novelty"
    ],
    "expectedPrinciples": "Cross-border enforcement; remedies",
    "answerOutline": "Jurisdiction; litigation; licensing",
    "exceptions": "Costs",
    "difficulty": "Hard",
    "id": "scenario-096"
  },
  {
    "question": "A European company sends a copyright infringement notice to an Indian developer. How should they respond?",
    "topic": "International",
    "subtopic": "Copyright",
    "jurisdiction": "EU/India",
    "relevantDocs": [
      "kb-copyright-infringement-remedies",
      "kb-notice-takedown-dsa",
      "kb-india-copyright-software"
    ],
    "expectedPrinciples": "Territoriality; notice validity",
    "answerOutline": "Assess claim; respond",
    "exceptions": "Jurisdiction",
    "difficulty": "Medium",
    "id": "scenario-097"
  },
  {
    "question": "A business wants to enforce its trademark in multiple countries. How?",
    "topic": "International",
    "subtopic": "Trademark",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-madrid-trademark-international",
      "kb-trademark-opposition-enforcement"
    ],
    "expectedPrinciples": "Madrid; national enforcement",
    "answerOutline": "File internationally; monitor",
    "exceptions": "Territoriality",
    "difficulty": "Medium",
    "id": "scenario-098"
  },
  {
    "question": "Two companies claim ownership of technology developed through an international collaboration. How is it resolved?",
    "topic": "Contracts",
    "subtopic": "Ownership",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-tech-contracts-startup-ip",
      "kb-employee-invention-ownership",
      "kb-university-tech-transfer"
    ],
    "expectedPrinciples": "Contract terms; joint ownership",
    "answerOutline": "Review collaboration agreement",
    "exceptions": "Default rules",
    "difficulty": "Hard",
    "id": "scenario-099"
  },
  {
    "question": "A startup hires an agency to develop software without an IP assignment clause. Who owns the code?",
    "topic": "Contracts",
    "subtopic": "Ownership",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-tech-contracts-startup-ip",
      "kb-copyright-ownership-software"
    ],
    "expectedPrinciples": "Contractor ownership; assignment",
    "answerOutline": "Execute assignment",
    "exceptions": "Implied licence",
    "difficulty": "Medium",
    "id": "scenario-100"
  },
  {
    "question": "Two founders disagree about ownership of jointly developed technology. How is it resolved?",
    "topic": "Contracts",
    "subtopic": "Ownership",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-tech-contracts-startup-ip",
      "kb-employee-invention-ownership"
    ],
    "expectedPrinciples": "Joint ownership; contract",
    "answerOutline": "Review founder agreement",
    "exceptions": "Default co-ownership",
    "difficulty": "Hard",
    "id": "scenario-101"
  },
  {
    "question": "A freelancer refuses to provide source code after receiving payment. What can the client do?",
    "topic": "Contracts",
    "subtopic": "Breach",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-tech-contracts-startup-ip",
      "kb-copyright-ownership-software"
    ],
    "expectedPrinciples": "Contract remedies; copyright",
    "answerOutline": "Demand performance; sue",
    "exceptions": "Payment disputes",
    "difficulty": "Hard",
    "id": "scenario-102"
  },
  {
    "question": "An employee develops an invention using personal equipment during employment. Who owns it?",
    "topic": "Contracts",
    "subtopic": "Ownership",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-employee-invention-ownership",
      "kb-noncompete-mobility"
    ],
    "expectedPrinciples": "Scope of employment; contract",
    "answerOutline": "Review agreement and facts",
    "exceptions": "Statutory rights",
    "difficulty": "Hard",
    "id": "scenario-103"
  },
  {
    "question": "A company discovers that its contractor reused confidential source code for another customer. What can it do?",
    "topic": "Contracts",
    "subtopic": "Breach",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trade-secrets-software",
      "kb-tech-contracts-startup-ip"
    ],
    "expectedPrinciples": "Trade secret; contract breach",
    "answerOutline": "Injunction; damages",
    "exceptions": "Independent development",
    "difficulty": "Hard",
    "id": "scenario-104"
  },
  {
    "question": "Can I enforce a non-compete against a former engineer?",
    "topic": "Contracts",
    "subtopic": "Non-compete",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-noncompete-mobility",
      "kb-trade-secrets-software"
    ],
    "expectedPrinciples": "Jurisdiction-specific enforceability",
    "answerOutline": "Review local law",
    "exceptions": "Mobility",
    "difficulty": "Medium",
    "id": "scenario-105"
  },
  {
    "question": "Do I need a GDPR DPA with my cloud vendor?",
    "topic": "Contracts",
    "subtopic": "Data protection",
    "jurisdiction": "EU",
    "relevantDocs": [
      "kb-gdpr-ai-compliance",
      "kb-cross-border-transfers"
    ],
    "expectedPrinciples": "Controller/processor; SCCs",
    "answerOutline": "Execute DPA; assess transfers",
    "exceptions": "Standard terms",
    "difficulty": "Medium",
    "id": "scenario-106"
  },
  {
    "question": "What must an intermediary do for safe harbour in India?",
    "topic": "Contracts",
    "subtopic": "Intermediary",
    "jurisdiction": "India",
    "relevantDocs": [
      "kb-india-it-act-intermediaries",
      "kb-notice-takedown-dsa"
    ],
    "expectedPrinciples": "IT Rules; grievance officer",
    "answerOutline": "Publish policy; respond",
    "exceptions": "Due diligence",
    "difficulty": "Medium",
    "id": "scenario-107"
  },
  {
    "question": "When do high-risk EU AI Act obligations apply?",
    "topic": "AI",
    "subtopic": "Regulation",
    "jurisdiction": "EU",
    "relevantDocs": [
      "kb-eu-ai-act-risk-tiers",
      "kb-enterprise-ai-governance"
    ],
    "expectedPrinciples": "Risk tiers; timelines",
    "answerOutline": "Classify system",
    "exceptions": "Exemptions",
    "difficulty": "Medium",
    "id": "scenario-108"
  },
  {
    "question": "Can I sell a model trained on a licence that forbids commercial use?",
    "topic": "AI",
    "subtopic": "Licensing",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-open-model-weights-licenses",
      "kb-oss-business-models-licensing"
    ],
    "expectedPrinciples": "Licence terms; breach",
    "answerOutline": "Review licence; seek permission",
    "exceptions": "Fair use",
    "difficulty": "Medium",
    "id": "scenario-109"
  },
  {
    "question": "Can we transfer employee data from the EU to the US?",
    "topic": "Data",
    "subtopic": "Transfers",
    "jurisdiction": "EU/US",
    "relevantDocs": [
      "kb-cross-border-transfers",
      "kb-gdpr-ai-compliance"
    ],
    "expectedPrinciples": "SCCs; adequacy; DPF",
    "answerOutline": "Use SCCs; assess risks",
    "exceptions": "Schrems",
    "difficulty": "Hard",
    "id": "scenario-110"
  },
  {
    "question": "What does the EU CRA require for SBOM?",
    "topic": "Data",
    "subtopic": "Security",
    "jurisdiction": "EU",
    "relevantDocs": [
      "kb-product-security-cra-sbom",
      "kb-oss-audit-ma"
    ],
    "expectedPrinciples": "SBOM; vulnerability handling",
    "answerOutline": "Generate SBOM; patch",
    "exceptions": "Standards",
    "difficulty": "Medium",
    "id": "scenario-111"
  },
  {
    "question": "Are non-competes enforceable for engineers?",
    "topic": "Employment",
    "subtopic": "Non-compete",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-noncompete-mobility",
      "kb-employee-invention-ownership"
    ],
    "expectedPrinciples": "Jurisdiction variation",
    "answerOutline": "Review local law",
    "exceptions": "Trade secrets",
    "difficulty": "Medium",
    "id": "scenario-112"
  },
  {
    "question": "How does Bayh-Dole affect a university spin-out?",
    "topic": "Contracts",
    "subtopic": "Tech transfer",
    "jurisdiction": "US",
    "relevantDocs": [
      "kb-university-tech-transfer",
      "kb-employee-invention-ownership"
    ],
    "expectedPrinciples": "Government rights; licensing",
    "answerOutline": "Review grant terms",
    "exceptions": "March-in",
    "difficulty": "Hard",
    "id": "scenario-113"
  },
  {
    "question": "Which trademark class covers SaaS software?",
    "topic": "Trademarks",
    "subtopic": "Classification",
    "jurisdiction": "Global",
    "relevantDocs": [
      "kb-trademarks-saas-brands",
      "kb-trademark-us-prosecution"
    ],
    "expectedPrinciples": "Classes 9 and 42",
    "answerOutline": "File in both classes",
    "exceptions": "Descriptive",
    "difficulty": "Easy",
    "id": "scenario-114"
  },
  {
    "question": "How do I protect an app logo in India?",
    "topic": "Trademarks",
    "subtopic": "Brand",
    "jurisdiction": "India",
    "relevantDocs": [
      "kb-trademark-registration-india-brand",
      "kb-india-designs-gui"
    ],
    "expectedPrinciples": "Trademark; design",
    "answerOutline": "File trademark/design",
    "exceptions": "Copyright",
    "difficulty": "Medium",
    "id": "scenario-115"
  }
];
