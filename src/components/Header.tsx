import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { GitHubIcon } from './Icons'
import { nav, profile, ui } from '../content/site'
import { useLang } from '../lib/i18n'

export function Header() {
  const { lang, setLang, t } = useLang()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/92 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-ink no-underline"
          aria-label="심형준 · HyoungJoon Shim"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-ink font-mono text-xs font-semibold tracking-tight text-paper transition-colors group-hover:bg-signal-text">
            HJ
          </span>
          <span className="hidden text-sm font-semibold tracking-tight sm:inline">
            {t(profile.name)}
            <span className="ml-2 font-mono text-[11px] font-medium text-ink-muted">AX</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-[13.5px] font-medium text-ink-muted transition-colors hover:text-ink"
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label={t(ui.langLabel)}
            className="inline-flex rounded-[4px] border border-rule-strong bg-surface p-0.5 font-mono text-[11px] font-medium"
          >
            {(['ko', 'en'] as const).map((code) => {
              const active = lang === code
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-[2px] px-2 py-1 uppercase transition-colors ${
                    active ? 'bg-ink text-paper' : 'text-ink-muted hover:text-ink'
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
            className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-rule text-ink-muted transition-colors hover:border-ink hover:text-ink"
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
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-rule text-ink md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="border-t border-rule bg-surface px-5 py-3 md:hidden"
        >
          <div className="flex flex-col">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="border-b border-rule/70 py-2.5 text-sm font-medium text-ink last:border-b-0"
              >
                {t(item.label)}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
