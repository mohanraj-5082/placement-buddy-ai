/**
 * FAQ content with publication status.
 * Only entries with status "approved" are rendered. Entries marked "pending-approval" keep proposed drafts
 * for the product owner and must not be published until their status is changed by approval.
 */
export type FaqStatus = 'approved' | 'pending-approval'

export interface FaqEntry {
  id: string
  question: string
  answer: string
  status: FaqStatus
}

export const faqEntries: readonly FaqEntry[] = [
  {
    id: 'faq-what-is',
    question: 'What is Placement Buddy AI?',
    answer:
      'Placement Buddy AI is a unified placement preparation platform that combines AI resume analysis, smart job discovery, skill-gap roadmaps, interview practice, and an AI career assistant for students and fresh graduates.',
    status: 'approved',
  },
  {
    id: 'faq-free',
    question: 'Is Placement Buddy AI free to use?',
    answer: '[PENDING — product owner to confirm pricing: free plan, paid plan, or trial details.]',
    status: 'pending-approval',
  },
  {
    id: 'faq-resume',
    question: 'How does the AI resume analyzer work?',
    answer:
      '[PENDING — proposed: the analyzer reviews your resume against typical requirements for your target roles and suggests improvements. Confirm score scope and ATS wording.]',
    status: 'pending-approval',
  },
  {
    id: 'faq-internships',
    question: 'Can I find internships and fresher jobs?',
    answer: '[PENDING — product owner to confirm job-listing sources and update frequency.]',
    status: 'pending-approval',
  },
  {
    id: 'faq-skill-gap',
    question: 'How does skill gap analysis help students?',
    answer: '[PENDING — proposed: compares your skills with typical expectations and suggests a roadmap. Confirm method.]',
    status: 'pending-approval',
  },
  {
    id: 'faq-interview',
    question: 'Does the platform provide interview preparation?',
    answer: '[PENDING — product owner to confirm interview formats offered.]',
    status: 'pending-approval',
  },
  {
    id: 'faq-recruiters',
    question: 'Can recruiters use Placement Buddy AI?',
    answer: '[PENDING — product owner to confirm whether a recruiter-facing product exists. If not, remove this question.]',
    status: 'pending-approval',
  },
  {
    id: 'faq-security',
    question: 'Is my resume and personal information secure?',
    answer:
      '[PENDING — legal and security review required. No security claim, certification, or compliance statement may be published until verified.]',
    status: 'pending-approval',
  },
]

/** The only FAQ entries that may appear on the published page. */
export const publishedFaqEntries = faqEntries.filter((entry) => entry.status === 'approved')
