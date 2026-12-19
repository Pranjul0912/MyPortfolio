export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  items: {
    name: string;
    context: string;
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    summary: 'Core languages used across coursework, problem solving, and application development.',
    items: [
      { name: 'C++', context: 'Algorithms, data structures & core problem solving' },
      { name: 'JavaScript', context: 'Interactive web interfaces & server-side logic' },
      { name: 'Kotlin', context: 'Modern Android application development' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    summary: 'Building clean, responsive, and accessible web interfaces.',
    items: [
      { name: 'HTML', context: 'Semantic document structure & accessibility' },
      { name: 'CSS', context: 'Responsive layouts, grids & visual systems' },
      { name: 'JavaScript', context: 'Client-side state & interactive workflows' },
      { name: 'React', context: 'Component-driven single and multi-page UIs' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    summary: 'Exploring server-side APIs, data validation, and application workflows.',
    items: [
      { name: 'Node.js', context: 'REST APIs, Express services & server tooling' },
      { name: 'Django', context: 'Structured Python web backends & admin workflows' },
      { name: 'PHP', context: 'Server-rendered web applications & form processing' },
    ],
  },
  {
    id: 'android',
    title: 'Android',
    summary: 'Designing native mobile applications focused on clarity and usability.',
    items: [
      { name: 'Kotlin', context: 'Primary language for Android app architecture' },
      { name: 'Jetpack Compose', context: 'Declarative mobile UI components & screens' },
      { name: 'Android Studio', context: 'Emulator testing, layouts & build workflows' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    summary: 'Working with relational and document data models for practical applications.',
    items: [
      { name: 'SQLite', context: 'Lightweight local storage for mobile & embedded apps' },
      { name: 'MongoDB', context: 'Flexible document storage for web applications' },
      { name: 'PostgreSQL', context: 'Structured relational schemas & queries' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    summary: 'Everyday environment for version control, editing, and iterative testing.',
    items: [
      { name: 'Git', context: 'Branching, version history & collaborative workflows' },
      { name: 'GitHub', context: 'Repository hosting & project documentation' },
      { name: 'VS Code', context: 'Primary editor for web and backend engineering' },
      { name: 'Android Studio', context: 'Dedicated IDE for Kotlin and Compose projects' },
    ],
  },
];
