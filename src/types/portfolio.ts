export interface NavItem {
  id: string
  label: string
  href: string
  ready: boolean
}

export interface SocialLink {
  id: 'linkedin' | 'github' | 'instagram' | 'cyberguard' | 'email'
  label: string
  handle: string
  href: string
  description: string
  external: boolean
}

export interface ProfileData {
  fullName: string
  shortName: string
  roleLine: string
  tagline: string
  intro: string
  location: string
  institution: string
  degree: string
  academicYear: string
  photo: {
    src: string
    alt: string
  }
  resumeUrl: string
  resumeDownloadName: string
  focusAreas: string[]
  statusNote: string
}

export interface AboutData {
  introduction: string[]
  education: {
    degree: string
    branch: string
    academicYear: string
    institution: string
  }
  areasOfInterest: string[]
  beyondCoding: string[]
  approach: string[]
  currentFocus: string
}

export type SkillAccent = 'crimson' | 'blue' | 'gold'

export interface SkillGroup {
  id: string
  title: string
  shortLabel: string
  accent: SkillAccent
  description: string
  skills: string[]
}

export interface ProjectRolePanel {
  id: string
  label: string
  summary: string
  capabilities: string[]
}

export interface ProjectItem {
  id: 'swachhdoot' | 'civisense'
  index: string
  title: string
  subtitle: string
  category: string
  projectType: string
  roleTitle: string
  roleSummary: string
  image: {
    src: string
    alt: string
  }
  accent: SkillAccent
  overview: string
  problemStatement?: string
  objective?: string
  disclaimer?: string
  lifecycleSteps?: {
    label: string
    caption: string
  }[]
  rolePanels?: ProjectRolePanel[]
  keyFeatures: string[]
  contributions: string[]
  stackGroups: {
    label: string
    items: string[]
  }[]
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  liveStatusNote?: string
}
