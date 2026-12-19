import { Mail, MapPin } from 'lucide-react';
import { CONTACT, HERO } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './Icons';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t border-zinc-800/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Get in Touch
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-400">
            Open to ML, AI, and Backend-ML internship opportunities and technical collaborations.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`mailto:${CONTACT.email}`}
            className="flex min-w-0 items-center gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-4 py-3.5 text-sm text-zinc-300 transition-colors hover:border-indigo-500/40 hover:text-zinc-100"
          >
            <Mail className="h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
            <span className="truncate">{CONTACT.email}</span>
          </a>

          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-center gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-4 py-3.5 text-sm text-zinc-300 transition-colors hover:border-indigo-500/40 hover:text-zinc-100"
          >
            <LinkedInIcon className="h-4 w-4 shrink-0 text-indigo-400" />
            <span className="truncate">LinkedIn</span>
          </a>

          <a
            href={CONTACT.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-center gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-4 py-3.5 text-sm text-zinc-300 transition-colors hover:border-indigo-500/40 hover:text-zinc-100"
          >
            <GitHubIcon className="h-4 w-4 shrink-0 text-indigo-400" />
            <span className="truncate">GitHub</span>
          </a>

          <div className="flex min-w-0 items-center gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-4 py-3.5 text-sm text-zinc-300">
            <MapPin
              className="h-4 w-4 shrink-0 text-indigo-400"
              aria-hidden="true"
            />
            <span className="truncate">{CONTACT.location}</span>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-zinc-900 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>&copy; {year} {HERO.name}</p>
          <p>Built with React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
