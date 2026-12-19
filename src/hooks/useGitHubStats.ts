import { useEffect, useState } from 'react';
import type { GitHubRepoStats, GitHubReposResponse } from '../lib/github';

let cachedRepos: Record<string, GitHubRepoStats> | null = null;
let inflightRequest: Promise<Record<string, GitHubRepoStats>> | null = null;

async function loadGitHubStats(): Promise<Record<string, GitHubRepoStats>> {
  if (cachedRepos) return cachedRepos;
  if (inflightRequest) return inflightRequest;

  inflightRequest = fetch('/api/github/repos')
    .then((res) => (res.ok ? (res.json() as Promise<GitHubReposResponse>) : null))
    .then((data) => {
      const repos = data?.repos ?? {};
      cachedRepos = repos;
      return repos;
    })
    .catch(() => ({}))
    .finally(() => {
      inflightRequest = null;
    });

  return inflightRequest;
}

export function useGitHubStats(): Record<string, GitHubRepoStats> {
  const [repos, setRepos] = useState<Record<string, GitHubRepoStats>>(() => cachedRepos ?? {});

  useEffect(() => {
    let active = true;
    loadGitHubStats().then((result) => {
      if (active) setRepos(result);
    });
    return () => {
      active = false;
    };
  }, []);

  return repos;
}
