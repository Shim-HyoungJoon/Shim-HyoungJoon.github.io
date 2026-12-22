import { useState, type MouseEvent } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, profile, ui } from '../content/site'
import { useLang } from '../lib/i18n'
import { GitHubIcon } from './Icons'

type Props = {
  /** Called when navigating to a Home section while inside a dedicated detail page. */
  onNavigateHome?: (sectionId?: string) => void
}

export function Header({ onNavigateHome }: Props) {
  const { lang, setLang, t } = useLang()
  const [open, setOpen] = useState(false)

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, sectionId?: string) => {
    setOpen(false)
    if (onNavigateHome) {
      e.preventDefault()
      onNavigateHome(sectionId)
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          onClick={(e) => handleLink(e, 'top')}
          className="text-[15px] font-bold tracking-tight text-slate-900 transition-colors hover:text-accent-text"
        >
          {t(profile.name)}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLink(e, item.id)}
              className="text-[13.5px] font-medium text-slate-600 transition-colors hover:text-slate-900"
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={t(ui.langLabel)}
            className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 font-mono text-[11px] font-medium"
          >
            {(['ko', 'en'] as const).map((code) => {
              const active = lang === code
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-md px-2 py-1 uppercase transition-colors ${
                    active ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {code}
                </button>
              )
            })}
          </div>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={
              lang === 'ko'
                ? open
                  ? '메뉴 닫기'
                  : '메뉴 열기'
                : open
                  ? 'Close menu'
                  : 'Open menu'
            }
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-slate-200 bg-white px-5 py-2 md:hidden">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLink(e, item.id)}
              className="block border-b border-slate-100 py-2.5 text-sm font-medium text-slate-700 last:border-b-0"
            >
              {t(item.label)}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
