import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Github, Linkedin, Mail, Search } from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { SafeImage } from '../components/SafeImage';
import { ProjectCard } from '../components/projects/ProjectCard';
import { usePortfolioUI } from '../context/PortfolioUIContext';
import { useGitHubStats } from '../hooks/useGitHubStats';

export function HomePage() {
  const { openResume, openPalette } = usePortfolioUI();
  const githubStats = useGitHubStats();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative border-b border-white/[0.08] bg-[#09090D]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.09),transparent_55%)]"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#60A5FA]">
                {profile.heroKicker}
              </p>

              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.1rem] lg:leading-[1.08]">
                {profile.heroHeadline}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {profile.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#3B82F6] transition-colors"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/about"
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-white/[0.12] bg-[#13131A] px-5 py-2.5 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 hover:border-white/[0.24] hover:bg-[#1A1A23] transition-colors"
                >
                  About Me
                </Link>

                <button
                  type="button"
                  onClick={openResume}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.1] px-4 py-2.5 text-sm font-medium text-zinc-300 whitespace-nowrap shrink-0 hover:border-white/[0.22] hover:text-white transition-colors"
                >
                  <FileText className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                  <span>Preview Resume</span>
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6 text-sm text-zinc-400">
                <a
                  href={profile.socials.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.socials.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={openPalette}
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
                >
                  <Search className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Quick Search</span>
                  <kbd className="font-mono text-[10px] text-zinc-500">Ctrl+K</kbd>
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex items-center"
            >
              <div className="relative w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111117]">
                <div className="aspect-[3/2] w-full overflow-hidden">
                  <SafeImage
                    src={profile.heroImage}
                    alt={profile.heroImageAlt}
                    fallbackTitle={profile.name}
                    fallbackSubtitle="Place Modern Developer Portfolio Hero.webp inside public/assets/"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="border-t border-white/[0.08] bg-[#111117] px-5 py-3.5">
                  <p className="text-sm font-medium text-zinc-100">{profile.name}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {profile.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Short Introduction & Focus Strip */}
      <section className="border-b border-white/[0.08] bg-[#0B0B10]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                Focused on practical, human-centered software.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-base leading-relaxed text-zinc-300">
                {profile.shortIntro}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-zinc-400">
                {profile.areasOfInterest.map((interest, idx) => (
                  <span key={interest} className="inline-flex items-center gap-3">
                    {idx > 0 ? <span aria-hidden="true">·</span> : null}
                    <span>{interest}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Projects Section */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#60A5FA]">
              Selected Work
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Four Products &amp; Engineering Explorations
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>View all projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              showExternalLinks
              repoStats={githubStats[project.slug]}
            />
          ))}
        </div>
      </section>

      {/* Contact Call-to-Action */}
      <section className="border-t border-white/[0.08] bg-[#0B0B10]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 rounded-2xl border border-white/[0.08] bg-[#111117] p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="max-w-xl space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                Interested in collaborating or discussing a project?
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                I&apos;m open to software development opportunities, product collaborations, and meaningful engineering conversations.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#3B82F6] transition-colors"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
