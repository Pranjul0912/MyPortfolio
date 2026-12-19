export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  isPlaceholder: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization: string;
  institution: string;
  expectedGraduation: string;
  status: string;
  focusAreas: string[];
  courseworkFocus: string[];
}

export interface CertificationItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  focus: string;
  url: string;
}

export const profile = {
  name: 'Pranjul Gupta',
  brandWordmark: 'PRANJUL GUPTA',
  role: 'Software Developer & Digital Product Builder',
  heroKicker: "Hello, I'm Pranjul Gupta",
  heroHeadline: 'Building Digital Experiences Through Code & Creativity.',
  heroDescription:
    "I'm a Software Developer and Digital Product Builder passionate about creating practical applications, exploring emerging technologies and solving real-world problems.",
  shortIntro:
    'I build practical digital products that solve real-world problems through technology. I enjoy exploring software development, AI-powered applications and intuitive digital experiences.',
  heroImage: '/assets/Modern Developer Portfolio Hero.webp',
  heroImageAlt: 'Pranjul Gupta — Software Developer and Digital Product Builder',
  portraitImage: '/assets/Modern Developer Portfolio Hero.webp',
  portraitAlt: 'Pranjul Gupta — Software Developer and Digital Product Builder',
  campusImage: '/assets/lpu image.webp',
  campusAlt: 'Lovely Professional University (LPU) campus building and official logo',
  email: 'pranjulgupta0912@gmail.com',
  emailIsPlaceholder: false,
  location: 'Lovely Professional University (LPU), India',
  resume: {
    fileUrl: '/resume/Pranjul_Gupta_Resume_Placeholder.pdf',
    downloadFilename: 'Pranjul_Gupta_Resume_Placeholder.pdf',
    isPlaceholder: true,
    note: 'Placeholder PDF ready for immediate download. Replace public/resume/Pranjul_Gupta_Resume_Placeholder.pdf with your final resume whenever ready.',
  },
  about: {
    paragraphs: [
      "I'm Pranjul Gupta, a Computer Science Engineering student at Lovely Professional University. My interest lies in building useful software products that make everyday tasks simpler and more accessible.",
      'Through academic and personal projects, I explore web technologies, Android development, application architecture and AI-powered solutions.',
      'I believe good software is not just about writing code; it is about understanding problems and creating solutions that people can actually use.',
    ],
    learningJourney: [
      {
        title: 'Foundations in Computer Science',
        description:
          'Building core problem-solving skills with C++, data structures, algorithms, and relational database design through my B.Tech CSE curriculum.',
      },
      {
        title: 'Full-Stack Web Systems',
        description:
          'Designing end-to-end web applications using React, Node.js, Django, and PHP—connecting structured backend workflows with responsive, accessible user interfaces.',
      },
      {
        title: 'Android & Inclusive Product Design',
        description:
          'Developing native Android experiences in Kotlin and Jetpack Compose while prioritizing simplicity, clear visual hierarchy, and everyday usability.',
      },
      {
        title: 'Applied AI Workflows',
        description:
          'Exploring conversational interfaces and AI-assisted decision support tools that organize complex information into calm, actionable steps.',
      },
    ],
    problemSolvingApproach: [
      {
        step: '01',
        title: 'Understand the Friction',
        description:
          'Start with the real human bottleneck—whether locating lost items on campus, sharing student gear safely, or helping someone complete a digital task independently.',
      },
      {
        step: '02',
        title: 'Model the Workflow Clearly',
        description:
          'Break down user roles, edge cases, and verification steps before choosing frameworks or UI patterns so the product feels predictable and dependable.',
      },
      {
        step: '03',
        title: 'Build Clean & Iterate',
        description:
          'Write modular, maintainable code across frontend, backend, and database layers, refining the interface until every interaction feels natural.',
      },
    ],
  },
  areasOfInterest: [
    'Software Development',
    'Full-Stack Web Development',
    'Android Development',
    'AI-Powered Applications',
    'Digital Product Development',
  ],
  education: [
    {
      id: 'btech-cse-lpu',
      degree: 'Bachelor of Technology (B.Tech)',
      specialization: 'Computer Science and Engineering',
      institution: 'Lovely Professional University (LPU)',
      expectedGraduation: 'Expected Graduation: 2027',
      status: 'Currently Pursuing',
      focusAreas: [
        'Software Engineering & Application Architecture',
        'Full-Stack Web Development',
        'Android Mobile Application Development',
        'Database Management Systems & Applied AI',
      ],
      courseworkFocus: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming (C++ / Kotlin)',
        'Database Management Systems (SQLite / PostgreSQL)',
        'Web & Mobile Product Development',
      ],
    },
  ] satisfies EducationItem[],
  socials: {
    github: {
      label: 'GitHub',
      href: 'https://github.com/Pranjul0912',
      handle: 'github.com/Pranjul0912',
      isPlaceholder: false,
    },
    linkedin: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/009-pranjulgupta/',
      handle: 'linkedin.com/in/009-pranjulgupta',
      isPlaceholder: false,
    },
  } satisfies Record<'github' | 'linkedin', SocialLink>,
  certifications: [
    {
      id: 'responsive-web-design-freecodecamp',
      index: '01',
      title: 'Responsive Web Design',
      issuer: 'freeCodeCamp',
      focus: 'Semantic HTML, modern CSS layouts, and responsive design principles.',
      url: 'https://freecodecamp.org/certification/fccf3ccf994-c1c5-42f5-ae10-0ed5f80af4ea/responsive-web-design',
    },
    {
      id: 'oop-hackerrank',
      index: '02',
      title: 'Object Oriented Programming',
      issuer: 'HackerRank',
      focus: 'Class design, encapsulation, inheritance, and object-oriented problem solving.',
      url: 'https://www.hackerrank.com/certificates/ba902fd97722',
    },
    {
      id: 'js-intermediate-hackerrank',
      index: '03',
      title: 'JavaScript (Intermediate)',
      issuer: 'HackerRank',
      focus: 'Asynchronous patterns, closures, scope, and intermediate JavaScript workflows.',
      url: 'https://www.hackerrank.com/certificates/1c94fd7bfdfa',
    },
  ] satisfies CertificationItem[],
};
