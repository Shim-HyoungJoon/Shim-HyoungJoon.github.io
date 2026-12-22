import type { L10n, Principle } from './types'

export const profile = {
  name: { ko: '심형준', en: 'HyoungJoon Shim' } satisfies L10n,
  altName: { ko: 'HyoungJoon Shim', en: '심형준' } satisfies L10n,
  role: 'AX Engineer',
  status: { ko: '신입 · 새로운 기회를 찾고 있습니다', en: 'Entry-level · Open to opportunities' } satisfies L10n,
  photo: 'images/profile.jpg',
  email: 'gudwns15963@gmail.com',
  github: 'https://github.com/Shim-HyoungJoon',
  blog: 'https://gudwns5533.tistory.com/',
}

export const meta = {
  title: {
    ko: '심형준 · AX Engineer — 포트폴리오',
    en: 'HyoungJoon Shim · AX Engineer — Portfolio',
  } satisfies L10n,
  description: {
    ko: 'AI 모델을 팀이 믿고 쓰는 업무 흐름으로 바꾸는 AX Engineer 심형준의 포트폴리오입니다.',
    en: 'Portfolio of HyoungJoon Shim, an AX Engineer who turns AI models into workflows teams can trust.',
  } satisfies L10n,
}

/** Same order as the page sections. */
export const nav = [
  { id: 'approach', label: { ko: '접근 방식', en: 'Approach' } },
  { id: 'work', label: { ko: '프로젝트', en: 'Work' } },
  { id: 'learning', label: { ko: '학습 기록', en: 'Learning' } },
  { id: 'stack', label: { ko: '기술', en: 'Stack' } },
  { id: 'contact', label: { ko: '연락', en: 'Contact' } },
] satisfies { id: string; label: L10n }[]

export const hero = {
  eyebrow: { ko: 'AX ENGINEER · AI 전환 엔지니어', en: 'AX ENGINEER · AI TRANSFORMATION' } satisfies L10n,
  /** Deliberate line breaks; `emphasis` is underlined in the signal accent. */
  headline: {
    ko: { lines: ['AI 모델을', '팀이 믿고 쓰는', '업무 흐름으로 바꿉니다.'], emphasis: '업무 흐름' },
    en: { lines: ['I turn AI models', 'into workflows', 'teams can trust.'], emphasis: 'workflows' },
  },
  sub: {
    ko: '에이전트·LLM·ML 모델을 실제 업무 파이프라인에 연결하고, 가드레일과 비용, 사람의 검토 단계까지 함께 설계합니다.',
    en: 'I wire agents, LLMs and ML models into real pipelines, and design the guardrails, cost tiers and human review steps that come with them.',
  } satisfies L10n,
  ctaWork: { ko: '프로젝트 보기', en: 'View work' } satisfies L10n,
  ctaContact: { ko: '연락하기', en: 'Get in touch' } satisfies L10n,
  figure: { ko: 'FIG. 01 — 믿고 쓰는 업무 흐름의 신호 경로', en: 'FIG. 01 — Signal path of a trusted workflow' } satisfies L10n,
  figureHint: { ko: '단계를 가리키면 설명이 바뀝니다', en: 'Hover or focus a stage' } satisfies L10n,
  feedback: { ko: '피드백 · 평가', en: 'FEEDBACK / EVAL' } satisfies L10n,
  pipeline: [
    { id: 'input', label: { ko: '입력', en: 'Input' }, hint: { ko: '현업의 요청·데이터', en: 'Real requests & data' } },
    { id: 'model', label: { ko: '모델', en: 'Model' }, hint: { ko: 'LLM · ML · 생성 모델', en: 'LLM · ML · generative' } },
    { id: 'guard', label: { ko: '가드레일', en: 'Guardrail' }, hint: { ko: '검증 · 비용 · 라이선스', en: 'Checks · cost · license' } },
    { id: 'human', label: { ko: '사람의 검토', en: 'Human gate' }, hint: { ko: '승인 · 피드백', en: 'Approve · feedback' } },
    { id: 'output', label: { ko: '결과', en: 'Output' }, hint: { ko: '바로 쓰는 산출물', en: 'Ready-to-use result' } },
  ] satisfies { id: string; label: L10n; hint: L10n }[],
  proof: [
    {
      value: '21',
      label: { ko: '혼자 설계·구현한 MCP 서버 도구', en: 'MCP server tools, designed and built solo' },
      tag: { ko: 'CueCraft Studio · 개인', en: 'CueCraft Studio · Solo' },
    },
    {
      value: 'A04',
      label: { ko: '6-에이전트 LangGraph 파이프라인에서 테스트 에이전트 전체 담당', en: 'Test agent I owned in a 6-agent LangGraph pipeline' },
      tag: { ko: 'Orbit · 팀 프로젝트', en: 'Orbit · Team project' },
    },
    {
      value: '99.84%',
      label: { ko: '내가 만든 Stage 1 XGBoost의 악성코드 스크리닝 Recall (독립 테스트 25,884건)', en: 'Malware screening recall of my Stage-1 XGBoost (independent test, n=25,884)' },
      tag: { ko: '악성코드 탐지 · 팀 프로젝트', en: 'Malware triage · Team project' },
    },
    {
      value: '14',
      label: { ko: '풀스택에서 AI · 에이전트까지 쌓은 KDT 학습 모듈', en: 'KDT study modules, from full-stack web to AI and agents' },
      tag: { ko: 'KDT · 학습', en: 'KDT · Study' },
    },
  ] satisfies { value: string; label: L10n; tag: L10n }[],
}

