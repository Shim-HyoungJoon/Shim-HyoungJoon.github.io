import { useState } from 'react'
import { Check, Copy, ExternalLink, Mail, NotebookPen } from 'lucide-react'
import { contact, profile } from '../content/site'
import { useLang } from '../lib/i18n'
import { GitHubIcon } from './Icons'

export function ContactSection() {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      /* ignore */
    }
  }

  return (
    <section id="contact" className="bg-white">
      <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="text-[1.35rem] font-bold tracking-tight text-slate-900">
                {t(contact.title)}
              </h2>
              <p className="mt-1.5 text-[14.5px] leading-[1.65] text-slate-600">
                {t(contact.body)}
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:min-w-[360px]">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-w-0 items-center gap-2 text-[13.5px] font-semibold text-slate-900 transition-colors hover:text-accent-text"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent-text" />
                  <span className="truncate font-mono text-[12.5px]">{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-slate-200"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-accent-text" />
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

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[13px] font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  <span className="inline-flex items-center gap-2">
                    <GitHubIcon className="h-4 w-4 text-slate-700" />
                    GitHub
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>

                <a
                  href={profile.blog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[13px] font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  <span className="inline-flex items-center gap-2">
                    <NotebookPen className="h-4 w-4 text-accent-text" />
                    {t(contact.blogLabel)}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-8 flex flex-col justify-between gap-2 text-[12px] text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {t(profile.name)} ({t(profile.altName)}) · {profile.role}
          </p>
          <p>{t(contact.footer)}</p>
        </footer>
      </div>
    </section>
  )
}
