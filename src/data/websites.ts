import { asset, type Entry } from './types'

export const websites: Entry[] = [
  {
    id: 'oviedos-logistic',
    title: "Oviedo's Logistic",
    role: 'Designer & Developer',
    meta: 'oviedoslogistic.es · Redesign in progress',
    tagline: 'Express transport, parcels and moves in Madrid. Quotes by phone, WhatsApp or a short form.',
    summary:
      'Website for an express transport, parcels and moves business in Madrid. Customers can ask for a quote by phone, WhatsApp or a short form.',
    tech: ['Hostinger', 'Quote form', 'WhatsApp'],
    images: [
      {
        src: asset('oviedoslogistic-1.jpg'),
        alt: "Oviedo's Logistic home page in Spanish, with a WhatsApp quote button and a photo of a driver loading parcels into a van",
      },
    ],
    links: [{ label: 'Visit site', href: 'https://oviedoslogistic.es/' }],
    cardLinkLabel: 'Visit site',
  },
  {
    id: 'navarro',
    title: 'Navarro Remodeling and Construction',
    role: 'Designer & Developer',
    meta: 'Landing page · In progress',
    tagline: 'Residential and commercial remodeling. Shows Google reviews and past work, and gathers leads in one place.',
    summary:
      'Landing page for a residential and commercial remodeling business. It shows Google reviews and past work, and gathers leads in one place.',
    tech: ['Google reviews', 'Work gallery', 'Lead form'],
    // TODO(Gregory): add a screenshot and the link once the site is public, and remove `comingSoon`.
    placeholder: 'Site screenshot',
    comingSoon: true,
  },
  {
    id: 'next-site',
    title: 'Next site',
    role: 'Next up',
    summary: "A spot saved for the next site I'm building.",
    tech: [],
    placeholder: 'Coming soon',
    teaser: true,
  },
]
