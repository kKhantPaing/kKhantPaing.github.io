import { ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { GitHubIcon } from './Icons';

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-zinc-900 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Featured Projects
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Selected machine learning, NLP, AI assistant, and backend engineering work.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.title}
              className="flex min-w-0 flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-colors hover:border-zinc-700"
            >
              <div>
                <h3 className="text-base font-semibold text-zinc-100">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <ul
                  aria-label={`${project.title} tech stack`}
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-zinc-700/60 bg-zinc-800/80 px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-zinc-800/70 pt-4">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 transition-colors hover:text-zinc-100"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-300 transition-colors hover:text-indigo-200"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live Demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
