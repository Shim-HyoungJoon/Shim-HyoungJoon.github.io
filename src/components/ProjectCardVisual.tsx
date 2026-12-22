import type { ProjectId } from '../content/types'
import { useLang } from '../lib/i18n'
import { asset } from '../lib/url'

/**
 * Clean 16:10 visual preview for each showcase card.
 * Real screenshots/charts where available; crisp minimal UI/flow mockups otherwise.
 */
export function ProjectCardVisual({ id }: { id: ProjectId }) {
  const { lang } = useLang()
  const ko = lang === 'ko'

  if (id === 'cuecraft') {
    const bars = [14, 24, 34, 22, 42, 54, 46, 30, 62, 50, 38, 66, 52, 44, 32, 48, 40, 26, 36, 28, 18, 24, 16, 12, 20, 14, 10, 16, 12, 8]
    return (
      <div className="flex h-full w-full flex-col justify-between bg-slate-50 p-4 sm:p-5">
        {/* Top mini studio bar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <img
              src={asset('images/cuecraft-icon.webp')}
              alt=""
              className="h-6 w-6 rounded-md border border-slate-200 object-cover"
              loading="eager"
            />
            <span className="text-[11.5px] font-semibold text-slate-800">CueCraft Studio</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Modal L4
          </span>
        </div>

        {/* Prompt + Waveform preview */}
        <div className="my-2 rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
          <div className="mb-2.5 flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px] text-slate-700">
            <span className="truncate">
              {ko ? '“묵직한 금속 문이 닫히는 잔향 있는 소리”' : '“Heavy steel vault door slam with short tail”'}
            </span>
            <span className="shrink-0 rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-accent-text">
              KO→EN
            </span>
          </div>
          <div className="flex h-12 items-center justify-between gap-[3px] px-1">
            {bars.map((h, i) => (
              <span
                key={i}
                style={{ height: `${Math.min(100, h * 1.35)}%` }}
                className={`w-1.5 rounded-full ${
                  i >= 5 && i <= 15 ? 'bg-accent' : 'bg-slate-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Bottom strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] font-medium text-slate-600">
          <span className="text-accent-text">21 MCP Tools · Web · CLI</span>
          <span>LUFS QA · Unity Export</span>
        </div>
      </div>
    )
  }

  if (id === 'orbit') {
    const steps = [
      { id: 'A01', label: ko ? '기획' : 'Plan', owned: false },
      { id: 'A02', label: ko ? '디자인' : 'Design', owned: false },
      { id: 'A03', label: ko ? '코드' : 'Code', owned: false },
      { id: 'A04', label: ko ? '테스트' : 'Test', owned: true },
      { id: 'A06', label: 'QA', owned: false },
      { id: 'A05', label: ko ? '배포' : 'Release', owned: false },
    ]
    return (
      <div className="flex h-full w-full flex-col justify-between bg-slate-50 p-4 sm:p-5">
        <div className="flex items-center justify-between font-mono text-[10.5px] text-slate-500">
          <span>LangGraph · 6 Agents</span>
          <span className="rounded-full bg-accent-soft px-2 py-0.5 font-semibold text-accent-text">
            {ko ? '담당: A04' : 'Owned: A04'}
          </span>
        </div>

        {/* Clean 2-row visual flow preview with generous spacing */}
        <div className="my-2 grid grid-cols-3 gap-2.5">
          {steps.map((s) => (
            <div
              key={s.id}
              className={`flex flex-col items-center justify-center rounded-xl border px-2 py-3 text-center transition-colors ${
                s.owned
                  ? 'border-accent-text bg-accent-text text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <span
                className={`font-mono text-[10px] font-semibold ${
                  s.owned ? 'text-blue-100' : 'text-slate-500'
                }`}
              >
                {s.id}
              </span>
              <span className="mt-0.5 text-[12px] font-bold leading-tight">
                {s.label}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] text-slate-600">
          <span>A01 → A02 → A03 → <strong className="text-accent-text">A04</strong> → A06 → A05</span>
          <span className="hidden text-slate-500 sm:inline">G1–G4 Gates</span>
        </div>
      </div>
    )
  }

  if (id === 'malware') {
    return (
      <div className="flex h-full w-full flex-col bg-slate-50 p-3.5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-mono text-[10.5px] font-medium text-slate-500">
            Stage 1 XGBoost · Test n=25,884
          </span>
          <span className="rounded-full border border-blue-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent-text">
            Recall 99.84% · ROC-AUC 0.9997
          </span>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden rounded-lg border border-slate-200/80 bg-white p-1.5">
          <img
            src={asset('images/midterm-stage1-roc-pr.png')}
            alt={ko ? 'Stage 1 XGBoost ROC 및 PR 곡선' : 'Stage-1 XGBoost ROC and PR curves'}
            className="h-full w-full object-contain"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    )
  }

  if (id === 'pingu-ball') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-slate-100">
        <img
          src={asset('images/pingu-stage-01.webp')}
          alt={ko ? 'Pingu Ball 스테이지 1 인게임 화면' : 'Pingu Ball Stage 1 screenshot'}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
          decoding="async"
        />
      </div>
    )
  }

  if (id === 'potato-land') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-slate-50">
        <img
          src={asset('images/potato-ui.webp')}
          alt={ko ? '감자나라 중고거래 Figma UI' : 'Potato Land secondhand trading UI'}
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
          decoding="async"
        />
      </div>
    )
  }

  // outstagram: clean minimal social feed / MyPage UI wireframe (NO Potato Land images)
  return (
    <div className="flex h-full w-full flex-col justify-center bg-slate-50 p-5">
      <div className="mx-auto w-full max-w-[290px] rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
        {/* Mini profile header (MyPage) */}
        <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
          <div className="h-9 w-9 shrink-0 rounded-full bg-slate-200" />
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-20 rounded bg-slate-800" />
              <span className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-accent-text">
                MyPage
              </span>
            </div>
            <div className="h-2 w-28 rounded bg-slate-200" />
          </div>
          <div className="h-5 w-12 rounded-md border border-slate-200 bg-slate-50" />
        </div>

        {/* 3x2 photo grid wireframe */}
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={`aspect-square rounded-md border ${
                i === 0 ? 'border-blue-200 bg-accent-soft' : 'border-slate-100 bg-slate-100'
              }`}
            />
          ))}
        </div>

        {/* Express 5-layer mini label */}
        <div className="mt-3 flex items-center justify-between font-mono text-[9.5px] text-slate-500">
          <span>React · Express · MongoDB</span>
          <span>5-Layer API</span>
        </div>
      </div>
    </div>
  )
}
