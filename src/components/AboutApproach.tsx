import { about } from '../content/site'
import { skillGroups, stackSection } from '../content/capabilities'
import { projectById } from '../content/projects'
import type { ProjectId } from '../content/types'
import { useLang } from '../lib/i18n'

type Props = {
  onOpenProject: (id: ProjectId) => void
  onJumpToKdt: (moduleNumber: number) => void
}

/** Compact 2-column About + Education/KDT timeline + Tech Stack block. */
export function AboutSection({ onOpenProject, onJumpToKdt }: Props) {
  const { t } = useLang()

  return (
    <section id="about" className="border-b border-slate-100 bg-slate-50/70">
      <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Bio + Education & KDT timeline */}
          <div className="lg:col-span-5">
            <h2 className="text-[1.35rem] font-bold tracking-tight text-slate-900">
              {t(about.title)}
            </h2>

            <div className="mt-4 space-y-3 text-[14.5px] leading-[1.75] text-slate-600">
              {about.bio.map((p, i) => (
                <p key={i}>{t(p)}</p>
              ))}
            </div>

            <div className="mt-7">
              <h3 className="mb-3 text-[12px] font-bold uppercase tracking-[0.06em] text-slate-500">
                {t(about.timelineTitle)}
              </h3>
              <ol className="relative space-y-4 border-l border-slate-200 pl-4">
                {about.timeline.map((item, i) => (
                  <li key={i} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white ${
                        item.current ? 'bg-accent' : 'bg-slate-300'
                      }`}
                    />
                    <p className="font-mono text-[11px] font-medium text-accent-text">
                      {t(item.period)}
                    </p>
                    <p className="mt-0.5 text-[14px] font-bold text-slate-900">
                      {t(item.title)}
                    </p>
                    <p className="mt-0.5 text-[13px] leading-[1.5] text-slate-600">
                      {t(item.desc)}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right: Scannable 4-group Tech Stack */}
          <div className="lg:col-span-7">
            <h2 className="text-[1.35rem] font-bold tracking-tight text-slate-900">
              {t(about.stackTitle)}
            </h2>
            <p className="mt-1 text-[13.5px] text-slate-500">
              {t(stackSection.intro)}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div
                  key={group.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <h3 className="mb-3 text-[13px] font-bold text-slate-900">
                    {t(group.title)}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => {
                      const first = skill.evidence[0]
                      const onClick = () => {
                        if ('project' in first) onOpenProject(first.project)
                        else onJumpToKdt(first.kdt)
                      }
                      const label =
                        'project' in first
                          ? t(projectById(first.project)?.title ?? { ko: first.project, en: first.project })
                          : `KDT ${String(first.kdt).padStart(2, '0')}`
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={onClick}
                          title={
                            skill.viaTeam
                              ? `${label} (${t(stackSection.viaTeam)})`
                              : label
                          }
                          className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[12px] font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-accent-soft hover:text-accent-text"
                        >
                          <span>{skill.name}</span>
                          {skill.viaTeam && (
                            <span className="font-mono text-[10px] text-slate-500">
                              *
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-2.5 text-[11.5px] text-slate-500">
              * {t(stackSection.viaTeam)}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
