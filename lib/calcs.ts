export type CalcInput = {
  title: string
  tooltip?: string
  hours?: number        // lisatunnid
  price?: number        // lisa € otse hinnale
  defaultSelected?: boolean
  order?: number
}

export type CalcGroup = {
  title: string
  slug: string
  order?: number
  inputs: CalcInput[]
}

export type CalcCategory = {
  title: string
  slug: string
  groups: CalcGroup[]
}

export type CalcConfig = {
  baseRate: number          // € per hour
  hoursPerWeek: number      // nt 30
  priceRangePadding: number // nt 0.15 (±15%)
}

export type Selection = Record<string, Record<string, boolean>>
// { [groupSlug]: { [inputTitle]: true/false } }

export function compute(groups: CalcGroup[], sel: Selection, cfg: CalcConfig) {
  let hours = 0
  let priceDirect = 0

  for (const g of groups) {
    for (const inp of g.inputs || []) {
      const picked = sel[g.slug]?.[inp.title] ?? inp.defaultSelected ?? false
      if (picked) {
        hours += inp.hours ?? 0
        priceDirect += inp.price ?? 0
      }
    }
  }

  const basePrice = hours * cfg.baseRate + priceDirect
  const pad = cfg.priceRangePadding ?? 0.15
  const min = Math.round(basePrice * (1 - pad))
  const max = Math.round(basePrice * (1 + pad))
  const weeks = Math.max(1, Math.ceil((hours || 1) / (cfg.hoursPerWeek || 30)))

  return { hours: Math.round(hours), priceRange: [min, max] as [number, number], weeks }
}
