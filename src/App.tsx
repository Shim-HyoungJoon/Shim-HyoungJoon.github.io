import { useCallback, useEffect, useState } from 'react'
import { projectById } from './content/projects'
import { kdtPhases } from './content/kdt'
import { ui } from './content/site'
import type { ProjectId } from './content/types'
import { useLang } from './lib/i18n'
import { readParam, writeParam } from './lib/url'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProjectsSection } from './components/ProjectsSection'
import { AboutSection } from './components/AboutApproach'
import { KdtArchive } from './components/KdtArchive'
import { ContactSection } from './components/ContactSection'
import { ProjectDrawer } from './components/ProjectDrawer'

function initialProject(): ProjectId | null {
  const id = readParam('project')
  return projectById(id)?.id ?? null
}

export default function App() {
  const { t } = useLang()
  const [selectedProject, setSelectedProject] = useState<ProjectId | null>(initialProject)
  const [activePhase, setActivePhase] = useState<string>('agents')
  const [highlightedModule, setHighlightedModule] = useState<number | null>(null)

  const openProject = useCallback((id: ProjectId) => {
    setSelectedProject(id)
    writeParam('project', id, 'push')
  }, [])

  const selectProjectInDrawer = useCallback((id: ProjectId) => {
    setSelectedProject(id)
    writeParam('project', id, 'replace')
  }, [])

  const closeProject = useCallback(() => {
    setSelectedProject(null)
    writeParam('project', null, 'replace')
  }, [])

  useEffect(() => {
    const onPop = () => {
      const id = readParam('project')
      setSelectedProject(projectById(id)?.id ?? null)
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

      <Header />

      <main id="main">
        <Hero />
        <ProjectsSection onOpenProject={openProject} />
        <AboutSection onOpenProject={openProject} onJumpToKdt={jumpToKdt} />
        <KdtArchive
          activePhase={activePhase}
          onSelectPhase={setActivePhase}
          highlightedModule={highlightedModule}
        />
        <ContactSection />
      </main>

      <ProjectDrawer
        projectId={selectedProject}
        onClose={closeProject}
        onSelect={selectProjectInDrawer}
      />
    </div>
  )
}
