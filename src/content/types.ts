export type Lang = 'ko' | 'en'

/** Every user-facing string exists in both languages; a missing side is a type error. */
export type L10n = { ko: string; en: string }

export type ProjectId = 'cuecraft' | 'orbit' | 'malware' | 'pingu-ball' | 'potato-land' | 'outstagram'

export type Category = 'ai' | 'fullstack'

export type PipelineNode = {
  id: string
  label: L10n
  /** Nodes HyoungJoon personally built are highlighted in blue. */
  owned?: boolean
  /** Human approval gate (rendered with a diamond badge). */
  gate?: boolean
}

export type Metric = {
  value: string
  label: L10n
  scope: 'personal' | 'team'
  note?: L10n
}

export type ProjectImage = {
  src: string
  alt: L10n
  caption: L10n
  fit?: 'cover' | 'contain'
  tall?: boolean
}

export type StoryPlacement = 'built' | 'architecture' | 'results'

export type StoryImage = ProjectImage & {
  placement: StoryPlacement
}

export type Project = {
  id: ProjectId
  category: Category
  repo: string
  title: L10n
  oneLiner: L10n
  /** Single crisp line shown on the showcase card: owned role + top verified outcome. */
  cardHighlight: L10n
  /** Compact 1-line sub-tag shown inside the left project tab list. */
  tabTag: L10n
  team: { solo: true } | { solo: false; size: number }
  role: L10n
  stack: string[]
  pipeline: PipelineNode[]
  problem: L10n
  built: L10n[]
  architecture: L10n
  guardrails: L10n[]
  metrics: Metric[]
  /** Real running main screenshot displayed as thumbnail & detail page hero. */
  heroImage?: ProjectImage
  /** Real running screenshots / charts woven directly into the narrative sections. */
  storyImages?: StoryImage[]
  images: ProjectImage[]
  schematic?: 'cuecraft-ui' | 'orbit-a04'
  icon?: string
  refactorPlanned?: boolean
}
