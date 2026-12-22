import { Mail, NotebookPen } from 'lucide-react'
import { hero, profile } from '../content/site'
import { useLang } from '../lib/i18n'
import { asset } from '../lib/url'
import { GitHubIcon } from './Icons'

/** Compact profile intro designed so real projects start above the fold on desktop. */
export function Hero() {
  const { t } = useLang()

  return (
    <section id="top" aria-labelledby="hero-title" className="border-b border-slate-100">
      <div className="mx-auto max-w-[1400px] px-5 pb-8 pt-9 sm:px-8 sm:pb-9 sm:pt-11 lg:px-12">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8 md:gap-10">
          <div className="h-40 w-32 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-xs sm:h-[200px] sm:w-[160px] md:h-[220px] md:w-[176px]">
            <img
              src={asset(profile.photo)}
              alt={`${t(profile.name)} — ${profile.role}`}
              width={708}
              height={944}
              className="h-full w-full object-cover object-[50%_15%]"
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[15px] font-bold text-slate-900">
                {t(profile.name)}
                <span className="ml-1.5 font-normal text-slate-500">{t(profile.altName)}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-0.5 text-[11.5px] font-semibold text-accent-text">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                {t(profile.badge)}
              </span>
            </div>

            <h1
              id="hero-title"
              className="mt-2.5 text-[clamp(1.5rem,3vw,2.1rem)] font-bold leading-[1.25] tracking-[-0.025em] text-slate-900"
            >
              {t(hero.headline)}
            </h1>

            <p className="mt-2 max-w-[72ch] text-[14.5px] leading-[1.65] text-slate-600 sm:text-[15.5px]">
              {t(hero.intro)}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-slate-700" />
                GitHub
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
              >
                <Mail className="h-3.5 w-3.5 text-accent-text" />
                {profile.email}
              </a>
              <a
                href={profile.blog}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
              >
                <NotebookPen className="h-3.5 w-3.5 text-accent-text" />
                {t(hero.blogLabel)}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
