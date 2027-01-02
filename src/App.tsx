import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { projectById } from './content/projects'
import { meta, profile } from './content/site'
import { useLang } from './lib/i18n'
import { readParam } from './lib/url'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProjectsSection } from './components/ProjectsSection'
import { AboutSection } from './components/AboutApproach'
import { KdtArchive } from './components/KdtArchive'
import { ContactSection } from './components/ContactSection'
import { ProjectDetailPage } from './components/ProjectDetailPage'

export default function App() {
  const { lang, t } = useLang()
  const [project, setProject] = useState(() => projectById(readParam('project')))
  const last = useRef(project)
  const landingHash = useRef(location.hash)
  useEffect(() => {
    const pop = () => {
      landingHash.current = location.hash
      setProject(projectById(readParam('project')))
    }
    window.addEventListener('popstate', pop)
    return () => window.removeEventListener('popstate', pop)
  }, [])
  useLayoutEffect(() => {
    document.title = project ? t(project.title) + ' — ' + t(profile.name) : t(meta.title)
  }, [project, t])
  useLayoutEffect(() => {
    const target = document.getElementById(landingHash.current.slice(1))
    if (target) target.scrollIntoView({behavior:'instant'})
    else if (last.current !== project) window.scrollTo({top:0,behavior:'instant'})
    if (last.current !== project) {
      const focus = target || document.getElementById('main')
      focus?.focus({preventScroll:true})
    }
    last.current = project
    landingHash.current = ''
  }, [project])

  // Keep real hrefs for deep links, copying and opening in a separate tab.
  function navigate(e: MouseEvent<HTMLDivElement>) {
    const link = (e.target as Element).closest('a[data-route]')
    if (!(link instanceof HTMLAnchorElement) || e.defaultPrevented || e.button !== 0 ||
      e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const next = new URL(link.href)
    const selected = projectById(next.searchParams.get('project'))
    if (project === selected) {
      if (!project && next.hash) {
        e.preventDefault()
        if (location.hash !== next.hash) location.hash = next.hash
        else document.getElementById(next.hash.slice(1))?.scrollIntoView()
      }
      return
    }
    e.preventDefault()
    landingHash.current = next.hash
    window.history.pushState(null, '', next)
    setProject(selected)
  }

  return (
    <div onClick={navigate}>
      <a className="skip" href="#main">{lang === 'ko' ? '본문으로 건너뛰기' : 'Skip to content'}</a>
      <Header />
      <main id="main" tabIndex={-1}>
        {project ? <ProjectDetailPage key={project.id} project={project} /> : <>
          <Hero />
          <ProjectsSection />
          <AboutSection />
          <KdtArchive />
        </>}
      </main>
      <ContactSection />
    </div>
  )
}
