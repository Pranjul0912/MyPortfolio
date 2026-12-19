import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Search } from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { usePortfolioUI } from '../context/PortfolioUIContext';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { openPalette, openResume } = usePortfolioUI();

  return (
    <footer className="border-t border-white/[0.08] bg-[#08080B] print:hidden">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-block font-display text-base font-semibold tracking-tight text-zinc-100"
            >
              {profile.brandWordmark}
            </Link>
            <p className="text-sm leading-relaxed text-zinc-400 max-w-sm">
              {profile.shortIntro}
            </p>
            <p className="text-xs text-zinc-500">
              {profile.role} · Lovely Professional University
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={openPalette}
                className="inline-flex min-h-[36px] items-center gap-2 rounded-lg border border-white/[0.1] bg-[#111117] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-white/[0.22] hover:text-white transition-colors"
              >
                <Search className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                <span>Quick Search</span>
                <kbd className="font-mono text-[10px] text-zinc-500">Ctrl+K</kbd>
              </button>
              <button
                type="button"
                onClick={openResume}
                className="inline-flex min-h-[36px] items-center gap-2 rounded-lg border border-white/[0.1] bg-[#111117] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-white/[0.22] hover:text-white transition-colors"
              >
                <FileText className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                <span>Preview Resume</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link to="/" className="hover:text-zinc-100 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-zinc-100 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/skills" className="hover:text-zinc-100 transition-colors">
                  Skills
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-zinc-100 transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/education" className="hover:text-zinc-100 transition-colors">
                  Education
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-zinc-100 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Projects
            </h2>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="hover:text-zinc-100 transition-colors"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Connect
            </h2>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1 hover:text-zinc-100 transition-colors break-all"
                >
                  <span>Email</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profile.socials.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-zinc-100 transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profile.socials.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-zinc-100 transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-zinc-500">
          <p className="tabular-nums">&copy; {currentYear} {profile.name}. All rights reserved.</p>
          <p>Designed &amp; built by {profile.name}</p>
        </div>
      </div>
    </footer>
  );
}

