import { useLang } from '../lib/i18n'

/**
 * Architectural blueprint SVG for CueCraft Studio's Web UI SPA
 * (verified from src/soundforge/web/static/index.html, #14).
 */
export function CueCraftSchematic() {
  const { lang } = useLang()
  const ko = lang === 'ko'

  return (
    <figure className="border border-rule-strong bg-paper p-3">
      <svg
        viewBox="0 0 720 410"
        role="img"
        aria-label={ko ? 'CueCraft Studio 웹 UI 구조 도면' : 'CueCraft Studio Web UI blueprint'}
        className="h-auto w-full select-none"
      >
        {/* Outer app frame */}
        <rect x="4" y="4" width="712" height="402" rx="6" fill="#F9F7F1" stroke="#15140F" strokeWidth="1.5" />

        {/* Top header */}
        <rect x="4" y="4" width="712" height="38" rx="6" fill="#15140F" />
        <rect x="4" y="34" width="712" height="8" fill="#15140F" />
        <circle cx="22" cy="23" r="6" fill="#E4572E" />
        <text x="36" y="27" fontSize="11" fontWeight="700" fontFamily="var(--font-sans)" fill="#F3F0E8">
          CueCraft Studio / Unity Project
        </text>
        {/* Worker status chip */}
        <rect x="330" y="13" width="112" height="20" rx="3" fill="#2A2820" stroke="#E4572E" strokeWidth="1" />
        <circle cx="342" cy="23" r="3" fill="#E4572E" />
        <text x="350" y="26.5" fontSize="9.2" fontFamily="var(--font-mono)" fill="#F3F0E8">
          MODAL L4 IDLE
        </text>
        {/* Header buttons */}
        {[
          { x: 454, w: 54, label: ko ? '+ 업로드' : '+ Upload' },
          { x: 514, w: 62, label: ko ? '승인 ZIP' : 'Approved' },
          { x: 582, w: 62, label: ko ? '취향 학습' : 'Prefs' },
          { x: 650, w: 54, label: ko ? '설정' : 'Settings' },
        ].map((b) => (
          <g key={b.x}>
            <rect x={b.x} y="13" width={b.w} height="20" rx="3" fill="#2A2820" stroke="#524F46" strokeWidth="0.8" />
            <text x={b.x + b.w / 2} y="26" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-sans)" fill="#F3F0E8">
              {b.label}
            </text>
          </g>
        ))}

        {/* Left Sidebar: Sound Set Tree */}
        <rect x="14" y="52" width="146" height="344" rx="4" fill="#F3F0E8" stroke="#B9B19F" strokeWidth="1" />
        <text x="24" y="70" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#524F46">
          SOUND SET TREE
        </text>
        <rect x="24" y="78" width="126" height="20" rx="3" fill="#FFFFFF" stroke="#D5CFC1" />
        <text x="32" y="91" fontSize="8.5" fontFamily="var(--font-sans)" fill="#8A8578">
          {ko ? '검색...' : 'Search...'}
        </text>

        {/* Version parent→child items */}
        <rect x="24" y="110" width="126" height="24" rx="3" fill="#F7E4DC" stroke="#E4572E" strokeWidth="1" />
        <text x="32" y="125" fontSize="9" fontWeight="600" fontFamily="var(--font-mono)" fill="#B23A12">
          sfx_hit_metal_v1
        </text>
        <line x1="34" y1="134" x2="34" y2="180" stroke="#B9B19F" strokeWidth="1" />
        <line x1="34" y1="150" x2="44" y2="150" stroke="#B9B19F" strokeWidth="1" />
        <line x1="34" y1="176" x2="44" y2="176" stroke="#B9B19F" strokeWidth="1" />
        <text x="48" y="153" fontSize="8.5" fontFamily="var(--font-mono)" fill="#15140F">
          v1.1 EQ crisp
        </text>
        <text x="48" y="179" fontSize="8.5" fontFamily="var(--font-mono)" fill="#15140F">
          v1.2 ⭐ Golden
        </text>
        <text x="26" y="210" fontSize="9" fontFamily="var(--font-mono)" fill="#524F46">
          bgm_forest_loop
        </text>
        <text x="26" y="232" fontSize="9" fontFamily="var(--font-mono)" fill="#524F46">
          amb_rain_soft
        </text>
        <rect x="24" y="362" width="126" height="24" rx="3" fill="#15140F" />
        <text x="87" y="377" textAnchor="middle" fontSize="9" fontWeight="600" fontFamily="var(--font-sans)" fill="#F3F0E8">
          {ko ? '+ 새 프로젝트' : '+ New project'}
        </text>

        {/* Panel 1: Composer + Dry-run Quote */}
        <rect x="172" y="52" width="534" height="84" rx="4" fill="#FFFFFF" stroke="#B9B19F" strokeWidth="1" />
        <text x="184" y="69" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#B23A12">
          01 · COMPOSER + DRY-RUN QUOTE
        </text>
        <rect x="444" y="58" width="120" height="16" rx="2" fill="#EAE5D9" />
        <text x="504" y="69" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="#15140F">
          AUTO | SFX | BGM
        </text>
        <rect x="184" y="76" width="266" height="24" rx="3" fill="#F3F0E8" stroke="#D5CFC1" />
        <text x="192" y="91" fontSize="9" fontFamily="var(--font-sans)" fill="#15140F">
          {ko ? '묵직한 금속 문이 닫히는 잔향 있는 소리' : 'Heavy metal door slam with short tail'}
        </text>
        <rect x="184" y="106" width="266" height="22" rx="3" fill="#F7E4DC" stroke="#E4572E" strokeDasharray="3 2" />
        <text x="192" y="120" fontSize="8.2" fontFamily="var(--font-mono)" fill="#B23A12">
          {ko ? '사전 견적: Stable Audio Open · ~$0.01 · MIT/Safe' : 'Quote: Stable Audio Open · ~$0.01 · safe'}
        </text>
        <rect x="462" y="76" width="140" height="52" rx="3" fill="#F3F0E8" stroke="#D5CFC1" />
        <text x="470" y="90" fontSize="7.8" fontFamily="var(--font-mono)" fill="#524F46">
          KO→EN (Gemini/Ollama)
        </text>
        <text x="470" y="104" fontSize="8" fontFamily="var(--font-mono)" fill="#15140F">
          “heavy steel vault
        </text>
        <text x="470" y="116" fontSize="8" fontFamily="var(--font-mono)" fill="#15140F">
          door, crisp foley”
        </text>
        <rect x="612" y="76" width="84" height="52" rx="3" fill="#B23A12" />
        <text x="654" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-sans)" fill="#FFFFFF">
          {ko ? '생성' : 'Generate'}
        </text>
        <text x="654" y="114" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="#FFF2ED">
          CONFIRM
        </text>

        {/* Panel 2: Waveform & Transport */}
        <rect x="172" y="146" width="534" height="86" rx="4" fill="#15140F" />
        <text x="184" y="162" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="#F3F0E8">
          02 · #waveCanvas · A/B COMPARE · {ko ? 'LUFS 보정' : 'LUFS NORM'}
        </text>
        {/* Stylized waveform */}
        <g transform="translate(184, 191)">
          {Array.from({ length: 68 }).map((_, i) => {
            const h = 4 + Math.abs(Math.sin(i * 0.43) * 18 + Math.cos(i * 0.9) * 8) * (i < 42 ? 1 : 0.45)
            const x = i * 7.4
            return (
              <rect
                key={i}
                x={x}
                y={-h / 2}
                width="3.6"
                height={h}
                rx="1"
                fill={i > 12 && i < 34 ? '#E4572E' : '#F3F0E8'}
                opacity={i > 12 && i < 34 ? 0.95 : 0.65}
              />
            )
          })}
          <line x1="0" y1="0" x2="504" y2="0" stroke="#524F46" strokeWidth="0.7" />
        </g>
        <text x="184" y="222" fontSize="8.2" fontFamily="var(--font-mono)" fill="#B9B19F">
          {ko ? '▶ 재생  |  루프  |  3초 이음새 확인  |  구간 리페인트  |  앞 무음 자르기' : '▶ Play  |  Loop  |  3s seam check  |  Inpaint  |  Trim silence'}
        </text>

        {/* Panel 3: Non-destructive DSP Deck */}
        <rect x="172" y="242" width="534" height="82" rx="4" fill="#FFFFFF" stroke="#B9B19F" strokeWidth="1" />
        <text x="184" y="259" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#B23A12">
          03 · NON-DESTRUCTIVE DSP DECK (100% MATCH PYTHON DSP)
        </text>
        <text x="498" y="259" fontSize="8.2" fontFamily="var(--font-mono)" fill="#524F46">
          {ko ? '[길이] [EQ·음색] [컴프] [고급]' : '[Trim] [EQ] [Comp] [Adv]'}
        </text>
        {/* EQ curve */}
        <rect x="184" y="268" width="248" height="46" rx="3" fill="#F3F0E8" stroke="#D5CFC1" />
        <path
          d="M 192 302 C 218 302, 232 282, 260 282 C 292 282, 314 295, 344 278 C 368 265, 394 282, 424 300"
          fill="none"
          stroke="#E4572E"
          strokeWidth="2"
        />
        <text x="192" y="309" fontSize="7.5" fontFamily="var(--font-mono)" fill="#524F46">
          #eqCanvas · 3-band EQ · HPF/LPF · Bypass
        </text>
        {/* Sliders */}
        {['GAIN', 'LOW', 'MID', 'HIGH'].map((lbl, i) => (
          <g key={lbl} transform={`translate(${448 + i * 38}, 270)`}>
            <line x1="12" y1="4" x2="12" y2="32" stroke="#D5CFC1" strokeWidth="2" />
            <circle cx="12" cy={10 + (i % 3) * 8} r="4" fill="#15140F" />
            <text x="12" y="42" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="#524F46">
              {lbl}
            </text>
          </g>
        ))}
        <rect x="608" y="274" width="88" height="34" rx="3" fill="#15140F" />
        <text x="652" y="294" textAnchor="middle" fontSize="8.5" fontWeight="600" fontFamily="var(--font-sans)" fill="#F3F0E8">
          {ko ? '새 버전 저장' : 'Save version'}
        </text>

        {/* Panel 4: QA, Feedback & Unity Export */}
        <rect x="172" y="334" width="534" height="62" rx="4" fill="#F3F0E8" stroke="#15140F" strokeWidth="1" />
        <text x="184" y="351" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="#15140F">
          04 · FEEDBACK, DSP QA &amp; UNITY EXPORT
        </text>
        {[
          { x: 184, w: 120, t1: 'QA READOUT', t2: 'Peak · dBTP · LUFS' },
          { x: 314, w: 128, t1: 'HITL FEEDBACK', t2: '⭐ Anchor · DPO JSONL' },
          { x: 452, w: 124, t1: 'COMPLIANCE', t2: 'Provenance MD/JSON' },
        ].map((box) => (
          <g key={box.x}>
            <rect x={box.x} y="358" width={box.w} height="29" rx="2" fill="#FFFFFF" stroke="#D5CFC1" />
            <text x={box.x + 8} y="370" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="#B23A12">
              {box.t1}
            </text>
            <text x={box.x + 8} y="381" fontSize="8" fontFamily="var(--font-sans)" fill="#524F46">
              {box.t2}
            </text>
          </g>
        ))}
        <rect x="586" y="358" width="110" height="29" rx="2" fill="#B23A12" />
        <text x="641" y="376" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-sans)" fill="#FFFFFF">
          {ko ? 'Unity .meta 내보내기' : 'Unity .meta Export'}
        </text>
      </svg>
      <figcaption className="mt-2 px-1 text-[12px] leading-[1.5] text-ink-muted">
        {ko
          ? 'CueCraft Studio 웹 UI 구조 도면 — 단일 FastAPI 코어 위에서 CLI · 21-도구 MCP 서버와 같은 기능을 공유합니다 (src/soundforge/web/static/index.html 기반).'
          : 'CueCraft Studio Web UI schematic — backed by the same FastAPI core shared with the CLI and 21-tool MCP server (derived from src/soundforge/web/static/index.html).'}
      </figcaption>
    </figure>
  )
}

