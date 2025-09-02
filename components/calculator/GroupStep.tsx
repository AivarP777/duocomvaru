'use client'
import { CalcGroup, Selection } from '@/lib/calcs'
import { Info } from 'lucide-react'

export default function GroupStep({
  group,
  selection,
  setSelection
}: {
  group: CalcGroup
  selection: Selection
  setSelection: (updater: (s: Selection) => Selection) => void
}) {
  const picked = selection[group.slug] || {}

  const toggle = (title: string) => {
    setSelection(s => {
      const g = s[group.slug] || {}
      return { ...s, [group.slug]: { ...g, [title]: !g[title] } }
    })
  }

  return (
    <section className="border rounded-2xl p-6 bg-white/5">
      <h3 className="text-lg font-semibold">{group.title}</h3>
      <div className="mt-4 space-y-3">
        {group.inputs?.sort((a,b)=>(a.order??0)-(b.order??0)).map((inp) => {
          const checked = picked[inp.title] ?? inp.defaultSelected ?? false
          return (
            <label key={inp.title} className="flex items-start gap-3 p-3 rounded-lg border hover:bg-white/5 cursor-pointer">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggle(inp.title)}
                className="mt-1"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{inp.title}</span>
                  {inp.tooltip && (
                    <span className="group relative inline-flex">
                      <Info size={16} aria-hidden />
                      <span className="absolute z-20 hidden group-hover:block w-72 text-sm bg-black text-white rounded p-3 -left-2 top-5 shadow-xl">
                        {inp.tooltip}
                      </span>
                    </span>
                  )}
                </div>
                <p className="text-xs opacity-70 mt-1">
                  {inp.hours ? `+${inp.hours}h` : ''}{inp.hours && inp.price ? ' · ' : ''}{inp.price ? `+€${inp.price}` : ''}
                </p>
              </div>
            </label>
          )
        })}
      </div>
    </section>
  )
}
