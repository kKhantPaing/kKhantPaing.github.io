import { ArrowDownRight, Download, Sparkles } from 'lucide-react';
import { HERO, RESUME_URL, STREAMLIT_APP_URL } from '../data/portfolio';

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[38rem] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
          />
          {HERO.badge}
        </div>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
          {HERO.name}
        </h1>

        <p className="mt-3 text-lg font-medium text-indigo-300/90 sm:text-xl">
          {HERO.subtitle}
        </p>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400">
          {HERO.bio}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-indigo-400"
          >
            View Projects
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={STREAMLIT_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-4 py-2.5 text-sm font-medium text-indigo-200 transition-colors hover:bg-indigo-500/20"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Try My AI Assistant
          </a>

          <a
            href={RESUME_URL}
            download
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
