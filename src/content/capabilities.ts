import type { L10n, ProjectId } from './types'

type Example = {title: L10n; tools: string; id: ProjectId}
export const examples: Example[] = [
  {title:{ko:'요구사항 기반 테스트 자동화',en:'Automated acceptance testing'}, tools:'Python · pytest · Docker · MCP', id:'orbit'},
  {title:{ko:'생성형 오디오와 실시간 편집',en:'Audio generation and editing'}, tools:'FastAPI · Modal · Web Audio API', id:'cuecraft'},
  {title:{ko:'실행 파일 특징 추출과 선별',en:'Feature extraction and screening'}, tools:'Python · XGBoost · pefile', id:'malware'},
  {title:{ko:'강화학습 실험',en:'Reinforcement learning'}, tools:'Gymnasium · Stable-Baselines3', id:'pingu-ball'},
  {title:{ko:'실시간 채팅과 화면 설계',en:'Real-time chat and UI design'}, tools:'React · Socket.IO · Figma', id:'potato-land'},
]
