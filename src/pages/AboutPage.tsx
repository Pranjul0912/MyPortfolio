import { Link } from 'react-router-dom';
import { ArrowRight, FileText, GraduationCap } from 'lucide-react';
import { profile } from '../data/profile';
import { SafeImage } from '../components/SafeImage';
import { usePortfolioUI } from '../context/PortfolioUIContext';

export function AboutPage() {
  const degree = profile.education[0];
  const { openResume } = usePortfolioUI();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* Header */}
      <header className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#60A5FA]">
          Profile
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          About Me
        </h1>
        <p className="mt-4 text-base text-zinc-400">
          {profile.role} · {degree.institution}
        </p>
      </header>

      {/* Editorial Story + Portrait */}
      <section className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111117] aspect-[3/2]">
            <SafeImage
              src={profile.portraitImage}
              alt={profile.portraitAlt}
              fallbackTitle={profile.name}
              fallbackSubtitle={profile.role}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          {profile.about.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className={`leading-relaxed ${
                index === 0 ? 'text-lg sm:text-xl text-zinc-100 font-normal' : 'text-base text-zinc-300'
              }`}
            >
              {paragraph}
            </p>
          ))}

          <div className="border-t border-white/[0.08] pt-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
              Areas of Interest
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {profile.areasOfInterest.map((area) => (
                <li
                  key={area}
                  className="rounded-lg border border-white/[0.08] bg-[#111117] px-4 py-3 text-sm text-zinc-200"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#3B82F6] transition-colors"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={openResume}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.12] bg-[#13131A] px-5 py-2.5 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 hover:border-white/[0.24] transition-colors"
            >
              <FileText className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              <span>Preview Resume</span>
            </button>
          </div>
        </div>
      </section>

      {/* Educational Background Summary */}
      <section className="mt-20 border-t border-white/[0.08] pt-14">
        <div className="flex flex-col gap-6 rounded-2xl border border-white/[0.08] bg-[#111117] p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#60A5FA]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Educational Background</span>
            </div>
            <h2 className="text-xl font-semibold text-white sm:text-2xl">
              {degree.degree} — {degree.specialization}
            </h2>
            <p className="text-sm text-zinc-300">
              {degree.institution} · {degree.expectedGraduation}
            </p>
          </div>
          <Link
            to="/education"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.12] px-4 py-2.5 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 hover:border-white/[0.24] hover:bg-[#191922] transition-colors"
          >
            <span>Education Details</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Learning Journey */}
      <section className="mt-20 border-t border-white/[0.08] pt-14">
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          Learning Journey &amp; Development Focus
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {profile.about.learningJourney.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-white/[0.08] bg-[#111117] p-6 space-y-2.5"
            >
              <h3 className="text-lg font-semibold text-zinc-100">{item.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Problem-Solving Approach */}
      <section className="mt-20 border-t border-white/[0.08] pt-14">
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          Problem-Solving Approach
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {profile.about.problemSolvingApproach.map((item) => (
            <article
              key={item.step}
              className="rounded-xl border border-white/[0.08] bg-[#111117] p-6 space-y-3"
            >
              <span className="font-mono text-xs tabular-nums text-[#60A5FA]">{item.step}</span>
              <h3 className="text-lg font-semibold text-zinc-100">{item.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
