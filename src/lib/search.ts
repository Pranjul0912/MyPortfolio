import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skillCategories } from '../data/skills';

export type SearchItemGroup = 'Pages' | 'Projects' | 'Skills' | 'Certifications' | 'Actions';

export interface SearchPaletteItem {
  id: string;
  group: SearchItemGroup;
  title: string;
  subtitle: string;
  keywords: string;
  to?: string;
  externalUrl?: string;
  action?: 'open-resume' | 'copy-email';
}

export function buildSearchItems(): SearchPaletteItem[] {
  const pages: SearchPaletteItem[] = [
    {
      id: 'page-home',
      group: 'Pages',
      title: 'Home',
      subtitle: 'Introduction, hero overview, and featured projects',
      keywords: 'home start landing pranjul gupta overview',
      to: '/',
    },
    {
      id: 'page-about',
      group: 'Pages',
      title: 'About Me',
      subtitle: 'Story, learning journey, and problem-solving approach',
      keywords: 'about bio background story learning journey',
      to: '/about',
    },
    {
      id: 'page-skills',
      group: 'Pages',
      title: 'Technical Skills',
      subtitle: 'Languages, frontend, backend, Android, databases, and tools',
      keywords: 'skills tech stack languages frameworks',
      to: '/skills',
    },
    {
      id: 'page-projects',
      group: 'Pages',
      title: 'Selected Projects',
      subtitle: 'Filterable archive of web, Android, and AI builds',
      keywords: 'projects work portfolio archive demos',
      to: '/projects',
    },
    {
      id: 'page-education',
      group: 'Pages',
      title: 'Education & Certifications',
      subtitle: 'B.Tech CSE at LPU (2027) and verified certifications',
      keywords: 'education lpu university btech degree certifications hackerrank freecodecamp',
      to: '/education',
    },
    {
      id: 'page-contact',
      group: 'Pages',
      title: 'Contact',
      subtitle: 'Send a message, copy email, or open social channels',
      keywords: 'contact email message github linkedin',
      to: '/contact',
    },
  ];

  const projectItems: SearchPaletteItem[] = projects.map((project) => ({
    id: `project-${project.slug}`,
    group: 'Projects',
    title: project.name,
    subtitle: `${project.category} · ${project.technologyTags.slice(0, 3).join(', ')}`,
    keywords: `${project.name} ${project.category} ${project.technologyTags.join(' ')} ${project.platformLabel}`,
    to: `/projects/${project.slug}`,
  }));

  const seenSkills = new Set<string>();
  const skillItems: SearchPaletteItem[] = [];
  for (const cat of skillCategories) {
    for (const item of cat.items) {
      const key = item.name.toLowerCase();
      if (seenSkills.has(key)) continue;
      seenSkills.add(key);
      skillItems.push({
        id: `skill-${key}`,
        group: 'Skills',
        title: `${item.name} Projects`,
        subtitle: `${cat.title} · ${item.context}`,
        keywords: `${item.name} ${cat.title} ${item.context} filter`,
        to: `/projects?tech=${encodeURIComponent(item.name)}`,
      });
    }
  }

  const certItems: SearchPaletteItem[] = profile.certifications.map((cert) => ({
    id: `cert-${cert.id}`,
    group: 'Certifications',
    title: `${cert.title} (${cert.issuer})`,
    subtitle: cert.focus,
    keywords: `${cert.title} ${cert.issuer} certificate verified`,
    externalUrl: cert.url,
  }));

  const actions: SearchPaletteItem[] = [
    {
      id: 'action-resume',
      group: 'Actions',
      title: 'Preview & Print Resume',
      subtitle: 'Open ATS-friendly resume preview modal with PDF print/download',
      keywords: 'resume cv pdf print download preview',
      action: 'open-resume',
    },
    {
      id: 'action-copy-email',
      group: 'Actions',
      title: 'Copy Email Address',
      subtitle: profile.email,
      keywords: 'copy email mail contact pranjulgupta0912',
      action: 'copy-email',
    },
    {
      id: 'action-github',
      group: 'Actions',
      title: 'Open GitHub Profile',
      subtitle: profile.socials.github.handle,
      keywords: 'github profile repositories code',
      externalUrl: profile.socials.github.href,
    },
    {
      id: 'action-linkedin',
      group: 'Actions',
      title: 'Open LinkedIn Profile',
      subtitle: profile.socials.linkedin.handle,
      keywords: 'linkedin profile connect',
      externalUrl: profile.socials.linkedin.href,
    },
  ];

  return [...pages, ...projectItems, ...actions, ...skillItems, ...certItems];
}

export function searchPortfolioItems(query: string): SearchPaletteItem[] {
  const all = buildSearchItems();
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return all.slice(0, 12);
  }

  const tokens = normalized.split(/\s+/).filter(Boolean);

  return all
    .map((item) => {
      const titleLower = item.title.toLowerCase();
      const subtitleLower = item.subtitle.toLowerCase();
      const haystack = `${titleLower} ${subtitleLower} ${item.keywords.toLowerCase()}`;

      if (!tokens.every((token) => haystack.includes(token))) {
        return null;
      }

      let score = 1;
      if (titleLower.startsWith(normalized)) score += 10;
      else if (titleLower.includes(normalized)) score += 6;
      else if (subtitleLower.includes(normalized)) score += 3;

      return { item, score };
    })
    .filter((entry): entry is { item: SearchPaletteItem; score: number } => entry !== null)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);
}
