export type Lang = 'ko' | 'en'
export type L10n = Record<Lang, string>
export type ProjectId = 'orbit' | 'cuecraft' | 'malware' | 'pingu-ball' | 'potato-land' | 'outstagram'

export type Figure = { src: string; caption: L10n }
export type Evidence = { label: L10n; url: string }
export type Project = {
  id: ProjectId
  title: L10n
  field: string
  period: string
  solo?: boolean
  stack: string[]
  repo: string
  code: string
  summary: L10n
  role: L10n
  highlight: L10n
  question: L10n
  context: L10n
  decisions: { title: L10n; body: L10n }[]
  flow: { label: L10n; mine?: boolean }[]
  finding: L10n
  limit: L10n
  figures: Figure[]
  links: Evidence[]
}
