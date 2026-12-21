export type Lang = 'ko' | 'en'

/** Every user-facing string exists in both languages; a missing side is a type error. */
export type L10n = { ko: string; en: string }

export type ProjectId = 'cuecraft' | 'orbit' | 'malware' | 'pingu-ball' | 'potato-land' | 'outstagram'

export type Tier = 'flagship' | 'applied' | 'foundation'

export type PipelineNode = {
  id: string
  label: L10n
  /** Nodes HyoungJoon personally built are drawn in the signal accent. */
  owned?: boolean
  /** Human approval gate (drawn as a diamond). */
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
  /** Use contain for charts/diagrams, cover for screenshots. */
  fit?: 'cover' | 'contain'
  /** Special framing for tall full-page screenshots. */
  tall?: boolean
}

export type Project = {
  id: ProjectId
  tier: Tier
  repo: string
  title: L10n
  oneLiner: L10n
  team: { solo: true } | { solo: false; size: number }
  role: L10n
  stack: string[]
  pipeline: PipelineNode[]
  problem: L10n
  built: L10n[]
  architecture: L10n
  guardrails: L10n[]
  metrics: Metric[]
  images: ProjectImage[]
  /** Optional custom architectural SVG schematic rendered in the detail drawer. */
  schematic?: 'cuecraft-ui' | 'orbit-a04'
  /** Optional compact brand mark shown in the project card/drawer header. */
  icon?: string
  refactorPlanned?: boolean
  /** Key AX principles this project evidences. */
  principles: PrincipleId[]
}

export type PrincipleId = 'guardrails' | 'cost' | 'human' | 'agent'

export type Principle = {
  id: PrincipleId
  index: string
  title: L10n
  body: L10n
  evidence: { project: ProjectId; text: L10n }[]
}
