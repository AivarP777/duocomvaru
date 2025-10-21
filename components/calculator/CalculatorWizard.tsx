// /components/CalculatorWizard.tsx
'use client'

import { useMemo, useState } from 'react'
import type { CalcData, CalcParent, CalcCategory } from '@/lib/calc-types'

type Currency = 'EUR' | 'USD'

export default function CalculatorWizard({
  data,
  eurUsdRate = 1.1, // fallback, or pass via prop
}: {
  data: CalcData
  eurUsdRate?: number
}) {
  const [stepIndex, setStepIndex] = useState(0)
  const [currency, setCurrency] = useState<Currency>('EUR')
  // fieldKey -> optionId
  const [selection, setSelection] = useState<Record<string, string>>({})

  const parents = data.parents
  const currentParent: CalcParent = parents[stepIndex]
  const totalSteps = parents.length

  // Compute hours/extra/total in EUR based on your real shapes
  const { hours, extra, totalEur } = useMemo(() => {
    let h = 0
    let x = 0

    for (const p of parents) {
      for (const c of p.categories) {
        const picked = selection[c.key]
        const opt = c.options.find(o => o.id === picked)
        if (opt) {
          h += opt.hours ?? 0
          x += opt.price ?? 0
        }
      }
    }

    const hourRate = data.settings?.hourRate ?? 60
    return { hours: h, extra: x, totalEur: h * hourRate + x }
  }, [parents, selection, data.settings?.hourRate])

  const total =
    currency === 'EUR' ? Math.round(totalEur) : Math.round(totalEur * eurUsdRate)

  // If you prefer weeks, keep it; otherwise rename to "days" and compute from hoursPerDay
  const hoursPerDay = data.settings?.hoursPerDay ?? 6
  const hoursPerWeek = hoursPerDay * 5
  const weeks = Math.max(1, Math.ceil((hours || 1) / hoursPerWeek))

  const pick = (fieldKey: string, optionId: string) =>
    setSelection(prev => ({ ...prev, [fieldKey]: optionId }))

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0a0a0c] text-white p-4 sm:p-6 md:p-8 relative overflow-hidden">
      {/* progress */}
      <div className="flex items-center justify-between text-xs mb-4 md:mb-6">
        <div className="opacity-70">{stepIndex + 1} — {totalSteps}</div>
        <div className="w-1/2 h-[2px] bg-white/10">
          <div
            className="h-[2px] bg-white/70 transition-all"
            style={{ width: `${((stepIndex + 1) / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* left */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl md:text-2xl font-semibold">{currentParent.title}</h2>

          {currentParent.categories.map((cat: CalcCategory) => (
            <div key={cat.key} className="space-y-2">
              <div className="text-sm opacity-80">{cat.title}</div>
              <Segmented
                value={selection[cat.key]}
                onChange={(v) => pick(cat.key, v)}
                options={cat.options.map(o => ({ value: o.id, label: o.label }))}
              />
            </div>
          ))}

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setStepIndex(i => Math.max(i - 1, 0))}
              disabled={stepIndex === 0}
              className="px-4 py-2 rounded-lg border border-white/20 disabled:opacity-40"
            >
              ← Previous
            </button>
            <button
              onClick={() => setStepIndex(i => Math.min(i + 1, totalSteps - 1))}
              disabled={stepIndex === totalSteps - 1}
              className="px-4 py-2 rounded-lg bg-white text-black hover:bg-white/90 transition"
            >
              Next step →
            </button>
          </div>
        </div>

        {/* right summary */}
        <aside className="relative p-6 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#5b21b6]/40 via-[#7c3aed]/20 to-transparent" />
          <div className="absolute -right-16 -bottom-20 w-80 h-80 bg-[#7c3aed]/30 blur-3xl rounded-full" />
          <div className="relative">
            <div className="flex items-center gap-2 justify-end text-xs mb-4">
              <CurrencyToggle value={currency} onChange={setCurrency} />
            </div>
            <div className="text-sm opacity-70">Total</div>
            <div className="text-4xl font-bold tracking-tight mt-1">
              {currency === 'EUR' ? '€' : '$'}
              {total.toLocaleString()}
            </div>
            <div className="mt-6 text-sm opacity-70">Estimated time</div>
            <div className="text-2xl font-semibold">
              {weeks} {weeks === 1 ? 'Week' : 'Weeks'}
            </div>
            <p className="mt-6 text-xs opacity-70 leading-relaxed max-w-xs">
              We know the first thing on your mind is usually budget. Every project is unique, so we use a dynamic calculator to estimate based on your needs.
            </p>
            <button className="mt-8 inline-flex items-center justify-center rounded-xl bg:white bg-white text-black px-5 py-2 hover:bg-white/90 transition">
              Let’s Talk
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}

function Segmented({
  value,
  onChange,
  options,
}: {
  value?: string
  onChange: (v: string) => void
  options: { value: string; label: string }[]
}) {
  return (
    <div className="inline-flex gap-2">
      {options.map(opt => {
        const active = value === opt.value
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={[
              'px-4 py-2 rounded-xl border transition relative',
              active
                ? 'border-[#7c3aed] bg-[#1a1326] shadow-[0_0_0_2px_rgba(124,58,237,0.25)_inset]'
                : 'border-white/15 hover:border-white/40',
            ].join(' ')}
          >
            <span className={active ? 'text-white' : 'text-white/80'}>{opt.label}</span>
          </button>
        )
      })}
    </div>
  )
}

function CurrencyToggle({
  value,
  onChange,
}: {
  value: Currency
  onChange: (v: Currency) => void
}) {
  return (
    <div className="inline-flex p-1 rounded-full bg-white/10 border border-white/15">
      {(['EUR', 'USD'] as const).map(c => {
        const active = value === c
        return (
          <button
            key={c}
            onClick={() => onChange(c)}
            className={['px-3 py-1 rounded-full text-[11px]', active ? 'bg-white text-black' : 'text-white/70'].join(' ')}
          >
            {c === 'EUR' ? 'Euro' : 'USD'}
          </button>
        )
      })}
    </div>
  )
}
