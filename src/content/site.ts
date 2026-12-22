import type { L10n } from './types'

export const profile = {
  name: { ko: '심형준', en: 'HyoungJoon Shim' } satisfies L10n,
  altName: { ko: 'HyoungJoon Shim', en: '심형준' } satisfies L10n,
  role: 'AX Engineer',
  badge: { ko: 'AX Engineer · 신입', en: 'AX Engineer · Entry-level' } satisfies L10n,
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
    ko: 'AI 에이전트와 ML 모델을 실제 쓰는 제품으로 만드는 AX Engineer 심형준의 포트폴리오입니다.',
    en: 'Portfolio of HyoungJoon Shim, an AX Engineer building AI agents and ML systems teams actually use.',
  } satisfies L10n,
}

export const nav = [
  { id: 'projects', label: { ko: '프로젝트', en: 'Projects' } },
  { id: 'about', label: { ko: '소개 · 기술', en: 'About & Stack' } },
  { id: 'learning', label: { ko: '공부자료', en: 'KDT Roadmap' } },
  { id: 'contact', label: { ko: '연락', en: 'Contact' } },
] satisfies { id: string; label: L10n }[]

export const hero = {
  headline: {
    ko: 'AI 에이전트와 ML 모델을 실제 쓰는 제품으로 만듭니다.',
    en: 'I build AI agents and ML systems teams actually use.',
  } satisfies L10n,
  intro: {
    ko: '건축공학 전공에서 KDT AI·에이전트 과정까지 거치며, 모델 구현부터 가드레일·비용 설계·배포 가능한 워크플로까지 직접 만듭니다.',
    en: 'From Architectural Engineering to a KDT AI & Agents track — shipping models, guardrails, cost-aware pipelines and usable tools end to end.',
  } satisfies L10n,
  blogLabel: { ko: '블로그', en: 'Blog' } satisfies L10n,
}

export const projectsSection = {
  title: { ko: '대표 프로젝트', en: 'Selected Projects' } satisfies L10n,
  subtitle: {
    ko: '왼쪽에서 프로젝트를 선택하면 핵심 결과와 담당 역할을 바로 확인할 수 있습니다.',
    en: 'Select any of the six pinned projects to preview highlights, roles and verified metrics.',
  } satisfies L10n,
  viewFull: {
    ko: '상세 페이지 보기',
    en: 'Open full project page',
  } satisfies L10n,
  filters: {
    all: { ko: '전체', en: 'All' },
    ai: { ko: 'AI · 에이전트', en: 'AI & Agents' },
    fullstack: { ko: '풀스택 기반', en: 'Full-stack' },
  } satisfies Record<'all' | 'ai' | 'fullstack', L10n>,
}

export const about = {
  title: { ko: '소개 및 배경', en: 'About' } satisfies L10n,
  bio: [
    {
      ko: '서울과학기술대학교에서 건축공학을 공부하며 복잡한 구조를 도면으로 정리하고 제약 안에서 설계하는 습관을 길렀습니다.',
      en: 'Studying Architectural Engineering at SeoulTech trained me to structure complex systems clearly and design within real constraints.',
    },
    {
      ko: '코리아AI아카데미 KDT 과정에서 Python·웹·딥러닝을 거쳐 멀티 에이전트와 MCP 서버까지 직접 구축했습니다. 모델을 ‘실제 팀이 믿고 쓰는 도구’로 연결하는 일을 지향합니다.',
      en: 'Through the Korea AI Academy KDT track I progressed from Python, web and deep learning to multi-agent workflows and MCP servers — focused on turning models into tools teams can rely on.',
    },
  ] satisfies L10n[],
  timelineTitle: { ko: '학력 · 교육', en: 'Education & Training' } satisfies L10n,
  timeline: [
    {
      period: { ko: '2026.05 – 2026.12', en: 'May – Dec 2026' },
      title: { ko: '코리아AI아카데미 강남점', en: 'Korea AI Academy, Gangnam' },
      desc: {
        ko: '랭체인을 활용한 AI영상 객체 탐지 분석 플랫폼 구축과정 (KDT)',
        en: 'Building an AI Video Object Detection & Analysis Platform with LangChain (KDT)',
      },
      current: true,
    },
    {
      period: { ko: '졸업', en: 'B.S.' },
      title: { ko: '서울과학기술대학교 건축공학과', en: 'Seoul National University of Science and Technology' },
      desc: {
        ko: '건축공학과 학사 졸업',
        en: 'B.S. in Architectural Engineering',
      },
      current: false,
    },
  ] satisfies { period: L10n; title: L10n; desc: L10n; current: boolean }[],
  stackTitle: { ko: '기술 스택', en: 'Tech Stack' } satisfies L10n,
}

