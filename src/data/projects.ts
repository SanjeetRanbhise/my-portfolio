import type { ProjectItem } from '../types/portfolio'

/**
 * Strictly limited to the two verified featured projects:
 * 1. SwachhDoot — No AI/GPS claims; no team name or team size.
 * 2. CiviSense — Highlights individual AI/ML development & deployment contribution.
 * No unverified GitHub repositories or live deployment URLs included.
 */
export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'swachhdoot',
    index: '01',
    title: 'SwachhDoot',
    subtitle: 'Smart Waste Management System',
    category: 'CivicTech / Smart Waste Management',
    projectType: 'Full-Stack Web Application',
    roleTitle: 'Sole Technical Developer',
    roleSummary:
      'Independently handled the end-to-end technical development—frontend, backend APIs, PostgreSQL database, role-based workflows, and deployment preparation.',
    image: {
      src: '/images/projects/swachhdoot.jpg',
      alt: 'SwachhDoot Smart Waste Management System interface showing role-based options for Citizens, Collectors, and Admins',
    },
    githubUrl: 'https://github.com/SanjeetRanbhise/SwachhDoot',
    liveUrl: 'https://swachhdoot.vercel.app',

    accent: 'crimson',
    overview:
      'SwachhDoot is a smart waste management and civic complaint management platform designed to improve coordination between citizens and waste management authorities through dedicated role-based interfaces, structured tracking, and accountability.',
    problemStatement:
      'Traditional waste management processes often lack transparency, efficient complaint tracking, and effective coordination between citizens and responsible authorities. SwachhDoot addresses these challenges by digitising the complaint reporting, assignment, monitoring, and resolution process.',
    lifecycleSteps: [
      { label: 'Reported', caption: 'Citizen submits photo & details' },
      { label: 'Assigned', caption: 'Admin classifies & assigns' },
      { label: 'In Progress', caption: 'Cleanup underway' },
      { label: 'Cleaned', caption: 'Work marked complete' },
      { label: 'Verified', caption: 'Feedback & closure' },
    ],
    rolePanels: [
      {
        id: 'citizen',
        label: 'Citizen',
        summary: 'Transparent complaint reporting and progress visibility from submission to closure.',
        capabilities: [
          'Submit garbage-related complaints with photographs and descriptions.',
          'Track complaint progress across the five-stage lifecycle.',
          'Provide structured Yes/No feedback, star ratings, and comments after resolution.',
        ],
      },
      {
        id: 'team',
        label: 'Waste Team',
        summary: 'Focused task execution with clear deadlines and accountability.',
        capabilities: [
          'View assigned complaints and waste details.',
          'Update cleanup status as work progresses.',
          'Monitor assigned deadlines and submit mandatory explanations if exceeded.',
        ],
      },
      {
        id: 'admin',
        label: 'Administrator',
        summary: 'Centralised coordination, waste intensity triage, and reporting.',
        capabilities: [
          'Assign complaints and classify waste intensity (Low, Medium, or High).',
          'Set cleanup deadlines aligned with waste intensity.',
          'Filter complaints by status and generate weekly and monthly reports.',
        ],
      },
    ],
    keyFeatures: [
      'Digital garbage complaint reporting with photographs and descriptions.',
      'Role-based interfaces for citizens, administrators, and Waste Management Teams.',
      'Structured complaint lifecycle tracking: Reported → Assigned → In Progress → Cleaned → Verified.',
      'Waste intensity classification: Low, Medium, and High.',
      'Administrator-controlled cleanup deadlines based on waste intensity.',
      'Mandatory explanations required when cleanup deadlines are exceeded.',
      'Structured citizen feedback with Yes/No questions, star ratings, and descriptive comments.',
      'Administrative complaint filtering plus weekly and monthly reporting.',
    ],
    contributions: [
      'Frontend development using React.js and Vite.',
      'Backend REST API development using Node.js and Express.js.',
      'PostgreSQL database design and integration.',
      'Authentication and role-based access across three distinct dashboards.',
      'Complaint reporting, assignment, and lifecycle tracking workflows.',
      'Waste intensity classification and deadline accountability management.',
      'Structured citizen feedback and administrative reporting workflows.',
      'Application integration, debugging, and deployment preparation.',
    ],
    stackGroups: [
      { label: 'Frontend', items: ['React.js', 'Vite', 'JavaScript'] },
      { label: 'Backend', items: ['Node.js', 'Express.js'] },
      { label: 'Database', items: ['PostgreSQL'] },
    ],
    tags: ['React.js', 'Vite', 'Node.js', 'Express.js', 'PostgreSQL'],
  },
  {
    id: 'civisense',
    index: '02',
    title: 'CiviSense',
    subtitle: 'Intelligent Civic Technology Solution',
    category: 'CivicTech / Artificial Intelligence / Machine Learning',
    projectType: 'AI/ML-Integrated Web Application',
    roleTitle: 'AI/ML Development & Deployment',
    roleSummary:
      'Responsible for implementing, integrating, debugging, and deploying the Python-based machine learning prediction service alongside Supabase ward data retrieval.',
    image: {
      src: '/images/projects/civisense.jpg',
      alt: 'CiviSense Sanitation Risk Dashboard showing ward risk monitoring map and AI-powered risk prediction panel',
    },
    githubUrl: 'https://github.com/SanjeetRanbhise/CiviSense',
liveStatusNote: 'Live demo currently unavailable due to hosting subscription limitations.',
    accent: 'blue',
    overview:
      'CiviSense is a civic technology solution developed to address real-world urban and sanitation-related challenges using data-driven approaches and Artificial Intelligence / Machine Learning. It combines a web-based dashboard with a Python prediction API to support informed civic monitoring.',
    objective:
      'Demonstrate how AI and data-driven technology can contribute to smarter civic monitoring, better risk assessment, and more informed decision-making.',
    disclaimer:
      'As noted inside the prototype interface, current risk predictions use demo data and are not validated public-health forecasts.',
    lifecycleSteps: [
      { label: 'Ward Data', caption: 'Supabase data retrieval' },
      { label: 'FastAPI', caption: 'Python prediction service' },
      { label: 'Scikit-learn', caption: 'ML risk analysis' },
      { label: 'Risk Output', caption: 'Civic monitoring insights' },
    ],
    keyFeatures: [
      'Civic data management through a web-based dashboard interface.',
      'Ward-based data integration powered by Supabase.',
      'Machine learning-based sanitation risk prediction.',
      'Python-based AI/ML API built with FastAPI to expose predictions.',
      'Data-driven analysis of civic and sanitation-related conditions.',
      'Risk prediction outputs supporting civic monitoring workflows.',
    ],
    contributions: [
      'Developed and integrated the Python-based machine learning API.',
      'Used FastAPI to expose sanitation risk prediction functionality.',
      'Integrated machine learning predictions into the application workflow.',
      'Connected Supabase for ward-related data retrieval.',
      'Debugged and resolved machine learning dependency compatibility issues.',
      'Handled deployment aspects of the AI/ML component.',
    ],
    stackGroups: [
      { label: 'AI / ML & API', items: ['Python', 'FastAPI', 'Scikit-learn'] },
      { label: 'Database', items: ['Supabase'] },
      { label: 'Frontend', items: ['React.js'] },
    ],
    tags: ['Python', 'FastAPI', 'Scikit-learn', 'Supabase', 'React.js'],
  },
]
