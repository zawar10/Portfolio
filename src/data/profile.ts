export const profile = {
  name: 'Zawar Ahmed',
  headline: 'Software Engineer crafting modern MERN & AI systems.',
  subtitle:
    'Passionate Software Engineering student focused on scalable backend systems, AI-powered applications, and modern web experiences.',
  role: 'Software Engineering Student',
  location: 'Lahore / Kasur, Pakistan',
  education: {
    degree: 'Bachelor of Software Engineering',
    school: 'University of Central Punjab (UCP)',
    note: 'Currently in 6th Semester',
  },
  program: 'NAVTTC AI/ML',
  summaryPoints: [
    'MERN Stack',
    'Backend Engineering',
    'AI/ML',
    'Scalable systems',
    'REST APIs',
  ],
} as const

export const socialLinks = {
  github: 'https://github.com/zawar10',
  linkedin: 'https://linkedin.com/in/devzawarahmed',
  email: 'mailto:zawarahmadd123@gmail.com',
  phone: '+92 300 7576613',
} as const

export const stats = [
  { label: 'Semester', value: '6th', suffix: '', hint: 'B.S. SE @ UCP' },
  { label: 'Stack focus', value: 'MERN', suffix: '+ AI', hint: 'Full‑stack builds' },
  { label: 'Program', value: 'AI', suffix: '/ML', hint: 'NAVTTC track' },
] as const
