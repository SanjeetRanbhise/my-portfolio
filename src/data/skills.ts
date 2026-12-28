import type { SkillGroup } from '../types/portfolio'

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    shortLabel: 'Languages',
    accent: 'crimson',
    description: 'Core languages used across coursework, problem-solving, and project work.',
    skills: ['C', 'C++', 'JavaScript', 'Python'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    shortLabel: 'Frontend',
    accent: 'blue',
    description: 'Building responsive, interactive web interfaces and component-driven UIs.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    shortLabel: 'Backend',
    accent: 'gold',
    description: 'Designing RESTful APIs and backend services powering full-stack and ML workflows.',
    skills: ['Node.js', 'Express.js', 'FastAPI'],
  },
  {
    id: 'databases',
    title: 'Databases',
    shortLabel: 'Databases',
    accent: 'blue',
    description: 'Relational data modeling, integration, and structured query management.',
    skills: ['PostgreSQL', 'Supabase'],
  },
  {
    id: 'aiml',
    title: 'AI / ML',
    shortLabel: 'AI / ML',
    accent: 'crimson',
    description: 'Practical machine learning fundamentals and API integration for predictions.',
    skills: ['Scikit-learn', 'Machine Learning Fundamentals'],
  },
  {
    id: 'tools',
    title: 'Developer Tools & Platforms',
    shortLabel: 'Tools',
    accent: 'gold',
    description: 'Everyday workflow tools for version control, testing, and deployment.',
    skills: ['Git', 'GitHub', 'Visual Studio Code', 'Vercel', 'Postman'],
  },
  {
    id: 'other',
    title: 'Other Technical Areas',
    shortLabel: 'Foundations',
    accent: 'crimson',
    description: 'Core computer science and engineering domains shaping my technical growth.',
    skills: [
      'Data Structures and Algorithms',
      'Full Stack Web Development',
      'Artificial Intelligence and Machine Learning',
      'Cloud Computing',
      'Cybersecurity Fundamentals',
    ],
  },
]

export const CURRENTLY_EXPLORING = [
  'Advanced React.js',
  'TypeScript',
  'Tailwind CSS',
  'Next.js',
  'AWS',
  'Advanced Data Structures and Algorithms',
]

export const TECHNICAL_APPROACH = [
  'I focus on developing a strong foundation in programming and software engineering while continuously exploring modern development technologies.',
  'I believe in learning through practical implementation, collaborative development, experimentation, and solving real-world problems.',
]
