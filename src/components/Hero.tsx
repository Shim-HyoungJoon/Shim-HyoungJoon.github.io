import { ArrowRight } from 'lucide-react'
import { hero, profile, ui } from '../content/site'
import { useLang } from '../lib/i18n'
import { asset } from '../lib/url'
import { HeroPipeline } from './HeroPipeline'

/** Renders a headline line, underlining the emphasis phrase in the signal accent. */
function HeadlineLine({ text, emphasis }: { text: string; emphasis: string }) {
  const at = text.indexOf(emphasis)
  if (at < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <span className="underline decoration-signal decoration-[0.09em] underline-offset-[0.16em]">
        {emphasis}
      </span>
      {text.slice(at + emphasis.length)}
    </>
  )
}

export function Hero() {
  const { lang, t } = useLang()
  const headline = hero.headline[lang]

  return (
    <section id="top" aria-labelledby="hero-title" className="border-b border-rule">
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-10 sm:px-8 sm:pb-16 sm:pt-14">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Narrative */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-signal/40 bg-signal-soft px-2.5 py-1 font-mono text-[11px] font-medium text-signal-text">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" />
                {t(hero.eyebrow)}
              </span>
              <span className="text-[12.5px] font-medium text-ink-muted">{t(profile.status)}</span>
            </div>

            <h1
              id="hero-title"
              className="mt-6 text-[clamp(2.1rem,4.9vw,3.6rem)] font-bold leading-[1.13] tracking-[-0.032em] text-ink"
            >
              {headline.lines.map((line, i) => (
                <span key={i} className="block">
                  <HeadlineLine text={line} emphasis={headline.emphasis} />
                </span>
              ))}
            </h1>

            <p className="mt-6 max-w-[35rem] text-[16.5px] leading-[1.7] text-ink-muted sm:text-[17.5px]">
              {t(hero.sub)}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-[4px] bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-signal-text"
              >
                {t(hero.ctaWork)}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-[4px] border border-rule-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                {t(hero.ctaContact)}
              </a>
            </div>
          </div>

          {/* Editorial portrait */}
          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <figure className="crop-frame w-full max-w-[272px] border border-rule-strong bg-surface p-2">
              <div className="aspect-[4/5] w-full overflow-hidden bg-tint">
                <img
                  src={asset(profile.photo)}
                  alt={`${t(profile.name)} — ${profile.role}`}
                  width={708}
                  height={944}
                  className="h-full w-full object-cover object-[50%_18%]"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <figcaption className="flex items-baseline justify-between gap-2 px-1 pb-0.5 pt-2.5">
                <span className="text-[13.5px] font-bold text-ink">
                  {t(profile.name)}
                  <span className="ml-2 font-mono text-[10.5px] font-normal text-ink-muted">
                    {t(profile.altName)}
                  </span>
                </span>
                <span className="font-mono text-[10px] font-medium text-signal-text">FIG. 00</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Interactive Signal Path schematic */}
        <div className="mt-12">
          <HeroPipeline />
        </div>

        {/* Verified proof strip */}
        <div className="mt-10">
          <p className="mb-4 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-muted">
            {t(ui.proofKicker)}
          </p>
          <dl className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {hero.proof.map((item) => (
              <div key={item.value} className="flex flex-col border-l-2 border-signal pl-4">
                <dt className="tnum font-mono text-[1.65rem] font-semibold leading-none tracking-tight text-ink">
                  {item.value}
                </dt>
                <dd className="mt-2 text-[13.5px] leading-[1.5] text-ink">{t(item.label)}</dd>
                <dd className="mt-1.5 font-mono text-[10.5px] font-medium text-signal-text">{t(item.tag)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
