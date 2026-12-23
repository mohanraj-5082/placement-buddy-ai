import { links } from './links'

// All landing-page copy. Text is the approved Figma copy unless marked otherwise in the comments.
// Typographic apostrophes are used per the approved copy guidance.

export const navItems = [
  { label: 'Features', href: '#features' },
  { label: 'AI Tools', href: '#ai-intelligence' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About Us', href: '#why' },
  { label: 'FAQ', href: '#faq' },
] as const

export const sampleDataLabel = 'Illustrative sample data'

export const hero = {
  badge: 'AI-POWERED PLACEMENT PLATFORM',
  headlineLines: ['Your Dream', 'Job Starts With'],
  headlineAccent: 'Smarter Preparation.',
  lead: 'Analyze your resume, discover the right opportunities, identify skill gaps, and prepare for interviews — all in one intelligent platform built to accelerate your career.',
  primaryCta: { label: 'Get Started Free', href: links.signup },
  secondaryCta: { label: 'Explore Features', href: '#features' },
  footnote: 'Built for students. Powered by AI. Designed for placement success.',
} as const

export const trust = {
  heading: 'Everything You Need to Get Placement Ready.',
  items: [
    { label: 'Smarter Resume Analysis', placeholderId: '1:163' },
    { label: 'Personalized Skill Development', placeholderId: '1:168' },
    { label: 'Relevant Job Opportunities', placeholderId: '1:173' },
    { label: 'AI Interview Preparation', placeholderId: '1:178' },
  ],
} as const

export const problemSolution = {
  heading: 'Stop Preparing Without a Clear Direction.',
  description:
    'Placement preparation becomes difficult when your resume, skills, opportunities, and interview practice are scattered across different platforms.',
  pairs: [
    {
      problem: 'Not sure whether your resume is placement-ready?',
      solution: 'Get intelligent resume analysis and actionable improvements.',
    },
    {
      problem: 'Don’t know which skills companies expect?',
      solution: 'Identify skill gaps and follow a personalized roadmap.',
    },
    {
      problem: 'Finding relevant jobs is time-consuming?',
      solution: 'Discover opportunities matched to your skills and interests.',
    },
    {
      problem: 'Nervous about technical interviews?',
      solution: 'Practice with AI-powered interview preparation.',
    },
  ],
} as const

export const coreFeatures = {
  heading: 'Your Complete Placement Toolkit.',
  description: 'Everything you need to move from preparation to opportunity, powered by intelligent AI.',
  items: [
    {
      id: 'resume',
      title: 'AI Resume Analyzer',
      description:
        'Transform your resume into a placement-ready profile with intelligent analysis and actionable feedback.',
      linkLabel: 'Explore Resume Analyzer',
      href: links.signup,
    },
    {
      id: 'job',
      title: 'Smart Job Discovery',
      description: 'Discover opportunities that match your skills, qualifications, and career interests.',
      linkLabel: 'Explore Jobs',
      href: links.signup,
    },
    {
      id: 'skills',
      title: 'Skill Gap Analysis',
      description: 'Understand what companies expect and identify exactly which skills you need to improve.',
      linkLabel: 'Analyze My Skills',
      href: links.signup,
    },
    {
      id: 'interview',
      title: 'AI Interview Preparation',
      description: 'Build confidence through structured technical and HR interview practice.',
      linkLabel: 'Start Practicing',
      href: links.signup,
    },
    {
      id: 'assistant',
      title: 'AI Career Assistant',
      description: 'Get personalized career guidance and intelligent answers whenever you need help.',
      linkLabel: 'Meet Your AI Assistant',
      href: '#ai-intelligence',
    },
    {
      id: 'dashboard',
      title: 'Placement Dashboard',
      description:
        'Track your placement journey with a unified view of preparation, progress, and applications.',
      linkLabel: 'View Dashboard',
      href: '#dashboard',
    },
  ],
} as const

export const howItWorks = {
  heading: 'From Student to Job-Ready in Four Steps.',
  steps: [
    {
      label: 'Step 1 — Build your profile',
      description:
        'Create your account and add your education, technical skills, projects, and career interests.',
    },
    {
      label: 'Step 2 — Analyze your readiness',
      description: 'Upload your resume and let AI evaluate your strengths and improvement areas.',
    },
    {
      label: 'Step 3 — Improve your skills',
      description: 'Follow your personalized skill development roadmap and practice interviews.',
    },
    {
      label: 'Step 4 — Discover and apply',
      description: 'Find relevant opportunities and track your applications through one platform.',
    },
  ],
} as const

export const dashboardPreview = {
  heading: 'Your Entire Placement Journey. One Dashboard.',
  description:
    'Stay focused with personalized insights and track your progress from preparation to placement.',
  productName: 'Placement Buddy AI',
  sampleWorkspaceLabel: 'Sample Workspace Data',
  welcome: 'Welcome back, Aarav',
  targetRole: 'Target Role: Software Development Engineer · Final Year B.Tech',
  sampleUser: 'Sample user',
  sidebar: [
    'Dashboard',
    'My Profile',
    'Resume Analyzer',
    'Skill Gap',
    'Find Jobs',
    'Applications',
    'Interview Prep',
    'AI Assistant',
  ],
  scoreCards: [
    { label: 'Placement Readiness', value: '85%', delta: '+6% this week', tone: 'cyan' },
    { label: 'Resume ATS Score', value: '92/100', delta: 'Placement-ready', tone: 'primary' },
    { label: 'Top Job Match', value: '94%', delta: '14 roles matched', tone: 'success' },
  ],
  skillProgress: [
    { label: 'Java & Object-Oriented Design', value: 88, tone: 'indigo' },
    { label: 'Spring Boot & REST APIs', value: 70, tone: 'cyan' },
    { label: 'SQL & Query Optimization', value: 64, tone: 'violet' },
  ],
  nextSteps: [
    'Complete 2 SQL indexing practice prompts',
    'Run 15-min HR behavioral mock interview',
    'Review 3 newly matched Backend Internships',
  ],
  applications: [
    {
      title: 'Software Engineer Intern — CloudScale',
      detail: 'Applied 2 days ago · 94% Match',
      status: 'Shortlisted',
    },
    {
      title: 'Junior Java Developer — FinStack Labs',
      detail: 'Applied 5 days ago · 91% Match',
      status: 'Under Review',
    },
  ],
} as const

export const aiIntelligence = {
  heading: 'More Than a Job Portal. Your Personal AI Career Partner.',
  description:
    'Placement Buddy AI connects your resume, skills, career goals, and opportunities to deliver personalized placement guidance.',
  bullets: [
    'Context-aware AI analysis across your resume & target roles',
    'Real-time skill matching with personalized roadmaps',
  ],
  conversation: {
    studentLabel: 'Student',
    studentMessage: '"I’m targeting Java Developer roles. What should I improve?"',
    assistantLabel: 'Placement Buddy AI',
    assistantMessage:
      '"Based on your profile, focus on Spring Boot, REST APIs, SQL optimization, and DSA. Here’s your recommended preparation roadmap."',
    roadmap: [
      { title: '1. Spring Boot & REST APIs', timing: 'Week 1–2' },
      { title: '2. SQL Optimization', timing: 'Week 3' },
      { title: '3. Core DSA Patterns', timing: 'Week 4' },
      { title: '4. Mock Interviews', timing: 'Ongoing' },
    ],
    prompt: '"Ready for a 15-min Java & Spring Boot mock interview?"',
    promptAction: 'Start',
  },
} as const

export const whyPlacementBuddy = {
  heading: 'One Platform. A Smarter Placement Journey.',
  items: [
    {
      title: 'Personalized Preparation',
      description: 'Preparation recommendations based on your actual skills and career goals.',
      placeholderId: '1:695',
    },
    {
      title: 'AI-Powered Insights',
      description: 'Make better decisions with intelligent resume and skill analysis.',
      placeholderId: '1:702',
    },
    {
      title: 'Unified Experience',
      description: 'Manage preparation, job discovery, and applications in one place.',
      placeholderId: '1:709',
    },
    {
      title: 'Continuous Improvement',
      description: 'Understand your progress and improve with actionable recommendations.',
      placeholderId: '1:716',
    },
  ],
} as const

export const finalCta = {
  heading: 'Your Next Opportunity Starts With One Smart Step.',
  description:
    'Stop guessing your way through placements. Start preparing with clarity, confidence, and AI-powered guidance.',
  primaryCta: { label: 'Start Your Placement Journey', href: links.signup },
  secondaryCta: { label: 'Explore AI Features', href: '#features' },
} as const

export const footer = {
  tagline: 'Your AI-Powered Partner for Placement Success.',
  description: 'Unified AI career preparation for college students and fresh graduates.',
  columns: [
    {
      heading: 'Platform',
      links: [
        { label: 'Resume Analyzer', href: '#features' },
        { label: 'Job Discovery', href: '#features' },
        { label: 'Skill Gap Analysis', href: '#features' },
        { label: 'Interview Preparation', href: '#features' },
      ],
    },
    {
      heading: 'Company',
      links: [
        { label: 'About Us', href: '#why' },
        { label: 'Contact', href: links.contact },
        { label: 'FAQ', href: '#faq' },
      ],
    },
    {
      heading: 'Legal',
      links: [
        { label: 'Privacy Policy', href: links.privacy },
        { label: 'Terms and Conditions', href: links.terms },
      ],
    },
  ],
  social: [
    { label: 'LinkedIn', href: links.linkedin, placeholderId: '1:843' },
    { label: 'Community', href: links.community, placeholderId: '1:846' },
    { label: 'Email', href: links.email, placeholderId: '1:849' },
  ],
} as const
