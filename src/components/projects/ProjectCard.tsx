import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github, Star } from 'lucide-react';
import type { ProjectCaseStudy } from '../../data/projects';
import { formatRepoUpdatedLabel, type GitHubRepoStats } from '../../lib/github';
import { SafeImage } from '../SafeImage';

interface ProjectCardProps {
  project: ProjectCaseStudy;
  showExternalLinks?: boolean;
  repoStats?: GitHubRepoStats;
}

export function ProjectCard({
  project,
  showExternalLinks = false,
  repoStats,
}: ProjectCardProps) {
  const updatedLabel = repoStats?.updatedAt ? formatRepoUpdatedLabel(repoStats.updatedAt) : '';

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#111117] transition-colors hover:border-white/[0.16]">
      <Link
        to={`/projects/${project.slug}`}
        className="relative block aspect-video overflow-hidden bg-[#0D0D12] border-b border-white/[0.08]"
      >
        <SafeImage
          src={project.heroImage}
          alt={project.heroImageAlt}
          fallbackTitle={project.name}
          fallbackSubtitle={project.category}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3 text-xs text-zinc-400">
          <span className="font-mono tabular-nums text-zinc-500">{project.index}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate flex-1">{project.category}</span>
        </div>

        <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-zinc-100">
          <Link
            to={`/projects/${project.slug}`}
            className="hover:text-[#60A5FA] transition-colors"
          >
            {project.name}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 flex-1">
          {project.shortDescription}
        </p>

        <p className="mt-4 text-xs text-zinc-500">
          {project.technologyTags.join(' · ')}
        </p>

        {repoStats ? (
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-zinc-400 tabular-nums">
            {repoStats.language ? <span>{repoStats.language}</span> : null}
            {repoStats.language ? <span aria-hidden="true">·</span> : null}
            <span className="inline-flex items-center gap-1">
              <Star className="h-3 w-3 text-[#60A5FA]" aria-hidden="true" />
              <span>{repoStats.stars}</span>
            </span>
            {updatedLabel ? (
              <>
                <span aria-hidden="true">·</span>
                <span>Updated {updatedLabel}</span>
              </>
            ) : null}
          </div>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1B1B24] border border-white/[0.09] px-3.5 py-2 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white transition-colors"
          >
            <span>View Project</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {showExternalLinks && project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} GitHub repository`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] px-3 py-2 text-xs font-medium text-zinc-300 whitespace-nowrap shrink-0 hover:border-white/[0.2] hover:text-white transition-colors"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          ) : null}

          {showExternalLinks && project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} live demo`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] px-3 py-2 text-xs font-medium text-zinc-300 whitespace-nowrap shrink-0 hover:border-white/[0.2] hover:text-white transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
