import type { SupportCell, SupportListItem } from '~/types'

// Makale başlığından adres parçası üretir: "Fiyat güncellemeleri" → "fiyat-guncellemeleri"
export function supportSlug(title: string): string {
  const map: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', i: 'i', ö: 'o', ş: 's', ü: 'u' }
  return title
    .toLocaleLowerCase('tr')
    .replace(/[çğıiöşü]/g, (c) => map[c] ?? c)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export const supportHref = (title: string): string => `/destek/makale/${supportSlug(title)}`

export interface SupportListRow {
  text: string
  sub: string[]
  subKind: 'ol' | 'ul'
}

// Liste maddesi: düz metin ya da [metin, alt maddeler, 'ol'?]
export function supportListRow(item: SupportListItem): SupportListRow {
  if (typeof item === 'string') return { text: item, sub: [], subKind: 'ul' }
  return { text: item[0], sub: item[1], subKind: item[2] === 'ol' ? 'ol' : 'ul' }
}

export function supportCellList(cell: SupportCell): { kind: 'ol' | 'ul'; items: string[] } | null {
  if (typeof cell === 'string') return null
  return 'ol' in cell ? { kind: 'ol', items: cell.ol } : { kind: 'ul', items: cell.ul }
}
