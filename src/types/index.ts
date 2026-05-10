export type NavId =
  | 'home'
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'contact'

export interface NavLink {
  id: NavId
  label: string
  href: string
}

export interface SkillItem {
  name: string
  level: number
}

export interface SkillCategory {
  id: string
  title: string
  items: SkillItem[]
}

export interface ExperienceEntry {
  role: string
  company: string
  location: string
  period: string
  bullets: string[]
}

export interface Project {
  slug: string
  title: string
  description: string
  longDescription: string
  features: string[]
  tags: string[]
  githubUrl?: string
  demoUrl?: string
}
