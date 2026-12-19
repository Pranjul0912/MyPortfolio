export interface GitHubRepoStats {
  slug: string;
  repoPath: string;
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
  description: string | null;
  htmlUrl: string;
}

export interface GitHubReposResponse {
  fetchedAt: string;
  unavailable?: boolean;
  repos: Record<string, GitHubRepoStats>;
}

export function parseGitHubRepoPath(githubUrl?: string): string | null {
  if (!githubUrl) return null;
  try {
    const parsed = new URL(githubUrl);
    if (!parsed.hostname.endsWith('github.com')) return null;
    const segments = parsed.pathname.split('/').filter(Boolean);
    if (segments.length < 2) return null;
    return `${segments[0]}/${segments[1].replace(/\.git$/, '')}`;
  } catch {
    return null;
  }
}

export function normalizeGitHubRepoPayload(
  slug: string,
  repoPath: string,
  raw: unknown,
): GitHubRepoStats | null {
  if (!raw || typeof raw !== 'object') return null;
  const data = raw as Record<string, unknown>;
  const htmlUrl = typeof data.html_url === 'string' ? data.html_url : `https://github.com/${repoPath}`;
  const stars = typeof data.stargazers_count === 'number' ? data.stargazers_count : 0;
  const forks = typeof data.forks_count === 'number' ? data.forks_count : 0;
  const language = typeof data.language === 'string' && data.language.trim() ? data.language : null;
  const updatedAt =
    typeof data.pushed_at === 'string'
      ? data.pushed_at
      : typeof data.updated_at === 'string'
        ? data.updated_at
        : '';
  const description =
    typeof data.description === 'string' && data.description.trim() ? data.description.trim() : null;

  return {
    slug,
    repoPath,
    stars,
    forks,
    language,
    updatedAt,
    description,
    htmlUrl,
  };
}

export function formatRepoUpdatedLabel(isoDate: string): string {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}
