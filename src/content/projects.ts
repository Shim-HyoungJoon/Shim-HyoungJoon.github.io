import type { Project, ProjectId } from './types'

const gh = (path: string) => `https://github.com/${path}`

export const projects: Project[] = [
  // ─────────────────────────────── AI & Agents ────────────────────────────────
  {
    id: 'cuecraft',
    category: 'ai',
    repo: gh('Shim-HyoungJoon/CueCraft_Studio'),
    title: { ko: 'CueCraft Studio', en: 'CueCraft Studio' },
    oneLiner: {
      ko: '한국어로 설명하면 상업적으로 안전한 게임 사운드를 생성·QA해 Unity로 바로 내보내는 AI 오디오 스튜디오.',
      en: 'Describe a game sound in Korean to generate, QA-check and export commercially safe audio straight into Unity.',
    },
    cardHighlight: {
      ko: '개인 100% · MCP 도구 21개 · Modal CPU/L4 GPU',
      en: '100% solo · 21 MCP tools · Modal CPU/L4 GPU',
    },
    tabTag: { ko: '개인 100% · MCP 도구 21개', en: 'Solo · 21 MCP tools' },
    team: { solo: true },
    role: {
      ko: '기획 · 설계 · 구현 · 인프라 전부 (개인 프로젝트)',
      en: 'Everything — design, build and infrastructure (solo project)',
    },
    stack: ['Python', 'FastAPI', 'MCP', 'Modal', 'PyTorch', 'Stable Audio Open', 'ACE-Step 1.5', 'CLAP', 'Web Audio API', 'SQLite'],
    pipeline: [
      { id: 'prompt', label: { ko: '한국어 프롬프트', en: 'KO prompt' }, owned: true },
      { id: 'translate', label: { ko: 'KO→EN 번역', en: 'Translate' }, owned: true },
      { id: 'route', label: { ko: '모델 라우팅', en: 'Route' }, owned: true },
      { id: 'diffuse', label: { ko: '오디오 생성', en: 'Generate' }, owned: true },
      { id: 'qa', label: { ko: 'DSP QA', en: 'DSP QA' }, owned: true },
      { id: 'review', label: { ko: '사람의 선택', en: 'Human pick' }, owned: true, gate: true },
      { id: 'unity', label: { ko: 'Unity 내보내기', en: 'Unity export' }, owned: true },
    ],
    problem: {
      ko: '게임 사운드에 생성형 AI를 쓰면 저작권 리스크, 한국어→영어 프롬프트 마찰, 비파괴 편집 부재, 들쭉날쭉한 음량, Unity .meta GUID 손상 문제가 반복됩니다.',
      en: 'Generative AI for game audio repeatedly runs into copyright risk, KO→EN prompt friction, destructive regenerate loops, inconsistent loudness and broken Unity .meta GUIDs.',
    },
    built: [
      {
        ko: '상업적으로 안전한 2-모델 구성과 자동 라우팅 — 효과음·앰비언스는 Stable Audio Open Small, BGM·루프는 ACE-Step 1.5(MIT)',
        en: 'Commercially safe two-model stack with automatic routing: Stable Audio Open Small for SFX/ambience, ACE-Step 1.5 (MIT) for BGM/loops',
      },
      {
        ko: '3단계 KO→EN 프롬프트 번역 폴백: Gemini → Ollama → 오프라인 사운드 사전',
        en: '3-tier KO→EN prompt translation fallback: Gemini → Ollama → offline sound dictionary',
      },
      {
        ko: '하나의 코어 서비스 위에 세 가지 인터페이스 — Web Studio, CLI, 21개 도구 MCP 서버',
        en: 'One core service behind three interfaces: Web Studio, CLI and a 21-tool MCP server',
      },
      {
        ko: '비파괴 버전 트리와 실시간 Web Audio 파형 · 3밴드 EQ · 필터 — 오프라인 Python DSP와 같은 결과',
        en: 'Non-destructive version tree with real-time Web Audio waveform, 3-band EQ and filters matching the offline Python DSP',
      },
      {
        ko: '자동 DSP QA: Peak, True Peak, LUFS, 클리핑, 루프 이음새 불연속, 6밴드 스펙트럼 밸런스',
        en: 'Automated DSP QA: peak, true peak, LUFS, clipping, loop-seam discontinuity and 6-band spectral balance',
      },
      {
        ko: 'Unity 프로젝트를 스캔해 ‘Audio Bible’을 추론하고, .meta를 보존하는 원자적 내보내기와 저작권 출처 리포트 생성',
        en: 'Unity project scanner inferring an “Audio Bible”, plus atomic .meta-preserving export with copyright provenance reports',
      },
    ],
    architecture: {
      ko: 'Modal 위 2-티어 서버리스 구조입니다. 가벼운 CPU 웹 티어가 Studio UI를 맡고, NVIDIA L4 GPU는 오디오 생성과 CLAP 임베딩이 필요할 때만 깨어납니다. Web Studio · CLI · MCP 서버가 모두 같은 코어 서비스를 호출하므로 사람이 쓰든 에이전트가 쓰든 동작이 같습니다.',
      en: 'A 2-tier serverless setup on Modal: a lightweight CPU web tier serves the Studio UI, and an NVIDIA L4 GPU wakes only for audio generation and CLAP embeddings. Web Studio, CLI and the MCP server all share one core service.',
    },
    guardrails: [
      {
        ko: 'MCP 도구는 실행 전에 dry-run으로 비용·라이선스 견적을 먼저 보여 줍니다.',
        en: 'MCP tools can dry-run first, quoting cost and license before anything executes.',
      },
      {
        ko: '상업적 사용이 가능한 오픈 모델만 쓰고, 생성물마다 Markdown/JSON 컴플라이언스 리포트를 남깁니다.',
        en: 'Only commercially usable open models, with a Markdown/JSON compliance report for every asset.',
      },
      {
        ko: '1-클릭 피드백과 골든 레퍼런스로 Acoustic 32D · CLAP 512D 재정렬, DPO/LoRA용 JSONL로 내보냅니다.',
        en: '1-click feedback and golden references rerank results (Acoustic 32D · CLAP 512D) and export DPO/LoRA-ready JSONL.',
      },
      {
        ko: '팀 허브 동기화는 프라이버시를 지키는 방식으로, Unity 내보내기는 원자적으로 처리합니다.',
        en: 'Privacy-safe team hub sync, and atomic Unity exports that never leave a half-written project.',
      },
    ],
    metrics: [
      { value: '21', label: { ko: 'MCP 도구', en: 'MCP tools' }, scope: 'personal' },
      { value: '3 → 1', label: { ko: '인터페이스 → 코어', en: 'interfaces → one core' }, scope: 'personal' },
      { value: '2-tier', label: { ko: 'CPU 웹 + 온디맨드 L4 GPU', en: 'CPU web + on-demand L4 GPU' }, scope: 'personal' },
      { value: '3-tier', label: { ko: 'KO→EN 번역 폴백', en: 'KO→EN translation fallback' }, scope: 'personal' },
    ],
    heroImage: {
      src: 'images/captures/cuecraft-main.webp',
      alt: { ko: 'CueCraft Studio 메인 워크스페이스 실제 실행 화면', en: 'CueCraft Studio live main workspace' },
      caption: {
        ko: '실제 실행 화면 — 사운드 셋 계보 트리, AI 자동 모델 선택·예상 비용 가드레일(Dry-run Quote), 실시간 48kHz 파형 편집기.',
        en: 'Live capture — sound-set lineage tree, AI auto-routing with dry-run cost guardrail, and live 48kHz waveform editor.',
      },
      fit: 'cover',
    },
    storyImages: [
      {
        placement: 'built',
        src: 'images/captures/cuecraft-dsp.webp',
        alt: { ko: 'CueCraft Studio 비파괴 EQ 및 DSP QA 화면', en: 'CueCraft Studio non-destructive EQ and DSP QA view' },
        caption: {
          ko: '비파괴 실시간 바이쿼드 EQ 커브, 승인/반려 기반 취향 피드백, True Peak·LUFS·6밴드 QA 통과 및 Unity 프로젝트 내보내기 화면.',
          en: 'Non-destructive live biquad EQ curve, approval/tag preference feedback, True Peak / LUFS / 6-band QA pass, and Unity folder export.',
        },
        fit: 'cover',
      },
    ],
    images: [],
    schematic: 'cuecraft-ui',
    icon: 'images/cuecraft-icon.webp',
  },
  {
    id: 'orbit',
    category: 'ai',
    repo: gh('Songjeongkeun/project-workflow-agent'),
    title: { ko: 'Orbit', en: 'Orbit' },
    oneLiner: {
      ko: '기획부터 배포까지 6개 AI 에이전트가 이어 받고, 단계마다 사람이 승인하는 소프트웨어 개발 자동화 시스템.',
      en: 'Six AI agents carrying a software project from plan to release, with human approval gates in between.',
    },
    cardHighlight: {
      ko: 'A04 테스트 에이전트 전체 · 브리프 문서 생성',
      en: 'Full A04 Test Agent pipeline · brief doc generation',
    },
    tabTag: { ko: '팀 · 5명 · A04 테스트 에이전트', en: 'Team · 5 · A04 Test Agent' },
    team: { solo: false, size: 5 },
    role: {
      ko: 'A04 테스트 에이전트 전체 파이프라인 + 기획 브리프 문서 생성(JSON → Word/PDF)',
      en: 'Full A04 Test Agent pipeline + brief document generation (JSON → Word/PDF)',
    },
    stack: ['Python', 'LangGraph', 'FastAPI', 'MCP', 'LangChain', 'Claude · GPT · Gemini', 'Docker', 'pytest', 'Playwright', 'React'],
    pipeline: [
      { id: 'A01', label: { ko: 'A01 기획', en: 'A01 Plan' } },
      { id: 'G1', label: { ko: 'G1', en: 'G1' }, gate: true },
      { id: 'A02', label: { ko: 'A02 디자인', en: 'A02 Design' } },
      { id: 'G2', label: { ko: 'G2', en: 'G2' }, gate: true },
      { id: 'A03', label: { ko: 'A03 코드', en: 'A03 Code' } },
      { id: 'G3', label: { ko: 'G3', en: 'G3' }, gate: true },
      { id: 'A04', label: { ko: 'A04 테스트', en: 'A04 Test' }, owned: true },
      { id: 'A06', label: { ko: 'A06 QA', en: 'A06 QA' } },
      { id: 'G4', label: { ko: 'G4', en: 'G4' }, gate: true },
      { id: 'A05', label: { ko: 'A05 배포', en: 'A05 Release' } },
    ],
    problem: {
      ko: '소프트웨어 프로젝트는 기획 · 디자인 · 코드 · 테스트 · QA · 배포를 사람이 손으로 이어 붙여야 하고, 반대로 AI에 통째로 맡기면 통제가 어려워집니다.',
      en: 'Software projects rely on manual handoffs across planning, design, code, testing, QA and release — yet handing everything to AI makes control hard.',
    },
    built: [
      {
        ko: 'T01 계획 (planning.py · schemas.py): 인수 조건(정상/실패/경계)을 파싱·검증해 스키마 검증된 TestPlan(API/화면/명령, test_AC_*)을 생성',
        en: 'T01 Plan (planning.py · schemas.py): parses AcceptanceCriteria (normal/failure/edge) into schema-checked TestPlans (API/UI/CLI, test_AC_*)',
      },
      {
        ko: 'T02 생성 (generation.py): 멀티 LLM(Anthropic · OpenAI · Google Gemini) pytest 초안 생성, ast.parse · compile · 빈 본문 검증과 JSONL 토큰 추적',
        en: 'T02 Generate (generation.py): multi-LLM (Anthropic · OpenAI · Google Gemini) pytest drafts with ast.parse, compile and non-empty body checks plus JSONL token tracing',
      },
      {
        ko: 'T03 안전 병합 · 커밋 (generation.py): Workspace MCP 클라이언트(list/read/write/diff/commit)로 AST 불변성(ast.dump) 검사와 SHA-256 병합 캐시를 적용',
        en: 'T03 Safe Merge & Commit (generation.py): merges through the Workspace MCP client (list/read/write/diff/commit) enforcing AST invariance (ast.dump) and SHA-256 caching',
      },
      {
        ko: 'T04 실행 · 진단 (generation.py · a04_tester.py): git archive 샌드박스/orbit-runner:2 Docker에서 pytest 실행, JUnit XML → 인수 조건 추적 및 LLM 실패 원인 진단',
        en: 'T04 Execute & Diagnose (generation.py · a04_tester.py): runs pytest in a git-archive sandbox or orbit-runner:2 Docker container, maps JUnit XML → AC status, and feeds LLM root-cause diagnostics to A03',
      },
      {
        ko: '배포 후 Playwright 비동기 E2E 점검(run_post_deploy_checks)',
        en: 'Async Playwright post-deploy E2E checks (run_post_deploy_checks)',
      },
      {
        ko: '기획 결과(JSON)를 Word · PDF 브리프 문서로 자동 생성',
        en: 'Automatic Word/PDF brief documents generated from planning JSON',
      },
    ],
    architecture: {
      ko: '팀 시스템: planning.py의 A01 기획 → G1 승인 후 controller.py LangGraph StateGraph가 A02_scope → A02 → G2 → A03 → (G3) → A04 → A06 → (QA 트리아지) → G4 → A05를 오케스트레이션합니다. UI가 없으면 A02/G2를 건너뛰고, G3는 계획 외 파일이 생겼을 때만 동작하며, 실패·거절 시 A03로 되돌아갑니다. 제가 맡은 A04는 격리된 Workspace MCP를 통해 테스트를 만들고 검증해 결과를 A03로 피드백합니다.',
      en: 'Team system: after A01 planning and G1 approval (planning.py), controller.py’s LangGraph StateGraph runs A02_scope → A02 → G2 → A03 → (G3) → A04 → A06 → (QA triage) → G4 → A05. UI stages skip when absent, G3 triggers only on out-of-plan files, and rejects/failures loop back to A03. My module, A04, plans, merges and executes tests via the guarded Workspace MCP and feeds diagnostics back to A03.',
    },
    guardrails: [
      {
        ko: '생성된 테스트는 AST 비교로 기존 코드와 픽스처가 그대로인지 확인한 뒤에만 병합됩니다.',
        en: 'Generated tests are merged only after an AST comparison proves existing code and fixtures are untouched.',
      },
      {
        ko: '테스트는 git archive 스냅샷 위 Docker 컨테이너에서 실행해 작업 공간을 오염시키지 않습니다.',
        en: 'Tests run in Docker on a git-archive snapshot, so the workspace is never polluted.',
      },
      {
        ko: '에이전트별 stub/real 전환과 사람의 승인 게이트 G1–G4 (팀 시스템)',
        en: 'Per-agent stub/real toggles and human approval gates G1–G4 (team system)',
      },
    ],
    metrics: [
      { value: 'A04', label: { ko: '테스트 에이전트 전체 담당', en: 'test agent, end to end' }, scope: 'personal' },
      { value: '6 + 4', label: { ko: '에이전트 + 승인 게이트', en: 'agents + approval gates' }, scope: 'team' },
      { value: '45', label: { ko: 'FastAPI 엔드포인트', en: 'FastAPI endpoints' }, scope: 'team' },
    ],
    heroImage: {
      src: 'images/captures/orbit-main.webp',
      alt: { ko: 'Orbit 6단계 멀티 에이전트 파이프라인 실제 실행 화면', en: 'Orbit live 6-stage multi-agent pipeline' },
      caption: {
        ko: '실제 실행 화면 — 6단계 멀티 에이전트 파이프라인(기획→화면 설계→개발→테스트→QA→배포) 및 확정 기획서 v2 (PDF 내보내기 포함).',
        en: 'Live capture — 6-stage multi-agent pipeline (Plan → Design → Dev → Test → QA → Deploy) and confirmed Planning Brief v2 with PDF export.',
      },
      fit: 'cover',
    },
    storyImages: [
      {
        placement: 'built',
        src: 'images/captures/orbit-a04.webp',
        alt: { ko: 'Orbit A04 테스트 에이전트 실제 실행 화면', en: 'Orbit live A04 Test Agent screen' },
        caption: {
          ko: '직접 구현한 A04 테스트 에이전트 화면 — 1차 실패(AC-002-01) → 2차 전체 통과(8/8) 완료 조건 검증표 및 AST 병합·JUnit XML Q&A.',
          en: 'Owned A04 Test Agent screen — Round 1 fail (AC-002-01) to Round 2 8/8 pass acceptance-criteria matrix with AST-merge & JUnit XML Q&A.',
        },
        fit: 'cover',
      },
    ],
    images: [],
    schematic: 'orbit-a04',
  },
  {
    id: 'malware',
    category: 'ai',
    repo: gh('Songjeongkeun/midterm-project'),
    title: { ko: '너의 악성코드가 보여', en: 'I Can See Your Malware' },
    oneLiner: {
      ko: '파일을 실행하지 않고 Windows PE를 정적 분석하는 ML → DL → LLM 단계형 악성코드 판별 서비스.',
      en: 'Static Windows PE malware triage via a staged ML → DL → LLM cascade — no execution required.',
    },
    cardHighlight: {
      ko: 'Stage 1 XGBoost · Recall 99.84% (n=25,884)',
      en: 'Stage-1 XGBoost · Recall 99.84% (n=25,884)',
    },
    tabTag: { ko: '팀 · 5명 · Recall 99.84%', en: 'Team · 5 · Recall 99.84%' },
    team: { solo: false, size: 5 },
    role: {
      ko: 'Stage 1 XGBoost 정적 분류 파이프라인 주도 + 프로젝트 전반 참여',
      en: 'Led the Stage-1 XGBoost static classifier; contributed across the project',
    },
    stack: ['Python', 'XGBoost', 'PyTorch · MalConv2', 'pefile', 'scikit-learn', 'FastAPI', 'SSE', 'Gemini API', 'React', 'Tailwind CSS'],
    pipeline: [
      { id: 'upload', label: { ko: 'PE 업로드', en: 'PE upload' } },
      { id: 'validate', label: { ko: '헤더 검증', en: 'Validate' } },
      { id: 'xgb', label: { ko: 'Stage 1 XGBoost', en: 'Stage 1 XGBoost' }, owned: true },
      { id: 'malconv', label: { ko: 'Stage 2 MalConv2', en: 'Stage 2 MalConv2' } },
      { id: 'advice', label: { ko: 'Gemini 대응 가이드', en: 'Gemini advice' } },
    ],
    problem: {
      ko: '의심스러운 실행 파일은 직접 실행하면 위험하고, 무거운 딥러닝 모델을 모든 파일에 돌리면 느리고 비쌉니다.',
      en: 'Running a suspicious binary is dangerous, and running a heavy deep-learning model on every file is slow and expensive.',
    },
    built: [
      {
        ko: 'PE 정적 특성 341개 기반 XGBoost 1차 분류기 — 정상 파일을 먼저 걸러 무거운 딥러닝 단계 호출을 줄임',
        en: 'Stage-1 XGBoost classifier on 341 static PE features screening out benign files before the heavy DL stage',
      },
      {
        ko: 'PEMML + BODMAS 258,841건 데이터셋 구성 · 분할 (train 207,073 / val 25,884 / test 25,884)',
        en: 'Built and split a 258,841-sample PEMML + BODMAS dataset (train 207,073 / val 25,884 / test 25,884)',
      },
      {
        ko: 'PEMML 단독 번들 vs 통합 번들 비교 평가, 자체 포함형 추론 번들과 Stage 2 라우팅 계약 정의',
        en: 'Compared PEMML-only vs combined bundles; shipped a self-contained inference bundle and Stage-2 routing contract',
      },
      { ko: 'Stage 1 단위 테스트 33개', en: '33 unit tests for Stage 1' },
    ],
    architecture: {
      ko: '팀 시스템: PE 헤더(MZ, PE 오프셋, PE\\0\\0, COFF)를 검증한 뒤 XGBoost가 정상 확률이 낮은 파일만 MalConv2(17개 악성 계열)로 넘깁니다. 판정 충돌 · 분류 불확실 상태를 숨기지 않고 표시하며, 단일 · 폴더 일괄 업로드의 진행 상황은 SSE로 실시간 전송됩니다.',
      en: 'Team system: after validating the PE header (MZ, PE offset, PE\\0\\0, COFF), XGBoost forwards only suspicious files to MalConv2 (17 malware families). Conflicting or uncertain verdicts are surfaced explicitly, and batch progress streams live over SSE.',
    },
    guardrails: [
      {
        ko: '파일을 실행하거나 수정하지 않는 순수 정적 분석, 분석이 끝난 업로드 파일은 자동 삭제',
        en: 'Purely static analysis that never executes or modifies files; uploads are deleted after analysis',
      },
      {
        ko: 'Gemini에는 원본 바이트 · 문자열 · 파일명을 보내지 않고, API 키가 없으면 조용히 기능을 줄여 동작',
        en: 'Gemini never receives raw bytes, strings or filenames, and the app degrades gracefully without an API key',
      },
      {
        ko: '가벼운 모델 → 무거운 모델 → LLM 순서의 비용 · 지연 단계화',
        en: 'Cost- and latency-tiered: light model → heavy model → LLM',
      },
    ],
    metrics: [
      {
        value: '99.84%',
        label: { ko: 'Stage 1 스크리닝 Recall (FNR 0.16%)', en: 'Stage-1 screening recall (FNR 0.16%)' },
        scope: 'personal',
        note: { ko: '독립 Test n=25,884 · LOW=0.10 정책', en: 'Independent test n=25,884 · LOW=0.10' },
      },
      {
        value: '97.95%',
        label: { ko: '정상 파일 1차 필터링 (8,503 / 8,681)', en: 'Benign files filtered at Stage 1' },
        scope: 'personal',
        note: { ko: 'Stage 2 전달 정상 비율 2.04%', en: 'Only 2.04% benign forwarded' },
      },
      {
        value: '0.9997',
        label: { ko: 'Stage 1 ROC-AUC (PR-AUC 0.9998)', en: 'Stage-1 ROC-AUC (PR-AUC 0.9998)' },
        scope: 'personal',
        note: { ko: 'Binary F1 0.9942 · 고확신 Precision 99.83%', en: 'Binary F1 0.9942 · high-band precision 99.83%' },
      },
      {
        value: '87.44%',
        label: { ko: 'MalConv2 Test Macro-F1 (17개 계열)', en: 'MalConv2 test macro-F1 (17 families)' },
        scope: 'team',
        note: { ko: 'Test n=2,125 · Accuracy 88.14% · Val 86.74%', en: 'Test n=2,125 · Acc 88.14% · Val 86.74%' },
      },
    ],
    icon: 'images/midterm-logo.png',
    heroImage: {
      src: 'images/captures/midterm-main.webp',
      alt: { ko: '너의 악성코드가 보여 PE 정적 분석 시작 화면', en: 'I Can See Your Malware live static PE entry screen' },
      caption: {
        ko: '실제 실행 화면 — PE 파일 정적 분석 시작 화면(단일 파일/폴더 일괄 분석 진입 및 PE 헤더·XGBoost 파이프라인 안내).',
        en: 'Live capture — static PE analysis entry screen with single-file & folder batch scan and pipeline overview.',
      },
      fit: 'contain',
    },
    storyImages: [
      {
        placement: 'built',
        src: 'images/captures/midterm-result.webp',
        alt: { ko: 'PE 파일 단일 분석 결과 화면', en: 'Single-file PE analysis result screen' },
        caption: {
          ko: '단일 PE 파일 분석 결과 — PE 구조 검증, 1차 XGBoost 악성 확률(99.42%), 2차 MalConv2 계열 분류(ransomware 94.18%).',
          en: 'Single-file result — PE header check, Stage-1 XGBoost malware score (99.42%), and Stage-2 MalConv2 family classification (ransomware 94.18%).',
        },
        fit: 'contain',
      },
      {
        placement: 'architecture',
        src: 'images/captures/midterm-advice.webp',
        alt: { ko: 'Gemini Flash-Lite 보안 조언 탭 화면', en: 'Gemini Flash-Lite security advice tab' },
        caption: {
          ko: 'Gemini Flash-Lite AI 보안 조언 탭 — 원본 바이너리는 전송하지 않고 분류 메타데이터만으로 점검·예방·대응 가이드를 생성합니다.',
          en: 'Gemini Flash-Lite security advice tab — privacy-preserving guidance generated from classification metadata only.',
        },
        fit: 'contain',
      },
      {
        placement: 'results',
        src: 'images/midterm-stage1-confusion.png',
        alt: { ko: 'Stage 1 XGBoost 3-way 테스트 혼동 행렬', en: 'Stage-1 XGBoost 3-way test confusion matrix' },
        caption: {
          ko: 'Stage 1 XGBoost 독립 테스트(n=25,884) 3-way 혼동 행렬 — 정상 8,503건 차단, 악성 17,176/17,203건 검출(파싱 오류 3건 별도 표기).',
          en: 'Stage-1 XGBoost independent test (n=25,884) 3-way confusion matrix — 8,503 benign filtered, 17,176/17,203 malware caught (3 parse errors noted separately).',
        },
        fit: 'contain',
      },
      {
        placement: 'results',
        src: 'images/midterm-stage1-roc-pr.png',
        alt: { ko: 'Stage 1 XGBoost ROC 및 Precision-Recall 곡선', en: 'Stage-1 XGBoost ROC and Precision-Recall curves' },
        caption: {
          ko: '독립 테스트 ROC-AUC 0.9997, Average Precision(PR-AUC) 0.9998 (25,881/25,884 scored).',
          en: 'Independent test ROC-AUC 0.9997 and Average Precision (PR-AUC) 0.9998 (25,881/25,884 scored).',
        },
        fit: 'contain',
      },
    ],
    images: [],
  },
  {
    id: 'pingu-ball',
    category: 'ai',
    repo: gh('Songjeongkeun/Pygame-Pingu-Ball-'),
    title: { ko: 'Pingu Ball', en: 'Pingu Ball' },
    oneLiner: {
      ko: '물리 엔진을 렌더링과 분리해 게임 자체가 그대로 강화학습 환경이 되는 2D 바운스 플랫포머.',
      en: 'A 2D bounce platformer with physics decoupled from rendering so it doubles as an RL testbed.',
    },
    cardHighlight: {
      ko: '에셋 · 특수 블록 + PPO 강화학습 실험',
      en: 'Assets & special blocks + PPO RL experiments',
    },
    tabTag: { ko: '팀 · 4명 · PPO 강화학습', en: 'Team · 4 · PPO RL' },
    team: { solo: false, size: 4 },
    role: {
      ko: '게임 에셋 · 특수 블록 구현 + PPO 강화학습 실험',
      en: 'Game assets & special blocks + PPO reinforcement-learning experiments',
    },
    stack: ['Python', 'Pygame', 'Gymnasium', 'Stable-Baselines3', 'PyTorch', 'NumPy', 'Matplotlib'],
    pipeline: [
      { id: 'game', label: { ko: '게임 · 특수 블록', en: 'Game · blocks' }, owned: true },
      { id: 'env', label: { ko: '헤드리스 환경', en: 'Headless env' } },
      { id: 'obs', label: { ko: '관측 · 보상', en: 'Obs · reward' } },
      { id: 'ppo', label: { ko: 'PPO 학습', en: 'PPO training' }, owned: true },
      { id: 'eval', label: { ko: '평가 · 리플레이', en: 'Eval · replay' } },
    ],
    problem: {
      ko: '게임과 학습 환경을 따로 만들면 두 번 개발해야 하고, 보상 설계가 어긋나면 에이전트는 의도와 다른 ‘지름길’을 배웁니다.',
      en: 'Building a game and training environment separately doubles the work, and misaligned rewards teach unintended shortcuts.',
    },
    built: [
      {
        ko: '게임 에셋(Assets V2)과 특수 블록 메커니즘 구현 — 10개 튜토리얼 + 12개 캠페인 스테이지, 120Hz 연속 충돌 위에서 동작',
        en: 'Game assets (Assets V2) and special-block mechanics across 10 tutorial + 12 campaign stages with 120 Hz continuous collision',
      },
      {
        ko: 'Gymnasium · Stable-Baselines3 기반 PPO 강화학습 실험과 A2C 베이스라인 비교',
        en: 'PPO reinforcement-learning experiments with Gymnasium and Stable-Baselines3 vs an A2C baseline',
      },
      {
        ko: 'Environment.reset() / step()과 JSON 직렬화 상태로 헤드리스 학습 · 평가 (팀 설계)',
        en: 'Headless training and evaluation via Environment.reset() / step() and JSON-serializable state (team design)',
      },
      {
        ko: '보상 지름길 진단 기록: 튜토리얼 3에서 99번의 클리어 중 98번이 마일스톤 보너스를 건너뜀',
        en: 'Documented reward shortcutting: on Tutorial 3, 98 of 99 clears skipped the milestone bonus',
      },
    ],
    architecture: {
      ko: '게임 로직을 렌더링과 분리해 같은 코드를 사람이 플레이하는 게임과 헤드리스 학습 환경 양쪽에서 씁니다. PPO 모듈은 416차원 local-geometry-v2 관측을 쓰고, 오프라인 리플레이 HTML 리포트와 .pt 가중치를 내보냅니다.',
      en: 'Game logic is decoupled from rendering so the same code runs both the playable game and the headless training environment. The PPO module uses a 416-dim local-geometry-v2 observation and exports offline replay HTML reports and .pt weights.',
    },
    guardrails: [
      {
        ko: '보상 지름길을 숨기지 않고 실패 사례로 문서화해 다음 보상 설계에 반영',
        en: 'Reward shortcuts are documented as failures, not hidden, and fed into the next reward design',
      },
      {
        ko: '28개 모델을 SHA-256 출처와 함께 보관해 재현 가능한 실험 관리',
        en: '28 archived models with SHA-256 provenance for reproducible experiments',
      },
    ],
    metrics: [
      { value: '99/100', label: { ko: 'PPO 클리어 — 튜토리얼 1 · 3 · 5 (A2C 0/100)', en: 'PPO clears on Tutorials 1, 3, 5 (A2C: 0/100)' }, scope: 'team' },
      { value: '54.3%', label: { ko: '튜토리얼 2 복구 PPO 평균 성공률', en: 'Tutorial 2 recovery PPO, avg success' }, scope: 'team' },
      { value: '29.3 → 15.2ms', label: { ko: '스테이지 12 평균 프레임 시간', en: 'Stage 12 avg frame time' }, scope: 'team' },
    ],
    heroImage: {
      src: 'images/captures/pingu-main.webp',
      alt: { ko: 'Pingu Ball Stage 06 실제 Pygame 실행 화면', en: 'Pingu Ball Stage 06 live Pygame capture' },
      caption: {
        ko: '실제 Pygame 실행 화면 — Stage 06(태양 사이로): 2D 물리·이동 발판·점프/가속 블록 및 HUD.',
        en: 'Live Pygame capture — Stage 06: 2D physics, moving platforms, jump/launch blocks, hazards, and HUD.',
      },
      fit: 'cover',
    },
    storyImages: [
      {
        placement: 'built',
        src: 'images/captures/pingu-gameplay.webp',
        alt: { ko: 'Pingu Ball PPO 강화학습 AI 자율 플레이 화면', en: 'Pingu Ball live PPO AI autonomous run' },
        caption: {
          ko: 'PPO 강화학습 AI 에이전트 자율 플레이 화면(Tutorial 05) — 120Hz 물리, 실시간 행동 결정, 누적 보상(+30.0) 및 구간 완료 텔레메트리 HUD.',
          en: 'Live PPO reinforcement-learning autonomous run (Tutorial 05) — 120Hz physics with real-time action, cumulative reward (+30.0), and section-clear telemetry HUD.',
        },
        fit: 'cover',
      },
      {
        placement: 'results',
        src: 'images/pingu-rl-comparison.png',
        alt: { ko: 'A2C와 PPO 100 에피소드 성공률 및 보상 비교 차트', en: 'A2C vs PPO 100-episode success and reward comparison chart' },
        caption: {
          ko: '튜토리얼 1–5 기준 A2C vs PPO 100-에피소드 평가 (팀 성과) — PPO가 1·3·5에서 99/100 클리어.',
          en: 'Baseline A2C vs PPO 100-episode evaluation on Tutorials 1–5 (team result) — PPO clears 99/100 on 1, 3 and 5.',
        },
        fit: 'contain',
      },
      {
        placement: 'results',
        src: 'images/pingu-rl-recovery.png',
        alt: { ko: '튜토리얼 2·4 PPO 복구 실험 성공률 차트', en: 'Tutorial 2 and 4 PPO recovery experiment chart' },
        caption: {
          ko: '튜토리얼 2·4 복구 PPO 실험 (팀 성과) — 0.1초 행동 유지로 평균 54.3%, 최고 시드 86% 달성.',
          en: 'Tutorial 2 & 4 recovery PPO (team result) — 0.1s action hold reached 54.3% average, 86% best seed.',
        },
        fit: 'contain',
      },
    ],
    images: [],
  },

  // ──────────────────────────────── Full-stack ────────────────────────────────
  {
    id: 'potato-land',
    category: 'fullstack',
    repo: gh('hurwan0629/potato-land'),
    title: { ko: '감자나라', en: 'Potato Land' },
    oneLiner: {
      ko: '고정가 중고거래와 실시간 경매, 1:1 채팅, 실시간 알림을 하나로 묶은 중고거래 플랫폼.',
      en: 'A secondhand marketplace combining fixed-price sales, live auctions, 1:1 chat and notifications.',
    },
    cardHighlight: {
      ko: 'Figma 전체 UI 디자인 · Socket.IO 실시간 1:1 채팅',
      en: 'Full-service Figma UI design · Socket.IO real-time 1:1 chat',
    },
    tabTag: { ko: '팀 · 6명 · 리팩토링 예정', en: 'Team · 6 · Refactoring' },
    team: { solo: false, size: 6 },
    role: {
      ko: 'Figma UI 디자인 + Socket.IO 실시간 1:1 채팅 기능',
      en: 'Figma UI design + Socket.IO real-time 1:1 chat',
    },
    stack: ['React 19', 'Vite', 'Socket.IO', 'Node.js', 'Express 5', 'PostgreSQL', 'Redis', 'Docker Compose', 'Figma'],
    pipeline: [
      { id: 'figma', label: { ko: 'Figma UI', en: 'Figma UI' }, owned: true },
      { id: 'chat-ui', label: { ko: 'React 채팅 UI', en: 'React Chat UI' }, owned: true },
      { id: 'live', label: { ko: 'Socket.IO 실시간', en: 'Socket.IO live' }, owned: true },
      { id: 'api', label: { ko: 'Express API', en: 'Express API' } },
      { id: 'db', label: { ko: 'PostgreSQL · Redis', en: 'PostgreSQL · Redis' } },
    ],
    problem: {
      ko: '중고거래 · 경매 · 채팅 · 알림 · 결제가 각각 따로 놀면 사용자는 흐름이 끊기고, 실시간 상태를 일관되게 유지하기도 어렵습니다.',
      en: 'When trading, auctions, chat, notifications and payments live in separate silos, the user journey breaks and real-time state is hard to keep consistent.',
    },
    built: [
      {
        ko: '서비스 전 영역(공통 · 메인 · 중고거래 · 경매 · 채팅/송금 · 마이페이지 · 관리자 · 마스코트)의 Figma UI 디자인',
        en: 'Full-service Figma UI design across all areas (shared UI, home, marketplace, auctions, chat/payments, MyPage, admin and mascot)',
      },
      {
        ko: 'Socket.IO 실시간 1:1 채팅 서버 구현 — chat:join / leave / message:send / read 이벤트, 방 참여자 검증, 경매↔채팅 룸 전환 및 미읽음 알림 카운트 트랜잭션 동기화',
        en: 'Socket.IO real-time 1:1 chat server — chat:join / leave / message:send / read events, participant authorization, room switching and transactional unread-count sync',
      },
      {
        ko: 'React 실시간 채팅 화면 구현 — 채팅방 목록 검색 · 페이지네이션, clientMessageId 기반 낙관적 UI 전송 · 실패 재전송 · 중복 병합, 멀티 이미지 업로드 및 송금 요청 연동',
        en: 'React live chat UI — room search & pagination, clientMessageId optimistic send with retry & deduplication, multi-image upload and payment-request integration',
      },
    ],
    architecture: {
      ko: '팀 시스템: React SPA와 Express 5 API, PostgreSQL(PLpgSQL 마이그레이션) + Redis 상태, Socket.IO 실시간 이벤트, JWT Access/Refresh(HttpOnly 쿠키), Docker Compose(dev / test / deploy)와 Node 내장 테스트 러너로 구성했습니다.',
      en: 'Team system: a React SPA on an Express 5 API, PostgreSQL (PLpgSQL migrations) plus Redis state, Socket.IO real-time events, JWT access/refresh tokens in HttpOnly cookies, Docker Compose (dev / test / deploy) and the Node built-in test runner.',
    },
    guardrails: [
      { ko: 'API 명세와 ERD를 먼저 문서로 합의한 뒤 구현', en: 'API specs and the ERD were agreed in documents before implementation' },
      {
        ko: '소켓 입장 · 메시지 전송 시 채팅방 참여자 권한 검증, clientMessageId 중복 방지 및 전송 실패 시 재전송 복구',
        en: 'Participant checks on socket join/send, clientMessageId deduplication and one-click retry on send failure',
      },
      { ko: 'HttpOnly 쿠키 기반 토큰 갱신 (팀 시스템)', en: 'HttpOnly-cookie token refresh (team system)' },
    ],
    metrics: [],
    heroImage: {
      src: 'images/captures/potato-main.webp',
      alt: { ko: '감자나라 메인 홈 실제 실행 화면', en: 'Potato Land live home screen' },
      caption: {
        ko: '실제 실행 화면 — Figma 디자인을 바탕으로 구현된 감자나라 메인 홈: 마스코트 히어로 배너, 중고거래·경매장·채팅 진입.',
        en: 'Live capture — Potato Land home screen built from the Figma design system with mascot hero banner and marketplace/auction/chat navigation.',
      },
      fit: 'cover',
    },
    storyImages: [
      {
        placement: 'built',
        src: 'images/captures/potato-chat.webp',
        alt: { ko: '감자나라 Socket.IO 실시간 1:1 채팅 실제 실행 화면', en: 'Potato Land live Socket.IO 1:1 chat screen' },
        caption: {
          ko: '직접 구현한 Socket.IO 실시간 1:1 채팅 실행 화면 — 연결 상태 배지, 채팅방 검색·미읽음 배지, 실시간 메시지·송금 요청 카드 및 이미지 전송.',
          en: 'Owned Socket.IO real-time 1:1 chat screen — live connection pill, room search & unread badges, real-time messages, payment-request cards and image upload.',
        },
        fit: 'cover',
      },
      {
        placement: 'built',
        src: 'images/captures/potato-figma-chat.webp',
        alt: { ko: '감자나라 채팅 화면 Figma UI 디자인 시안', en: 'Potato Land chat screen Figma UI design' },
        caption: {
          ko: '직접 설계한 Figma 채팅 UI 시안 — 2단 대화 목록·상세 채팅방·상품 요약 카드·송금 요청 및 마스코트 레이아웃 정의.',
          en: 'Owned Figma chat UI design — defining the 2-column room list, active thread, listing summary card, payment action and mascot layout.',
        },
        fit: 'contain',
      },
      {
        placement: 'architecture',
        src: 'images/potato-erd.webp',
        alt: { ko: '감자나라 PostgreSQL 13개 테이블 ERD', en: 'Potato Land 13-table PostgreSQL ERD' },
        caption: {
          ko: '팀 설계 13개 테이블 PostgreSQL ERD — chat_rooms · chat_messages · notifications 포함 전체 거래·채팅 스키마.',
          en: 'Team-designed 13-table PostgreSQL ERD including chat_rooms, chat_messages, notifications, listings, auctions and transactions.',
        },
        fit: 'contain',
      },
    ],
    images: [],
    refactorPlanned: true,
  },
  {
    id: 'outstagram',
    category: 'fullstack',
    repo: gh('hurwan0629/Outstagram'),
    title: { ko: 'Outstagram', en: 'Outstagram' },
    oneLiner: {
      ko: '인증, 이미지 게시글 CRUD, 댓글 · 북마크, 프로필 관리를 갖춘 이미지 소셜 게시판.',
      en: 'An image-based social board with auth, post CRUD, comments, bookmarks and profile management.',
    },
    cardHighlight: {
      ko: 'UI 디자인 · MyPage 풀스택',
      en: 'UI design · MyPage server & client',
    },
    tabTag: { ko: '팀 · 6명 · 리팩토링 예정', en: 'Team · 6 · Refactoring' },
    team: { solo: false, size: 6 },
    role: { ko: 'UI 디자인 + 마이페이지 서버 · 클라이언트 구현', en: 'UI design + MyPage server and client' },
    stack: ['React 19', 'Vite', 'Node.js', 'Express 5', 'MongoDB Atlas', 'Mongoose', 'JWT', 'Multer'],
    pipeline: [
      { id: 'ui', label: { ko: 'React UI', en: 'React UI' }, owned: true },
      { id: 'router', label: { ko: 'Router', en: 'Router' } },
      { id: 'mw', label: { ko: 'Middleware', en: 'Middleware' } },
      { id: 'ctrl', label: { ko: 'Controller', en: 'Controller' } },
      { id: 'svc', label: { ko: 'Service', en: 'Service' } },
      { id: 'data', label: { ko: 'MongoDB', en: 'MongoDB' } },
    ],
    problem: {
      ko: '이미지 기반 커뮤니티의 기본기 — 인증, 업로드, 게시글 · 댓글 · 북마크 — 를 깔끔한 계층 구조로 직접 만들어 보는 프로젝트입니다.',
      en: 'Building the fundamentals of an image community — auth, uploads, posts, comments and bookmarks — on a clean layered architecture.',
    },
    built: [
      { ko: '서비스 UI 디자인', en: 'UI design for the service' },
      { ko: '마이페이지 서버 · 클라이언트 구현 (프로필 · 계정 관리)', en: 'MyPage server and client (profile and account management)' },
    ],
    architecture: {
      ko: '팀 시스템: Express 서버를 router → middleware → controller → service → data 5계층으로 나누고, React SPA와 MongoDB Atlas(Mongoose), Bearer JWT · bcrypt 인증, Multer 업로드로 구성했습니다.',
      en: 'Team system: an Express server split into five layers (router → middleware → controller → service → data), with a React SPA, MongoDB Atlas via Mongoose, Bearer JWT + bcrypt auth and Multer uploads.',
    },
    guardrails: [
      { ko: '계층 분리로 인증 · 검증 로직을 middleware에 모음', en: 'Layering keeps auth and validation in middleware' },
    ],
    metrics: [],
    heroImage: {
      src: 'images/captures/outstagram-main.webp',
      alt: { ko: 'Outstagram /main 피드 실제 실행 화면', en: 'Outstagram live /main feed prototype' },
      caption: {
        ko: '실제 실행 화면 (기능 우선 프로토타입 · 스타일 리팩토링 예정) — 검색·정렬·JWT 인증 헤더 및 GET /api/posts 연동 목록.',
        en: 'Live capture (functionality-first prototype, pre-styling refactor) — search, sort, JWT nav, and GET /api/posts feed.',
      },
      fit: 'contain',
    },
    storyImages: [
      {
        placement: 'built',
        src: 'images/captures/outstagram-mypage.webp',
        alt: { ko: 'Outstagram /mypage 실제 실행 화면', en: 'Outstagram live /mypage screen' },
        caption: {
          ko: '직접 구현한 /mypage 화면 (기능 우선 프로토타입) — GET /api/users/me 프로필 조회, 내 게시물/북마크 탭 전환, 정보 수정·회원탈퇴 연동.',
          en: 'Owned /mypage view (functionality-first prototype) — GET /api/users/me profile data, My Posts / Bookmarks tabs, and edit / delete flows.',
        },
        fit: 'contain',
      },
    ],
    images: [],
    refactorPlanned: true,
  },
]

export const projectById = (id: string | null): Project | undefined =>
  projects.find((p) => p.id === (id as ProjectId))

export const projectOrder: ProjectId[] = projects.map((p) => p.id)
