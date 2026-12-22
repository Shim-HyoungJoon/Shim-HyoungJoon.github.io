import type { L10n, ProjectId } from './types'

/** Evidence is either a project (opens its drawer) or a KDT module number (scrolls to the archive). */
export type Evidence = { project: ProjectId } | { kdt: number }

export type Skill = { name: string; evidence: Evidence[]; viaTeam?: boolean }

export type SkillGroup = { id: string; title: L10n; skills: Skill[] }

export const skillGroups: SkillGroup[] = [
  {
    id: 'agentic',
    title: { ko: '에이전트 · LLM 시스템', en: 'Agentic & LLM systems' },
    skills: [
      { name: 'MCP server design', evidence: [{ project: 'cuecraft' }, { project: 'orbit' }] },
      { name: 'LangGraph', evidence: [{ project: 'orbit' }, { kdt: 14 }] },
      { name: 'Multi-LLM routing & fallback', evidence: [{ project: 'cuecraft' }, { project: 'orbit' }] },
      { name: 'RAG · ChromaDB · Text-to-SQL', evidence: [{ kdt: 14 }] },
      { name: 'LangChain', evidence: [{ project: 'orbit' }, { kdt: 14 }] },
      { name: 'AI coding-agent rules', evidence: [{ kdt: 9 }] },
    ],
  },
  {
    id: 'ml',
    title: { ko: 'ML · 딥러닝', en: 'ML & deep learning' },
    skills: [
      { name: 'XGBoost', evidence: [{ project: 'malware' }] },
      { name: 'PyTorch', evidence: [{ project: 'cuecraft' }, { kdt: 10 }] },
      { name: 'Gymnasium · Stable-Baselines3 · PPO', evidence: [{ project: 'pingu-ball' }, { kdt: 13 }] },
      { name: 'YOLOv11 · OpenCV', evidence: [{ kdt: 11 }] },
      { name: 'Diffusion audio · CLAP', evidence: [{ project: 'cuecraft' }] },
      { name: 'Transformers · NLP', evidence: [{ kdt: 12 }] },
    ],
  },
  {
    id: 'backend',
    title: { ko: '백엔드 · 인프라', en: 'Backend & infrastructure' },
    skills: [
      { name: 'FastAPI', evidence: [{ project: 'cuecraft' }, { project: 'malware' }, { kdt: 1 }] },
      { name: 'Modal serverless GPU', evidence: [{ project: 'cuecraft' }] },
      { name: 'Docker sandboxing', evidence: [{ project: 'orbit' }] },
      { name: 'pytest · Playwright', evidence: [{ project: 'orbit' }] },
      { name: 'SQLite · MySQL', evidence: [{ project: 'cuecraft' }, { kdt: 3 }] },
      { name: 'PostgreSQL · Redis', evidence: [{ project: 'potato-land' }], viaTeam: true },
      { name: 'Node.js · Express', evidence: [{ project: 'outstagram' }, { kdt: 7 }] },
    ],
  },
  {
    id: 'frontend',
    title: { ko: '프론트엔드 · 디자인', en: 'Frontend & design' },
    skills: [
      { name: 'React · Vite', evidence: [{ project: 'outstagram' }, { project: 'potato-land' }, { kdt: 8 }] },
      { name: 'Next.js · TypeScript', evidence: [{ kdt: 9 }] },
      { name: 'Web Audio API', evidence: [{ project: 'cuecraft' }] },
      { name: 'UI design · Figma', evidence: [{ project: 'potato-land' }, { project: 'outstagram' }] },
    ],
  },
]

export const stackSection = {
  kicker: { ko: '기술', en: 'Capabilities' } satisfies L10n,
  title: { ko: '근거가 있는 기술만 적었습니다', en: 'Every skill comes with evidence' } satisfies L10n,
  intro: {
    ko: '숙련도 막대 대신, 각 기술을 직접 써 본 프로젝트와 학습 모듈을 연결했습니다. 칩을 누르면 해당 근거로 이동합니다.',
    en: 'No skill bars — each skill links to the project or study module where I actually used it. Click a chip to jump to the evidence.',
  } satisfies L10n,
  viaTeam: { ko: '팀 프로젝트 경험', en: 'via team project' } satisfies L10n,
}
