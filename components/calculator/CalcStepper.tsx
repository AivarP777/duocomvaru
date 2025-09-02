'use client'
import { useMemo, useState } from 'react'
import { CalcCategory, CalcConfig, compute, Selection } from '@/lib/calcs'
import GroupStep from './GroupStep'
import SummaryCard from './SummaryCard'

export default function CalcStepper({
  category,
  config
}: {
  category: CalcCategory
  config: CalcConfig
}) {
  const [step, setStep] = useState(0)
  const [selection, setSelection] = useState<Selection>(() => {
    // init defaultSelected
    const init: Selection = {}
    category.groups.forEach(g => {
      init[g.slug] = {}
      g.inputs?.forEach(inp => {
        if (inp.defaultSelected) init[g.slug][inp.title] = true
      })
    })
    return init
  })

  const groupsSorted = useMemo(
    () => (category.groups || []).sort((a,b)=>(a.order??0)-(b.order??0)),
    [category.groups]
  )

  const result = useMemo(
    () => compute(groupsSorted, selection, config),
    [groupsSorted, selection, config]
  )

  const next = () => setStep(s => Math.min(s + 1, groupsSorted.length - 1))
  const prev = () => setStep(s => Math.max(s - 1, 0))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
      <div className="lg:col-span-2 space-y-6">
        <div className="flex items-center gap-2 text-sm">
          {groupsSorted.map((g, i) => (
            <div key={g.slug} className="flex items-center gap-2">
              <button
                className={`px-3 py-1 rounded-full border ${i===step?'bg-black text-white':''}`}
                onClick={() => setStep(i)}
              >
                {i+1}. {g.title}
              </button>
              {i < groupsSorted.length - 1 && <span className="opacity-50">→</span>}
            </div>
          ))}
        </div>

        <GroupStep
          group={groupsSorted[step]}
          selection={selection}
          setSelection={setSelection}
        />

        <div className="flex justify-between">
          <button onClick={prev} disabled={step===0} className="rounded-lg border px-4 py-2 disabled:opacity-40">Back</button>
          <button onClick={next} disabled={step===groupsSorted.length-1} className="rounded-lg border px-4 py-2 disabled:opacity-40">Next</button>
        </div>
      </div>

      <SummaryCard
        priceMin={result.priceRange[0]}
        priceMax={result.priceRange[1]}
        hours={result.hours}
        weeks={result.weeks}
        onSubmit={() => {
          // TODO: avada modal kontaktivormiga / saata valikud serverisse
          alert('Nice! Add your lead form here.')
        }}
      />
    </div>
  )
}
