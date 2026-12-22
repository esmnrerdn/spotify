// Biçimlendirme yardımcıları (sunucu ve tarayıcıda aynı sonucu verir → hidrasyon uyumlu)

const priceFormatter = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 2 })
const numberFormatter = new Intl.NumberFormat('tr-TR')
const dateFormatter = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' })
const dateTimeFormatter = new Intl.DateTimeFormat('tr-TR', {
  day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul',
})

export function formatPrice(amount: number): string {
  return priceFormatter.format(amount)
}

// Spotify plan fiyatları kuruşsuz yazılır (₺115, ₺159); kuruş varsa gösterilir.
const planPriceFormatter = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 0, maximumFractionDigits: 2 })
export function formatPlanPrice(amount: number): string {
  return planPriceFormatter.format(amount)
}

export function formatNumber(n: number): string {
  return numberFormatter.format(n)
}

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso))
}

export function formatDateTime(iso: string): string {
  return dateTimeFormatter.format(new Date(iso))
}

export function roundMoney(n: number): number {
  return Math.round(n * 100) / 100
}

export function discountPercent(price: number, oldPrice: number | null): number {
  if (!oldPrice || oldPrice <= price) return 0
  return Math.round((1 - price / oldPrice) * 100)
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toLocaleUpperCase('tr'))
    .join('')
}

export function orderNumber(id: string): string {
  return `SP-${id.slice(0, 8).toUpperCase()}`
}
