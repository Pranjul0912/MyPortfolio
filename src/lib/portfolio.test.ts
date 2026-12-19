import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjects,
  getProjectBySlug,
  getProjectsForSkill,
  getRelatedProjects,
  getRouteMeta,
} from './portfolio';
import {
  formatRepoUpdatedLabel,
  normalizeGitHubRepoPayload,
  parseGitHubRepoPath,
} from './github';
import { searchPortfolioItems } from './search';
import {
  INITIAL_FINDIT_ITEMS,
  filterFindItItems,
  nextFindItStatus,
} from './projectDemos';
import { projects } from '../data/projects';
import { profile } from '../data/profile';

test('projects data contains exactly the four requested projects and no Dukaan Saathi', () => {
  assert.equal(projects.length, 4);
  const slugs = projects.map((p) => p.slug);
  assert.deepEqual(slugs, ['findit', 'peergear', 'saathi', 'shopwise-ai-agent']);
  const serialized = JSON.stringify(projects).toLowerCase();
  assert.equal(serialized.includes('dukaan'), false);
});

test('all four projects have their verified GitHub repository URLs', () => {
  assert.equal(getProjectBySlug('findit')?.githubUrl, 'https://github.com/Pranjul0912/findit');
  assert.equal(getProjectBySlug('peergear')?.githubUrl, 'https://github.com/Pranjul0912/peargear');
  assert.equal(getProjectBySlug('saathi')?.githubUrl, 'https://github.com/Pranjul0912/sathii_app');
  assert.equal(getProjectBySlug('shopwise-ai-agent')?.githubUrl, 'https://github.com/Pranjul0912/shopwise_agent');
});

test('hero image points to the new uploaded asset path and removes old portrait references', () => {
  assert.equal(profile.heroImage, '/assets/Modern Developer Portfolio Hero.webp');
  assert.equal(profile.portraitImage, '/assets/Modern Developer Portfolio Hero.webp');
  assert.equal(JSON.stringify(profile).includes('pranjul_profile_portrait'), false);
});

test('campus image points to the uploaded LPU image and removes old campus reference', () => {
  assert.equal(profile.campusImage, '/assets/lpu image.webp');
  assert.equal(JSON.stringify(profile).includes('lpu_campus_architecture'), false);
});

test('profile social links point to verified GitHub and LinkedIn URLs', () => {
  assert.equal(profile.socials.github.href, 'https://github.com/Pranjul0912');
  assert.equal(profile.socials.linkedin.href, 'https://www.linkedin.com/in/009-pranjulgupta/');
});

test('certifications include only the three verified certificates and exclude NeoColab', () => {
  assert.equal(profile.certifications.length, 3);
  assert.deepEqual(
    profile.certifications.map((c) => c.url),
    [
      'https://freecodecamp.org/certification/fccf3ccf994-c1c5-42f5-ae10-0ed5f80af4ea/responsive-web-design',
      'https://www.hackerrank.com/certificates/ba902fd97722',
      'https://www.hackerrank.com/certificates/1c94fd7bfdfa',
    ],
  );
  const serialized = JSON.stringify(profile.certifications).toLowerCase();
  assert.equal(serialized.includes('neocolab'), false);
});

test('getProjectBySlug returns matching project or undefined', () => {
  const findit = getProjectBySlug('findit');
  assert.ok(findit);
  assert.equal(findit.name, 'FindIt');
  assert.equal(getProjectBySlug('non-existent'), undefined);
});

test('getRelatedProjects excludes the current project', () => {
  const related = getRelatedProjects('peergear', 2);
  assert.equal(related.length, 2);
  assert.equal(related.some((p) => p.slug === 'peergear'), false);
});

test('getRouteMeta resolves unique titles for all ten routes', () => {
  const routes = [
    '/',
    '/about',
    '/skills',
    '/projects',
    '/education',
    '/contact',
    '/projects/findit',
    '/projects/peergear',
    '/projects/saathi',
    '/projects/shopwise-ai-agent',
  ];
  const titles = new Set(routes.map((route) => getRouteMeta(route).title));
  assert.equal(titles.size, 10);
});

test('getProjectsForSkill and filterProjects accurately match projects by skill and platform', () => {
  const kotlinProjects = getProjectsForSkill('Kotlin');
  assert.deepEqual(kotlinProjects.map((p) => p.slug), ['saathi']);

  const reactProjects = getProjectsForSkill('React');
  assert.deepEqual(reactProjects.map((p) => p.slug), ['findit', 'peergear', 'shopwise-ai-agent']);

  const reactWebOnly = filterProjects({ platform: 'web', tech: 'React' });
  assert.deepEqual(reactWebOnly.map((p) => p.slug), ['findit', 'peergear']);
});

test('github helper parses repository paths and normalizes payloads safely', () => {
  assert.equal(parseGitHubRepoPath('https://github.com/Pranjul0912/findit'), 'Pranjul0912/findit');
  assert.equal(parseGitHubRepoPath('not-a-url'), null);

  const normalized = normalizeGitHubRepoPayload('findit', 'Pranjul0912/findit', {
    stargazers_count: 4,
    forks_count: 1,
    language: 'TypeScript',
    pushed_at: '2026-12-01T10:00:00Z',
    description: 'Campus lost and found',
    html_url: 'https://github.com/Pranjul0912/findit',
  });
  assert.ok(normalized);
  assert.equal(normalized.stars, 4);
  assert.equal(normalized.language, 'TypeScript');
  assert.ok(formatRepoUpdatedLabel('2026-12-01T10:00:00Z').includes('2026'));
});

test('searchPortfolioItems ranks matching routes, projects, skills, and actions', () => {
  const resumeMatches = searchPortfolioItems('resume');
  assert.ok(resumeMatches.some((item) => item.action === 'open-resume'));

  const saathiMatches = searchPortfolioItems('saathi');
  assert.equal(saathiMatches[0]?.to, '/projects/saathi');

  const kotlinMatches = searchPortfolioItems('kotlin');
  assert.ok(kotlinMatches.some((item) => item.to === '/projects?tech=Kotlin'));
});

test('FindIt demo filters and advances item recovery status cleanly', () => {
  const lostOnly = filterFindItItems(INITIAL_FINDIT_ITEMS, '', 'Lost');
  assert.equal(lostOnly.every((item) => item.type === 'Lost'), true);
  assert.equal(nextFindItStatus('Active Search'), 'Pending Match');
  assert.equal(nextFindItStatus('Recovered'), 'Recovered');
});