export const about = {
  kicker: { ko: '소개 · 접근 방식', en: 'About · Approach' } satisfies L10n,
  title: {
    ko: '모델은 시작일 뿐, 일이 되는 건 흐름입니다.',
    en: 'A model is the start. The workflow is the work.',
  } satisfies L10n,
  bio: [
    {
      ko: '서울과학기술대학교에서 건축공학을 공부하며, 복잡한 구조를 도면 위에 정리하고 주어진 제약 안에서 설계하는 방식에 익숙해졌습니다.',
      en: 'I studied Architectural Engineering at SeoulTech, where I got used to laying out complex structures on paper and designing within hard constraints.',
    },
    {
      ko: '코리아AI아카데미의 LangChain 기반 AI 영상 객체 탐지 과정에서 Python과 웹, 딥러닝을 거쳐 에이전트까지 한 단계씩 쌓아 올렸습니다. 아래 프로젝트들은 그 과정에서 직접 부딪히며 만든 결과물입니다.',
      en: 'At Korea AI Academy’s LangChain-based AI video analytics track, I built up step by step from Python and the web through deep learning to AI agents. The projects below are what I made along the way.',
    },
    {
      ko: '지금은 AI 모델을 실제로 굴러가는 업무 흐름으로 만드는 일에 집중합니다. 가드레일, 비용, 사람의 판단이 들어갈 자리를 처음부터 함께 설계합니다.',
      en: 'Today I focus on turning AI models into workflows that actually run — designing room for guardrails, cost limits and human judgment from day one.',
    },
  ] satisfies L10n[],
  facts: [
    {
      label: { ko: '학력', en: 'Education' },
      value: { ko: '서울과학기술대학교 건축공학과 졸업', en: 'Seoul National University of Science and Technology (SeoulTech) — B.S. in Architectural Engineering' },
      detail: null,
    },
    {
      label: { ko: 'KDT 교육', en: 'KDT training' },
      value: { ko: '코리아AI아카데미 강남점', en: 'Korea AI Academy, Gangnam' },
      detail: {
        ko: '랭체인을 활용한 AI영상 객체 탐지 분석 플랫폼 구축과정 · 2026.05 – 2026.12',
        en: 'Building an AI Video Object Detection & Analysis Platform with LangChain · May – Dec 2026',
      },
    },
    {
      label: { ko: '관심 분야', en: 'Focus' },
      value: { ko: '에이전트 워크플로 · MCP · LLM 가드레일 · 비용을 고려한 AI 시스템', en: 'Agentic workflows · MCP · LLM guardrails · cost-aware AI systems' },
      detail: null,
    },
  ] satisfies { label: L10n; value: L10n; detail: L10n | null }[],
  principlesTitle: { ko: '일하는 원칙 네 가지', en: 'Four principles I build by' } satisfies L10n,
}

