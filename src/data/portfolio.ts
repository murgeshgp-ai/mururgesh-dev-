// ============================================================
// PORTFOLIO DATA — single source of truth. Edit here only.
// ============================================================

export const personal = {
  name: 'Murgesh Girish Pasarada',
  nameShort: 'Murgesh',
  title: 'Computer Science Engineering Student',
  subtitle: 'Aspiring Software Developer',
  location: 'Ranebennur, Karnataka, India',
  college: 'P.E.S. Institute of Technology and Management',
  semester: '3rd Semester',
  graduation: '2028',
  cgpa: '8.46',
  email: 'murugeshgp@gmail.com',
  github: 'https://github.com/murgeshgp-ai',
  githubHandle: 'murgeshgp-ai',
  heroTagline: 'Building Ideas. Exploring AI. Creating Solutions.',
  heroDescription:
    "I'm a Computer Science Engineering student passionate about software development, artificial intelligence and building practical technology solutions.",
  // Google Drive: share the PDF file → "Anyone with the link" → paste the file URL below.
  // Format: https://drive.google.com/file/d/FILE_ID/view?usp=sharing
  // Replace FILE_ID with the actual ID from your shared file link.
  resumeUrl: 'https://drive.google.com/drive/folders/1F8nCvkt90m-nKfyLWi9U9ci8nVXUP8V1',
  profilePhoto: '/images/murgesh-profile.png',
}

// ─── Skills ──────────────────────────────────────────────────
// Source: verified resume skills only.

export interface SkillCategory {
  category: string
  skills: string[]
}

