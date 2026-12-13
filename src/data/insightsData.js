/**
 * Sample legal insights & educational articles.
 * Marked as editable demonstration content for B.O Akuta & Co.
 */
export const INSIGHTS_ARTICLES = [
  {
    slug: 'essential-property-due-diligence-asaba',
    category: 'Property Law Information',
    title: 'Key Due Diligence Steps Before Purchasing Land in Asaba & Delta State',
    date: 'Sample Article · Editable Content',
    readTime: '5 min read',
    excerpt:
      'An educational overview of why verifying root of title, survey plans, and family or corporate authority is vital before completing any land purchase.',
    content: [
      'Acquiring land or commercial property in Asaba and across Delta State is a significant investment. Yet many disputes arise not from bad faith alone, but from rushing past foundational legal checks prior to payment.',
      'Before signing a Contract of Sale or transferring consideration, prospective buyers should ensure a qualified legal practitioner verifies the seller’s root of title—whether covered by a Certificate of Occupancy, registered Deed of Assignment, or customary title history.',
      'Equally important is charting the survey plan at the relevant Ministry of Lands and Survey to confirm the land does not fall within government acquisition, committed setbacks, or overlapping third-party claims.',
      'Proper conveyancing documentation—including a clearly drafted Deed of Assignment, receipts of purchase, and timely perfection steps—protects long-term ownership security for individuals and institutional buyers alike.',
    ],
    takeaways: [
      'Confirm the vendor’s legal capacity and authority to sell before paying a deposit.',
      'Verify survey coordinates and registry records independently.',
      'Ensure all transfer instruments are formally drafted and properly executed.',
    ],
  },
  {
    slug: 'protecting-businesses-with-clear-commercial-contracts',
    category: 'Business Law Updates',
    title: 'Why Clear Commercial Contracts Prevent Costly Business Disputes',
    date: 'Sample Article · Editable Content',
    readTime: '4 min read',
    excerpt:
      'How Nigerian SMEs and growing enterprises can avoid payment bottlenecks and scope disagreements through well-structured written agreements.',
    content: [
      'Many business owners begin promising partnerships or supply arrangements on trust and informal messages. When expectations diverge around delivery timelines, pricing adjustments, or termination, undocumented terms quickly become costly.',
      'A well-structured commercial agreement does not complicate business; it clarifies expectations while both parties are aligned. Clear clauses on scope of work, milestone payments, confidentiality, and force majeure safeguard operational continuity.',
      'In addition, specifying an appropriate dispute resolution clause—such as mandatory negotiation or mediation prior to formal litigation—often helps businesses preserve commercial value while resolving disagreements efficiently.',
    ],
    takeaways: [
      'Define deliverables, payment triggers, and revision boundaries in writing.',
      'Avoid relying on unreviewed online templates that omit Nigerian legal context.',
      'Include clear termination notice periods and dispute resolution pathways.',
    ],
  },
  {
    slug: 'understanding-employment-contracts-and-workplace-policies',
    category: 'General Legal Guidance',
    title: 'Core Elements Every Employer Should Include in Employment Letters',
    date: 'Sample Article · Editable Content',
    readTime: '4 min read',
    excerpt:
      'Practical guidance on probation periods, confidentiality obligations, notice terms, and workplace compliance for growing organizations.',
    content: [
      'Written employment contracts set transparent expectations from day one. Under Nigerian labour principles, providing clear written terms protects both employers and employees against misunderstandings.',
      'Key terms should address job description, compensation structure, working hours, probation review criteria, confidentiality of business information, and lawful notice periods for termination or resignation.',
      'Pairing individual employment letters with a clear, consistently applied employee handbook gives management a dependable framework when addressing performance, conduct, or operational transitions.',
    ],
    takeaways: [
      'Issue formal written terms promptly at the commencement of employment.',
      'Align confidentiality and intellectual property clauses with your business model.',
      'Document performance reviews and disciplinary steps consistently.',
    ],
  },
  {
    slug: 'article-title',
    category: 'Legal News & Updates',
    title: 'Preparing for Your First Legal Consultation: A Practical Guide',
    date: 'Sample Article · Editable Content',
    readTime: '3 min read',
    excerpt:
      'How organizing your timeline, key contracts, and core questions helps you get maximum value from an initial legal advisory session.',
    content: [
      'Walking into a legal consultation with a clear summary of events allows your counsel to focus immediately on strategy rather than piecing together scattered facts.',
      'Before your session—whether in person at our Asaba office or remotely—gather copies of signed agreements, relevant letters or electronic correspondence, court documents, and receipts.',
      'Writing down a chronological timeline and listing your top two or three desired outcomes helps establish clear priorities from the outset.',
    ],
    takeaways: [
      'Prepare a brief chronological summary of key dates and interactions.',
      'Bring complete copies of contracts, notices, and payment records.',
      'Clarify your practical objectives—settlement, compliance, or formal action.',
    ],
  },
];

export function getArticleBySlug(slug) {
  return INSIGHTS_ARTICLES.find((article) => article.slug === slug);
}
