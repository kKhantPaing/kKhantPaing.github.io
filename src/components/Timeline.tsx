import { EXPERIENCE, type TimelineCategory } from '../data/experience';

const CATEGORY_STYLES: Record<TimelineCategory, string> = {
  Education: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300',
  Experience: 'border-zinc-700/70 bg-zinc-800/80 text-zinc-300',
  Volunteering: 'border-zinc-700/70 bg-zinc-900 text-zinc-400',
};

export function Timeline() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-zinc-900 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Experience, Education &amp; Volunteering
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Academic background, production software engineering roles, and community work.
          </p>
        </div>

        <ol className="relative mt-10 ml-2 space-y-8 border-l border-zinc-800 pl-7">
          {EXPERIENCE.map((item, index) => {
            const isCurrent = index === 0;
            return (
              <li
                key={`${item.organization}-${item.role}`}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[34.5px] top-1.5 h-3 w-3 rounded-full border-2 ${
                    isCurrent
                      ? 'border-indigo-400 bg-indigo-500'
                      : 'border-zinc-700 bg-zinc-950'
                  }`}
                />

                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${CATEGORY_STYLES[item.category]}`}
                  >
                    {item.category}
                  </span>
                  <span className="font-mono text-xs text-zinc-400">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-2.5 text-base font-semibold text-zinc-100">
                  {item.role}
                  <span className="font-normal text-zinc-400">
                    {' '}
                    — {item.organization}
                  </span>
                </h3>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-2 max-w-2xl list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-zinc-400 marker:text-zinc-600">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
