import type { SkillCategory } from '../types'

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend',
    items: [
      { name: 'Node.js', level: 92 },
      { name: 'Express.js', level: 90 },
      { name: 'MongoDB', level: 88 },
      { name: 'REST APIs', level: 91 },
      { name: 'MySQL', level: 74 },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      { name: 'React.js', level: 90 },
      { name: 'HTML', level: 88 },
      { name: 'CSS', level: 86 },
      { name: 'JavaScript', level: 90 },
    ],
  },
  {
    id: 'aiml',
    title: 'AI / ML',
    items: [
      { name: 'Python', level: 82 },
      { name: 'Scikit-learn', level: 76 },
      { name: 'Pandas', level: 80 },
      { name: 'NumPy', level: 78 },
    ],
  },
  {
    id: 'core',
    title: 'Core CS',
    items: [
      { name: 'OOP', level: 88 },
      { name: 'Data Structures & Algorithms', level: 82 },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: [
      { name: 'Git', level: 90 },
      { name: 'GitHub', level: 92 },
      { name: 'Postman', level: 84 },
      { name: 'Jira', level: 72 },
    ],
  },
]
