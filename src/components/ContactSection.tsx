import { useState } from 'react'
import { Check, Copy, ExternalLink, Mail, NotebookPen } from 'lucide-react'
import { GitHubIcon } from './Icons'
import { contact, profile } from '../content/site'
import { useLang } from '../lib/i18n'

export function ContactSection() {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      /* fallback silently */
    }
  }

  return (
    <section id="contact" className="bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="crop-frame border border-rule-strong bg-paper p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-signal-text">
                <span className="text-ink">§05</span>
                <span aria-hidden="true" className="h-px w-6 bg-rule-strong" />
                <span>{t(contact.kicker)}</span>
              </p>
              <h2 className="mt-2.5 text-[clamp(1.7rem,3vw,2.35rem)] font-bold leading-[1.2] tracking-[-0.025em] text-ink">
                {t(contact.title)}
              </h2>
              <p className="mt-3 max-w-[52ch] text-[15.5px] leading-[1.7] text-ink-muted">
                {t(contact.body)}
              </p>
            </div>

            <div className="space-y-2.5 lg:col-span-5">
              {/* Email row */}
              <div className="flex flex-wrap items-center justify-between gap-2 border border-rule-strong bg-surface px-4 py-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-w-0 items-center gap-2.5 text-sm font-semibold text-ink transition-colors hover:text-signal-text"
                >
                  <Mail className="h-4 w-4 shrink-0 text-signal-text" />
                  <span className="truncate font-mono text-[13px]">{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-[3px] border border-rule bg-paper px-2.5 py-1 font-mono text-[10.5px] font-medium text-ink-muted transition-colors hover:border-ink hover:text-ink"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-signal-text" />
                      {t(contact.copied)}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      {t(contact.copy)}
                    </>
                  )}
                </button>
              </div>

              {/* GitHub */}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-rule-strong bg-surface px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                <span className="inline-flex items-center gap-2.5">
                  <GitHubIcon className="h-4 w-4 text-signal-text" />
                  <span>GitHub</span>
                  <span className="font-mono text-[12px] font-normal text-ink-muted">
                    /Shim-HyoungJoon
                  </span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-ink-muted" />
              </a>

              {/* Blog */}
              <a
                href={profile.blog}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-rule-strong bg-surface px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                <span className="inline-flex items-center gap-2.5">
                  <NotebookPen className="h-4 w-4 text-signal-text" />
                  <span>{t(contact.blogLabel)}</span>
                  <span className="font-mono text-[12px] font-normal text-ink-muted">
                    tistory
                  </span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-ink-muted" />
              </a>
            </div>
          </div>
        </div>

        <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-rule pt-6 text-[12.5px] text-ink-muted sm:flex-row sm:items-center">
          <p className="font-mono">
            © {new Date().getFullYear()} {t(profile.name)} ({t(profile.altName)}) · {profile.role}
          </p>
          <p>{t(contact.footer)}</p>
        </footer>
      </div>
    </section>
  )
}
