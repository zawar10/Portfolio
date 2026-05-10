import type { Project } from '../types'

export const projects: Project[] = [
  {
    slug: 'nextgen-softworks',
    title: 'NextGen Softworks',
    description:
      'Modern MERN company platform showcasing services, blogs, bookings, quotes, analytics, and a secure admin experience.',
    longDescription:
      'A polished client-facing portal for a software solutions company spanning web/mobile, UI/UX, AI integrations, e-commerce, and bespoke business tooling—backed by a full MERN architecture.',
    features: [
      'Portfolio showcase and editorial-style blogs',
      'Quote requests, bookings, and role-based admin dashboards',
      'Analytics dashboards and operational tooling',
      'JWT authentication, Cloudinary media, Nodemailer notifications',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/zawar10',
    demoUrl: undefined,
  },
  {
    slug: 'learning-recommender',
    title: 'Personalized Learning Recommender',
    description:
      'AI-powered recommendation engine blending collaborative & content signals to surface courses, paths, and career-aligned learning.',
    longDescription:
      'Hybrid recommender combining collaborative filtering, content-based retrieval, roadmap generation, and career-aware personalization—wired through Flask APIs and a disciplined ML pipeline.',
    features: [
      'Personalized course suggestions and learning paths',
      'Hybrid collaborative + content-based scoring',
      'User profiling, explainable suggestions, Flask API layer',
      'Scikit-learn powered models with Pandas/NumPy data prep',
    ],
    tags: ['Python', 'Flask', 'Scikit-learn', 'Pandas', 'NumPy'],
    githubUrl: 'https://github.com/zawar10',
    demoUrl: undefined,
  },
  {
    slug: 'tourmate',
    title: 'TourMate',
    description:
      'Tour booking backend for listings, seat reservations, pricing logic, and booking lifecycle management.',
    longDescription:
      'Robust Express/Mongo backend handling availability, bookings, fares, and operational flows for curated tour offerings.',
    features: [
      'Tour catalog with availability-aware listings',
      'Seat reservations & booking confirmations',
      'Pricing calculations and reconciliation hooks',
      'REST APIs ready for companion web/mobile clients',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/zawar10',
    demoUrl: undefined,
  },
]
