import type { L10n } from './types'

export const KDT_REPO = 'https://github.com/Shim-HyoungJoon/KDT'

export type KdtModule = {
  n: number
  folder: string
  title: L10n
  topics: string[]
  highlight?: L10n
}

export type KdtPhase = {
  id: string
  step: string
  range: string
  title: L10n
  keywords: L10n
  summary: L10n
  modules: KdtModule[]
}

const tree = (folder: string) => `${KDT_REPO}/tree/main/${encodeURIComponent(folder)}`
export const kdtFolderUrl = tree

export const kdtPhases: KdtPhase[] = [
  {
    id: 'foundations',
    step: '01',
    range: '01–03',
    title: { ko: '기초', en: 'Foundations' },
    keywords: { ko: 'Python · 데이터 분석 · MySQL', en: 'Python · Data Analysis · MySQL' },
    summary: { ko: 'Python, 데이터 분석, 데이터베이스', en: 'Python, data analysis, databases' },
    modules: [
      {
        n: 1,
        folder: '1_Python',
        title: { ko: 'Python', en: 'Python' },
        topics: ['OOP', 'Magic methods', 'Type annotations', 'Closures · decorators', 'FastAPI', 'OpenAI API', 'Socket server', 'Gradio'],
      },
      {
        n: 2,
        folder: '2_DataAnalysis',
        title: { ko: '데이터 분석', en: 'Data analysis' },
        topics: ['NumPy', 'Pandas', 'Selenium crawling', 'Matplotlib', 'Folium maps'],
        highlight: {
          ko: '온라인 리테일 EDA, 서울 공공자전거 실시간 데이터, 프랜차이즈 입지 분석',
          en: 'Online retail EDA, Seoul public-bike live data, franchise location analysis',
        },
      },
      {
        n: 3,
        folder: '3_Database',
        title: { ko: '데이터베이스', en: 'Databases' },
        topics: ['MySQL DDL · DML', 'Normalization', 'Subqueries · views', 'Permissions', 'Python ↔ MySQL'],
      },
    ],
  },
  {
    id: 'web',
    step: '02',
    range: '04–09',
    title: { ko: '웹 풀스택', en: 'Full-stack Web' },
    keywords: { ko: 'HTML/CSS · JS · Node · React · Next.js', en: 'HTML/CSS · JS · Node · React · Next.js' },
    summary: { ko: 'HTML/CSS부터 React, Next.js까지', en: 'From HTML/CSS to React and Next.js' },
    modules: [
      {
        n: 4,
        folder: '4_HTML_CSS',
        title: { ko: 'HTML · CSS', en: 'HTML & CSS' },
        topics: ['Semantic HTML', 'Flexbox', 'Grid', 'Responsive layout', 'CSS variables', 'Animations'],
      },
      { n: 5, folder: '5_Git', title: { ko: 'Git', en: 'Git' }, topics: ['Version control', 'Static site lab'] },
      {
        n: 6,
        folder: '6_JavaScript',
        title: { ko: 'JavaScript', en: 'JavaScript' },
        topics: ['Prototypes · classes', 'DOM · BOM', 'Events', 'Web Storage', 'Promise · async/await'],
      },
      {
        n: 7,
        folder: '7_Nodejs',
        title: { ko: 'Node.js', en: 'Node.js' },
        topics: ['Express', 'EJS', 'MongoDB', 'JWT · bcrypt', 'Socket.IO chat'],
      },
      {
        n: 8,
        folder: '8_React',
        title: { ko: 'React', en: 'React' },
        topics: ['Custom hooks', 'useReducer', 'Context API', 'React Router', 'Express + React CRUD'],
      },
      {
        n: 9,
        folder: '9_Nextjs',
        title: { ko: 'Next.js', en: 'Next.js' },
        topics: ['App Router', 'TypeScript', 'AGENTS.md · CLAUDE.md', '.cursor/rules'],
        highlight: {
          ko: 'AI 코딩 에이전트용 규칙 파일을 직접 작성하며 AI-native 개발 방식을 연습',
          en: 'Practised AI-native development by writing rule files for AI coding agents',
        },
      },
    ],
  },
  {
    id: 'ai',
    step: '03',
    range: '10–13',
    title: { ko: 'AI · 딥러닝', en: 'AI & Deep Learning' },
    keywords: { ko: 'PyTorch · YOLOv11 · NLP · 강화학습', en: 'PyTorch · YOLOv11 · NLP · RL' },
    summary: { ko: '머신러닝, 컴퓨터 비전, NLP, 멀티모달 · 강화학습', en: 'ML, computer vision, NLP, multimodal & RL' },
    modules: [
      {
        n: 10,
        folder: '10_MLDL',
        title: { ko: '머신러닝 · 딥러닝', en: 'ML & DL' },
        topics: ['scikit-learn', 'PyTorch', 'MLP', 'CNN', 'AlexNet · CIFAR-10'],
      },
      {
        n: 11,
        folder: '11_CV',
        title: { ko: '컴퓨터 비전', en: 'Computer vision' },
        topics: ['OpenCV', 'YOLOv11 detection', 'YOLOv11 segmentation', 'Perspective transform'],
        highlight: { ko: '이안류 CCTV 데이터셋으로 객체 탐지 실습', en: 'Object detection practice on a rip-current CCTV dataset' },
      },
      {
        n: 12,
        folder: '12_NLP',
        title: { ko: '자연어 처리', en: 'NLP' },
        topics: ['RNN', 'LSTM · GRU', 'Transformer', 'Autoencoder · GAN', 'PLM', 'ViT'],
      },
      {
        n: 13,
        folder: '13_멀티모달',
        title: { ko: '멀티모달 · 강화학습', en: 'Multimodal & RL' },
        topics: ['Multimodal AI', 'Q-Learning', 'DQN', 'A2C · A3C', 'PPO'],
      },
    ],
  },
  {
    id: 'agents',
    step: '04',
    range: '14',
    title: { ko: 'AI 에이전트', en: 'AI Agents' },
    keywords: { ko: 'RAG · LangGraph · Qwen3-ASR · 멀티에이전트', en: 'RAG · LangGraph · Qwen3-ASR · Multi-agent' },
    summary: { ko: 'RAG, LangGraph, 멀티 에이전트', en: 'RAG, LangGraph, multi-agent systems' },
    modules: [
      {
        n: 14,
        folder: '14_Agent',
        title: { ko: 'AI 에이전트', en: 'AI agents' },
        topics: ['ChromaDB retriever', 'Text-to-SQL RAG', 'LangGraph StateGraph', 'Qwen3-ASR', 'FastAPI · Gradio', 'Multi-agent'],
        highlight: {
          ko: '음성 회의록 파이프라인(LangGraph + ASR)과 요구사항 → 설계 → 코드 → 리뷰를 만드는 멀티 에이전트 실습',
          en: 'A voice meeting-notes pipeline (LangGraph + ASR) and a multi-agent lab producing requirements → design → code → review',
        },
      },
    ],
  },
]

