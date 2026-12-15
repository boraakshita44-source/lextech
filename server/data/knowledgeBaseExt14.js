/**
 * Extended curated knowledge base, part 14.
 * Copyright ownership of software and copyright infringement remedies across
 * India, the US, the UK and the EU, including freelancers, employees and
 * digital platforms.
 */

export const KNOWLEDGE_BASE_PART_14 = [
  {
    id: 'kb-copyright-ownership-software',
    title: 'Copyright Ownership of Software: Freelancers, Employees and Work Made for Hire',
    category: 'Copyright',
    jurisdiction: 'India/US/UK/EU',
    tags: [
      'copyright ownership', 'freelancer', 'contractor', 'employee', 'work made for hire',
      'assignment', 'section 17', 'section 18', 'section 19', '17 usc 101', '17 usc 201',
      '17 usc 204', 'cdpa 1988', 'moral rights', 'source code ownership',
    ,
      'Can a company use software without owning copyright?',
      'A designer creates a logo for a business without signing an ownership agreement. Who owns it?'],
    summary:
      'Who owns copyright in software created by freelancers, employees and contractors under Indian Copyright Act Sections 17-19, US Copyright Act Sections 101, 201 and 204, and UK CDPA 1988, and how to obtain ownership after development.',
    localizedSummaries: {
      en: 'Copyright in software is owned by the author by default. Paying a freelancer does not automatically transfer copyright. Under US law, software by an independent contractor is a work made for hire only in limited cases, so a written assignment is usually required. Indian and UK law likewise require express assignment. Employers may own employee works created in the course of employment, subject to contract and local rules.',
    },
    sections: [
      {
        heading: 'Default Ownership and the Freelancer Problem',
        content:
          'Under the Indian Copyright Act, 1957, Section 17 makes the author the first owner of copyright, with exceptions for works made in the course of employment and commissioned works. Under 17 U.S.C. Sections 101 and 201, a work made for hire is owned by the employer or commissioning party, but software written by an independent contractor is a work made for hire only if it falls within the statutory categories and there is a written agreement. Under the UK Copyright, Designs and Patents Act 1988, copyright in a work created by an employee in the course of employment generally belongs to the employer, while a freelancer retains copyright unless there is an express assignment. Therefore, where a client hires a freelance developer and never signs an IP ownership agreement, the freelancer usually retains copyright in the source code; the client receives at most an implied licence to use the delivered software.',
        guidanceBullets: [
          'Put an express written copyright assignment in the statement of work or master services agreement.',
          'Use present-tense assignment language such as "hereby assigns all right, title and interest".',
          'Do not assume payment alone transfers copyright.',
        ],
      },
      {
        heading: 'Obtaining Ownership After Development',
        content:
          'If ownership was not assigned before development, it can be fixed afterwards by a written assignment. Under 17 U.S.C. Section 204, a transfer of copyright ownership must be in writing and signed by the owner. Under Indian Copyright Act Sections 18 and 19, assignment must be in writing, specify the rights, territory, duration and royalty, and be signed; an assignment of future works is possible only if the work comes into existence. UK law also requires a written assignment signed by or on behalf of the assignor. A verbal IP ownership agreement is generally not enforceable as an assignment, although it may support an implied licence or estoppel in limited cases. Moral rights may remain with the author even after assignment, depending on jurisdiction.',
        guidanceBullets: [
          'Execute a retroactive assignment covering all past and future versions of the code.',
          'Record the assignment in your IP register with date, parties and scope.',
          'Obtain waivers of moral rights where permitted and needed for commercial exploitation.',
        ],
      },
      {
        heading: 'Employee-Created Software',
        content:
          'Software developed by an employee within the scope of employment is generally owned by the employer under Indian Section 17, US work-made-for-hire doctrine and UK CDPA Section 11, subject to contract and statutory exceptions. Work created outside assigned duties, using personal equipment or on personal time, may belong to the employee unless the contract provides otherwise. Clear employment agreements, invention-assignment clauses and confidentiality obligations reduce disputes. University or grant-funded work may be subject to institutional IP policies.',
        guidanceBullets: [
          'Define scope of employment and IP ownership in the employment contract.',
          'Use present-tense assignment clauses for all employee-created IP.',
          'Review moonlighting and side-project policies before relying on employee inventions.',
        ],
      },
    ],
  },
  {
    id: 'kb-copyright-infringement-remedies',
    title: 'Copyright Infringement Remedies and Digital Platform Disputes',
    category: 'Copyright',
    jurisdiction: 'US/India/UK/EU',
    tags: [
      'copyright infringement', 'remedies', 'injunction', 'damages', 'dmca', 'section 512',
      'section 1201', 'takedown', 'counter notice', 'platform', 'instagram', 'youtube', 'website',
    ,
      'Someone copied my mobile application. What can I do?',
      'A former employee copied company source code before leaving. What can the company do?'],
    summary:
      'Remedies for copyright infringement of software, websites and apps, including DMCA Sections 512 and 1201, Indian Copyright Act remedies, UK enforcement and platform takedown and counter-notice procedures.',
    localizedSummaries: {
      en: 'Copyright infringement remedies include injunctions, damages or accounts of profits, delivery up and destruction of infringing copies, and costs. Online infringement is addressed through notice-and-takedown regimes such as DMCA Section 512, while Section 1201 protects technological protection measures. Platforms such as YouTube, Instagram and Meta have their own complaint, counter-notice and appeal procedures.',
    },
    sections: [
      {
        heading: 'Infringement of Software, Websites and Apps',
        content:
          'Copying protected expression in source code, HTML, CSS, JavaScript, images, text or audiovisual content can constitute copyright infringement. Remedies vary by jurisdiction but commonly include interim and final injunctions, damages or an account of profits, delivery up and destruction, and costs. In the US, registration affects the availability of statutory damages and attorney fees. In India, the Copyright Act provides civil remedies including injunctions, damages and delivery up, and criminal penalties in appropriate cases. In the UK, remedies include injunctions, damages or an account of profits, and delivery up. Copying functional ideas, algorithms or APIs is generally not infringement of copyright, although it may raise other issues.',
        guidanceBullets: [
          'Preserve evidence of the original work, creation date and the infringing copy.',
          'Register copyright where registration improves enforcement.',
          'Distinguish copying of protected expression from independent implementation.',
        ],
      },
      {
        heading: 'DMCA Sections 512 and 1201',
        content:
          'Section 512 of the US Copyright Act provides safe-harbour limitations for online service providers that respond expeditiously to valid takedown notices, designate an agent and maintain a repeat-infringer policy. A valid notice must identify the work, the infringing material and its location, and include the required statements. The target may submit a counter-notice, after which the material is restored unless the claimant sues. Section 1201 prohibits circumventing technological protection measures and trafficking in circumvention tools, subject to limited exceptions. A bad-faith notice can create liability under Section 512(f).',
        guidanceBullets: [
          'Send accurate, specific notices and keep evidence of infringement.',
          'Use counter-notices where the removal is mistaken or the use is authorised.',
          'Do not circumvent DRM or access controls without checking the exceptions.',
        ],
      },
      {
        heading: 'Digital Platform Procedures',
        content:
          'Platforms such as YouTube, Instagram, Meta and GitHub apply their own copyright complaint, counter-notice and appeal procedures in addition to statutory regimes. A copyright strike, account disablement or repository takedown can often be challenged through the platform process. Outcomes depend on the platform rules, the evidence submitted and whether the claimant pursues further action. Platform procedures do not replace court remedies, and a platform decision is not a legal determination of infringement.',
        guidanceBullets: [
          'Use the platform appeal or counter-notice route promptly.',
          'Keep copies of notices, responses and timestamps.',
          'Seek legal advice before escalating to litigation.',
        ],
      },
    ],
  },
  {
    id: 'kb-oss-enforcement',
    title: 'Open-Source Licence Enforcement and Remedies',
    category: 'Open Source',
    jurisdiction: 'Global',
    tags: [
      'open source enforcement', 'licence violation', 'gpl enforcement', 'remedies', 'injunction',
      'damages', 'cure', 'compliance', 'open source litigation',
    ,
      'What happens if I violate an open-source licence?',
      'Are open-source licences enforceable in court?'],
    summary:
      'How open-source licences are enforced, including termination, cure periods, injunctions, damages and practical remediation for licence violations.',
    localizedSummaries: {
      en: 'Open-source licences are copyright licences. Violations can lead to termination of the licence, injunctive relief and damages. Many licences provide a cure period. Practical remediation includes auditing dependencies, replacing code, publishing required source and documenting compliance.',
    },
    sections: [
      {
        heading: 'Enforcement Mechanisms',
        content:
          'Open-source licences are enforced as copyright licences. A violation can result in termination of the licence, injunctive relief, damages or an account of profits, and orders to comply. Enforcement may be brought by the copyright holder or, in some projects, by a foundation or Conservancy. Courts have recognised the enforceability of open-source licences, including GPL, in multiple jurisdictions.',
        guidanceBullets: [
          'Treat a licence violation as a copyright issue, not only a contract issue.',
          'Engage counsel early for large-scale or wilful violations.',
          'Preserve evidence of the licensed code and the infringing distribution.',
        ],
      },
      {
        heading: 'Cure and Remediation',
        content:
          'Many open-source licences provide a cure period or automatic reinstatement if the violation is corrected. Remediation typically involves auditing dependencies, removing or replacing non-compliant code, publishing required source code and attribution, and documenting the fix. A prompt, good-faith cure can avoid litigation and reduce damages.',
        guidanceBullets: [
          'Run an OSS audit and generate an SBOM before release.',
          'Replace copyleft code with permissive alternatives where needed.',
          'Publish source and notices promptly to cure violations.',
        ],
      },
    ],
  },
];
