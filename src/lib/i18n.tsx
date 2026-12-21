import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { L10n, Lang } from '../content/types'
import { meta } from '../content/site'
import { readParam, writeParam } from './url'

const STORAGE_KEY = 'shj-portfolio-lang'

const isLang = (v: unknown): v is Lang => v === 'ko' || v === 'en'

/** Priority: ?lang= → localStorage → Korean default. */
function initialLang(): Lang {
  const fromUrl = readParam('lang')
  if (isLang(fromUrl)) return fromUrl
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (isLang(stored)) return stored
  } catch {
    /* storage unavailable (private mode) */
  }
  return 'ko'
}

type LangCtx = { lang: Lang; setLang: (l: Lang) => void; t: (s: L10n) => string }

const Ctx = createContext<LangCtx | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      /* ignore */
    }
    writeParam('lang', l, 'replace')
  }, [])

  // Keep document metadata in sync (OG tags stay static in index.html for scrapers).
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = meta.title[lang]
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description[lang])
  }, [lang])

  // Back/forward across a ?lang change.
  useEffect(() => {
    const onPop = () => {
      const l = readParam('lang')
      if (isLang(l)) setLangState(l)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const value = useMemo<LangCtx>(() => ({ lang, setLang, t: (s) => s[lang] }), [lang, setLang])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useLang() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>')
  return ctx
}
