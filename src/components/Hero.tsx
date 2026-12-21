import { ArrowRight } from 'lucide-react'
import { hero, profile, ui } from '../content/site'
import { useLang } from '../lib/i18n'
import { asset } from '../lib/url'
import { HeroPipeline } from './HeroPipeline'

export function Hero() {
  const { lang, t } = useLang()
  const lines = hero.headline[lang]

  return (
    <section id="top" className="border-b border-rule">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Narrative */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-signal/40 bg-signal-soft px-2.5 py-1 font-mono text-[11px] font-medium text-signal-text">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                {t(hero.eyebrow)}
              </span>
              <span className="font-mono text-[11px] text-ink-muted">
                {t(profile.status)}
              </span>
            </div>

            <h1 className="text-[clamp(2.1rem,4.6vw,3.6rem)] font-bold leading-[1.12] tracking-[-0.03em] text-ink">
              <span className="block">{lines[0]}</span>
              <span className="mt-1 block">{lines[1]}</span>
            </h1>

            <p className="mt-6 max-w-[56ch] text-[16.5px] leading-[1.7] text-ink-muted sm:text-[17.5px]">
              {t(hero.sub)}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-[4px] bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-signal-text"
              >
                {t(hero.ctaWork)}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-[4px] border border-rule-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                {t(hero.ctaContact)}
              </a>
            </div>
          </div>

          {/* Right: Editorial portrait frame */}
          <div className="flex justify-start lg:col-span-5 lg:justify-end">
            <figure className="crop-frame w-full max-w-[300px] border border-rule-strong bg-surface p-2.5 sm:max-w-[320px]">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-tint">
                <img
                  src={asset(profile.photo)}
                  alt={`${t(profile.name)} — ${profile.role}`}
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 px-0.5">
                <div>
                  <span className="text-sm font-bold text-ink">{t(profile.name)}</span>
                  <span className="ml-2 font-mono text-[11px] text-ink-muted">{t(profile.altName)}</span>
                </div>
                <span className="font-mono text-[10.5px] font-medium text-signal-text">
                  FIG. 00
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Interactive Signal Path schematic */}
        <div className="mt-10 sm:mt-12">
          <HeroPipeline />
        </div>

        {/* Verified proof strip */}
        <div className="mt-8 border-t border-rule pt-6">
          <p className="mb-4 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-muted">
            {t(ui.proofKicker)}
          </p>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hero.proof.map((item, idx) => (
              <div
                key={idx}
                className="border-l-2 border-signal pl-3.5"
              >
                <dt className="tnum font-mono text-2xl font-semibold tracking-tight text-ink">
                  {item.value}
                </dt>
                <dd className="mt-1 text-[13px] leading-[1.45] text-ink-muted">
                  {t(item.label)}
                </dd>
                <span className="mt-1 inline-block font-mono text-[10px] font-medium text-signal-text">
                  {idx === 0
                    ? `${t(ui.solo)} · ${t(ui.personalResult)}`
                    : item.scope === 'personal'
                      ? t(ui.personalResult)
                      : `${t(ui.myRole)} · ${t(ui.teamSystem)}`}
                </span>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
