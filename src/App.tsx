import { useCallback, useEffect, useState } from 'react'
import { projectById } from './content/projects'
import { kdtPhases } from './content/kdt'
import { ui } from './content/site'
import type { ProjectId } from './content/types'
import { useLang } from './lib/i18n'
import { readParam, writeParam } from './lib/url'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { AboutApproach } from './components/AboutApproach'
import { ProjectsSection } from './components/ProjectsSection'
import { KdtArchive } from './components/KdtArchive'
import { CapabilitiesSection } from './components/CapabilitiesSection'
import { ContactSection } from './components/ContactSection'
import { ProjectDrawer } from './components/ProjectDrawer'

function initialProject(): ProjectId | null {
  const id = readParam('project')
  return projectById(id)?.id ?? null
}

export default function App() {
  const { t } = useLang()
  const [selectedProject, setSelectedProject] = useState<ProjectId | null>(initialProject)
  const [openPhases, setOpenPhases] = useState<Record<string, boolean>>({ agents: true })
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

  // Browser Back / Forward support for ?project=:id without touching scroll position
  useEffect(() => {
    const onPop = () => {
      const id = readParam('project')
      setSelectedProject(projectById(id)?.id ?? null)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const togglePhase = useCallback((id: string) => {
    setOpenPhases((prev) => ({ ...prev, [id]: !prev[id] }))
  }, [])

  const jumpToKdt = useCallback((moduleNumber: number) => {
    const phase = kdtPhases.find((p) => p.modules.some((m) => m.n === moduleNumber))
    if (phase) {
      setOpenPhases((prev) => ({ ...prev, [phase.id]: true }))
    }
    setHighlightedModule(moduleNumber)
    window.setTimeout(() => {
      document.getElementById(`kdt-mod-${moduleNumber}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }, 60)
    window.setTimeout(() => setHighlightedModule(null), 2600)
  }, [])

  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[4px] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper"
      >
        {t(ui.skip)}
      </a>

      <Header />

      <main id="main">
        <Hero />
        <AboutApproach onOpenProject={openProject} />
        <ProjectsSection onOpenProject={openProject} />
        <KdtArchive
          openPhases={openPhases}
          onTogglePhase={togglePhase}
          highlightedModule={highlightedModule}
        />
        <CapabilitiesSection onOpenProject={openProject} onJumpToKdt={jumpToKdt} />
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
