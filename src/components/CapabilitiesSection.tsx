import { skillGroups, stackSection } from '../content/capabilities'
import { projectById } from '../content/projects'
import type { ProjectId } from '../content/types'
import { useLang } from '../lib/i18n'

type Props = {
  onOpenProject: (id: ProjectId) => void
  onJumpToKdt: (moduleNumber: number) => void
}

export function CapabilitiesSection({ onOpenProject, onJumpToKdt }: Props) {
  const { t } = useLang()

  return (
    <section id="stack" className="border-b border-rule">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-signal-text">
            {t(stackSection.kicker)}
          </p>
          <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.2] tracking-[-0.025em] text-ink">
            {t(stackSection.title)}
          </h2>
          <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.65] text-ink-muted">
            {t(stackSection.intro)}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <div
              key={group.id}
              className="crop-frame border border-rule-strong bg-surface p-5"
            >
              <div className="mb-4 flex items-baseline justify-between gap-2 border-b border-rule pb-2.5">
                <h3 className="text-[15.5px] font-bold tracking-tight text-ink">
                  {t(group.title)}
                </h3>
                <span className="font-mono text-[10.5px] text-signal-text">
                  0{gi + 1}
                </span>
              </div>

              <ul className="divide-y divide-rule/80">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[14px] font-semibold text-ink">
                        {skill.name}
                      </span>
                      {skill.viaTeam && (
                        <span className="rounded-[2px] border border-rule bg-tint px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                          {t(stackSection.viaTeam)}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-1">
                      {skill.evidence.map((ev, idx) => {
                        if ('project' in ev) {
                          const proj = projectById(ev.project)
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => onOpenProject(ev.project)}
                              className="cursor-pointer rounded-[2px] border border-signal/35 bg-signal-soft px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-signal-text transition-colors hover:border-signal-text hover:bg-signal-text hover:text-paper"
                            >
                              {proj ? t(proj.title) : ev.project}
                            </button>
                          )
                        }
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => onJumpToKdt(ev.kdt)}
                            className="cursor-pointer rounded-[2px] border border-rule-strong bg-paper px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-ink-muted transition-colors hover:border-ink hover:text-ink"
                          >
                            KDT {String(ev.kdt).padStart(2, '0')}
                          </button>
                        )
                      })}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
