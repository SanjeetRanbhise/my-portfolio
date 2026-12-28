import type { NavItem, ProfileData } from '../types/portfolio'

export const PROFILE: ProfileData = {
  fullName: 'Sanjit Sanjay Ranbhise',
  shortName: 'Sanjit Ranbhise',
  roleLine: 'B.Tech CSE Undergraduate · Developer',
  tagline: 'Building practical software with calm precision.',
  intro:
    'Computer Science and Engineering student at D. Y. Patil Agriculture & Technical University, exploring Full-Stack Web Development, AI/ML, Cloud Computing, and Cybersecurity through real-world projects and community initiatives.',
  location: 'Kolhapur, Maharashtra, India',
  institution: 'D. Y. Patil Agriculture & Technical University',
  degree: 'B.Tech in Computer Science & Engineering',
  academicYear: 'Second Year',
  photo: {
    src: '/images/profile/profile-photo.jpg',
    alt: 'Portrait of Sanjit Sanjay Ranbhise',
  },
  resumeUrl: '/documents/Sanjit-Ranbhise-Resume.pdf',
  resumeDownloadName: 'Sanjit-Ranbhise-Resume.pdf',
  focusAreas: [
    'Full-Stack Web',
    'AI / ML',
    'Cloud Computing',
    'Cybersecurity',
  ],
  statusNote: 'Open to internships & collaborations',
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home', ready: true },
  { id: 'about', label: 'About', href: '#about', ready: true },
  { id: 'skills', label: 'Skills', href: '#skills', ready: true },
  { id: 'projects', label: 'Projects', href: '#projects', ready: true },
  { id: 'events', label: 'Events', href: '#events', ready: false },
  { id: 'cybersecurity', label: 'Cybersecurity', href: '#cybersecurity', ready: false },
  { id: 'certificates', label: 'Certificates', href: '#certificates', ready: false },
  { id: 'contact', label: 'Contact', href: '#contact', ready: false },
]
