import { sanityClient } from './sanity'
import { calcFlatQuery } from './queries'
import type { CalcData, CalcParent, CalcCategory, CalcOption } from './calc-types'

type Flat = {
  settings?: { hourRate?: number; hoursPerDay?: number }
  parents: Array<{ _id: string; title: string; key: string; basePrice: number }>
  categories: Array<{
    _id: string; title: string; key: string; multiple?: boolean;
    parentId?: string | null; parentKey?: string | null
  }>
  inputs: Array<{
    _id: string; label: string; id: string; price: number; hours: number; defaultSelected?: boolean;
    categoryId?: string | null; categoryKey?: string | null
  }>
}

// strip "drafts." so we can match draft<->published ids
const normId = (id?: string | null) => (id ? id.replace(/^drafts\./, '') : '')

export async function getCalcData(): Promise<CalcData> {
  const raw = await sanityClient.fetch<Flat>(calcFlatQuery)

  // --- Parents
  const parentsByKey = new Map<string, CalcParent>()
  const parentsById  = new Map<string, CalcParent>()
  for (const p of raw.parents ?? []) {
    const parent: CalcParent = {
      key: p.key,
      title: p.title,
      basePrice: p.basePrice ?? 0,
      categories: [],
    }
    parentsByKey.set(p.key, parent)
    parentsById.set(normId(p._id), parent)
    parentsById.set(`drafts.${normId(p._id)}`, parent) // just in case
  }

  // --- Categories
  const catsByKey = new Map<string, CalcCategory>()
  const catsById  = new Map<string, CalcCategory>()
  for (const c of raw.categories ?? []) {
    const cat: CalcCategory = {
      key: c.key,
      title: c.title,
      multiple: !!c.multiple,
      options: [],
    }
    catsByKey.set(c.key, cat)
    catsById.set(normId(c._id), cat)
    catsById.set(`drafts.${normId(c._id)}`, cat)

    // attach to parent by key first, else by id (handles drafts)
    const parent =
      parentsByKey.get(c.parentKey || '') ||
      parentsById.get(normId(c.parentId))
    if (parent) parent.categories.push(cat)
  }

  // --- Inputs
  for (const i of raw.inputs ?? []) {
    const opt: CalcOption = {
      id: i.id,
      label: i.label,
      price: i.price ?? 0,
      hours: i.hours ?? 0,
      defaultSelected: !!i.defaultSelected,
    }
    const cat =
      catsByKey.get(i.categoryKey || '') ||
      catsById.get(normId(i.categoryId))
    if (cat) cat.options.push(opt)
  }

  // --- Final structured data
  const data: CalcData = {
    settings: {
      hourRate: raw.settings?.hourRate ?? 60,
      hoursPerDay: raw.settings?.hoursPerDay ?? 6,
    },
    parents: Array.from(parentsByKey.values()).map(p => ({
      ...p,
      categories: (p.categories ?? []).map(c => ({
        ...c,
        options: (c.options ?? []).filter(Boolean),
      })),
    })),
  }

  return data
}