/**
 * Internal T01–T04 schematic for Orbit's A04 Test Agent
 * (verified from backend/agents/a04_tester.py & A04/{schemas,planning,generation}.py, #14).
 */
export function OrbitA04Schematic() {
  const { lang } = useLang()
  const ko = lang === 'ko'

  const stages = [
    {
      id: 'T01',
      title: ko ? '계획 (Plan)' : 'Plan',
      file: 'planning.py · schemas.py',
      body: ko ? 'AC 파싱 → TestPlan' : 'AC → TestPlan schema',
    },
    {
      id: 'T02',
      title: ko ? '생성 (Generate)' : 'Generate',
      file: 'generation.py',
      body: ko ? '멀티 LLM + ast.parse' : 'Multi-LLM + ast.parse',
    },
    {
      id: 'T03',
      title: ko ? '안전 병합 (Merge)' : 'Safe Merge',
      file: 'Workspace MCP',
      body: ko ? 'ast.dump · SHA-256 캐시' : 'ast.dump · SHA-256 cache',
    },
    {
      id: 'T04',
      title: ko ? '실행 · 진단' : 'Run & Diagnose',
      file: 'a04_tester.py',
      body: ko ? 'Docker pytest → JUnit/AC' : 'Docker pytest → JUnit/AC',
    },
  ]

  return (
    <figure className="border border-rule-strong bg-paper p-3">
      <svg
        viewBox="0 0 720 198"
        role="img"
        aria-label={ko ? 'Orbit A04 테스트 에이전트 내부 구조' : 'Orbit A04 Test Agent internal flow'}
        className="h-auto w-full select-none"
      >
        <defs>
          <marker id="a04-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#E4572E" />
          </marker>
        </defs>

        <text x="16" y="24" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="#B23A12">
          A04 TEST AGENT — INTERNAL PIPELINE (OWNED BY HYOUNGJOON SHIM)
        </text>
        <line x1="16" y1="34" x2="704" y2="34" stroke="#D5CFC1" strokeWidth="1" />

        {stages.map((s, i) => {
          const x = 16 + i * 176
          return (
            <g key={s.id}>
              <rect x={x} y="48" width="154" height="82" rx="4" fill="#F9F7F1" stroke="#E4572E" strokeWidth="1.5" />
              <rect x={x} y="48" width="154" height="22" rx="4" fill="#B23A12" />
              <rect x={x} y="62" width="154" height="8" fill="#B23A12" />
              <text x={x + 10} y="63" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="#FFFFFF">
                {s.id} · {s.title}
              </text>
              <text x={x + 10} y="89" fontSize="9.2" fontFamily="var(--font-mono)" fill="#524F46">
                {s.file}
              </text>
              <text x={x + 10} y="110" fontSize="10" fontWeight="600" fontFamily="var(--font-sans)" fill="#15140F">
                {s.body}
              </text>
              {i < 3 && (
                <line x1={x + 154} y1="89" x2={x + 174} y2="89" stroke="#E4572E" strokeWidth="2" markerEnd="url(#a04-arrow)" />
              )}
            </g>
          )
        })}

        {/* Feedback loop back to A03 */}
        <path
          d="M 621 130 L 621 164 L 93 164 L 93 152"
          fill="none"
          stroke="#15140F"
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />
        <rect x="200" y="152" width="320" height="24" rx="3" fill="#EAE5D9" stroke="#B9B19F" />
        <text x="360" y="168" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="#15140F">
          {ko
            ? '실패 시 LLM 원인 진단 → A03 코드 에이전트 피드백'
            : 'On failure: LLM root-cause diagnostics → A03 Code Agent'}
        </text>
        <rect x="16" y="152" width="154" height="24" rx="3" fill="#F9F7F1" stroke="#15140F" />
        <text x="93" y="168" textAnchor="middle" fontSize="9.2" fontWeight="600" fontFamily="var(--font-mono)" fill="#15140F">
          → A03 / Playwright E2E
        </text>
      </svg>
      <figcaption className="mt-2 px-1 text-[12px] leading-[1.5] text-ink-muted">
        {ko
          ? 'Orbit의 A04 테스트 에이전트 내부 구조 (backend/agents/a04_tester.py · A04/{schemas,planning,generation}.py).'
          : 'Internal architecture of Orbit’s A04 Test Agent (backend/agents/a04_tester.py · A04/{schemas,planning,generation}.py).'}
      </figcaption>
    </figure>
  )
}
