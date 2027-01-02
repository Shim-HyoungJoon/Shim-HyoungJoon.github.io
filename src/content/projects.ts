import type { L10n, Project, ProjectId } from './types'

const say = (ko: string, en: string): L10n => ({ ko, en })
const fig = (file: string, ko: string, en: string) => ({
  src: 'images/' + (file.includes('.') ? file : 'captures/' + file + '.webp'),
  caption: say(ko, en),
})
const step = (ko: string, en: string, mine = false) => ({ label: say(ko, en), mine })
const gh = (path: string) => 'https://github.com/' + path
const orbit = gh('Songjeongkeun/project-workflow-agent')
const cue = gh('Shim-HyoungJoon/CueCraft_Studio')
const pe = gh('Songjeongkeun/midterm-project')
const pingu = gh('Songjeongkeun/Pygame-Pingu-Ball-')
const potato = gh('hurwan0629/potato-land')
const out = gh('hurwan0629/Outstagram')

export const projects: Project[] = [
  {
    id: 'orbit', title: say('Orbit', 'Orbit'), field: 'AI AGENTS', period: '2026.11 – 12',
    repo: orbit, code: orbit + '/commit/e716978c4a92846d6922f5b8804ca6628414f116',
    stack: ['Python', 'LangGraph', 'pytest', 'MCP', 'Docker', 'FastAPI'],
    summary: say('기획서의 완료 조건을 테스트로 바꾸고, 실패한 항목을 개발 에이전트에 돌려보냅니다.', 'Turn acceptance criteria into tests and send failures back to the coding agent.'),
    role: say('배포 전 테스트 에이전트(A04) 설계·구현, 기획서의 Word·PDF 변환', 'Built the pre-deployment test agent (A04) and the Word and PDF brief generator.'),
    highlight: say('회의실 예약 시연에서 재검사 8건 모두 통과', 'Room booking demo · 8 of 8 checks passed on rerun'),
    question: say('기획서의 한 줄이 실제로 구현됐는지 어떻게 확인할까?', 'How can we tell if a feature meets the original brief?'),
    context: say('“이미 예약된 시간에는 같은 회의실을 예약할 수 없다”는 조건이 있습니다. 테스트가 실패했을 때 개발자가 바로 수정하려면 어떤 요구사항을 어겼는지, 어떤 입력에서 실패했는지 함께 알아야 합니다.', 'Consider a room that cannot be booked twice for the same time. When a test fails, the developer needs to know which requirement broke and which input triggered it.'),
    decisions: [
      {
        title: say('입력 형식을 먼저 통일했습니다', 'Start with a consistent input'),
        body: say('기획 문서마다 조건을 적는 방식이 달라 일부 요구사항을 놓쳤습니다. 완료 조건에 ID를 부여하고, 정상·실패·경계 조건과 테스트 계획을 정해진 형식으로 받아 Python으로 검증했습니다.', 'Inconsistent briefs caused missed requirements. I linked each criterion to an ID, requested normal, failure and boundary cases in a structured plan, then validated that plan in Python.'),
      },
      {
        title: say('조건 분류와 테스트 계획을 한 번에 요청했습니다', 'Combine classification and planning'),
        body: say('같은 정보를 모델에 두 번 보내는 일을 줄이기 위해 두 작업을 한 요청으로 묶었습니다. 문법 오류와 비어 있는 테스트는 Python에서 걸러내고, 모델 요청마다 토큰 사용량을 기록했습니다.', 'I combined two steps into one model request to avoid sending the same context twice. Python catches syntax errors and empty tests. Each model call records its token usage.'),
      },
      {
        title: say('실패한 검사를 원래 요구사항에 연결했습니다', 'Trace each failure back to its requirement'),
        body: say('Docker에서 pytest를 실행하고 JUnit XML 결과를 완료 조건 ID와 연결했습니다. 개발 에이전트가 수정한 뒤 같은 조건을 다시 검사해 두 실행 결과를 나란히 보여줍니다.', 'I linked pytest results from a Docker run to the original criterion IDs through JUnit XML. After the coding agent makes a fix, the same checks run again so both results can be compared.'),
      },
    ],
    flow: [step('기획·승인','Brief & approval'), step('화면·코드 구현','Design & code'), step('테스트 계획','Test plan',true), step('생성·실행','Generate & run',true), step('실패 진단','Diagnose',true), step('QA·배포 승인','QA & release')],
    finding: say('회의실 예약 시연에서 중복 예약 방지 조건이 첫 검사에 실패했습니다. 개발 에이전트가 시간 구간을 비교하는 로직을 수정한 뒤 두 번째 검사에서는 8개 조건이 모두 통과했습니다.', 'In the room-booking demo, the first run caught a problem with overlapping reservations. The coding agent corrected the interval comparison and all eight criteria passed on the second run.'),
    limit: say('8건은 한 시연에서 확인한 완료 조건 수입니다. 비용 개선 폭은 같은 기획서와 모델을 사용해 변경 전후의 호출 횟수와 토큰 사용량을 비교해야 알 수 있습니다.', 'These eight criteria belong to one demo. Measuring cost savings requires comparing calls and token counts for the same brief and model before and after the change.'),
    figures: [
      fig('orbit-a04', '회의실 중복 예약 검사에서 처음 실패한 항목과 재검사 결과', 'The original failure and the successful rerun for an overlapping booking'),
      fig('orbit-main', '회의실 예약 서비스 기획서와 승인 단계', 'Room-booking brief and approval stages'),
    ],
    links: [
      {label: say('기획서 변환 코드','Brief generator'), url: orbit + '/commit/c7e9df755fd7051098d38b90986b67ccb2bbb42c'},
      {label: say('통합된 테스트 에이전트','Integrated test agent'), url: orbit + '/tree/main/backend/agents/A04'},
    ],
  },
  {
    id: 'cuecraft', title: say('CueCraft Studio','CueCraft Studio'), field: 'AI AUDIO', period: '2026.12', solo: true,
    repo: cue, code: cue + '/commit/749f287d8ac5baf16a8ab0d02be484d4a00958d8',
    stack: ['FastAPI', 'Web Audio API', 'MCP', 'PyTorch', 'Modal', 'SQLite'],
    summary: say('한국어로 게임 사운드를 생성하고 음량과 음색을 다듬어 Unity로 내보내는 오디오 스튜디오입니다.', 'Generate game audio from Korean prompts, fine-tune its tone and loudness, then export to Unity.'),
    role: say('개인 프로젝트로 기획부터 모델 연동, 오디오 편집기, GPU 작업 환경까지 구현', 'Designed and built the studio, model integrations, audio editor and GPU infrastructure independently.'),
    highlight: say('브라우저에서 3밴드 EQ 전후 비교', 'Try the three-band EQ comparison'),
    question: say('타격음의 저음만 바꾸고 싶을 때마다 다시 생성해야 할까?', 'Should a bass adjustment require a new generation?'),
    context: say('마음에 드는 타격음을 얻은 뒤에도 소리의 두께와 잔향, 다른 효과음과의 음량 균형을 조절해야 합니다. 매번 다시 생성하면 원래 소리의 질감을 잃기 쉽고 GPU 비용도 듭니다.', 'Even a good impact sound may need adjustments to its weight, tail or level. Regenerating it risks losing the texture and spending more GPU time.'),
    decisions: [
      {
        title: say('원음을 보존하고 편집 결과를 비교합니다','Keep the original and compare edits'),
        body: say('브라우저에서는 Web Audio API로 음색을 바로 확인하고 편집 결과를 새 버전으로 저장합니다. 같은 소리의 여러 버전을 비교해 승인한 것만 내보냅니다.', 'Web Audio previews EQ changes immediately. Edits are saved as new versions so the user can compare candidates and export the approved one.'),
      },
      {
        title: say('생성 전에 모델과 예상 비용을 확인합니다','Preview model selection and cost'),
        body: say('효과음과 환경음은 Stable Audio Open Small, 배경음악과 루프는 ACE-Step 1.5로 분기합니다. 웹, CLI, 21개 MCP 도구에서 공통 서비스를 사용하며 GPU 작업을 웹 서버와 분리했습니다.', 'The app routes effects and ambience to Stable Audio Open Small and music and loops to ACE-Step 1.5. Web, CLI and 21 MCP tools share one core, with GPU jobs separated from the web server.'),
      },
      {
        title: say('게임에 넣기 전 품질과 참조를 확인합니다','Check quality and preserve game references'),
        body: say('클리핑, 체감 음량, 루프 이음새를 검사합니다. 기존 Unity 파일의 .meta를 보존해 오디오 참조가 유지되도록 하고, 사용한 모델과 라이선스의 출처를 기록합니다.', 'Checks cover clipping, loudness and loop seams. Export preserves Unity .meta files to keep existing references and records model and license provenance.'),
      },
    ],
    flow: [step('한국어 요청','Korean prompt',true),step('모델·견적','Route & quote',true),step('GPU 생성','Generate',true),step('편집·검사','Edit & check',true),step('사용자 승인','User approval'),step('Unity 내보내기','Unity export',true)],
    finding: say('강철 검격 타격음 시연에서 저역을 4.5 dB 높이고 중역을 1.5 dB 낮춘 버전을 비교했습니다. 승인한 결과는 True Peak −1.2 dBTP, 통합 음량 −14.2 LUFS로 표시됐고 Unity 프로젝트에 내보냈습니다.', 'In the steel sword impact example, I boosted the lows by 4.5 dB and cut the mids by 1.5 dB. The approved version measured −1.2 dBTP and −14.2 LUFS and was exported to Unity.'),
    limit: say('음량과 클리핑을 자동 점검한 뒤 장면의 분위기와 타격감은 사람이 듣고 선택합니다. 같은 프롬프트의 후보별 승인율과 생성 비용을 비교하면 품질과 비용을 함께 평가할 수 있습니다.', 'Level and clipping checks leave the creative choice to the listener. A useful next evaluation would compare approval rates and generation costs for the same prompt.'),
    figures: [
      fig('cuecraft-dsp', '타격음의 EQ 곡선과 품질 검사, Unity 내보내기 결과', 'Impact EQ, quality checks and the Unity export result'),
      fig('cuecraft-main', '한국어 프롬프트로 모델과 예상 비용 확인', 'Model selection and an estimate for a Korean prompt'),
    ],
    links: [
      {label: say('품질 검사 코드','Audio QA'),url: cue + '/blob/main/src/soundforge/core/qa.py'},
      {label: say('MCP 도구 21개','21 MCP tools'),url: cue + '/blob/main/src/soundforge/mcp_server/server.py'},
      {label: say('Unity 내보내기','Unity export'),url: cue + '/blob/main/src/soundforge/core/exporter.py'},
    ],
  },
  {
    id: 'malware', title: say('너의 악성코드가 보여','Malware Triage'), field: 'MACHINE LEARNING', period: '2026.09',
    repo: pe, code: pe + '/commit/03a77add2d472baa75928a9afb118eb1684a07e9',
    stack: ['XGBoost', 'Python', 'pefile', 'scikit-learn', 'Pandas'],
    summary: say('Windows 실행 파일의 구조를 분석해 딥러닝 모델이 정밀 검사할 파일을 선별합니다.', 'Screen Windows files using structural features and route suspicious cases to a deep learning model.'),
    role: say('1차 XGBoost 분류기와 341개 특징 추출, 데이터 처리 및 평가 코드 구현', 'Designed the XGBoost screening stage and implemented feature extraction, data processing and evaluation.'),
    highlight: say('1차 재현율 99.84% · 테스트 25,884건','99.84% stage-one recall · 25,884 test files'),
    question: say('악성 파일을 최대한 놓치지 않으면서 정밀 검사를 줄일 수 있을까?', 'How many files can skip deeper analysis without missing threats?'),
    context: say('모든 파일의 원시 바이트를 딥러닝 모델에 전달하는 대신, 파일의 구조로 먼저 분류하는 방식을 설계했습니다. 첫 단계에서 정상으로 잘못 분류한 악성 파일은 다음 모델이 볼 수 없기 때문에 재현율을 우선했습니다.', 'A structural screen can reduce the number of files sent to the byte-level model. I prioritized recall because any malicious file cleared in stage one never reaches the next model.'),
    decisions: [
      {
        title: say('파일을 실행하지 않고 341개 특징을 추출합니다','Extract 341 features without running files'),
        body: say('PE 헤더, 섹션 통계, 엔트로피, 외부 함수 사용 정보 등을 고정된 순서로 변환해 XGBoost에 입력했습니다. 데이터 출처나 해시처럼 정답을 짐작할 단서는 입력에서 제외했습니다.', 'I encoded PE headers, section statistics, entropy and imported functions in a fixed order. The input excludes identifiers such as dataset source and file hashes.'),
      },
      {
        title: say('같은 테스트 세트에서 두 가지 학습 구성을 비교합니다','Compare training sets on one test split'),
        body: say('PEMML 단독 모델과 BODMAS를 합친 모델을 같은 25,884건으로 평가했습니다. 통합 모델은 악성 파일을 더 많이 전달하지만 정상 파일의 추가 검사도 늘어납니다.', 'Both the PEMML baseline and the combined model were evaluated on the same 25,884 files. Combining the datasets sent slightly more malicious files and more benign files to stage two.'),
      },
      {
        title: say('선별과 유형 분류를 따로 평가합니다','Evaluate screening and classification separately'),
        body: say('1차는 정상·추가 검사 여부를 나누고 팀의 2차 MalConv2는 정상 1개와 악성 16개, 총 17개 범주를 예측합니다. 2차 모델의 별도 테스트 2,125건에서 Macro F1은 0.8744였습니다.', 'Stage one decides which files to forward. The team’s MalConv2 model covers 16 malware categories and one benign class. Its separate 2,125-file test produced a macro F1 of 0.8744.'),
      },
    ],
    flow: [step('PE 검증','Validate PE'),step('341개 특징','341 features',true),step('XGBoost 선별','XGBoost screen',true),step('추가 검사 대상','Flagged files',true),step('MalConv2 분류','MalConv2'),step('대응 안내','Guidance')],
    finding: say('1차 임계값 0.10에서 악성 파일 17,203건 중 17,176건을 2차로 전달했습니다. 정상 8,681건 중 8,503건은 1차에서 정상으로 분류했습니다. 파싱 오류는 정상 1건, 악성 2건으로 구분해 기록했습니다.', 'At the 0.10 threshold, stage one forwarded 17,176 of 17,203 malicious files and cleared 8,503 of 8,681 benign files. One benign and two malicious files failed parsing.'),
    limit: say('99.84%는 이 테스트 세트에서 악성 파일을 2차로 넘긴 비율입니다. 서비스 전체의 정확도나 새로운 악성코드에 대한 성능은 별도 검증이 필요합니다.', 'The 99.84% figure measures forwarding recall on this test set. End-to-end accuracy and performance on newer threats require separate evaluation.'),
    figures: [
      fig('midterm-stage1-confusion.png','정상·의심·악성 예측과 별도로 집계한 파싱 오류 3건','Stage-one predictions with three parsing errors shown separately'),
      fig('midterm-result','한 파일의 PE 검증, XGBoost 점수와 MalConv2 유형 예측','PE validation, XGBoost score and MalConv2 prediction on one file'),
      fig('midterm-stage1-roc-pr.png','점수를 계산한 25,881건의 ROC 곡선과 정밀도·재현율 곡선','ROC and precision–recall curves for 25,881 scored files'),
      fig('midterm-advice','파일 원본을 전달하지 않고 분석 결과로 생성한 대응 안내','Guidance generated from analysis results without sending the original file'),
    ],
    links: [
      {label: say('학습·비교 노트북','Training notebook'),url: pe + '/blob/main/stage1/stage1_xgboost_training.ipynb'},
      {label: say('2차 분류 목록','Stage-two classes'),url: pe + '/blob/main/backend/models/stage2/class_mapping.txt'},
    ],
  },
  {
    id: 'pingu-ball', title: say('Pingu Ball','Pingu Ball'), field: 'REINFORCEMENT LEARNING', period: '2026.10',
    repo: pingu, code: pingu + '/commit/8be55f9e6d0b42c8a077e29807df400932c2ebb8',
    stack: ['Pygame', 'Gymnasium', 'Stable-Baselines3', 'PPO'],
    summary: say('플랫폼 게임의 특수 블록을 구현하고, 강화학습 에이전트가 어떤 경로로 목표에 도달하는지 실험했습니다.', 'Built special blocks for a platformer and studied how reinforcement learning agents reach the goal.'),
    role: say('게임 에셋과 특수 블록 구현, PPO 실험 참여', 'Created game assets and special blocks and participated in PPO experiments.'),
    highlight: say('99번의 성공 중 98번은 핵심 구간 보상을 건너뜀','98 of 99 wins skipped a milestone reward'),
    question: say('100판 중 99판을 성공하면 의도한 경로를 배운 걸까?', 'Do 99 wins in 100 trials mean the agent learned the intended route?'),
    context: say('회전하고 움직이는 발판이 있는 게임에서 목표에 도착하는 것과 의도한 동작을 익히는 것은 다른 문제입니다. 팀 실험에서 도착 여부와 중간 보상을 같이 확인했습니다.', 'An agent can reach the goal without following the intended route. The team checked milestone rewards alongside success rates.'),
    decisions: [
      {title: say('게임과 학습에 같은 물리를 사용했습니다','Use the same physics for play and training'),body: say('특수 블록의 동작을 게임에 구현했습니다. 팀은 화면 렌더링을 물리 계산에서 분리해 같은 게임 로직으로 학습을 반복했습니다.', 'I implemented special block behavior. The team separated rendering from physics so training could reuse the same game logic.')},
      {title: say('맵마다 독립적으로 평가했습니다','Evaluate each map independently'),body: say('맵별 A2C와 PPO 모델을 100판씩 평가했습니다. PPO는 튜토리얼 1·3·5에서 각각 99판을 성공했지만 2·4에서는 모두 실패했습니다.', 'Each selected A2C and PPO model played 100 trials per map. PPO won 99 on each of maps 1, 3 and 5, but none on maps 2 and 4.')},
    ],
    flow: [step('특수 블록','Special blocks',true),step('물리 환경','Physics'),step('관측·보상','Observation & reward'),step('PPO 실험','PPO trials',true),step('경로 평가','Evaluation')],
    finding: say('튜토리얼 3의 성공 99판 중 98판에서 핵심 구간 보상을 받지 않았습니다. 후속 실험에서는 행동을 0.1초 유지했을 때 맵 2의 세 시드 평균 성공률이 54.3%로 올랐습니다.', 'In map 3, 98 of 99 wins skipped the milestone reward. In follow-up runs on map 2, holding actions for 0.1 seconds raised mean success across three seeds to 54.3%.'),
    limit: say('맵 2의 시드별 성공률은 17~86%로 차이가 컸고 맵 4는 해결되지 않았습니다. 맵별로 학습한 모델이므로 한 정책이 모든 맵을 해결했다고 해석할 수 없습니다.', 'Map 2 ranged from 17% to 86% across seeds, while map 4 remained unsolved. These were separate map-specific policies.'),
    figures: [
      fig('pingu-gameplay','튜토리얼 5에서 PPO 에이전트가 이동하는 모습','PPO agent playing tutorial 5'),
      fig('pingu-rl-comparison.png','튜토리얼별 A2C와 PPO의 100판 평가 결과','A2C and PPO results over 100 trials per map'),
      fig('pingu-rl-recovery.png','맵 2와 4의 후속 실험 결과','Follow-up experiments on maps 2 and 4'),
      fig('pingu-main','게임에 구현한 스테이지와 특수 블록','A playable stage and special blocks'),
    ],
    links: [{label:say('팀 실험 기록','Team experiments'),url:pingu + '/tree/main/experiments/tutorial_1_5'}, {label:say('게임 에셋 커밋','Asset commit'),url:pingu+'/commit/0735c5f7dc973ebb38014c3173f853b8a0b4b401'}],
  },
  {
    id:'potato-land', title:say('감자나라','Potato Land'), field:'REALTIME WEB', period:'2026.08',
    repo:potato, code:potato + '/commit/6cc0532c4822e7eacac76acda29b45b9dc732368',
    stack:['Socket.IO','React','Node.js','Figma'],
    summary:say('중고거래와 실시간 경매에서 판매자와 구매자를 연결하는 1:1 채팅을 만들었습니다.', 'Built one-to-one chat for buyers and sellers in a resale and auction service.'),
    role:say('Figma 화면 설계, 실시간 채팅 서버와 클라이언트 구현','Designed screens in Figma and implemented the chat server and client.'),
    highlight:say('메시지 재전송과 중복 표시 방지','Message retry and deduplication'),
    question:say('전송이 늦어져도 같은 메시지를 한 번만 보여줄 수 있을까?', 'How can a chat show a message only once when delivery is slow?'),
    context:say('채팅은 전송한 즉시 반응해야 합니다. 하지만 작성 직후 표시한 메시지와 서버가 돌려준 결과를 각각 추가하면 같은 메시지가 두 번 나타날 수 있습니다.', 'Chat needs immediate feedback. Showing a local message and appending its server echo can create two copies.'),
    decisions:[
      {title:say('전송 중인 메시지에 식별자를 붙였습니다','Give pending messages a client ID'),body:say('화면에 먼저 표시한 메시지와 서버 응답을 clientMessageId로 연결합니다. 실패하면 사용자가 해당 메시지를 다시 보낼 수 있게 했습니다.', 'I linked pending messages to server replies with clientMessageId and provided a retry action for failed sends.')},
      {title:say('참여자와 읽음 상태를 확인합니다','Check membership and read state'),body:say('채팅방 입장과 메시지 전송 시 참여자를 확인하고, 읽음 이벤트와 미확인 알림 수를 함께 관리했습니다.', 'The server checks room membership on entry and send. Read events update unread counts.')},
    ],
    flow:[step('Figma 설계','Figma',true),step('채팅 화면','Chat UI',true),step('소켓 이벤트','Socket events',true),step('저장·알림','Storage & alerts')],
    finding:say('상품 정보를 보면서 사진과 메시지를 보낼 수 있고, 채팅 목록에서 읽지 않은 대화를 확인할 수 있습니다. Figma 시안과 실제 구현 화면을 함께 담았습니다.', 'Users can send images and messages alongside product details and see unread conversations. Compare the design with the working screen below.'),
    limit:say('연결이 반복해서 끊기는 환경에서 중복 표시 횟수와 전송 지연을 함께 측정하면 재시도 동작을 더 정확히 평가할 수 있습니다.', 'Counting duplicates and measuring latency during repeated disconnects would help evaluate retry behavior.'),
    figures:[fig('potato-chat','채팅 목록, 미확인 표시와 상품별 대화 화면','Conversation list, unread state and a product chat'),fig('potato-figma-chat','Figma에서 설계한 채팅 화면','Figma chat design'),fig('potato-main','중고거래와 경매 진입 화면','Resale and auction home'),fig('potato-erd.webp','팀이 설계한 거래·채팅 데이터 구조','Team database design for transactions and chat')],
    links:[{label:say('채팅 화면 커밋','Chat UI commit'),url:potato+'/commit/94b126eaa8d26305b533c1952b60960d77a02bbf'}],
  },
  {
    id:'outstagram', title:say('Outstagram','Outstagram'), field:'FULL STACK', period:'2026.07',
    repo:out, code:out+'/commit/343f5c7e1d784026b5501cfc46eff0e5530d1b7d',
    stack:['React','Express','MongoDB','Figma'],
    summary:say('이미지 게시판에서 내 글, 북마크와 계정 정보를 관리하는 마이페이지를 만들었습니다.', 'Built a profile page for managing posts, bookmarks and account details.'),
    role:say('UI 디자인과 마이페이지의 서버·클라이언트 구현','Designed the UI and built both sides of the profile page.'),
    highlight:say('프로필 조회부터 계정 관리까지 구현','Profile retrieval and account management'),
    question:say('내 글과 저장한 글을 어떻게 한 화면에서 관리할까?', 'How should a profile organize authored and saved posts?'),
    context:say('작성한 게시물과 저장한 게시물을 구분하면서도 내 계정 정보에 바로 접근할 수 있는 화면이 필요했습니다.', 'Users needed to distinguish their own posts from saved posts and still reach account settings.'),
    decisions:[
      {title:say('프로필을 유지하고 게시물 목록만 전환합니다','Keep the profile in view'),body:say('로그인한 사용자의 정보를 가져와 프로필 영역에 두고, 내 게시물과 북마크를 탭으로 분리했습니다.', 'I fetched the signed-in profile and organized authored and bookmarked posts into separate tabs.')},
      {title:say('화면과 API를 함께 구현했습니다','Build the view and API together'),body:say('React 화면에서 프로필 조회와 수정, 계정 탈퇴 흐름을 Express 서버에 연결했습니다.', 'I connected the React profile view, update form and account deletion flow to the Express backend.')},
    ],
    flow:[step('UI 설계','UI design',true),step('마이페이지','Profile',true),step('계정 API','Account API',true),step('MongoDB','MongoDB')],
    finding:say('마이페이지에서 작성한 글과 저장한 글을 전환하고 프로필 정보를 수정할 수 있습니다. 화면과 서버를 함께 구현한 초기 프로토타입입니다.', 'The prototype supports switching between authored and saved posts and updating profile details.'),
    limit:say('다음 개선 과제는 데이터가 없는 상태와 조회에 실패한 상태를 구분해 사용자에게 다음 행동을 안내하는 것입니다.', 'A next step is to distinguish empty lists from failed requests and offer an appropriate recovery action.'),
    figures:[fig('outstagram-mypage','마이페이지 프로토타입의 프로필과 게시물 탭','Profile and post tabs in the prototype'),fig('outstagram-main','이미지 게시판의 기본 피드','The prototype feed')],
    links:[],
  },
]

export const projectById = (id: string | null) => projects.find(p => p.id === id)
export const projectOrder: ProjectId[] = projects.map(p => p.id)
