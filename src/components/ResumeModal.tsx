import { useEffect } from 'react';
import { Download, ExternalLink, Printer, X } from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skillCategories } from '../data/skills';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const degree = profile.education[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview — Pranjul Gupta"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6 print:static print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#111117] print:max-h-none print:border-0 print:rounded-none print:bg-white"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Modal Action Bar (hidden when printing) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-3.5 print:hidden">
          <div>
            <h2 className="text-sm sm:text-base font-semibold text-zinc-100">
              Resume Preview
            </h2>
            <p className="text-xs text-zinc-400">
              ATS-structured student resume · Print or save directly as PDF
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#3B82F6] transition-colors"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <a
              href={profile.resume.fileUrl}
              download={profile.resume.downloadFilename}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.12] bg-[#181822] px-3.5 py-2 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 hover:border-white/[0.24] transition-colors"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#181822] text-zinc-200 hover:bg-[#22222D] hover:text-white transition-colors"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable White Paper Resume Sheet */}
        <div className="overflow-auto bg-[#0B0B10] p-4 sm:p-8 print:overflow-visible print:bg-white print:p-0">
          <article
            id="printable-resume-sheet"
            className="mx-auto max-w-[760px] rounded-lg bg-white p-7 sm:p-10 text-zinc-900 shadow-lg print:shadow-none print:p-6 print:max-w-none"
          >
            {/* Resume Header */}
            <header className="border-b border-zinc-200 pb-5">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 font-display">
                {profile.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-zinc-700">{profile.role}</p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-600">
                <span>{profile.location}</span>
                <span aria-hidden="true">·</span>
                <a href={`mailto:${profile.email}`} className="underline decoration-zinc-300">
                  {profile.email}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={profile.socials.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-zinc-300"
                >
                  {profile.socials.github.handle}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={profile.socials.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-zinc-300"
                >
                  {profile.socials.linkedin.handle}
                </a>
              </div>
            </header>

            {/* Summary */}
            <section className="mt-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-200 pb-1">
                Profile Summary
              </h2>
              <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-zinc-700">
                {profile.shortIntro}
              </p>
            </section>

            {/* Education */}
            <section className="mt-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-200 pb-1">
                Education
              </h2>
              <div className="mt-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <div>
                  <p className="text-sm font-semibold text-zinc-900">
                    {degree.degree} in {degree.specialization}
                  </p>
                  <p className="text-xs text-zinc-600">{degree.institution}</p>
                </div>
                <p className="text-xs font-medium text-zinc-700 tabular-nums">
                  {degree.expectedGraduation}
                </p>
              </div>
              <p className="mt-1.5 text-xs text-zinc-700">
                <span className="font-semibold text-zinc-800">Relevant Coursework:</span>{' '}
                {degree.courseworkFocus.join(' · ')}
              </p>
            </section>

            {/* Technical Skills */}
            <section className="mt-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-200 pb-1">
                Technical Skills
              </h2>
              <div className="mt-2.5 grid grid-cols-1 gap-1.5 text-xs text-zinc-700">
                {skillCategories.map((category) => (
                  <p key={category.id}>
                    <span className="font-semibold text-zinc-900">{category.title}:</span>{' '}
                    {category.items.map((item) => item.name).join(', ')}
                  </p>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section className="mt-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-200 pb-1">
                Selected Projects
              </h2>
              <div className="mt-3 space-y-3.5">
                {projects.map((project) => (
                  <div key={project.slug}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-zinc-900">
                        {project.name}{' '}
                        <span className="font-normal text-xs text-zinc-600">
                          — {project.category}
                        </span>
                      </p>
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-700 hover:underline print:text-zinc-800"
                        >
                          <span>GitHub</span>
                          <ExternalLink className="h-3 w-3 print:hidden" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                    <p className="mt-0.5 text-[11px] font-medium text-zinc-600">
                      {project.technologyTags.join(' · ')}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-700">
                      {project.shortDescription}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Certifications */}
            <section className="mt-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-200 pb-1">
                Verified Certifications
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-700">
                {profile.certifications.map((cert) => (
                  <li key={cert.id} className="flex flex-wrap items-baseline justify-between gap-2">
                    <span>
                      <span className="font-semibold text-zinc-900">{cert.title}</span> — {cert.issuer}
                    </span>
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-blue-700 hover:underline print:text-zinc-700"
                    >
                      Verify Credential
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
