import { Link } from 'react-router-dom';
import { ArrowRight, Award, ExternalLink, GraduationCap } from 'lucide-react';
import { profile } from '../data/profile';
import { SafeImage } from '../components/SafeImage';

export function EducationPage() {
  const degree = profile.education[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#60A5FA]">
          Academic Background
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          My Education
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          Academic foundation in computer science, programming principles, and software systems engineering.
        </p>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7 space-y-8">
          {/* Timeline Entry */}
          <article className="relative rounded-2xl border border-white/[0.1] bg-[#111117] p-7 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-2 font-medium text-[#60A5FA]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>{degree.status}</span>
              </span>
              <span className="font-mono tabular-nums text-zinc-300">
                {degree.expectedGraduation}
              </span>
            </div>

            <h2 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">
              {degree.degree}
            </h2>
            <p className="mt-1.5 text-base font-medium text-zinc-200">
              {degree.specialization}
            </p>
            <p className="mt-1 text-sm text-zinc-400">{degree.institution}</p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Focus Areas
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                  {degree.focusAreas.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Core Technical Foundations
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                  {degree.courseworkFocus.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/skills"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#3B82F6] transition-colors"
            >
              <span>Explore Technical Skills</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-white/[0.12] bg-[#13131A] px-5 py-2.5 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 hover:border-white/[0.24] transition-colors"
            >
              View Projects
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111117]">
            <div className="w-full overflow-hidden bg-white pt-2.5 sm:pt-3">
              <SafeImage
                src={profile.campusImage}
                alt={profile.campusAlt}
                fallbackTitle={degree.institution}
                fallbackSubtitle={degree.specialization}
                className="block aspect-[800/563] w-full h-auto object-contain object-bottom"
              />
            </div>
            <div className="p-5 border-t border-white/[0.08]">
              <p className="text-sm font-medium text-zinc-100">{degree.institution}</p>
              <p className="text-xs text-zinc-400 mt-1">
                {degree.degree} in {degree.specialization} · {degree.expectedGraduation}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Certifications & Training Section */}
      <section
        aria-labelledby="certifications-heading"
        className="mt-20 border-t border-white/[0.08] pt-14"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#60A5FA]">
            Verified Credentials
          </p>
          <h2
            id="certifications-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
          >
            Certifications &amp; Training
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Completed technical certifications with direct verification links.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {profile.certifications.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111117] p-6 transition-colors hover:border-white/[0.16]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="font-mono tabular-nums text-zinc-500">{cert.index}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-zinc-300 font-medium">{cert.issuer}</span>
                  </div>
                  <Award className="h-4 w-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                </div>

                <h3 className="mt-3 text-lg font-semibold tracking-tight text-zinc-100">
                  {cert.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {cert.focus}
                </p>
              </div>

              <div className="mt-6 border-t border-white/[0.07] pt-4">
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${cert.title} certificate from ${cert.issuer}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1B1B24] border border-white/[0.09] px-3.5 py-2 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white transition-colors"
                >
                  <span>View Certificate</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