export const skills: SkillCategory[] = [
  {
    category: 'Programming Languages',
    skills: ['C', 'Python'],
  },
  {
    category: 'Frontend Development',
    skills: ['HTML', 'CSS'],
  },
  {
    category: 'Database',
    skills: ['Firebase'],
  },
  {
    category: 'Development Tools',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
  {
    category: 'AI Technologies',
    skills: ['Google AI Studio', 'Google Gemini API'],
  },
]

// ─── Projects ────────────────────────────────────────────────

export type ProjectStatus = 'In Progress' | 'Hackathon Project'
export type ProjectCategory = 'Web' | 'AI' | 'Full-Stack'

export interface Project {
  id: string
  number: string
  title: string
  status: ProjectStatus
  category: ProjectCategory[]
  technologies: string[]
  description: string
  features: string[]
  repoUrl: string | null
  demoUrl: string | null
  imageAlt: string
  coverImage: string   // path under /public — e.g. /images/projects/plantcare.svg
  challenge: string
  outcome: string
  hackathonEvent?: string
}

export const projects: Project[] = [
  {
    id: 'plantcare-ai',
    number: '01',
    title: 'PlantCare AI',
    status: 'In Progress',
    category: ['Full-Stack', 'AI'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Express', 'Google Gemini API'],
    description:
      'A full-stack plant care and routine management app that uses Gemini AI to identify plants from photos, diagnose diseases, and generate personalised care schedules.',
    features: [
      'AI photo-based plant identification',
      'Plant disease detection with step-by-step remedies',
      'Automated watering, fertilising and pruning reminders',
      'Interactive care calendar and growth tracker',
      'Conversational AI plant care assistant',
      'Vacation Mode with pre-departure checklist',
      'Achievements and badges system',
    ],
    repoUrl: 'https://github.com/murgeshgp-ai/plantcareai',
    demoUrl: null,
    imageAlt: 'PlantCare AI application interface',
    coverImage: '/images/projects/plantcare.svg',
    challenge:
      'Plant owners struggle to maintain consistent care routines across multiple plants with different needs. Generic reminder apps lack the intelligence to adapt to individual plant health.',
    outcome:
      'Built a full-stack app combining Gemini AI vision APIs with a structured care scheduling engine. Users can photograph a plant and receive a complete care profile within seconds.',
  },
  {
    id: 'rooftop-recharge',
    number: '02',
    title: 'Rooftop Recharge Feasibility',
    status: 'In Progress',
    category: ['Web', 'Full-Stack'],
    technologies: ['React', 'Node.js', 'Express'],
    description:
      'A web application to assess the feasibility of rooftop rainwater harvesting and groundwater recharge for a given location.',
    features: [
      'Rooftop area and rainfall data input',
      'Groundwater recharge feasibility calculation',
      'Location-based assessment',
      'Full-stack frontend and backend architecture',
    ],
    repoUrl: 'https://github.com/murgeshgp-ai/rooftop-recharge-feasibility',
    demoUrl: null,
    imageAlt: 'Rooftop Recharge Feasibility application interface',
    coverImage: '/images/projects/rooftop.svg',
    challenge:
      'Assessing whether a building site can support rainwater harvesting requires combining multiple environmental variables that are difficult to reason about manually.',
    outcome:
      'Designed a full-stack feasibility calculator that takes rooftop area and local rainfall parameters to output a recharge viability score.',
  },
  {
    id: 'sentiment-ai',
    number: '03',
    title: 'SentimentAI',
    status: 'Hackathon Project',
    category: ['Full-Stack', 'AI'],
    technologies: ['React', 'TypeScript', 'Express', 'Google Gemini API', 'Tailwind CSS'],
    description:
      'A multilingual social media sentiment analysis platform powered by Gemini AI. Classifies English, Hindi and Kannada comments into Positive, Negative, Neutral and Mixed categories with confidence scores and analytics.',
    features: [
      'Single and bulk comment analysis (up to 20 comments)',
      'Multilingual support — English, Hindi/Hinglish, Kannada',
      'Confidence scores and keyword signal extraction',
      'Interactive sentiment distribution analytics',
      'Language breakdown dashboard',
      'CSV/text input for bulk processing',
    ],
    repoUrl: 'https://github.com/murgeshgp-ai/sentiment_AI',
    demoUrl: null,
    imageAlt: 'SentimentAI multilingual sentiment analysis dashboard',
    coverImage: '/images/projects/sentiment.svg',
    challenge:
      'Most sentiment analysis tools work only in English, failing Indian social media where users freely mix Hindi, Kannada and Hinglish in the same comment thread.',
    outcome:
      'Built a Gemini-powered backend that handles code-switched text natively, with a React analytics dashboard visualising sentiment distribution across languages.',
    hackathonEvent: 'Code Arena 2026 — BIET, Davanagere',
  },
  {
    id: 'shopmate-ai',
    number: '04',
    title: 'ShopMate AI',
    status: 'Hackathon Project',
    category: ['Full-Stack', 'AI'],
    technologies: ['React', 'TypeScript', 'Express', 'Google Gemini API', 'Tailwind CSS'],
    description:
      'An AI-powered business assistant for small shop owners — combining inventory management, sales analytics and a Gemini AI advisory layer to help owners make smarter stocking decisions.',
    features: [
      'Product inventory management with stock tracking',
      'Low stock alerts and expiry date tracking',
      'Sales recording and analytics dashboard',
      'Supplier management',
      'Gemini AI business advisor',
      'Multilingual interface support',
    ],
    repoUrl: 'https://github.com/murgeshgp-ai/shop-mate-ai',
    demoUrl: null,
    imageAlt: 'ShopMate AI inventory and business assistant interface',
    coverImage: '/images/projects/shopmate.svg',
    challenge:
      'Small shop owners in tier-2 and tier-3 cities lack affordable tools for inventory and sales tracking, often relying on paper records that make business decisions difficult.',
    outcome:
      'Built at Code Arena 2026 (BIET, Davanagere) — a full-stack shop management tool with AI-generated reorder and pricing recommendations powered by Gemini.',
    hackathonEvent: 'Code Arena 2026 — BIET, Davanagere',
  },
]

// ─── Hackathons ───────────────────────────────────────────────

export interface Hackathon {
  id: string
  name: string
  organiser: string
  level: 'National' | 'College' | 'Inter-College'
  year: string
  role: string
  description: string
  tags: string[]
  projectIds?: string[]
}

export const hackathons: Hackathon[] = [
  {
    id: 'code-arena',
    name: 'Code Arena',
    organiser: 'BIET, Davanagere',
    level: 'Inter-College',
    year: '2026',
    role: 'Team Member',
    description:
      'Inter-college hackathon hosted by Bapuji Institute of Engineering and Technology, Davanagere. Developed ShopMate AI — an AI-powered business assistant for small shop owners — under a time-boxed competitive format.',
    tags: ['AI', 'Full-Stack', 'Google Gemini API'],
    projectIds: ['shopmate-ai'],
  },
  {
    id: 'sih',
    name: 'Smart India Hackathon (SIH)',
    organiser: 'P.E.S. Institute of Technology and Management',
    level: 'College',
    year: '',
    role: 'Team Member',
    description:
      'Participated in the college-level round of Smart India Hackathon at our college. Collaborated in a team to develop and present a technology-driven solution through a PPT to address a real-world problem statement.',
    tags: ['Team Collaboration', 'Problem Solving', 'Presentation'],
    projectIds: [],
  },
  {
    id: 'codex',
    name: 'CodeX',
    organiser: 'P.E.S. Institute of Technology and Management',
    level: 'College',
    year: '',
    role: 'Team Member',
    description:
      'College-level hackathon hosted at P.E.S.I.T.M. Developed SentimentAI — a multilingual social media sentiment analysis platform powered by Google Gemini AI — during the event.',
    tags: ['AI', 'NLP', 'Google Gemini API'],
    projectIds: ['sentiment-ai'],
  },
]

// ─── Education ────────────────────────────────────────────────

export interface Education {
  id: string
  degree: string
  institution: string
  period: string
  score: string
  scoreLabel: string
  current: boolean
}

export const education: Education[] = [
  {
    id: 'be',
    degree: 'B.E. Computer Science and Engineering',
    institution: 'P.E.S. Institute of Technology and Management',
    period: 'Expected 2028',
    score: '8.46 / 10',
    scoreLabel: 'CGPA',
    current: true,
  },
  {
    id: 'puc',
    degree: 'Pre-University Course (PUC)',
    institution: 'Science Stream',
    period: '',
    score: '89.6%',
    scoreLabel: 'Percentage',
    current: false,
  },
  {
    id: 'sslc',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: '',
    period: '',
    score: '92%',
    scoreLabel: 'Percentage',
    current: false,
  },
]
