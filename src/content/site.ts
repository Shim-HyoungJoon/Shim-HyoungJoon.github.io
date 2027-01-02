import type { L10n } from './types'

export const profile = {
  name: { ko: '심형준', en: 'HyoungJoon Shim' },
  role: 'AX Engineer',
  photo: 'images/profile.jpg',
  resume: 'HyoungJoon-Shim-Resume-KO.pdf',
  email: 'gudwns15963@gmail.com',
  github: 'https://github.com/Shim-HyoungJoon',
  blog: 'https://gudwns5533.tistory.com/',
}

export const meta = {
  title: { ko: '심형준 — AX Engineer 포트폴리오', en: 'HyoungJoon Shim — AX Engineer' },
  description: {
    ko: '심형준의 AI 엔지니어링 프로젝트. Orbit의 배포 전 테스트 자동화, CueCraft Studio의 게임 사운드 제작, XGBoost 기반 악성코드 선별 과정을 코드와 실험 결과로 소개합니다.',
    en: 'Explore HyoungJoon Shim’s work on automated testing, game audio production and ML file screening through implementation notes, code and evaluation results.',
  },
}

export const nav = [
  { id: 'projects', label: { ko: '프로젝트', en: 'Projects' } },
  { id: 'about', label: { ko: '소개와 기술', en: 'About' } },
  { id: 'learning', label: { ko: '학습 기록', en: 'Learning' } },
  { id: 'contact', label: { ko: '연락처', en: 'Contact' } },
] satisfies { id: string; label: L10n }[]

export const ui = {
  resume: {ko:'이력서 PDF',en:'Résumé · Korean PDF'},
  code: {ko:'내가 작성한 코드',en:'My code'},
  team: {ko:'6인 팀',en:'Team of 6'},
  solo: {ko:'개인 프로젝트',en:'Solo project'},
  case: {ko:'자세히 보기',en:'Case study'},
  all: {ko:'프로젝트 목록',en:'All projects'},
  blog: {ko:'기술 블로그',en:'Technical blog'},
  close: {ko:'닫기',en:'Close'},
  expand: {ko:'확대하기',en:'Enlarge'},
  skills: {ko:'기술과 적용 사례',en:'Tools in practice'},
  copy: {ko:'이메일 복사',en:'Copy email'},
  copied: {ko:'이메일을 복사했습니다.',en:'Email copied.'},
} satisfies Record<string,L10n>
