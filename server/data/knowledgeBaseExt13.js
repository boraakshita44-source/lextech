/**
 * Extended curated knowledge base, part 13.
 * Conflicting independent inventions: first-to-file, priority, novelty and
 * entitlement across WIPO, the Paris Convention, India, the US and the EPC.
 */

export const KNOWLEDGE_BASE_PART_13 = [
  {
    id: 'kb-wipo-first-to-file-priority',
    title: 'WIPO – First-to-File Patent System and Patent Priority',
    category: 'Patents',
    jurisdiction: 'Global',
    tags: [
      'first to file', 'first inventor to file', 'priority', 'wipo', 'independent invention',
      'conflicting applications', 'novelty', 'patent priority', 'priority date', 'pct',
    ],
    summary:
      'How first-to-file patent systems resolve conflicts between independent inventors, including when two different companies patent similar inventions, and how patent priority dates determine who is entitled to a patent.',
    localizedSummaries: {
      en: 'Under a first-to-file (or first-inventor-to-file) system, when two inventors independently develop the same technology, the inventor who first files a patent application (or first files with a valid priority claim) is generally entitled to the patent. An independent later inventor is usually not entitled, even if they invented earlier, unless a grace period or other exception applies. Patent priority dates fix the relevant point in time for novelty and for resolving conflicting applications.',
    },
    sections: [
      {
        heading: 'First-to-File vs. First-to-Invent',
        content:
          'Most major patent offices now operate on a first-to-file or first-inventor-to-file basis. Under such a system, the date of filing (or the priority date of the first application) is the decisive factor in a conflict between two applications for the same invention. The system rewards prompt filing and clear documentation, and it avoids the evidentiary disputes that arise when trying to prove who invented first. An inventor who delays filing risks losing rights to an independent inventor who files earlier, even if the first inventor conceived the invention earlier.',
        guidanceBullets: [
          'File as early as possible after a complete invention is made; do not wait for perfecting experiments or commercial launch.',
          'Keep dated invention records, but treat them as supporting evidence rather than a substitute for prompt filing.',
          'Use a provisional or priority application to secure an early filing date while continuing development.',
        ],
      },
      {
        heading: 'Resolving Conflicting Applications',
        content:
          'When two applications claim the same invention, patent offices compare their priority dates. The application with the earlier priority date is examined as the first application; the later application is usually refused or must be amended to exclude the already-claimed subject matter, unless the later applicant can show entitlement to the invention. Independent creation is not a defence in a first-to-file system: an independent inventor who files later is generally barred by the earlier-filed application as prior art or as a conflicting claim.',
        guidanceBullets: [
          'Search for conflicting and prior-filed applications before filing, especially in fast-moving technical fields.',
          'Consider claim scope carefully to avoid overlap with earlier-filed applications by others.',
          'Track competitors\' published applications to anticipate conflicts and design-arounds.',
        ],
      },
      {
        heading: 'Priority Date and International Filing',
        content:
          'The priority date is the date of the first application for the invention. Under the Paris Convention, a later filing in another member country can claim the priority date of the first filing, provided it is made within the priority period (12 months for patents). This lets an inventor file in one country first and then extend protection internationally without losing the benefit of the early date. The PCT route (WIPO) provides a unified international application that can later enter national phases, preserving the priority date.',
        guidanceBullets: [
          'File the first (priority) application in the country where protection is most urgent or where the invention is first disclosed.',
          'Claim priority correctly and within the 12-month window; missing the window forfeits the early date.',
          'Use the PCT to defer national-phase costs while preserving the priority date.',
        ],
      },
    ],
  },
  {
    id: 'kb-paris-convention-article4-priority',
    title: 'Paris Convention – Article 4 (Right of Priority)',
    category: 'Patents',
    jurisdiction: 'Global',
    tags: [
      'paris convention', 'article 4', 'right of priority', 'priority period', '12 months',
      'independent invention', 'conflicting applications', 'patent priority',
    ],
    summary:
      'The Paris Convention right of priority: a first patent filing in one member country supports later filings in other member countries within 12 months, treated as filed on the priority date, and protects the first applicant against independent inventors who later file for the same invention.',
    localizedSummaries: {
      en: 'Article 4 of the Paris Convention grants a right of priority: a patent application filed in one member country supports a later filing for the same invention in another member country, provided the later filing is made within 12 months, and the later filing is treated as if it had been filed on the date of the first filing. This prevents independent later filers or intervening disclosures from defeating the first applicant\'s rights.',
    },
    sections: [
      {
        heading: 'Right of Priority (Article 4)',
        content:
          'Any person who has duly filed a patent application in one Paris Convention member country, or their successor in title, enjoys a right of priority for filing in other member countries. The later application is, for novelty and inventive step, treated as if filed on the priority date of the first application. The priority period for patents is 12 months from the first filing. The invention claimed in the later application must be the same as that disclosed in the first application.',
        guidanceBullets: [
          'Keep the first application as the priority document; it must disclose the invention claimed later.',
          'File the subsequent applications before the 12-month priority period expires.',
          'Ensure the claims in the later application correspond to the disclosure of the priority application.',
        ],
      },
      {
        heading: 'Effect on Conflicting Independent Inventions',
        content:
          'The right of priority means that an inventor who files first in one member country can secure the benefit of that date worldwide, even against an independent inventor who files later in another country for the same technology. An intervening publication or independent filing after the priority date but before the later filing does not destroy novelty for the priority claimant, provided the priority claim is valid. This is the mechanism by which the first applicant wins a conflict with a later independent inventor and resolves conflicting applications.',
        guidanceBullets: [
          'Validate the priority claim carefully; a defective claim can expose the application to intervening prior art.',
          'Do not add new matter in the later application that was not in the priority document.',
          'Consider filing in all key markets within the priority period.',
        ],
      },
    ],
  },
  {
    id: 'kb-india-patents-act-11-13-priority-novelty',
    title: 'Indian Patents Act, 1970 – Sections 11 and 13 (Priority Date and Anticipation)',
    category: 'Patents',
    jurisdiction: 'India',
    tags: [
      'india', 'indian patents act', 'section 11', 'section 13', 'priority date',
      'anticipation', 'novelty', 'first to file', 'conflicting applications', 'prior claim',
    ],
    summary:
      'Indian Patents Act Sections 11 and 13: how priority dates are fixed and how an application is examined for anticipation, including prior claims by others, conflicting applications and independent inventors claiming the same invention.',
    localizedSummaries: {
      en: 'Section 11 of the Indian Patents Act fixes the priority date of claims, including for convention applications claiming foreign priority. Section 13 requires the examiner to search for anticipation by previous publication and by prior claim. An invention already claimed in an earlier Indian application with an earlier priority date can defeat a later application, so in a conflict between independent inventors the first to file (with the earlier priority date) prevails.',
    },
    sections: [
      {
        heading: 'Section 11 – Priority Date of Claims',
        content:
          'Section 11 determines the priority date of each claim of a complete specification. For an ordinary application the priority date is the date of filing of the complete specification; for a convention application claiming priority from a foreign filing, the priority date is the date of that first foreign filing (within the Paris Convention period). For a provisional application followed by a complete application, the priority date is the date of the provisional filing. The priority date is the benchmark against which novelty and inventive step are assessed.',
        guidanceBullets: [
          'File a provisional application to secure an early priority date, then file the complete specification within 12 months.',
          'Claim foreign priority within the prescribed period and with the required documents.',
          'Ensure every claim is supported by the priority document to retain the early date.',
        ],
      },
      {
        heading: 'Section 13 – Search for Anticipation',
        content:
          'Section 13 requires the examiner to conduct a search for anticipation by previous publication and by prior claim. The examiner checks whether the invention was anticipated by documents published before the priority date and whether it was claimed in an earlier Indian patent application with an earlier priority date. A prior claim by another applicant can lead to refusal or amendment of the later application. Thus, in a conflict between two independent inventors, including where an application overlaps with an earlier unpublished application, the one with the earlier priority date generally prevails; the later application may be refused or narrowed for lack of novelty over the earlier prior claim.',
        guidanceBullets: [
          'Conduct a novelty search covering Indian and foreign prior applications before filing.',
          'Avoid claiming subject matter already claimed in an earlier-filed application by another party.',
          'Respond to anticipation objections with amendments or arguments distinguishing the claims.',
        ],
      },
    ],
  },
  {
    id: 'kb-us-patent-act-102-novelty',
    title: 'US Patent Act – 35 U.S.C. § 102 (Novelty and Conflicting Applications)',
    category: 'Patents',
    jurisdiction: 'US',
    tags: [
      'us patent', '35 usc 102', 'novelty', 'prior art', 'first inventor to file', 'aia',
      'conflicting applications', 'independent invention', 'grace period', 'effective filing date',
    ],
    summary:
      '35 U.S.C. § 102 defines novelty and prior art under the AIA first-inventor-to-file system, including conflicting applications by others and when two different companies patent similar inventions.',
    localizedSummaries: {
      en: 'Under the AIA first-inventor-to-file system, 35 U.S.C. § 102 bars a patent if the invention was patented, described in a printed publication, in public use, on sale, or otherwise available to the public before the effective filing date, or if it was described in a patent or application by another with an earlier effective filing date. An independent later inventor is therefore generally not entitled when an earlier-filed application by another covers the same invention, subject to a limited one-year grace period for the inventor\'s own disclosures.',
    },
    sections: [
      {
        heading: 'Prior Art Under § 102(a)',
        content:
          'Section 102(a) provides that a person is not entitled to a patent if the claimed invention was patented, described in a printed publication, or in public use, on sale, or otherwise available to the public before the effective filing date of the claimed invention. This sets the baseline for novelty: the invention must not have been publicly available before the applicant\'s filing date.',
        guidanceBullets: [
          'Establish the effective filing date early, including any priority claim.',
          'Avoid public disclosures before filing unless relying on the grace period.',
          'Document the filing date and priority chain for enforcement and validity.',
        ],
      },
      {
        heading: 'Conflicting Applications by Others (§ 102(a)(2))',
        content:
          'Section 102(a)(2) provides that a person is not entitled to a patent if the claimed invention was described in a patent or in an application published or deemed published that was effectively filed before the effective filing date of the claimed invention, by another who did not abandon, suppress, or conceal it. In a conflict between two independent inventors, including where a startup application overlaps with an earlier unpublished application, the one with the earlier effective filing date generally prevails; the later application is rejected for lack of novelty over the earlier-filed application.',
        guidanceBullets: [
          'Conduct a pre-filing search of US patents and published applications.',
          'File promptly to secure an early effective filing date.',
          'Consider design-arounds or narrower claims if an earlier-filed application overlaps.',
        ],
      },
      {
        heading: 'Grace Period and Exceptions',
        content:
          'Section 102(b) provides exceptions, including a one-year grace period for disclosures made by the inventor or obtained from the inventor before the effective filing date, and for certain disclosures in applications and patents. These exceptions protect the inventor\'s own disclosures but do not rescue a later independent inventor facing an earlier-filed application by another. Derivation (§ 102(f) under prior law) and obviousness-type double patenting are separate doctrines that can also defeat a later claim.',
        guidanceBullets: [
          'Do not rely on the grace period for third-party or competitor disclosures.',
          'Keep invention records and filing dates to prove entitlement and priority.',
          'Seek advice on derivation or double-patenting issues in conflicts.',
        ],
      },
    ],
  },
  {
    id: 'kb-epc-article-60-54-novelty',
    title: 'European Patent Convention – Article 60 (Right to Patent) and Article 54 (Novelty)',
    category: 'Patents',
    jurisdiction: 'EU',
    tags: [
      'epc', 'article 60', 'article 54', 'novelty', 'right to patent', 'entitlement',
      'first to file', 'conflicting applications', 'european patent', 'state of the art',
    ],
    summary:
      'EPC Article 60 (who is entitled to a European patent) and Article 54 (novelty, including earlier European applications) and how they resolve conflicts between independent inventors, including when two different companies patent similar inventions.',
    localizedSummaries: {
      en: 'Under the EPC, Article 60 provides that the right to a European patent belongs to the inventor or their successor in title, and Article 54 requires the invention to be new, with the state of the art including everything made available to the public before the filing date and, under Article 54(3), the content of earlier European applications. In a conflict between independent inventors, the earlier-filed European application destroys the novelty of the later one.',
    },
    sections: [
      {
        heading: 'Article 60 – Right to a European Patent',
        content:
          'Article 60 EPC provides that the right to a European patent belongs to the inventor or their successor in title. If two or more persons have made an invention independently, the right belongs to the person who first filed a European patent application (or, where applicable, the person entitled under national law or a final decision). The EPC is a first-to-file system for resolving such conflicts at the European level.',
        guidanceBullets: [
          'File promptly; the first European filing secures the right against independent inventors.',
          'Resolve entitlement disputes before or during prosecution; the EPO can transfer the application to the entitled person.',
          'Keep assignment and employment records to establish title.',
        ],
      },
      {
        heading: 'Article 54 – Novelty',
        content:
          'Article 54 EPC requires that the invention be new: it must not form part of the state of the art, which comprises everything made available to the public by written or oral description, by use, or in any other way, before the date of filing of the European patent application. Under Article 54(3), the content of European patent applications with an earlier filing or priority date (and not yet published at the filing date) also counts as prior art for novelty. This means an earlier-filed European application by another independent inventor, including an earlier unpublished application, can destroy the novelty of a later application.',
        guidanceBullets: [
          'Search the EPO register and published applications for conflicting earlier filings.',
          'File early to avoid being defeated by an earlier-filed application.',
          'Amend claims to exclude subject matter anticipated by an earlier application.',
        ],
      },
      {
        heading: 'Practical Outcome for Independent Inventors',
        content:
          'In practice, when two independent inventors file European applications for the same invention, the one with the earlier filing or priority date wins; the later application is refused for lack of novelty over the earlier one. The later inventor may still obtain protection for non-overlapping improvements or alternative embodiments. Entitlement proceedings under Article 60 can transfer rights where the later filer is the true inventor, but mere independent creation does not defeat an earlier filing.',
        guidanceBullets: [
          'Consider filing a priority application and then the European application within the priority period.',
          'Monitor competitors\' European applications for conflicts.',
          'Seek legal advice on entitlement or opposition in case of a dispute.',
        ],
      },
    ],
  },
];