export const ui = {
  solo: { ko: '개인', en: 'Solo' } satisfies L10n,
  team: (n: number): L10n => ({ ko: `팀 · ${n}명`, en: `Team · ${n}` }),
  myRole: { ko: '담당 역할', en: 'My role' } satisfies L10n,
  teamResult: { ko: '팀 성과', en: 'Team result' } satisfies L10n,
  personalResult: { ko: '개인 성과', en: 'My work' } satisfies L10n,
  refactor: { ko: '리팩토링 예정', en: 'Planned refactoring' } satisfies L10n,
  viewRepo: { ko: 'GitHub 저장소', en: 'GitHub repository' } satisfies L10n,
  close: { ko: '닫기', en: 'Close' } satisfies L10n,
  prev: { ko: '이전 프로젝트', en: 'Previous' } satisfies L10n,
  next: { ko: '다음 프로젝트', en: 'Next' } satisfies L10n,
  ownedLegend: { ko: '직접 만든 단계', en: 'Built by me' } satisfies L10n,
  teamLegend: { ko: '팀원이 만든 단계', en: 'Built by teammates' } satisfies L10n,
  gateLegend: { ko: '승인 게이트', en: 'Approval gate' } satisfies L10n,
  sections: {
    problem: { ko: '해결하려는 문제', en: 'Problem' },
    built: { ko: '내가 만든 것', en: 'What I built' },
    architecture: { ko: '아키텍처', en: 'Architecture' },
    guardrails: { ko: '가드레일 · 설계 결정', en: 'Guardrails & decisions' },
    results: { ko: '검증 결과', en: 'Verified results' },
    stack: { ko: '기술 스택', en: 'Stack' },
    gallery: { ko: '스크린샷 · 자료', en: 'Visuals' },
  } satisfies Record<string, L10n>,
  skip: { ko: '본문으로 건너뛰기', en: 'Skip to content' } satisfies L10n,
  langLabel: { ko: '언어 선택', en: 'Language' } satisfies L10n,
  backToProjects: { ko: '프로젝트 목록으로', en: 'Back to projects' } satisfies L10n,
  backToPortfolio: { ko: '전체 포트폴리오로 돌아가기', en: 'Back to portfolio' } satisfies L10n,
  zoomImage: { ko: '확대해서 보기', en: 'Click to enlarge' } satisfies L10n,
  liveCapture: { ko: '실제 실행 화면', en: 'Live capture' } satisfies L10n,
  storySections: {
    problemBuilt: { ko: '01 · 문제 & 내가 구현한 것', en: '01 · Problem & What I Built' },
    archGuardrails: { ko: '02 · 시스템 아키텍처 & 가드레일', en: '02 · Architecture & Guardrails' },
    results: { ko: '03 · 검증 결과 & 성과', en: '03 · Verified Results' },
  } satisfies Record<string, L10n>,
}

export const contact = {
  title: { ko: '연락하기', en: 'Contact' } satisfies L10n,
  body: {
    ko: 'AX · AI 엔지니어 신입 포지션을 찾고 있습니다. 프로젝트나 협업 이야기도 언제든 환영합니다.',
    en: 'Open to entry-level AX / AI engineering roles. Feel free to reach out by email.',
  } satisfies L10n,
  copy: { ko: '복사', en: 'Copy' } satisfies L10n,
  copied: { ko: '복사됨', en: 'Copied' } satisfies L10n,
  blogLabel: { ko: '기술 블로그', en: 'Tech blog' } satisfies L10n,
  footer: {
    ko: 'Vite · React · TypeScript · Tailwind CSS',
    en: 'Built with Vite, React, TypeScript & Tailwind CSS',
  } satisfies L10n,
}
