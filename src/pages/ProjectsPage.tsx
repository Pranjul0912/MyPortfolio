import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { X } from 'lucide-react';
import { ProjectCard } from '../components/projects/ProjectCard';
import { filterProjects, type PlatformFilter } from '../lib/portfolio';
import { useGitHubStats } from '../hooks/useGitHubStats';

const filterOptions: { id: PlatformFilter; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web Platforms' },
  { id: 'android', label: 'Android' },
  { id: 'ai', label: 'AI Concepts' },
];

export function ProjectsPage() {
  const [filter, setFilter] = useState<PlatformFilter>('all');
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTech = searchParams.get('tech')?.trim() || '';
  const githubStats = useGitHubStats();

  const filteredProjects = filterProjects({
    platform: filter,
    tech: activeTech || null,
  });

  const clearTechFilter = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('tech');
    setSearchParams(next);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#60A5FA]">
          Portfolio Archive
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          Selected Projects
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
          A collection of digital products and applications focused on practical problem-solving, software development and technology.
        </p>
      </header>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter projects by focus"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#111117] p-1"
        >
          {filterOptions.map((option) => {
            const active = filter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(option.id)}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#2563EB] text-white'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {activeTech ? (
          <div className="inline-flex items-center gap-3 rounded-lg border border-[#3B82F6]/40 bg-[#141927] px-3.5 py-2 text-xs text-zinc-200">
            <span>
              Filtered by skill: <strong className="text-white">{activeTech}</strong>
            </span>
            <button
              type="button"
              onClick={clearTechFilter}
              className="inline-flex items-center gap-1 font-medium text-[#60A5FA] hover:text-white transition-colors"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>
        ) : null}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="mt-8 rounded-xl border border-white/[0.08] bg-[#111117] p-8 text-center space-y-3">
          <p className="text-sm text-zinc-300">
            No projects match the combined filter ({filterOptions.find((o) => o.id === filter)?.label}
            {activeTech ? ` · ${activeTech}` : ''}).
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              clearTechFilter();
            }}
            className="inline-flex min-h-[40px] items-center rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#3B82F6] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              showExternalLinks
              repoStats={githubStats[project.slug]}
            />
          ))}
        </div>
      )}
    </div>
  );
}

