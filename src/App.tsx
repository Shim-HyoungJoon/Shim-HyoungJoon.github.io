import { useCallback, useEffect, useRef, useState } from 'react'
import { projectById } from './content/projects'
import { kdtPhases } from './content/kdt'
import { meta, profile, ui } from './content/site'
import type { ProjectId } from './content/types'
import { useLang } from './lib/i18n'
import { readParam, writeParam } from './lib/url'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProjectsSection } from './components/ProjectsSection'
import { AboutSection } from './components/AboutApproach'
import { KdtArchive } from './components/KdtArchive'
import { ContactSection } from './components/ContactSection'
import { ProjectDetailPage } from './components/ProjectDetailPage'

function initialProject(): ProjectId | null {
  const id = readParam('project')
  return projectById(id)?.id ?? null
}

export default function App() {
  const { lang, t } = useLang()
  const [activeProjectId, setActiveProjectId] = useState<ProjectId>(() => initialProject() ?? 'cuecraft')
  const [detailProjectId, setDetailProjectId] = useState<ProjectId | null>(initialProject)
  const [activePhase, setActivePhase] = useState<string>('agents')
  const [highlightedModule, setHighlightedModule] = useState<number | null>(null)
  const homeScrollRef = useRef<number>(0)
  const detailIdRef = useRef<ProjectId | null>(detailProjectId)
  const pendingRestoreRef = useRef<boolean>(false)
  detailIdRef.current = detailProjectId

  const openDetail = useCallback((id: ProjectId) => {
    // Capture Home scroll synchronously BEFORE resetting scrollY to 0
    if (!detailIdRef.current) {
      homeScrollRef.current = window.scrollY
    }
    pendingRestoreRef.current = false
    setActiveProjectId(id)
    setDetailProjectId(id)
    writeParam('project', id, 'push')
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [])

  const selectProjectInDetail = useCallback((id: ProjectId) => {
    pendingRestoreRef.current = false
    setActiveProjectId(id)
    setDetailProjectId(id)
    writeParam('project', id, 'replace')
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [])

  const backToHome = useCallback((targetSection?: string) => {
    pendingRestoreRef.current = !targetSection
    setDetailProjectId(null)
    writeParam('project', null, 'replace')
    if (targetSection) {
      window.requestAnimationFrame(() => {
        if (targetSection === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        } else {
          document.getElementById(targetSection)?.scrollIntoView({ behavior: 'smooth' })
        }
      })
    }
  }, [])

  // Jump from KDT bridge chips cleanly to #projects and select the target tab
  const jumpToProject = useCallback((id: ProjectId) => {
    setActiveProjectId(id)
    document.getElementById('projects')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }, [])

  // Sync document.title with active detail page or Home
  useEffect(() => {
    if (detailProjectId) {
      const proj = projectById(detailProjectId)
      if (proj) {
        document.title = `${proj.title[lang]} — ${profile.name[lang]} · ${profile.role}`
        return
      }
    }
    document.title = meta.title[lang]
  }, [detailProjectId, lang])

  // Restore saved Home scroll cleanly right after Home DOM commits
  useEffect(() => {
    if (!detailProjectId && pendingRestoreRef.current) {
      pendingRestoreRef.current = false
      const y = homeScrollRef.current
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior })
      })
    }
  }, [detailProjectId])

  useEffect(() => {
    const onPop = () => {
      const id = projectById(readParam('project'))?.id ?? null
      if (id) {
        pendingRestoreRef.current = false
        setActiveProjectId(id)
        setDetailProjectId(id)
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      } else {
        pendingRestoreRef.current = true
        setDetailProjectId(null)
      }
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const jumpToKdt = useCallback((moduleNumber: number) => {
    const phase = kdtPhases.find((p) => p.modules.some((m) => m.n === moduleNumber))
    if (phase) setActivePhase(phase.id)
    setHighlightedModule(moduleNumber)
    window.setTimeout(() => {
      document.getElementById(`kdt-mod-${moduleNumber}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }, 60)
    window.setTimeout(() => setHighlightedModule(null), 2400)
  }, [])

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t(ui.skip)}
      </a>

      <Header onNavigateHome={detailProjectId ? backToHome : undefined} />

      <main id="main">
        {detailProjectId ? (
          <ProjectDetailPage
            projectId={detailProjectId}
            onBack={() => backToHome()}
            onSelect={selectProjectInDetail}
          />
        ) : (
          <>
            <Hero />
            <ProjectsSection
              activeProjectId={activeProjectId}
              onSelectProject={setActiveProjectId}
              onOpenDetail={openDetail}
            />
            <AboutSection onOpenProject={openDetail} onJumpToKdt={jumpToKdt} />
            <KdtArchive
              activePhase={activePhase}
              onSelectPhase={setActivePhase}
              highlightedModule={highlightedModule}
              onJumpToProject={jumpToProject}
            />
            <ContactSection />
          </>
        )}
      </main>
    </div>
  )
}
