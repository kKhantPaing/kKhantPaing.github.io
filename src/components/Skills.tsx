import { Award } from 'lucide-react';
import { CERTIFICATIONS, SKILL_GROUPS } from '../data/portfolio';

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-zinc-900 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Skills &amp; Certifications
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Core technologies across software engineering, databases, and applied ML.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-colors hover:border-zinc-700"
            >
              <h3 className="text-sm font-semibold text-zinc-100">
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-zinc-700/60 bg-zinc-800/80 px-2.5 py-1 font-mono text-xs text-zinc-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Certifications
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="flex items-start justify-between gap-4 rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5 transition-colors hover:border-zinc-700"
              >
                <div className="flex items-start gap-3">
                  <Award
                    className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-zinc-100">
                    {cert.title}
                  </span>
                </div>
                <span className="shrink-0 rounded-md border border-zinc-700/60 bg-zinc-800/80 px-2 py-0.5 font-mono text-xs text-zinc-300">
                  {cert.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