export const principles: Principle[] = [
  {
    id: 'guardrails',
    index: 'P1',
    title: { ko: '가드레일이 먼저입니다', en: 'Guardrails first' },
    body: {
      ko: 'AI가 무엇을 해도 되는지, 실행 전에 확인할 수 있어야 합니다.',
      en: 'Before an AI step runs, you should be able to check what it is allowed to do.',
    },
    evidence: [
      { project: 'cuecraft', text: { ko: 'MCP 도구별 dry-run 비용·라이선스 견적, .meta 보존 원자적 내보내기', en: 'Dry-run cost/license quotes per MCP tool; atomic, .meta-preserving export' } },
      { project: 'orbit', text: { ko: 'AST 불변성 검사로 기존 코드를 건드리지 않는 A04 테스트 병합 · Docker 샌드박스', en: 'AST-invariance A04 test merging that leaves existing code untouched; Docker sandbox' } },
    ],
  },
  {
    id: 'cost',
    index: 'P2',
    title: { ko: '비용까지 설계합니다', en: 'Cost-aware by design' },
    body: {
      ko: '가벼운 단계가 먼저 걸러내고, 비싼 연산은 필요할 때만 깨웁니다.',
      en: 'Cheap stages filter first; expensive compute wakes up only when it is needed.',
    },
    evidence: [
      { project: 'cuecraft', text: { ko: 'Modal 2-티어: 상시 CPU 웹 + 필요 시에만 L4 GPU', en: 'Modal 2-tier: always-on CPU web, on-demand L4 GPU' } },
      { project: 'malware', text: { ko: 'XGBoost 1차 분류가 무거운 딥러닝 단계 앞에서 정상 파일을 거름', en: 'Stage-1 XGBoost screens benign files before the heavy DL stage' } },
    ],
  },
  {
    id: 'human',
    index: 'P3',
    title: { ko: '최종 판단은 사람이', en: 'Humans stay in the loop' },
    body: {
      ko: '사람의 승인과 피드백이 시스템을 멈추는 게 아니라 더 좋게 만들도록 설계합니다.',
      en: 'Approval and feedback should make the system better, not just slow it down.',
    },
    evidence: [
      { project: 'cuecraft', text: { ko: '비파괴 버전 트리, 1-클릭 피드백 재정렬, DPO/LoRA 학습 데이터 내보내기', en: 'Non-destructive versions, 1-click feedback reranking, DPO/LoRA data export' } },
      { project: 'orbit', text: { ko: '단계마다 사람의 승인 게이트 G1–G4 (팀 시스템)', en: 'Human approval gates G1–G4 between stages (team system)' } },
    ],
  },
  {
    id: 'agent',
    index: 'P4',
    title: { ko: '에이전트가 다룰 수 있는 업무로', en: 'Agent-operable workflows' },
    body: {
      ko: '사람용 UI만이 아니라, 에이전트도 안전하게 호출할 수 있는 인터페이스를 만듭니다.',
      en: 'I build interfaces that agents can call safely — not just UIs for people.',
    },
    evidence: [
      { project: 'cuecraft', text: { ko: '하나의 코어 위에 Web Studio · CLI · 21개 도구 MCP 서버', en: 'One core behind Web Studio, CLI and a 21-tool MCP server' } },
      { project: 'orbit', text: { ko: 'Workspace MCP 클라이언트로 격리된 테스트 에이전트(A04)', en: 'A04 test agent working through an isolated Workspace MCP client' } },
    ],
  },
]

