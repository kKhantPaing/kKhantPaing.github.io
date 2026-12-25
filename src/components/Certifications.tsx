import { CERTIFICATIONS } from '../data/certifications';

export function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-t border-zinc-900 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Certifications &amp; Specializations
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Verified coursework across deep learning, Python, and relational databases.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {CERTIFICATIONS.map((cert) => {
            const hasUrl = Boolean(cert.url && cert.url.trim().length > 0);
            return (
              <article
                key={cert.title}
                className="flex min-w-0 flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-colors hover:border-zinc-700"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-300">
                      {cert.tag}
                    </span>
                    {cert.year && (
                      <span className="rounded-md border border-zinc-700/60 bg-zinc-800/80 px-2 py-0.5 font-mono text-xs text-zinc-300">
                        {cert.year}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 break-words text-base font-semibold text-zinc-100">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-400">{cert.issuer}</p>
                </div>

                {hasUrl && (
                  <div className="mt-6 border-t border-zinc-800/70 pt-4">
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-indigo-300 transition-colors hover:text-indigo-200"
                    >
                      Verify Credential ↗
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
