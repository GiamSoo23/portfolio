import { experience } from './experience'
import { leadership } from './leadership'
import { projects } from './projects'
import { asset, published, type Photo } from './types'
import { websites } from './websites'

export const SITE_NAME = 'Gregory Ramírez Fuentes'

export type PageId = 'home' | 'experience' | 'projects' | 'websites' | 'leadership' | 'skills'

export interface PageInfo {
  id: PageId
  label: string
  /** Browser tab title prefix. */
  title: string
  description: string
  thumbnail?: Photo
  /** Hidden from the menu and the home page cards when false. */
  visible: boolean
}

export const pages: PageInfo[] = [
  {
    id: 'home',
    label: 'Home',
    title: 'Portfolio',
    description: '',
    visible: true,
  },
  {
    id: 'experience',
    label: 'Experience',
    title: 'Experience',
    description: 'Research at the EnCoDe Lab and the platform I lead for FIRST Global.',
    thumbnail: experience[0].images?.[0],
    visible: published(experience).length > 0,
  },
  {
    id: 'projects',
    label: 'Projects',
    title: 'Projects',
    description: 'Hackathon builds and side projects, from rubble sensors to file relays.',
    thumbnail: projects[0].images?.[0],
    visible: published(projects).length > 0,
  },
  {
    id: 'websites',
    label: 'Websites',
    title: 'Websites',
    description: "Sites I design and build for small businesses, like Oviedo's Logistic.",
    thumbnail: websites[0].images?.[0],
    visible: published(websites).length > 0,
  },
  {
    id: 'leadership',
    label: 'Leadership',
    title: 'Leadership',
    description: 'SHPE at USF, FIRST Global, and Copa Ka’i.',
    thumbnail: leadership[0].images?.[0],
    visible: published(leadership).length > 0,
  },
  {
    id: 'skills',
    label: 'Skills',
    title: 'Skills',
    description: 'What I work with, where I used it, plus certifications and badges.',
    thumbnail: { src: asset('moles-5.jpeg'), alt: 'Signal analysis graph from M.O.L.E.S. confirming a breathing signal' },
    visible: true,
  },
]

export const hero = {
  subtitle: 'Building for the messy, human side of technology.',
  avatar: `${import.meta.env.BASE_URL}avatar.jpeg`,
}

export const currently: string[] = [
  'Lead Developer, FIRST Global',
  'Research Assistant, EnCoDe Lab at USF',
  'IBM Z Student Ambassador',
]

export const about: string[] = [
  "I'm a CS student who likes building technology that brings people together and makes their lives easier. I grew up between Venezuela and Chile, and robotics competitions are what first pulled me into engineering. Today I work across the full stack, with a soft spot for systems and software that talks to hardware.",
  'I’m currently looking for Summer 2027 software engineering internships, especially on teams working on DevOps or app development.',
]

export const education = {
  degree: 'B.S. in Computer Science',
  school: 'University of South Florida',
  location: 'Tampa, FL',
  graduation: 'Expected May 2028',
  languages: 'Bilingual: English and Spanish',
}

export type ContactKind = 'linkedin' | 'github'

export const contactLinks: { kind: ContactKind; label: string; value: string; href: string }[] = [
  {
    kind: 'linkedin',
    label: 'LinkedIn',
    value: '/in/gregoryramirezf',
    href: 'https://www.linkedin.com/in/gregoryramirezf/',
  },
  { kind: 'github', label: 'GitHub', value: '@giamsoo23', href: 'https://github.com/giamsoo23' },
]