export const learningSection = {
  kicker: { ko: '학습 기록 · KDT', en: 'Learning archive · KDT' } satisfies L10n,
  title: { ko: '공부했던 내용 · KDT 학습 로드맵', en: 'Learning Roadmap · KDT' } satisfies L10n,
  subtitle: {
    ko: '코리아AI아카데미 강남점 · 랭체인을 활용한 AI영상 객체 탐지 분석 플랫폼 구축과정 (2026.05 – 2026.12) · 14개 모듈 · 622개 파일',
    en: 'Korea AI Academy Gangnam · LangChain AI Video Object Detection & Analysis Platform Track (May – Dec 2026) · 14 modules · 622 files',
  } satisfies L10n,
  bridgeLabel: { ko: '학습 → 실제 프로젝트 연결', en: 'Study → Shipped projects' } satisfies L10n,
  bridge: {
    ko: '09_Nextjs(AGENTS.md · .cursor/rules)와 14_Agent(LangGraph · 멀티에이전트) 실습이 실제 프로젝트로 바로 이어졌습니다.',
    en: 'Labs in 09_Nextjs (AGENTS.md · .cursor/rules) and 14_Agent (LangGraph · multi-agent) carried directly into shipped projects.',
  } satisfies L10n,
  repoLink: { ko: 'KDT 저장소 보기', en: 'Open KDT repo' } satisfies L10n,
  folderLink: { ko: '폴더 보기', en: 'Open folder' } satisfies L10n,
  modulesLabel: {
    ko: (range: string) => `모듈 ${range}`,
    en: (range: string) => (range.includes('–') ? `Modules ${range}` : `Module ${range}`),
  },
}