export const ui = {
  solo: { ko: '개인', en: 'Solo' } satisfies L10n,
  team: (n: number): L10n => ({ ko: `팀 · ${n}명`, en: `Team · ${n}` }),
  myRole: { ko: '담당 역할', en: 'My role' } satisfies L10n,
  teamResult: { ko: '팀 성과', en: 'Team result' } satisfies L10n,
  personalResult: { ko: '개인 성과', en: 'My work' } satisfies L10n,
  teamSystem: { ko: '팀 시스템', en: 'Team system' } satisfies L10n,
  refactor: { ko: '리팩토링 예정', en: 'Planned refactoring' } satisfies L10n,
  viewDetails: { ko: '자세히 보기', en: 'View details' } satisfies L10n,
  viewRepo: { ko: 'GitHub 저장소', en: 'GitHub repository' } satisfies L10n,
  close: { ko: '닫기', en: 'Close' } satisfies L10n,
  prev: { ko: '이전 프로젝트', en: 'Previous project' } satisfies L10n,
  next: { ko: '다음 프로젝트', en: 'Next project' } satisfies L10n,
  ownedLegend: { ko: '직접 만든 단계', en: 'Built by me' } satisfies L10n,
  teamLegend: { ko: '팀원이 만든 단계', en: 'Built by teammates' } satisfies L10n,
  gateLegend: { ko: '사람의 승인 게이트', en: 'Human approval gate' } satisfies L10n,
  sections: {
    problem: { ko: '문제', en: 'Problem' },
    built: { ko: '내가 만든 것', en: 'What I built' },
    architecture: { ko: '아키텍처', en: 'Architecture' },
    guardrails: { ko: '가드레일 · 설계 결정', en: 'Guardrails & decisions' },
    results: { ko: '결과', en: 'Results' },
    stack: { ko: '기술 스택', en: 'Stack' },
    gallery: { ko: '자료', en: 'Visuals' },
  } satisfies Record<string, L10n>,
  skip: { ko: '본문으로 건너뛰기', en: 'Skip to content' } satisfies L10n,
  langLabel: { ko: '언어 선택', en: 'Language' } satisfies L10n,
  proofKicker: { ko: '검증된 수치', en: 'Verified facts' } satisfies L10n,
  evidence: { ko: '근거', en: 'Evidence' } satisfies L10n,
}

export const workSection = {
  kicker: { ko: '대표 프로젝트', en: 'Featured work' } satisfies L10n,
  title: { ko: '모델을 업무로 바꾼 기록', en: 'Where models became workflows' } satisfies L10n,
  intro: {
    ko: 'GitHub에 고정한 6개 프로젝트입니다. 팀 프로젝트는 담당 역할과 팀 성과를 구분해 표시했습니다.',
    en: 'The six projects pinned on my GitHub. For team projects, my role and team results are labelled separately.',
  } satisfies L10n,
  tiers: {
    flagship: { ko: '플래그십', en: 'Flagship' },
    applied: { ko: '응용 AI', en: 'Applied AI' },
    foundation: { ko: '풀스택 기반', en: 'Full-stack foundations' },
  } satisfies Record<string, L10n>,
  tierNotes: {
    flagship: { ko: '에이전트 · MCP · 생성 모델을 실제 워크플로로', en: 'Agents, MCP and generative models as real workflows' },
    applied: { ko: 'ML · DL · 강화학습을 서비스와 실험 환경으로', en: 'ML, DL and RL turned into services and testbeds' },
    foundation: { ko: 'AI 서비스를 받쳐 주는 웹 · 데이터 기본기', en: 'The web and data fundamentals AI products stand on' },
  } satisfies Record<string, L10n>,
}

export const contact = {
  kicker: { ko: '연락', en: 'Contact' } satisfies L10n,
  title: {
    ko: 'AI를 실제 업무에 녹여 내는 일, 함께 이야기해요.',
    en: 'Let’s talk about putting AI to real work.',
  } satisfies L10n,
  body: {
    ko: 'AX · AI 엔지니어 신입 포지션을 찾고 있습니다. 메일로 편하게 연락 주세요.',
    en: 'I’m looking for entry-level AX / AI engineering roles. Email is the best way to reach me.',
  } satisfies L10n,
  copy: { ko: '주소 복사', en: 'Copy address' } satisfies L10n,
  copied: { ko: '복사했습니다', en: 'Copied' } satisfies L10n,
  emailLabel: { ko: '이메일', en: 'Email' } satisfies L10n,
  blogLabel: { ko: '기술 블로그', en: 'Tech blog' } satisfies L10n,
  footer: {
    ko: 'Vite · React · TypeScript · Tailwind CSS로 직접 만들었습니다.',
    en: 'Hand-built with Vite, React, TypeScript and Tailwind CSS.',
  } satisfies L10n,
}
