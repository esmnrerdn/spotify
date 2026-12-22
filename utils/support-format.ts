// Destek makalelerindeki **kalın**, [metin](adres), [[simge]] ve [k:Tuş] işaretlerini HTML'e çevirir.
// İçerik bize ait yerel JSON'dur; yine de < > & önce kaçırılır.
const ICON: Record<string, string> = {
  search: '<path d="M10.5 3a7.5 7.5 0 1 0 4.6 13.4l4.2 4.2 1.4-1.4-4.2-4.2A7.5 7.5 0 0 0 10.5 3zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11z"/>',
  shuffle: '<path d="M18 4l3 3-3 3V8h-2.2l-2.6 3.2-1.3-1.6L14.8 6H18V4zM3 6h4.2l9.2 11H18v-2l3 3-3 3v-2h-2.6L6.2 8H3V6zm0 10h3.2l2.3-2.8 1.3 1.6L7.2 18H3v-2z"/>',
  play: '<path d="M7 4.5v15l13-7.5z"/>',
  plus: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 1.8a8.2 8.2 0 1 1 0 16.4 8.2 8.2 0 0 1 0-16.4zM11.1 7v4.1H7v1.8h4.1V17h1.8v-4.1H17v-1.8h-4.1V7z"/>',
  down: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 1.8a8.2 8.2 0 1 1 0 16.4 8.2 8.2 0 0 1 0-16.4zM11.1 6.5v7.3l-2.6-2.6-1.3 1.3 4.8 4.8 4.8-4.8-1.3-1.3-2.6 2.6V6.5z"/>',
  lib: '<path d="M4 3h2v18H4zM9 3h2v18H9zm5.2.4 1.9-.6 5.6 17.2-1.9.6z"/>',
  dots: '<path d="M4.5 13.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm7.5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm7.5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>',
  vdots: '<path d="M12 6a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm0 7.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm0 7.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>',
  repeat: '<path d="M6 5h11a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4h-3l1.5 1.5-1.4 1.4L10.2 17l3.9-3.9 1.4 1.4L14 16h3a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h1v2H6a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4z"/>',
  queue: '<path d="M3 5h18v2H3zm0 6h18v2H3zm0 6h12v2H3z"/>',
  connect: '<path d="M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm0 2v14h12V5zm6 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 1.6a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zM11 6h2v2h-2z"/>',
  npv: '<path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v14h14V5zm4 3 7 4-7 4z"/>',
  music: '<path d="M9 4.5 20 2.6v13a3 3 0 1 1-2-2.8V7.1l-7 1.2v9.2a3 3 0 1 1-2-2.8z"/>',
  friends: '<path d="M8 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zm8 1a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM2 19c0-3.3 2.7-6 6-6s6 2.7 6 6v1H2zm13.4-5.9A5 5 0 0 1 22 18v1h-6.1a7.9 7.9 0 0 0-.5-5.9z"/>',
  home: '<path d="M12 2.5 3 9v12h6v-6h6v6h6V9zm0 2.5 7 5.1V19h-2v-6H7v6H5v-8.9z"/>',
  sort: '<path d="M7 3 2.5 8h3.5v13h2V8h3.5zm10 18 4.5-5H18V3h-2v13h-3.5z"/>',
  list: '<path d="M3 5h2v2H3zm4 0h14v2H7zM3 11h2v2H3zm4 0h14v2H7zm-4 6h2v2H3zm4 0h14v2H7z"/>',
  grid: '<path d="M3 3h8v8H3zm2 2v4h4V5zm8-2h8v8h-8zm2 2v4h4V5zM3 13h8v8H3zm2 2v4h4v-4zm8-2h8v8h-8zm2 2v4h4v-4z"/>',
  clock: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 1.8a8.2 8.2 0 1 1 0 16.4 8.2 8.2 0 0 1 0-16.4zM11.1 6v6.5l4.5 2.7.9-1.5-3.6-2.2V6z"/>',
  caret: '<path d="M6 9h12l-6 7z"/>',
  share: '<path d="M12 2.5 7.3 7.2l1.4 1.4L11 6.3V15h2V6.3l2.3 2.3 1.4-1.4zM5 10h3v2H6v8h12v-8h-2v-2h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1z"/>',
  sharea: '<path d="M18 2a3 3 0 1 1-2.2 5l-6.9 3.9a3 3 0 0 1 0 2.2l6.9 3.9A3 3 0 1 1 15 19c0-.3 0-.5.1-.8l-6.9-3.9a3 3 0 1 1 0-4.6l6.9-3.9A3 3 0 0 1 18 2zm0 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM6 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm12 7a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>',
  mic: '<path d="M15.5 2a6.5 6.5 0 0 1 0 13c-.8 0-1.6-.2-2.3-.4l-7.4 7.3-2.7-2.7 7.3-7.4A6.5 6.5 0 0 1 15.5 2zm0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zm-5.3 8.4L6 16.6l1.4 1.4 4.2-4.2a6.6 6.6 0 0 1-1.4-1.4z"/>',
  x: '<path d="M5.4 4 12 10.6 18.6 4 20 5.4 13.4 12l6.6 6.6-1.4 1.4-6.6-6.6L5.4 20 4 18.6l6.6-6.6L4 5.4z"/>',
  minus: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 1.8a8.2 8.2 0 1 1 0 16.4 8.2 8.2 0 0 1 0-16.4zM7 11.1h10v1.8H7z"/>',
  eye: '<path d="M12 5c5 0 9 4.5 10 7-1 2.5-5 7-10 7S3 14.5 2 12c1-2.5 5-7 10-7zm0 2c-3.6 0-6.6 3-7.8 5 1.2 2 4.2 5 7.8 5s6.6-3 7.8-5c-1.2-2-4.2-5-7.8-5zm0 1.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z"/>',
  sync: '<path d="M12 4a8 8 0 0 1 7.4 5H17v2h6V5h-2v2.3A10 10 0 0 0 2.1 11h2A8 8 0 0 1 12 4zm7.9 9A8 8 0 0 1 4.6 15H7v-2H1v6h2v-2.3A10 10 0 0 0 21.9 13z"/>',
  recent: '<path d="M12 2a10 10 0 1 1-9.4 13.4l1.9-.7A8.2 8.2 0 1 0 5 7.5h3V9.3H2V3.3h1.8v2.9A10 10 0 0 1 12 2zm-.9 4h1.8v5.6l3.7 2.2-.9 1.5-4.6-2.7z"/>',
  smart: '<path d="M14 4l3 3-3 3V8h-1.5l-2 2.6-1.3-1.6L11.6 6H14zM2 6h4.2l9.2 11H17v-2l3 3-3 3v-2h-2.6L5.2 8H2zm0 10h3.2l2.3-2.8 1.3 1.6L6.2 18H2zm17.5-15 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  fwd: '<path d="M12 3a9 9 0 0 1 7 3.4V4h2v6h-6V8h2.8A7 7 0 1 0 19 12h2a9 9 0 1 1-9-9z"/>',
  back: '<path d="M12 3a9 9 0 1 1-9 9h2a7 7 0 1 0 1.2-4H9v2H3V4h2v2.4A9 9 0 0 1 12 3z"/>',
  block: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 1.8c1.9 0 3.7.7 5.1 1.8L5.6 17.1A8.2 8.2 0 0 1 12 3.8zm6.4 3.1A8.2 8.2 0 0 1 6.9 18.4z"/>',
  cam: '<path d="M8.5 4h7l1.5 2H21a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4zm.9 2L7.9 8H4v10h16V8h-4L14.6 6zM12 9a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/>',
  addp: '<path d="M10 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 8c3.9 0 7 2.2 7 5v1H3v-1c0-2.8 3.1-5 7-5zm0 2c-2.4 0-4.3 1-4.9 2h9.8c-.6-1-2.5-2-4.9-2zM19 2h2v3h3v2h-3v3h-2V7h-3V5h3z"/>',
  plusl: '<path d="M11 3h2v8h8v2h-8v8h-2v-8H3v-2h8z"/>',
  lock: '<path d="M12 2a5 5 0 0 1 5 5v3h2a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h2V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v3h6V7a3 3 0 0 0-3-3zM6 12v8h12v-8z"/>',
  browse: '<path d="M3 3h18v4H3zm2 2v0zM4 9h16v12H4zm2 2v8h12v-8zm3 2h6v2H9z"/>',
  chev: '<path d="M5.4 8 12 14.6 18.6 8 20 9.4l-8 8-8-8z"/>',
  gear: '<path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm0 1.8a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM10.4 2h3.2l.5 2.6c.6.2 1.1.5 1.6.9l2.5-.9 1.6 2.8-2 1.7a6 6 0 0 1 0 1.8l2 1.7-1.6 2.8-2.5-.9c-.5.4-1 .7-1.6.9l-.5 2.6h-3.2l-.5-2.6c-.6-.2-1.1-.5-1.6-.9l-2.5.9-1.6-2.8 2-1.7a6 6 0 0 1 0-1.8l-2-1.7 1.6-2.8 2.5.9c.5-.4 1-.7 1.6-.9z" transform="translate(0 1.6)"/>',
}
const ICON_GREEN: Record<string, string> = { playg: ICON.play, downg: '<path d="M11 5h2v9l3.3-3.3 1.4 1.4L12 17.8l-5.7-5.7 1.4-1.4L11 14z"/>', playw: ICON.play, listen: ICON.friends, lockg: ICON.lock, spark: '<path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>', check: '<path d="M10 15.6 6.4 12l-1.4 1.4 5 5 9-9-1.4-1.4z"/>' }
function icons(h: string): string {
  return h
    .replace(/\[\[(\w+)\]\]/g, (m: string, n: string) => {
      if (n === 'smart') return `<svg class="ic ic-gr" viewBox="0 0 24 24">${ICON.smart}</svg>`
      if (n === 'playw' || n === 'spark' || n === 'listen') return `<span class="ic ic-g ${n === 'playw' ? 'ic-w' : 'ic-sq'}"><svg viewBox="0 0 24 24">${ICON_GREEN[n]}</svg></span>`
      if (n === 'shuffleg') return `<svg class="ic ic-gr" viewBox="0 0 24 24">${ICON.shuffle}</svg>`
      if (n === 'on' || n === 'off') return `<span class="tg tg-${n}"><i></i></span>`
      if (ICON_GREEN[n]) return `<span class="ic ic-g"><svg viewBox="0 0 24 24">${ICON_GREEN[n]}</svg></span>`
      return ICON[n] ? `<svg class="ic" viewBox="0 0 24 24">${ICON[n]}</svg>` : m
    })
    .replace(/\[k:([^\]]+)\]/g, '<kbd>$1</kbd>')
}

export function formatSupportText(t: string): string {
  return icons(t
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m: string, txt: string, href: string) =>
      /^https?:/.test(href) ? `<a href="${href}" target="_blank" rel="noopener">${txt}</a>` : `<a href="${href}">${txt}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'))
}
