export type Project = { id: string; title: string; category: string; location: string; description: string; coverImage: string; images: string[]; videos: string[]; placeholder: boolean }

// Project titles and descriptions stay factual; no client, site name, or location was provided.
export const projects: Project[] = [
  {
    id: 'curved-staircase',
    title: 'Curved Staircase',
    category: 'Architectural Staircases',
    location: 'Location not supplied',
    description: 'A sculptural curved stair with a flowing metal stringer, timber treads, and glazed balustrade, shown from several interior viewpoints.',
    coverImage: '/assets/gallery/staircase-detail.webp',
    images: ['/assets/gallery/spiral-staircase-overview.webp', '/assets/gallery/curved-staircase-interior.webp'],
    videos: [],
    placeholder: false,
  },
  {
    id: 'high-rise-site-works',
    title: 'High-rise Site Works',
    category: 'Installation',
    location: 'Location not supplied',
    description: 'A tower crane overlooks a reinforced deck and the surrounding city during construction.',
    coverImage: '/assets/gallery/high-rise-site.webp',
    images: [],
    videos: [],
    placeholder: false,
  },
]

export const demoImages = [
  '/assets/gallery/staircase-detail.webp',
  '/assets/gallery/curved-staircase-interior.webp',
  '/assets/gallery/spiral-staircase-overview.webp',
]
