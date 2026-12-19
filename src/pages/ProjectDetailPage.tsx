import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  GitFork,
  Github,
  Maximize2,
  Star,
} from 'lucide-react';
import { getProjectBySlug, getRelatedProjects } from '../lib/portfolio';
import { formatRepoUpdatedLabel } from '../lib/github';
import { useGitHubStats } from '../hooks/useGitHubStats';
import type { ProjectMockupScreen } from '../data/projects';
import { SafeImage } from '../components/SafeImage';
import { LightboxModal } from '../components/LightboxModal';
import { MockupScreenRenderer } from '../components/projects/ProjectMockups';
import { ProjectInteractiveDemo } from '../components/projects/ProjectInteractiveDemo';
import { ProjectCard } from '../components/projects/ProjectCard';
import { NotFoundPage } from './NotFoundPage';

type LightboxTarget =
  | { kind: 'hero'; title: string; caption: string; image: string; alt: string }
  | { kind: 'screen'; screen: ProjectMockupScreen };

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);
  const [lightbox, setLightbox] = useState<LightboxTarget | null>(null);
  const githubStats = useGitHubStats();

  if (!project) {
    return <NotFoundPage />;
  }

  const relatedProjects = getRelatedProjects(project.slug, 2);
  const repoStats = githubStats[project.slug];
  const updatedLabel = repoStats?.updatedAt ? formatRepoUpdatedLabel(repoStats.updatedAt) : '';

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Back to Projects */}
      <div className="mb-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Project Title & Category Header */}
      <header className="max-w-4xl">
        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
          <span className="font-mono tabular-nums text-[#60A5FA]">{project.index}</span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.statusNote}</span>
        </div>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          {project.name}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
          {project.shortDescription}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#3B82F6] transition-colors"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub Repository</span>
            </a>
          ) : null}

          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.12] bg-[#13131A] px-4 py-2.5 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 hover:border-white/[0.24] transition-colors"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          ) : null}

          {repoStats ? (
            <div className="flex flex-wrap items-center gap-3 px-2 text-xs text-zinc-400 tabular-nums">
              {repoStats.language ? (
                <span className="text-zinc-200 font-medium">{repoStats.language}</span>
              ) : null}
              {repoStats.language ? <span aria-hidden="true">·</span> : null}
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                <span>{repoStats.stars} stars</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <GitFork className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                <span>{repoStats.forks} forks</span>
              </span>
              {updatedLabel ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Updated {updatedLabel}</span>
                </>
              ) : null}
            </div>
          ) : null}
        </div>
      </header>

      {/* Hero Visual with Click-to-Enlarge */}
      <section className="mt-10">
        <div className="group relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111117]">
          <div className="aspect-video w-full overflow-hidden bg-[#0D0D12]">
            <SafeImage
              src={project.heroImage}
              alt={project.heroImageAlt}
              fallbackTitle={project.name}
              fallbackSubtitle={project.category}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-3 border-t border-white/[0.08] bg-[#111117] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-zinc-400">
              {project.heroImageAlt}
            </p>
            <button
              type="button"
              onClick={() =>
                setLightbox({
                  kind: 'hero',
                  title: `${project.name} — Hero Interface Preview`,
                  caption: project.heroImageAlt,
                  image: project.heroImage,
                  alt: project.heroImageAlt,
                })
              }
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.1] bg-[#181822] px-3.5 py-2 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 hover:bg-[#222230] transition-colors"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Enlarge Preview</span>
            </button>
          </div>
        </div>
      </section>

      {/* Alternating Text & Metadata Section: Overview + Stack */}
      <section className="mt-16 grid grid-cols-1 gap-10 border-t border-white/[0.08] pt-14 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight text-white">Overview</h2>
          <p className="text-base leading-relaxed text-zinc-300">{project.overview}</p>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-white/[0.08] bg-[#111117] p-6 space-y-5">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Platform Focus
            </h3>
            <p className="mt-1.5 text-sm font-medium text-zinc-100">{project.platformLabel}</p>
          </div>
          <div className="border-t border-white/[0.07] pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Technology Stack
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-zinc-200">
              {project.technologyTags.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Problem & Proposed Solution */}
      <section className="mt-16 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-14 md:grid-cols-2">
        <article className="rounded-xl border border-white/[0.08] bg-[#111117] p-7 space-y-3">
          <h2 className="text-xl font-semibold text-white">Problem Being Addressed</h2>
          <p className="text-sm leading-relaxed text-zinc-300">{project.problem}</p>
        </article>

        <article className="rounded-xl border border-white/[0.08] bg-[#111117] p-7 space-y-3">
          <h2 className="text-xl font-semibold text-white">Proposed Solution</h2>
          <p className="text-sm leading-relaxed text-zinc-300">{project.proposedSolution}</p>
        </article>
      </section>

      {/* Interactive In-Page Prototype */}
      <ProjectInteractiveDemo slug={project.slug} />

      {/* Supporting Application Mockups Gallery */}
      <section className="mt-16 border-t border-white/[0.08] pt-14">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Interface Mockups &amp; Screens
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Illustrative {project.heroFrame === 'mobile' ? 'Android mobile' : 'desktop web'} frames demonstrating core user screens. Click any screen to enlarge.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {project.supportingMockups.map((screen) => (
            <article
              key={screen.id}
              className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#111117] p-5 sm:p-6"
            >
              <div className="flex-1">
                <MockupScreenRenderer screenKey={screen.screenKey} />
              </div>

              <div className="mt-5 flex flex-col gap-3 border-t border-white/[0.07] pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-100">{screen.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{screen.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox({ kind: 'screen', screen })}
                  aria-label={`Enlarge ${screen.title}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.1] bg-[#181822] px-3 py-2 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 hover:bg-[#222230] transition-colors"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Enlarge</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Key Features */}
      <section className="mt-16 border-t border-white/[0.08] pt-14">
        <h2 className="text-2xl font-semibold tracking-tight text-white">Core Features &amp; Scope</h2>
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {project.features.map((feature, index) => (
            <li
              key={feature}
              className="flex items-start gap-3.5 rounded-xl border border-white/[0.08] bg-[#111117] p-5"
            >
              <span className="font-mono text-xs tabular-nums text-[#60A5FA] mt-0.5">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-sm leading-relaxed text-zinc-200">{feature}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Development Workflow */}
      <section className="mt-16 border-t border-white/[0.08] pt-14">
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          System &amp; Development Workflow
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {project.workflowSteps.map((step) => (
            <article
              key={step.step}
              className="rounded-xl border border-white/[0.08] bg-[#111117] p-5 space-y-2.5"
            >
              <span className="font-mono text-xs tabular-nums text-[#60A5FA]">{step.step}</span>
              <h3 className="text-base font-semibold text-zinc-100">{step.title}</h3>
              <p className="text-xs leading-relaxed text-zinc-400">{step.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Challenges */}
      {project.challenges.length > 0 ? (
        <section className="mt-16 border-t border-white/[0.08] pt-14">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Design &amp; Engineering Considerations
          </h2>
          <ul className="mt-6 space-y-3">
            {project.challenges.map((challenge) => (
              <li
                key={challenge}
                className="rounded-xl border border-white/[0.08] bg-[#111117] px-5 py-4 text-sm leading-relaxed text-zinc-300"
              >
                {challenge}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Related Projects Navigation */}
      <section className="mt-20 border-t border-white/[0.08] pt-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Related Projects
          </h2>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
          >
            <span>All Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {relatedProjects.map((related) => (
            <ProjectCard key={related.slug} project={related} />
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={Boolean(lightbox)}
        onClose={() => setLightbox(null)}
        title={
          lightbox?.kind === 'hero'
            ? lightbox.title
            : lightbox?.screen.title || ''
        }
        caption={
          lightbox?.kind === 'hero'
            ? lightbox.caption
            : lightbox?.screen.caption
        }
      >
        {lightbox?.kind === 'hero' ? (
          <SafeImage
            src={lightbox.image}
            alt={lightbox.alt}
            className="mx-auto max-h-[72vh] w-auto rounded-lg object-contain"
          />
        ) : lightbox?.kind === 'screen' ? (
          <div className="mx-auto max-w-4xl">
            <MockupScreenRenderer screenKey={lightbox.screen.screenKey} />
          </div>
        ) : null}
      </LightboxModal>
    </div>
  );
}
