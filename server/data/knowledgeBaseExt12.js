/**
 * Extended curated knowledge base, part 12.
 * Patent eligibility for AI/ML systems, challenging patent applications,
 * filing a software patent in India, and trademark online infringement/enforcement.
 */

export const KNOWLEDGE_BASE_PART_12 = [
  {
    id: 'kb-ai-ml-patent-eligibility',
    title: 'AI and Machine-Learning Patent Eligibility: Technical Effect, CRI Guidelines and Claim Drafting',
    category: 'Patents',
    jurisdiction: 'Global',
    tags: [
      'ai patent', 'machine learning patent', 'ml patent', 'patent eligibility', 'cri guidelines',
      'healthcare prediction', 'cybersecurity', 'existing algorithm', 'new technical solution',
      'model training', 'inference',
    ],
    summary:
      'Whether AI and machine-learning inventions are patentable, how to show a technical effect beyond the algorithm, and how to draft claims for AI healthcare, cybersecurity and other applied AI systems.',
    sections: [
      {
        heading: 'Patentability of AI and Machine-Learning Systems',
        content:
          'An AI or machine-learning invention is not automatically excluded from patent protection. Patent offices assess whether the invention produces a technical effect beyond the normal electrical interactions of a computer running a program. A system that uses a trained model to solve a technical problem, such as predicting a medical condition from imaging data or detecting a network intrusion, can be patentable where the claims are directed to a technical application and show a technical contribution. Pure mathematical methods, abstract ideas and business methods remain excluded. In India, Section 3(k) bars a computer programme per se, but the CRI guidelines allow patents where the invention demonstrates a tangible technical contribution or hardware-software synergy.',
        guidanceBullets: [
          'Frame the invention as a technical system solving a technical problem, not as a method of doing business or an abstract idea.',
          'Identify the technical effect in the specification and claims, such as improved accuracy, reduced latency, lower power use or better security.',
          'Avoid claiming the algorithm in the abstract; tie it to data acquisition, processing and a concrete technical output.',
        ],
      },
      {
        heading: 'Technical Effect and Existing Algorithms',
        content:
          'Using an existing or well-known algorithm does not by itself defeat patentability. What matters is whether the application of the algorithm produces a new technical solution or a technical effect that was not previously achieved. A new combination of inputs, a novel preprocessing or feature-extraction step, a specific model architecture adapted to a technical constraint, or a new way of integrating the prediction into a technical process can all support patentability. The claim must show how the technical problem is solved, not merely that an algorithm was applied. In India and at the EPO, the technical contribution must be assessed across the whole claim, and non-technical features are ignored for inventive step unless they interact with technical features.',
        guidanceBullets: [
          'Document the baseline and the improvement: what technical result is achieved that prior approaches did not.',
          'Claim the technical integration and application, not the algorithm alone.',
          'Show that the improvement arises from technical features, not from better training data or business logic alone.',
        ],
      },
      {
        heading: 'Drafting AI Patent Claims',
        content:
          'AI patent claims should be drafted at the system and method level, reciting the technical components and their interaction: sensors or data sources, preprocessing, model inference, decision logic and a technical action or output. Dependent claims can cover specific architectures, training procedures tied to technical constraints and deployment configurations. Disclosure should enable reproduction, including the model type, inputs, outputs and performance characteristics, without necessarily disclosing training data. At the USPTO, claims must survive the Alice/Mayo two-step framework by showing a practical application and an inventive concept. At the EPO, the claim must produce a further technical effect. In India, the CRI guidelines require a technical effect and structural system improvement.',
        guidanceBullets: [
          'Draft claims that recite concrete technical steps and their effects, not results or goals.',
          'Include system and method claims, and consider apparatus claims for the deployed device.',
          'Support claims with experiments or benchmarks showing the technical improvement.',
        ],
      },
      {
        heading: 'Healthcare and Cybersecurity AI Examples',
        content:
          'A healthcare prediction system that analyses patient data or medical images to detect a condition and trigger a clinical workflow can be patentable where it improves diagnostic accuracy, reduces false positives or integrates with a medical device. A cybersecurity threat-detection model that processes network traffic or logs to identify anomalies and automatically block or quarantine threats can be patentable where it improves detection speed, reduces false alarms or adapts to novel attacks through a technical mechanism. In both cases, the patentable subject matter is the technical system and its effect, not the abstract idea of predicting or detecting.',
        guidanceBullets: [
          'For healthcare AI, tie the prediction to a technical measurement and a clinical or device-level action.',
          'For cybersecurity AI, emphasise real-time processing, feature extraction from technical signals and automated response.',
          'Avoid over-claiming outcomes such as accuracy percentages without supporting data.',
        ],
      },
    ],
  },
  {
    id: 'kb-patent-opposition-challenge',
    title: 'Challenging a Patent Application: Pre-Grant Opposition, Revocation and Invalidation',
    category: 'Patents',
    jurisdiction: 'Global',
    tags: [
      'patent opposition', 'challenge patent application', 'pre-grant opposition', 'post-grant opposition',
      'revocation', 'invalidation', 'prior art', 'similar invention', 'patent dispute',
    ],
    summary:
      'How to challenge a patent application or granted patent through opposition, revocation and invalidation proceedings, and the evidence and timelines involved.',
    sections: [
      {
        heading: 'Pre-Grant Opposition',
        content:
          'Many jurisdictions allow third parties to oppose a patent application before grant. In India, Section 25(1) allows pre-grant opposition by any person on grounds including prior art, lack of novelty or inventive step, non-patentable subject matter such as Section 3(k), insufficient disclosure and wrongful obtaining. The opponent files a written representation with evidence, and the applicant responds. The Controller then decides whether to grant, refuse or amend the application. Pre-grant opposition is relatively low-cost and is the first opportunity to stop a patent before it issues.',
        guidanceBullets: [
          'File pre-grant opposition as early as possible after publication, before the grant decision.',
          'Base the opposition on documented prior art and specific statutory grounds, not general disagreement.',
          'Prepare claim charts mapping each claim element to the prior art.',
        ],
      },
      {
        heading: 'Post-Grant Opposition and Revocation',
        content:
          'After grant, a patent can be challenged through post-grant opposition or revocation proceedings. In India, Section 25(2) allows post-grant opposition by a person interested within one year of grant. Revocation can also be sought before the IPAB or High Court on broader grounds, including that the invention is not patentable, the patent was obtained wrongfully, or the specification is insufficient. At the EPO, opposition must be filed within nine months of grant. In the US, post-grant review and inter partes review are available before the PTAB. These routes are more formal and evidence-heavy than pre-grant opposition.',
        guidanceBullets: [
          'Track grant dates carefully; opposition windows are short and strictly enforced.',
          'Choose the forum that offers the best grounds and speed for your case.',
          'Budget for expert evidence and technical witnesses in post-grant proceedings.',
        ],
      },
      {
        heading: 'Invalidation and Litigation',
        content:
          'A granted patent can be invalidated in court or before a patent office as a defence to infringement or as a standalone action. Common grounds are lack of novelty, lack of inventive step, insufficient disclosure, added matter and non-patentable subject matter. Successful invalidation removes the patent and can clear the way for your product or service. Litigation is costly and slow, so it is usually a last resort after opposition routes are exhausted or unavailable. Settlement and licensing are common alternatives.',
        guidanceBullets: [
          'Use invalidation as a defence if sued for infringement, not only as an affirmative action.',
          'Preserve evidence of prior art and public use before the patent filing date.',
          'Consider licensing or design-around options alongside invalidation.',
        ],
      },
      {
        heading: 'Evidence and Strategy',
        content:
          'A successful challenge depends on strong, dated evidence: prior-art documents, public disclosures, product manuals, source code, standards and expert testimony. The challenger should also monitor the applicant’s prosecution history for admissions and amendments. Where the application is similar to your existing invention, establish your own earlier filing or public disclosure and consider your own patent or trade-secret position. Legal advice is essential because procedures and deadlines vary by jurisdiction.',
        guidanceBullets: [
          'Build a dated evidence file as soon as you learn of the competing application.',
          'Compare the competing claims against your own disclosure element by element.',
          'Do not delay; many challenge windows run from publication or grant.',
        ],
      },
    ],
  },
  {
    id: 'kb-software-patent-filing-india',
    title: 'Filing a Software Patent Application in India: Forms, Specification, Claims and Evidence',
    category: 'Patents',
    jurisdiction: 'India',
    tags: [
      'file software patent india', 'patent application india', 'forms', 'specification', 'claims',
      'drawings', 'evidence', 'technical description', 'patent documents', 'india',
    ],
    summary:
      'The documents, technical descriptions and evidence required to file a software-related patent application in India, including forms, specification, claims and drawings.',
    sections: [
      {
        heading: 'Core Filing Documents',
        content:
          'A software patent application in India is filed with the Indian Patent Office using Form 1 (application for grant), Form 2 (complete or provisional specification), Form 3 (statement and undertaking under Section 8), Form 5 (declaration as to inventorship) and Form 18 (request for examination). A provisional specification may be filed first to secure a priority date, followed by a complete specification within 12 months. The complete specification must describe the invention and end with claims. Foreign applicants must act through a registered patent agent in India.',
        guidanceBullets: [
          'File a provisional specification first if the invention is still developing, then complete within 12 months.',
          'Use Form 18 promptly to request examination; examination does not start automatically.',
          'Engage a registered Indian patent agent for foreign applicants.',
        ],
      },
      {
        heading: 'Specification and Technical Description',
        content:
          'The specification must describe the invention in sufficient detail to enable a person skilled in the art to perform it, including the technical problem, the solution and the technical effect. For software inventions, describe the system architecture, data flows, algorithms in functional terms, hardware components and the technical improvement achieved. Avoid purely functional or business descriptions. Include background, summary, detailed description and, where applicable, examples and test results. The description must support the claims and demonstrate the technical effect required under Section 3(k) and the CRI guidelines.',
        guidanceBullets: [
          'Describe the technical problem and the technical solution, not just the user benefit.',
          'Include architecture diagrams and data-flow descriptions.',
          'Support claims with benchmarks or experimental results where possible.',
        ],
      },
      {
        heading: 'Claims and Drawings',
        content:
          'Claims define the scope of protection and must be clear, concise and supported by the specification. For software inventions, draft independent claims at the system and method level, reciting technical features and their interaction. Dependent claims can narrow to specific implementations. Drawings or flowcharts are often required to illustrate the system architecture, data flow and process steps. A claim set that is too broad or purely functional risks rejection under Section 3(k) and Section 10(4) for lack of definiteness.',
        guidanceBullets: [
          'Draft claims around technical features and their interaction, not results.',
          'Use flowcharts and architecture diagrams to support the description.',
          'Keep independent claims focused; move detail to dependent claims.',
        ],
      },
      {
        heading: 'Evidence and Supporting Material',
        content:
          'Supporting evidence strengthens a software patent application: experimental results, performance benchmarks, prior-art search reports, technical white papers and, where relevant, evidence of commercial use. For CRI examination, evidence of technical effect, such as improved speed, accuracy or resource use, is valuable. The applicant must also disclose any foreign filings and related applications under Section 8. Maintaining a dated record of development and testing helps respond to office actions on novelty and inventive step.',
        guidanceBullets: [
          'Keep dated records of development, testing and benchmarks.',
          'Disclose corresponding foreign filings under Section 8.',
          'Prepare a prior-art search before filing to refine claims.',
        ],
      },
    ],
  },
  {
    id: 'kb-trademark-online-infringement-enforcement',
    title: 'Online Trademark Infringement: Fake Websites, Counterfeit Goods and Enforcement Remedies',
    category: 'Trademarks',
    jurisdiction: 'Global',
    tags: [
      'fake website', 'trademark infringement', 'counterfeit software', 'brand infringement',
      'domain dispute', 'udrp', 'injunction', 'damages', 'enforcement', 'online infringement',
    ],
    summary:
      'How to stop a fake website using a registered trademark and logo, and how to report and challenge counterfeit software products sold under a brand name.',
    sections: [
      {
        heading: 'Fake Websites and Online Impersonation',
        content:
          'A fake website using a registered trademark and logo is trademark infringement and passing off. The brand owner can send a cease-and-desist notice, file a UDRP or national domain dispute complaint to transfer or cancel the domain, and seek injunctive relief and damages in court. Evidence of consumer confusion, the similarity of marks and the bad faith of the registrant strengthens the case. Platform takedown notices to hosting providers and search engines can also remove the site quickly while legal proceedings are pending.',
        guidanceBullets: [
          'Collect screenshots, WHOIS data and consumer reports of confusion before acting.',
          'Send a cease-and-desist notice and file a UDRP complaint in parallel for speed.',
          'Use hosting-provider and search-engine takedown routes for interim relief.',
        ],
      },
      {
        heading: 'Counterfeit Software Products',
        content:
          'Selling counterfeit software under a brand name infringes the trademark and often copyright and design rights. The brand owner can report the seller to marketplaces and payment providers, seek takedowns of listings, and pursue civil remedies including injunctions, damages or an account of profits, delivery-up and destruction of infringing goods. Criminal complaints may be available for large-scale counterfeiting. Border measures can stop imported counterfeit media. Evidence of the genuine product, the counterfeit and the seller’s conduct is essential.',
        guidanceBullets: [
          'Report counterfeit listings to the marketplace and payment provider with proof of registration.',
          'Preserve purchase records and comparison evidence of genuine versus counterfeit goods.',
          'Consider criminal complaints and customs recordal for repeat or large-scale infringement.',
        ],
      },
      {
        heading: 'Remedies and Enforcement Strategy',
        content:
          'Trademark remedies include interim and permanent injunctions, damages or an account of profits, delivery-up and destruction, and costs. Oppositions and cancellations are administrative routes that are cheaper and faster than litigation. For cross-border infringement, the Madrid Protocol, customs recordal and coordinated enforcement across jurisdictions are useful. The choice between a quick takedown and full litigation depends on the scale of harm, the defendant’s identity and the strength of the registration.',
        guidanceBullets: [
          'Start with takedowns and cease-and-desist for speed, then escalate to litigation if needed.',
          'Use customs recordal and border measures for imported counterfeit goods.',
          'Maintain a strong registration portfolio across key Nice classes for software.',
        ],
      },
    ],
  },
  {
    id: 'kb-trademark-registration-india-brand',
    title: 'Trademark Registration in India: Process, Classes, Rejection and Brand Protection for Software Products',
    category: 'Trademarks',
    jurisdiction: 'India',
    tags: [
      'trademark registration india', 'register trademark', 'brand name', 'logo protection',
      'trademark rejected', 'similar mark', 'opposition', 'nice class 9', 'nice class 42',
      'software product brand', 'appeal',
    ],
    summary:
      'How to register and protect a name, logo and brand identity for a software product in India, and the options when an application is rejected because of a similar mark.',
    sections: [
      {
        heading: 'Registration Process in India',
        content:
          'A trademark in India is filed with the Trade Marks Registry under the Trade Marks Act, 1999 and the Trade Marks Rules, 2017. The process includes filing, examination, publication in the Trade Marks Journal, opposition window and registration. Software products are usually filed in Nice Class 9 for downloadable software and Class 42 for SaaS and cloud services. A search before filing reduces the risk of conflict. Registration gives exclusive rights and stronger enforcement remedies.',
        guidanceBullets: [
          'Conduct a clearance search before filing to reduce conflict risk.',
          'File in Class 9 and Class 42 for software and SaaS offerings.',
          'Monitor the Journal and respond promptly to examination reports.',
        ],
      },
      {
        heading: 'Challenging a Rejection for a Similar Mark',
        content:
          'If an application is rejected because of a similar mark, the applicant can respond to the examination report with arguments distinguishing the marks, amend the specification or classes, or appeal to the Intellectual Property Appellate Board or the High Court. The applicant can also seek consent or a coexistence agreement from the owner of the conflicting mark. Opposition by a third party after publication can be defended on similar grounds. The outcome depends on the similarity of marks, goods and services, and the distinctiveness of the mark.',
        guidanceBullets: [
          'Respond to examination reports with evidence of distinctiveness and differences in marks and goods.',
          'Consider consent or coexistence agreements where the conflict is manageable.',
          'Appeal adverse decisions within the prescribed time limits.',
        ],
      },
      {
        heading: 'Protecting Brand Identity',
        content:
          'Beyond registration, brand protection includes monitoring for confusingly similar marks, enforcing against counterfeiters and domain squatters, and maintaining use to avoid non-use cancellation. A strong, coined or suggestive mark receives broader protection than a descriptive name. Consistent use, recordal of assignments and licences, and portfolio management across jurisdictions strengthen protection. For software startups, early registration in key markets is important because rebranding later is costly.',
        guidanceBullets: [
          'Choose coined or suggestive marks for stronger protection.',
          'Monitor and enforce against similar marks and counterfeit goods.',
          'File in key markets early to avoid rebranding costs.',
        ],
      },
    ],
  },
];
