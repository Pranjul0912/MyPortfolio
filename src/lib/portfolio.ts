import { projects, type ProjectCaseStudy } from '../data/projects';

export interface RouteMeta {
  title: string;
  description: string;
}

export function getProjectBySlug(slug: string | undefined): ProjectCaseStudy | undefined {
  if (!slug) return undefined;
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(currentSlug: string, count = 2): ProjectCaseStudy[] {
  const currentIndex = projects.findIndex((p) => p.slug === currentSlug);
  if (currentIndex === -1) {
    return projects.slice(0, count);
  }

  const ordered: ProjectCaseStudy[] = [];
  for (let offset = 1; offset < projects.length && ordered.length < count; offset++) {
    ordered.push(projects[(currentIndex + offset) % projects.length]);
  }
  return ordered;
}

export function getRouteMeta(pathname: string): RouteMeta {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  const staticRoutes: Record<string, RouteMeta> = {
    '/': {
      title: 'Pranjul Gupta — Software Developer & Digital Product Builder',
      description:
        'Portfolio of Pranjul Gupta, Computer Science Engineering student at Lovely Professional University building web, Android, and AI-powered products.',
    },
    '/about': {
      title: 'About — Pranjul Gupta',
      description:
        'Learn about Pranjul Gupta, a Computer Science Engineering student at LPU focused on practical software engineering and digital product design.',
    },
    '/skills': {
      title: 'Technical Skills — Pranjul Gupta',
      description:
        'Explore the programming languages, frontend, backend, Android, database, and developer tools Pranjul Gupta works with.',
    },
    '/projects': {
      title: 'Selected Projects — Pranjul Gupta',
      description:
        'Case studies of FindIt, PeerGear, Saathi, and ShopWise AI Agent built around practical problem-solving and clean product workflows.',
    },
    '/education': {
      title: 'Education — Pranjul Gupta',
      description:
        'Academic background of Pranjul Gupta: Bachelor of Technology in Computer Science and Engineering at Lovely Professional University (Expected 2027).',
    },
    '/contact': {
      title: 'Contact — Pranjul Gupta',
      description:
        'Connect with Pranjul Gupta for software development collaborations, product ideas, or opportunities.',
    },
  };

  if (staticRoutes[normalized]) {
    return staticRoutes[normalized];
  }

  if (normalized.startsWith('/projects/')) {
    const slug = normalized.slice('/projects/'.length);
    const project = getProjectBySlug(slug);
    if (project) {
      return {
        title: `${project.name} — ${project.category} | Pranjul Gupta`,
        description: project.shortDescription,
      };
    }
  }

  return {
    title: 'Page Not Found — Pranjul Gupta',
    description: 'The requested portfolio page could not be found.',
  };
}

const skillProjectIndex: Record<string, string[]> = {
  'c++': ['findit'],
  javascript: ['findit', 'peergear', 'shopwise-ai-agent'],
  kotlin: ['saathi'],
  html: ['findit', 'peergear', 'shopwise-ai-agent'],
  css: ['findit', 'peergear', 'shopwise-ai-agent'],
  react: ['findit', 'peergear', 'shopwise-ai-agent'],
  'node.js': ['findit', 'peergear', 'shopwise-ai-agent'],
  django: ['peergear'],
  php: ['findit'],
  'jetpack compose': ['saathi'],
  'android studio': ['saathi'],
  sqlite: ['saathi'],
  mongodb: ['findit'],
  postgresql: ['peergear'],
  git: ['findit', 'peergear', 'saathi', 'shopwise-ai-agent'],
  github: ['findit', 'peergear', 'saathi', 'shopwise-ai-agent'],
  'vs code': ['findit', 'peergear', 'shopwise-ai-agent'],
};

export function getProjectsForSkill(skillName: string): ProjectCaseStudy[] {
  const normalized = skillName.trim().toLowerCase();
  const explicitSlugs = skillProjectIndex[normalized];

  return projects.filter((project) => {
    const tagMatch = project.technologyTags.some(
      (tag) => tag.toLowerCase() === normalized || tag.toLowerCase().includes(normalized),
    );
    if (tagMatch) return true;
    if (explicitSlugs) return explicitSlugs.includes(project.slug);
    return false;
  });
}

export type PlatformFilter = 'all' | 'web' | 'android' | 'ai';

export function filterProjects(options: {
  platform?: PlatformFilter;
  tech?: string | null;
}): ProjectCaseStudy[] {
  const platform = options.platform ?? 'all';
  const tech = options.tech?.trim() || '';

  const base = tech ? getProjectsForSkill(tech) : projects;

  return base.filter((project) => {
    if (platform === 'all') return true;
    if (platform === 'web') return project.slug === 'findit' || project.slug === 'peergear';
    if (platform === 'android') return project.slug === 'saathi';
    if (platform === 'ai') return project.slug === 'shopwise-ai-agent';
    return true;
  });
}

