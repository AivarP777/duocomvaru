export type SiteType = 'epood' | 'koduleht'

export type CalcOption = {
  id: string; label: string; price: number; hours: number; defaultSelected?: boolean;
}
export type CalcCategory = {
  key: string; title: string; multiple?: boolean; options: CalcOption[];
}
export type CalcParent = {
  key: string; title: string; basePrice: number; categories: CalcCategory[];
}
export type CalcData = {
  settings?: { hourRate?: number; hoursPerDay?: number };
  parents: CalcParent[];
}
