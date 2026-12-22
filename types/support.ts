// Destek merkezi (ilk projedeki yardım makaleleri) — Express /api/support uçlarının tipleri.
export type SupportListItem = string | [string, string[]] | [string, string[], 'ol' | 'ul']

export interface SupportFaqBlock {
  p?: string
  h?: string
  mock?: boolean
  button?: string
  to?: string
  ol?: SupportListItem[]
  ul?: string[]
  circle?: boolean
  square?: boolean
}

export interface SupportFaq {
  q: string
  a: string | SupportFaqBlock[]
}

export type SupportCell = string | { ol: string[] } | { ul: string[] }

export interface SupportTableRow {
  l: string
  t?: string
  r: SupportCell[]
}

export interface SupportBlock {
  p?: string
  h2?: string
  h3?: string
  h4?: string
  ul?: SupportListItem[]
  ol?: SupportListItem[]
  spaced?: boolean
  button?: string
  to?: string
  faqs?: SupportFaq[]
  table?: { head: [string, string]; rows: SupportTableRow[] }
  compact?: boolean
  table3?: { head: string[]; rows: string[][] }
  wide?: boolean
  grid?: { head: string[]; rows: (string | string[])[][] }
  callout?: string[]
}

export interface SupportGroup {
  title: string
  items: string[]
}

export interface SupportCategory {
  id: string
  title: string
  icon: string
  groups?: SupportGroup[]
  links?: string[]
}

export interface SupportIndexEntry {
  slug: string
  title: string
  category: string
  group: string
}

export interface SupportIndex {
  categories: SupportCategory[]
  quickHelp: string[]
  index: SupportIndexEntry[]
}

export interface SupportArticle {
  slug: string
  title: string
  category: SupportCategory
  group: string
  blocks: SupportBlock[] | null
  related: { slug: string; title: string }[]
}
