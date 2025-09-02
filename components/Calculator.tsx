// /components/Calculator.tsx
'use client'
import { useEffect, useMemo, useState } from 'react'
import type { CalcDoc, Category } from '@/lib/calc-types'

export default function Calculator({ data }: { data: CalcDoc }) {
  // vali esmane kategooria data seest
  const categories = data?.categories ?? []
  const initialKey = (categories[0]?.key as 'epood'|'koduleht') ?? 'epood'

  const [currency, setCurrency] = useState<'EUR'|'USD'>('EUR')
  const [catKey, setCatKey] = useState<'epood'|'koduleht'>(initialKey)

  // kui data vahetub (või Sanityst tuleb teine järjekord), joonda valik
  useEffect(() => {
    if (!categories.find(c => c.key === catKey)) {
      const next = (categories[0]?.key as 'epood'|'koduleht') ?? 'epood'
      setCatKey(next)
    }
  }, [categories, catKey])

  // leia aktiivne kategooria; kui puudub, kasuta tühi placeholder
  const category = useMemo<Category>(() => {
    const found = categories.find(c => c.key === catKey)
    return found ?? { key: catKey, title: '—', steps: [] }
  }, [categories, catKey])

  // fieldKey -> optionId
  const [selection, setSelection] = useState<Record<string,string>>({})

  // arvuta tulemused ohutult (tühjad massiivid kui midagi puudu)
  const { hours, totalEur } = useMemo(() => {
    let h = 0, x = 0
    for (const step of (category.steps ?? [])) {
      for (const field of (step.fields ?? [])) {
        const picked = selection[field.key]
        const opt = (field.options ?? []).find(o => o.id === picked)
        if (opt) { h += opt.addHours ?? 0; x += opt.addPrice ?? 0 }
      }
    }
    const baseRate = data?.baseRateEur ?? 75
    return { hours: h, totalEur: h * baseRate + x }
  }, [category, selection, data?.baseRateEur])

  const eurUsd = data?.eurUsdRate ?? 1.1
  const total = currency==='EUR' ? Math.round(totalEur) : Math.round(totalEur * eurUsd)
  const hoursPerWeek = data?.hoursPerWeek ?? 30
  const weeks = Math.max(1, Math.ceil((hours || 1) / hoursPerWeek))

  const pick = (fieldKey:string, optionId:string) =>
    setSelection(prev => ({ ...prev, [fieldKey]: optionId }))

  const switchCat = (k:'epood'|'koduleht') => {
    setCatKey(k)
    setSelection({}) // nulli valikud uue kategooria jaoks
  }

  // kui kategooriaid pole, näita tühja seisu
  if (!categories.length) {
    return <div className="p-6 border rounded-2xl">No categories configured.</div>
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0a0a0c] text-white p-4 sm:p-6 md:p-8 relative overflow-hidden">
      {/* Category toggle */}
      <div className="mb-6 flex items-center justify-between">
        <div className="inline-flex p-1 rounded-full bg-white/10 border border-white/15">
          {categories.map(c => {
            const active = catKey===c.key
            return (
              <button key={c.key} onClick={()=>switchCat(c.key as 'epood'|'koduleht')}
                className={['px-4 py-1.5 rounded-full text-sm',
                  active?'bg-white text-black':'text-white/80'].join(' ')}>
                {c.title}
              </button>
            )
          })}
        </div>

        <div className="inline-flex p-1 rounded-full bg-white/10 border border-white/15 text-xs">
          {(['EUR','USD'] as const).map(c => {
            const active = currency===c
            return (
              <button key={c} onClick={()=>setCurrency(c)}
                className={['px-3 py-1 rounded-full',
                  active?'bg-white text-black':'text-white/70'].join(' ')}>
                {c}
              </button>
            )
          })}
        </div>
      </div>

      {/* Steps + Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-8">
          {/* progress */}
          <div className="flex items-center gap-2 text-xs">
            {(category.steps ?? []).map((s, i) => (
              <div key={s.id} className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full border border-white/20">
                  {i+1}. {s.title}
                </span>
                {i < (category.steps?.length ?? 0)-1 && <span className="opacity-50">→</span>}
              </div>
            ))}
          </div>

          {/* fields */}
          {(category.steps ?? []).map(step => (
            <section key={step.id} className="border border-white/10 rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">{step.title}</h3>
              <div className="space-y-6">
                {(step.fields ?? []).map(field => (
                  <div key={field.key}>
                    <div className="text-sm opacity-80 mb-2">{field.label}</div>
                    <div className="inline-flex gap-2 flex-wrap">
                      {(field.options ?? []).map(opt => {
                        const active = selection[field.key] === opt.id
                        return (
                          <button key={opt.id} onClick={()=>pick(field.key,opt.id)}
                            className={[
                              'px-4 py-2 rounded-xl border transition',
                              active
                                ? 'border-[#7c3aed] bg-[#1a1326] shadow-[0_0_0_2px_rgba(124,58,237,0.25)_inset]'
                                : 'border-white/15 hover:border-white/40'
                            ].join(' ')}>
                            {opt.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* summary */}
        <aside className="relative p-6 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#5b21b6]/40 via-[#7c3aed]/20 to-transparent" />
          <div className="absolute -right-16 -bottom-20 w-80 h-80 bg-[#7c3aed]/30 blur-3xl rounded-full" />
          <div className="relative">
            <div className="text-sm opacity-70">Total</div>
            <div className="text-4xl font-bold tracking-tight mt-1">
              {currency==='EUR'?'€':'$'}{total.toLocaleString()}
            </div>
            <div className="mt-6 text-sm opacity-70">Estimated time</div>
            <div className="text-2xl font-semibold">{weeks} Days</div>
            <p className="mt-6 text-xs opacity-70 leading-relaxed max-w-xs">
              Every project is unique. This estimate adjusts based on your selections.
            </p>
            <button
              className="mt-8 inline-flex items-center justify-center rounded-xl bg-white text-black px-5 py-2 hover:bg-white/90 transition"
              onClick={() => alert('Open contact modal / send lead')}
            >
              Let’s Talk
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
