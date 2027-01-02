import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, profile } from '../content/site'
import { useLang } from '../lib/i18n'
import { asset } from '../lib/url'
import { GitHubIcon } from './Icons'

export function Header() {
  const { lang, setLang, t } = useLang()
  const [open,setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false)
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); toggle.current?.focus() }
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', close)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('focusin', close)
    }
  },[open])
  return <header className="masthead" ref={header}>
    <div className="wrap mast">
      <a className="brand" data-route href={'?lang='+lang+'#top'} onClick={()=>setOpen(false)}>
        <img src={asset('favicon.svg')} width="33" height="33" alt="" />{t(profile.name)}
      </a>
      <div className="tools">
        <div className="language" role="group" aria-label={lang==='ko'?'언어':'Language'}>
          {(['ko','en'] as const).map(l=><button type="button" key={l} lang={l} aria-label={l==='ko'?'한국어':'English'}
            aria-pressed={lang===l} onClick={()=>setLang(l)}>{l.toUpperCase()}</button>)}
        </div>
        <a className="github" href={profile.github} aria-label="GitHub"><GitHubIcon className="size-5" /></a>
        <button type="button" className="nav-toggle" ref={toggle} aria-expanded={open} aria-controls="nav"
          aria-label={lang==='ko'?'메뉴':'Menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
      <nav id="nav" aria-label={lang==='ko'?'주 메뉴':'Main navigation'} className={open?'expanded':''}>
        {nav.map(({id,label})=><a key={id} data-route href={'?lang='+lang+'#'+id} onClick={()=>setOpen(false)}>{t(label)}</a>)}
      </nav>
    </div>
  </header>
}
