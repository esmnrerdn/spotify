// 214 sn → "3:34"
export function formatClock(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = String(Math.floor(sec % 60)).padStart(2, '0')
  return `${m}:${s}`
}

export function gradient(colors: [string, string]): string {
  return `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`
}
