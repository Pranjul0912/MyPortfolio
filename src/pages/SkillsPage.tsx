import { ArrowRight, Code2, Cpu, Database, Globe, Smartphone, Wrench } from 'lucide-react';
import { skillCategories } from '../data/skills';
import { Link } from 'react-router-dom';
import { getProjectsForSkill } from '../lib/portfolio';

const categoryIcons: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: Globe,
  backend: Cpu,
  android: Smartphone,
  databases: Database,
  tools: Wrench,
};

export function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#60A5FA]">
          Technical Capabilities
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          Technologies I Work With
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          Languages, frameworks, databases, and developer tools I use across academic coursework and personal product builds. Select any skill to filter matching projects.
        </p>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category) => {
          const Icon = categoryIcons[category.id] || Code2;
          return (
            <section
              key={category.id}
              aria-labelledby={`skill-cat-${category.id}`}
              className="flex flex-col rounded-xl border border-white/[0.08] bg-[#111117] p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#171722] text-[#60A5FA]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2
                  id={`skill-cat-${category.id}`}
                  className="text-lg font-semibold text-zinc-100"
                >
                  {category.title}
                </h2>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {category.summary}
              </p>

              <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-4">
                {category.items.map((item) => {
                  const matches = getProjectsForSkill(item.name);
                  return (
                    <li key={`${category.id}-${item.name}`}>
                      <Link
                        to={`/projects?tech=${encodeURIComponent(item.name)}`}
                        className="group flex items-center justify-between gap-3 rounded-lg px-2.5 py-2 -mx-2.5 hover:bg-[#171722] transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-zinc-100 group-hover:text-[#60A5FA] transition-colors">
                            {item.name}
                          </p>
                          <p className="text-xs text-zinc-400">{item.context}</p>
                        </div>
                        {matches.length > 0 ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono tabular-nums text-zinc-500 group-hover:text-zinc-200 whitespace-nowrap shrink-0 transition-colors">
                            <span>
                              {matches.length} {matches.length === 1 ? 'project' : 'projects'}
                            </span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      <div className="mt-14 flex flex-col gap-4 rounded-xl border border-white/[0.08] bg-[#111117] p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-white">See these technologies applied in practice</h2>
          <p className="text-sm text-zinc-400 mt-1">
            Explore how these tools come together across FindIt, PeerGear, Saathi, and ShopWise AI Agent.
          </p>
        </div>
        <Link
          to="/projects"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#3B82F6] transition-colors"
        >
          <span>Browse Projects</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
