/**
 * Extended curated knowledge base, part 11.
 * Platform enforcement: Instagram/Meta copyright complaints and account
 * disablement; GitHub DMCA takedowns and counter-notices.
 *
 * Statements mirror the official Meta/Instagram Help Center and GitHub Docs
 * pages recorded in server/data/sources.js. Platform policy is described as
 * platform policy, not as statute.
 */

export const KNOWLEDGE_BASE_PART_11 = [
  {
    id: 'kb-instagram-meta-copyright',
    title: 'Instagram and Meta Copyright Complaints, Account Disablement and Appeals (Official Policy)',
    category: 'Platform Enforcement',
    jurisdiction: 'Global',
    tags: [
      'instagram',
      'meta',
      'facebook',
      'copyright complaint',
      'copyright infringement',
      'disabled account',
      'account disabled',
      'appeal',
      'reinstatement',
      'counter notification',
      'dmca',
      'takedown',
    ],
    summary:
      'How Meta/Instagram handles copyright complaints, how content is removed or an account is disabled, and the official appeal and counter-notification routes for reinstating content or an account.',
    sections: [
      {
        heading: 'Copyright Complaints on Instagram and Meta Platforms',
        content:
          'On Instagram and other Meta platforms a copyright complaint is a report that content uses protected work without permission. Meta reviews the report and, if it appears valid, removes the content or disables the account. A complaint is not the same as a Content ID claim: it is a legal notice under copyright law, and the reported content is taken down rather than monetised or restricted. Meta notifies the affected user of the removal and of the options to respond. Repeated or severe infringement can lead to account disablement even where individual posts were removed.',
        guidanceBullets: [
          'Treat any copyright complaint as a legal notice, not a routine moderation action: the content is removed, not merely restricted.',
          'Read the notification email and in-app notice carefully; they identify the removed content and the available response options.',
          'Keep records of licences, permissions and creation dates for any asset you post, including music and images.',
        ],
      },
      {
        heading: 'Account Disablement and Disabling of Instagram Business Accounts',
        content:
          'An Instagram account can be disabled when Meta determines that it repeatedly or seriously infringes copyright, or when a single complaint is severe enough. Disabling removes access to the account and its content. Business accounts are subject to the same copyright rules as personal accounts; a business account being disabled does not by itself create a separate review track. Meta may also restrict features or remove specific content without disabling the whole account. The decision and the available appeal route are communicated through the in-app notice and email.',
        guidanceBullets: [
          'Do not create a new account to work around a disablement; Meta links accounts and that can extend the disablement.',
          'Document the disablement notice, the date, and the content at issue before the appeal window closes.',
          'If the account is a business asset, secure alternate access to followers and data exports where possible.',
        ],
      },
      {
        heading: 'Appealing a Disabled Account or Removed Content',
        content:
          'Meta provides an appeal route for disabled accounts and removed content. The affected user submits an appeal through the in-app flow or the link in the notification, explaining why the removal or disablement was a mistake, for example that the content was original, licensed, or qualifies for an exception. Meta reviews the appeal and may reinstate the content or account if it agrees. There is no guaranteed reinstatement and no fixed deadline is published; the outcome depends on Meta review and on whether the complainant maintains the claim. Where the complaint is a valid copyright notice, the appeal is assessed against copyright law and Meta policy.',
        guidanceBullets: [
          'Appeal only when you can state concretely why the removal or disablement was a mistake; a vague objection is unlikely to succeed.',
          'Include evidence of permission or originality, such as licences, contracts or creation records, with the appeal.',
          'Do not resubmit the same appeal repeatedly; use the official flow and wait for the review outcome.',
        ],
      },
      {
        heading: 'Counter Notification and Retraction on Meta Platforms',
        content:
          'Where content was removed following a copyright notice, the user may submit a counter notification asserting that the removal was a mistake or misidentification, including content that qualifies for an exception. Meta shares the counter notification with the complainant, who then has a window to show evidence of legal action; if no such evidence is provided, the content may be restored. Alternatively, the complainant can retract the notice, which resolves the matter without a legal process. A counter notification is a legal step and includes consent to jurisdiction, so it should be filed only with a genuine basis.',
        guidanceBullets: [
          'Use a counter notification only where you believe the removal was a mistake or misidentification, not merely because you disagree with the complainant.',
          'Ask the complainant for a retraction in parallel; a retraction resolves the matter without waiting for the response window.',
          'Never submit false information in a counter notification; misuse can lead to account termination and legal consequences.',
        ],
      },
    ],
  },
  {
    id: 'kb-github-dmca',
    title: 'GitHub DMCA Takedowns, Counter-Notices and Repository Restoration (Official Policy)',
    category: 'Platform Enforcement',
    jurisdiction: 'Global',
    tags: [
      'github',
      'dmca',
      'takedown',
      'counter notice',
      'repository removed',
      'repository restoration',
      'copyright',
      'notice',
      'appeal',
      'reinstatement',
    ],
    summary:
      'How GitHub handles DMCA takedown notices, how a repository is disabled or removed, and the official counter-notice and restoration process.',
    sections: [
      {
        heading: 'DMCA Takedown Notices on GitHub',
        content:
          'GitHub processes copyright takedown notices under the DMCA. A valid notice identifies the copyrighted work, the infringing material and its location, provides contact information, states a good-faith belief that the use is unauthorised, and is signed under penalty of perjury. GitHub reviews the notice and, if it appears valid, disables or removes the reported content or repository. GitHub publishes these notices (with personal information redacted) in its public DMCA repository. A notice is a legal step, and misrepresentation in a notice can create liability for the submitter under section 512(f).',
        guidanceBullets: [
          'A takedown notice must identify the work, the infringing material and its location, and be signed under penalty of perjury; an incomplete notice may be rejected.',
          'Review the published notice in GitHub’s DMCA repository to understand exactly what was claimed.',
          'Keep your own records of licences and authorship for any code that is subject to a notice.',
        ],
      },
      {
        heading: 'Repository Disablement and Removal',
        content:
          'When GitHub disables a repository following a DMCA notice, the repository and its contents become inaccessible. The maintainer is notified and given the opportunity to respond. GitHub may disable the entire repository even where only part of it is at issue, and may also restrict forks and related content. The disablement remains in place while the notice is unresolved. Repeated or egregious infringement can lead to stronger account-level action. The decision and the response options are communicated through the notification and the repository page.',
        guidanceBullets: [
          'Do not re-upload the same content to another repository while a notice is pending; that can escalate the matter.',
          'Preserve a local copy and your own authorship records before the repository becomes inaccessible.',
          'Check whether only part of the repository is at issue; a narrower fix may be possible in the response.',
        ],
      },
      {
        heading: 'Counter-Notice and Restoration',
        content:
          'The affected user may submit a counter-notice asserting that the removal was a mistake or misidentification, including where the use is authorised or qualifies for an exception. GitHub shares the counter-notice with the complainant, who then has a window to show evidence of legal action; if no such evidence is provided, GitHub restores the content. A counter-notice is a legal step and includes consent to jurisdiction, so it should be filed only with a genuine basis. Alternatively, the complainant can retract the notice, which resolves the matter without a legal process. GitHub publishes counter-notices in its DMCA repository as well.',
        guidanceBullets: [
          'File a counter-notice only where you believe the removal was a mistake or misidentification, not merely because you disagree with the complainant.',
          'Ask the complainant for a retraction in parallel; a retraction resolves the matter without waiting for the response window.',
          'Never submit false information in a counter-notice; misuse can lead to account consequences and legal liability.',
        ],
      },
      {
        heading: 'Restoration Timeline and Limits',
        content:
          'GitHub restores disabled content after the counter-notice response window passes without evidence of legal action from the complainant. There is no guaranteed restoration: if the complainant files suit, the content may remain disabled, and the outcome can be reassessed after a court decision. GitHub publishes no fixed deadline for review outcomes beyond the statutory response window. Where a repository stays disabled, the maintainer retains their own copy of the code but cannot host it on GitHub under the disputed content.',
        guidanceBullets: [
          'Do not expect instant restoration; the response window must run first and reinstatement is discretionary.',
          'If the complainant sues, the content may remain disabled while litigation is ongoing.',
          'Keep an independent backup of the repository so work can continue regardless of the hosting outcome.',
        ],
      },
    ],
  },
];
