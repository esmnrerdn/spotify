// Özgün yer tutucu görseller: her ürün/sanatçı için tohumlu (deterministik) SVG üretir.
// Hedef sitenin fotoğrafları kullanılmaz (proje gereksinimi: telif kuralı).

export const ART_KINDS = [
  'cover', 'vinyl', 'back', 'cd', 'cassette', 'shirt', 'hoodie',
  'acc-cap', 'acc-tote', 'acc-pins', 'acc-socks', 'poster',
  'book', 'book-player', 'ticket', 'stage', 'gift', 'premium', 'artist', 'banner',
] as const
export type ArtKind = (typeof ART_KINDS)[number]

export interface ArtInput {
  kind: ArtKind
  seed: string // ör. "p001-2" (son rakam görsel sırasıdır)
  color: string // "#e2364a"
  color2: string | null
  label: string
  sub: string
}

const FONT = 'Arial, Helvetica, sans-serif'

function hash(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function rng(seedNum: number): () => number {
  let a = seedNum
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// amt > 0 açar, amt < 0 koyulaştırır
function shade(hex: string, amt: number): string {
  const n = parseInt(hex.slice(1), 16)
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const out = amt >= 0 ? v + (255 - v) * amt : v * (1 + amt)
    return Math.round(Math.min(255, Math.max(0, out)))
  })
  return `#${ch.map((v) => v.toString(16).padStart(2, '0')).join('')}`
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function wrap(text: string, max: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(/\s+/)) {
    if ((line + ' ' + word).trim().length > max && line) {
      lines.push(line)
      line = word
    } else line = (line + ' ' + word).trim()
  }
  if (line) lines.push(line)
  return lines.slice(0, 4)
}

function textLines(lines: string[], x: number, y: number, size: number, fill: string, weight = 700, anchor = 'start'): string {
  return lines
    .map((l, i) => `<text x="${x}" y="${y + i * size * 1.12}" font-family="${FONT}" font-weight="${weight}" font-size="${size}" fill="${fill}" text-anchor="${anchor}">${esc(l)}</text>`)
    .join('')
}

// Projenin özgün logo işareti: yeşil daire + üç ekolayzer çubuğu
function mark(x: number, y: number, s: number): string {
  return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="24" cy="24" r="24" fill="#1ed760"/><rect x="13" y="20" width="5" height="16" rx="2.5"/><rect x="21.5" y="12" width="5" height="24" rx="2.5"/><rect x="30" y="17" width="5" height="19" rx="2.5"/></g>`
}

// Albüm kapağı benzeri soyut kompozisyon (600×600). id: gradient kimliği (çakışmasın diye)
function coverArt(r: () => number, c: string, label: string, id: string): string {
  const dark = shade(c, -0.6)
  const light = shade(c, 0.35)
  const style = Math.floor(r() * 4)
  let shapes = ''
  if (style === 0) {
    const cx = 150 + r() * 300
    const cy = 150 + r() * 260
    for (let i = 8; i > 0; i--) {
      shapes += `<circle cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" r="${i * 46}" fill="none" stroke="${i % 2 ? light : dark}" stroke-width="20" opacity="${(0.2 + i * 0.06).toFixed(2)}"/>`
    }
  } else if (style === 1) {
    const angle = 20 + r() * 30
    for (let i = -6; i < 12; i++) {
      shapes += `<rect x="${i * 70}" y="-300" width="30" height="1200" fill="${i % 2 ? light : '#000'}" opacity=".3" transform="rotate(${angle.toFixed(0)} 300 300)"/>`
    }
  } else if (style === 2) {
    shapes += `<circle cx="${(200 + r() * 200).toFixed(0)}" cy="220" r="${(100 + r() * 60).toFixed(0)}" fill="${light}" opacity=".9"/>`
    for (let i = 0; i < 5; i++) {
      const y = 340 + i * 50
      shapes += `<path d="M0 ${y} Q150 ${y - 45} 300 ${y} T600 ${y} V600 H0Z" fill="${dark}" opacity="${(0.3 + i * 0.13).toFixed(2)}"/>`
    }
  } else {
    for (let x = 30; x < 600; x += 54) for (let y = 30; y < 600; y += 54) shapes += `<circle cx="${x}" cy="${y}" r="5" fill="#fff" opacity=".16"/>`
    const rx = r() < 0.5 ? 130 : 26
    shapes += `<rect x="170" y="150" width="260" height="260" rx="${rx}" fill="${light}" opacity=".88" transform="rotate(${(r() * 50 - 25).toFixed(0)} 300 280)"/>`
  }
  const lines = wrap(label, 16)
  const title = label ? textLines(lines, 36, 560 - (lines.length - 1) * 44, 40, '#fff') : ''
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs><rect width="600" height="600" fill="url(#${id})"/>${shapes}${title}`
}

function frame(w: number, h: number, body: string, bg?: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ''}${body}</svg>`
}

const SHIRT = 'M190 120 L250 95 Q300 132 350 95 L410 120 L505 195 L458 258 L420 232 L420 525 L180 525 L180 232 L142 258 L95 195 Z'
const HOODIE = 'M205 150 Q300 70 395 150 L462 182 L520 345 L470 362 L440 270 L440 535 L160 535 L160 270 L130 362 L80 345 L138 182 Z'

export function renderArt(input: ArtInput): string {
  const { kind, seed, color: c, color2, label, sub } = input
  const r = rng(hash(seed + kind))
  const n = Number(seed.split('-').pop()) || 1
  const art = (id: string) => coverArt(rng(hash(seed.split('-')[0] ?? seed)), c, label, id)

  switch (kind) {
    case 'cover':
      return frame(600, 600, art('g'))

    case 'vinyl': {
      let grooves = ''
      for (let rr = 200; rr > 80; rr -= 12) grooves += `<circle cx="410" cy="300" r="${rr}" fill="none" stroke="#2a2a2a" stroke-width="2"/>`
      const sleeve = `<g transform="translate(40 120) scale(.6)">${art('gv')}</g>`
      return frame(600, 600, `<circle cx="410" cy="300" r="215" fill="#0d0d0d"/>${grooves}<circle cx="410" cy="300" r="70" fill="${c}"/><circle cx="410" cy="300" r="7" fill="${shade(c, 0.85)}"/>${sleeve}`, shade(c, 0.85))
    }

    case 'cd': {
      const sheen = `<defs><linearGradient id="cdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8e8e8"/><stop offset=".35" stop-color="#c9d6ff"/><stop offset=".55" stop-color="#ffd6f0"/><stop offset=".75" stop-color="#d4ffe8"/><stop offset="1" stop-color="#bdbdbd"/></linearGradient></defs>`
      return frame(600, 600, `${sheen}<circle cx="300" cy="300" r="250" fill="url(#cdg)"/><circle cx="300" cy="300" r="250" fill="none" stroke="#999" stroke-width="2"/><circle cx="300" cy="300" r="95" fill="${c}" opacity=".85"/><circle cx="300" cy="300" r="46" fill="#f4f4f4" stroke="#bbb"/><circle cx="300" cy="300" r="20" fill="#e9e9e9" stroke="#aaa"/>`, '#f1f1f1')
    }

    case 'back': {
      const bg = shade(c, -0.7)
      let rows = ''
      const count = 8 + Math.floor(r() * 4)
      for (let i = 0; i < count; i++) {
        const y = 150 + i * 34
        rows += `<text x="60" y="${y + 12}" font-family="${FONT}" font-size="16" fill="${shade(c, 0.5)}">${String(i + 1).padStart(2, '0')}</text><rect x="100" y="${y}" width="${(160 + r() * 220).toFixed(0)}" height="12" rx="6" fill="#fff" opacity=".75"/><rect x="${(480).toFixed(0)}" y="${y}" width="60" height="12" rx="6" fill="#fff" opacity=".35"/>`
      }
      let barcode = ''
      for (let x = 430; x < 550; x += 4) if (r() > 0.35) barcode += `<rect x="${x}" y="500" width="${r() > 0.5 ? 3 : 2}" height="56" fill="#fff"/>`
      return frame(600, 600, `${textLines([label], 60, 100, 30, '#fff')}${rows}${barcode}`, bg)
    }

    case 'cassette': {
      const body = `<rect x="60" y="150" width="480" height="300" rx="22" fill="#1c1c1c"/><rect x="90" y="178" width="420" height="150" rx="10" fill="${c}"/>${textLines([label], 110, 226, 30, '#000')}<rect x="110" y="250" width="380" height="4" fill="#000" opacity=".25"/><rect x="110" y="270" width="260" height="4" fill="#000" opacity=".2"/><rect x="185" y="352" width="230" height="70" rx="35" fill="#2c2c2c"/><circle cx="220" cy="387" r="26" fill="#eee"/><circle cx="380" cy="387" r="26" fill="#eee"/><circle cx="220" cy="387" r="9" fill="#1c1c1c"/><circle cx="380" cy="387" r="9" fill="#1c1c1c"/>`
      return frame(600, 600, body, shade(c, 0.82))
    }

    case 'shirt':
    case 'hoodie': {
      const path = kind === 'shirt' ? SHIRT : HOODIE
      const garment = n === 3 ? '#f7f7f7' : '#1b1b1b'
      const ink = n === 3 ? '#111' : '#fff'
      let print = ''
      if (n === 2) {
        print = textLines(wrap(sub || label, 12).map((l) => l.toLocaleUpperCase('tr')), 300, 250, 30, ink, 800, 'middle')
        for (let i = 0; i < 5; i++) print += `<rect x="235" y="${340 + i * 22}" width="130" height="8" rx="4" fill="${ink}" opacity=".55"/>`
      } else {
        print = `<circle cx="300" cy="${kind === 'shirt' ? 250 : 275}" r="62" fill="${c}"/><circle cx="300" cy="${kind === 'shirt' ? 250 : 275}" r="40" fill="none" stroke="${ink}" stroke-width="6" opacity=".7"/>${textLines([label.toLocaleUpperCase('tr').slice(0, 18)], 300, kind === 'shirt' ? 345 : 372, 22, ink, 800, 'middle')}`
      }
      const extra = kind === 'hoodie'
        ? `<ellipse cx="300" cy="150" rx="62" ry="38" fill="${shade(garment, n === 3 ? -0.12 : 0.12)}"/><path d="M215 430 H385 L405 500 H195 Z" fill="${shade(garment, n === 3 ? -0.08 : 0.08)}"/><line x1="280" y1="185" x2="275" y2="250" stroke="${ink}" stroke-width="4" opacity=".6"/><line x1="320" y1="185" x2="325" y2="250" stroke="${ink}" stroke-width="4" opacity=".6"/>`
        : ''
      return frame(600, 600, `<path d="${path}" fill="${garment}" stroke="${shade(garment, n === 3 ? -0.15 : 0.2)}" stroke-width="3"/>${extra}${print}`, '#ececec')
    }

    case 'acc-cap':
      return frame(600, 600, `<path d="M130 360 Q140 170 300 165 Q460 170 470 360 Z" fill="#1b1b1b"/><path d="M110 360 H490 Q520 365 520 380 Q440 420 300 410 Q170 405 110 380 Z" fill="#111"/><circle cx="300" cy="170" r="10" fill="#333"/><circle cx="300" cy="280" r="48" fill="${c}"/>${textLines([label.slice(0, 16)], 300, 365, 20, '#fff', 800, 'middle')}`, '#ececec')

    case 'acc-tote':
      return frame(600, 600, `<path d="M220 200 Q220 90 300 90 Q380 90 380 200" fill="none" stroke="#d9cfbf" stroke-width="16"/><rect x="140" y="190" width="320" height="350" rx="6" fill="#efe6d6"/><g transform="translate(220 270) scale(.27)">${art('gt')}</g>${textLines([label.slice(0, 18)], 300, 470, 22, '#222', 800, 'middle')}`, shade(c, 0.75))

    case 'acc-pins': {
      let pins = ''
      const spots: Array<[number, number, number]> = [[200, 220, 90], [400, 220, 80], [210, 410, 75], [400, 410, 95]]
      spots.forEach(([x, y, rad], i) => {
        const col = i % 2 ? shade(c, 0.3) : c
        pins += `<circle cx="${x}" cy="${y + 8}" r="${rad}" fill="#000" opacity=".15"/><circle cx="${x}" cy="${y}" r="${rad}" fill="${col}" stroke="#ddd" stroke-width="6"/><circle cx="${x}" cy="${y}" r="${rad * 0.45}" fill="#fff" opacity=".85"/>`
      })
      return frame(600, 600, pins, '#f3f3f3')
    }

    case 'acc-socks':
      return frame(600, 600, `<path d="M180 90 H280 V380 Q280 470 200 500 L130 520 Q90 525 92 485 Q95 450 140 440 L180 425 Z" fill="${c}"/><path d="M320 90 H420 V380 Q420 470 340 500 L270 520 Q230 525 232 485 Q235 450 280 440 L320 425 Z" fill="${shade(c, -0.35)}"/><rect x="180" y="90" width="100" height="34" fill="#fff" opacity=".85"/><rect x="320" y="90" width="100" height="34" fill="#fff" opacity=".85"/>`, '#efefef')

    case 'poster': {
      if (n === 1) {
        return frame(600, 600, `<rect x="140" y="50" width="320" height="460" fill="#fff" stroke="#222" stroke-width="10"/><g transform="translate(170 80) scale(.433)">${art('gp')}</g>${textLines([label.toLocaleUpperCase('tr').slice(0, 20)], 300, 400, 22, '#111', 800, 'middle')}<rect x="230" y="425" width="140" height="6" fill="#111" opacity=".4"/><rect x="0" y="540" width="600" height="60" fill="${shade(c, 0.5)}"/>`, shade(c, 0.78))
      }
      return frame(600, 600, `<g transform="translate(60 60) scale(.8)">${art('gp2')}</g>`, '#e8e8e8')
    }

    case 'book': {
      const lines = wrap(label, 13)
      return frame(600, 600, `<defs><linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(c, 0.15)}"/><stop offset="1" stop-color="${shade(c, -0.45)}"/></linearGradient></defs><rect width="600" height="600" fill="url(#bk)"/><circle cx="${(420 + r() * 120).toFixed(0)}" cy="${(120 + r() * 120).toFixed(0)}" r="160" fill="#fff" opacity=".08"/><rect x="40" y="40" width="150" height="40" rx="20" fill="#000" opacity=".35"/>${textLines(['SESLİ KİTAP'], 115, 67, 16, '#fff', 700, 'middle')}<path d="M470 92 a40 40 0 0 1 80 0 v30" fill="none" stroke="#fff" stroke-width="9"/><rect x="460" y="112" width="20" height="36" rx="8" fill="#fff"/><rect x="540" y="112" width="20" height="36" rx="8" fill="#fff"/>${textLines(lines, 40, 300, 56, '#fff', 800)}${textLines([sub], 40, 548, 26, '#fff', 400)}`)
    }

    case 'book-player':
      return frame(600, 600, `<rect x="180" y="40" width="240" height="520" rx="36" fill="#111" stroke="#333" stroke-width="6"/><g transform="translate(210 90) scale(.3)">${coverArt(rng(hash(seed)), c, '', 'bp')}</g><rect x="210" y="290" width="180" height="12" rx="6" fill="#fff"/><rect x="210" y="312" width="120" height="10" rx="5" fill="#fff" opacity=".5"/><rect x="210" y="360" width="180" height="5" rx="3" fill="#555"/><rect x="210" y="360" width="${(60 + r() * 100).toFixed(0)}" height="5" rx="3" fill="#fff"/><circle cx="300" cy="440" r="34" fill="#1ed760"/><path d="M290 424 L316 440 L290 456 Z" fill="#000"/>`, shade(c, -0.55))

    case 'ticket': {
      const bg = shade(c, -0.75)
      let bars = ''
      for (let y = 180; y < 420; y += 6) if (r() > 0.3) bars += `<rect x="470" y="${y}" width="56" height="${r() > 0.5 ? 4 : 2}" fill="#111"/>`
      const body = `<path d="M60 150 H540 V270 a30 30 0 0 0 0 60 V450 H60 V330 a30 30 0 0 0 0 -60 Z" fill="${c}"/><line x1="440" y1="160" x2="440" y2="440" stroke="#000" stroke-width="3" stroke-dasharray="8 8" opacity=".4"/>${textLines(['KONSER'], 100, 210, 18, '#000', 700)}${textLines(wrap(label, 14), 100, 270, 40, '#000', 800)}${textLines([sub], 100, 410, 20, '#000', 600)}<rect x="462" y="172" width="72" height="256" rx="6" fill="#fff" opacity=".9"/>${bars}`
      return frame(600, 600, body, bg)
    }

    case 'stage': {
      let beams = ''
      for (let i = 0; i < 6; i++) {
        const x = 60 + i * 96
        beams += `<polygon points="${x},0 ${x + 30},0 ${x + 150 - r() * 200},430 ${x - 120 + r() * 160},430" fill="${i % 2 ? c : shade(c, 0.5)}" opacity=".22"/>`
      }
      let crowd = ''
      for (let x = -10; x < 620; x += 34) crowd += `<circle cx="${x}" cy="${510 + r() * 20}" r="${20 + r() * 8}" fill="#000"/><rect x="${x - 22}" y="${528 + r() * 10}" width="44" height="90" rx="20" fill="#000"/>`
      return frame(600, 600, `<rect width="600" height="600" fill="${shade(c, -0.8)}"/>${beams}<rect x="0" y="400" width="600" height="40" fill="${shade(c, -0.5)}"/>${crowd}`)
    }

    case 'gift': {
      const back = n === 2
      let waves = ''
      for (let i = 0; i < 6; i++) waves += `<path d="M60 ${300 + i * 26} Q180 ${260 + i * 26} 300 ${300 + i * 26} T540 ${300 + i * 26}" fill="none" stroke="#000" stroke-width="4" opacity=".12"/>`
      const front = `${mark(90, 180, 1.2)}${textLines(['Hediye Kartı'], 90, 300, 30, '#000', 700)}${textLines([label], 90, 400, 72, '#000', 800)}`
      const rear = `<rect x="60" y="200" width="480" height="50" fill="#111"/>${textLines(['XXXX-XXXX-XXXX-XXXX'], 90, 320, 26, '#000', 700)}${textLines(['Kod sipariş sonrası e-posta ile gönderilir'], 90, 360, 18, '#000', 400)}`
      return frame(600, 600, `<rect x="60" y="150" width="480" height="300" rx="24" fill="${n === 3 ? shade(c, 0.4) : c}"/>${waves}${back ? rear : front}`, '#191919')
    }

    case 'premium': {
      const lines = wrap(label, 10)
      return frame(600, 600, `<circle cx="520" cy="80" r="190" fill="#fff" opacity=".25"/><circle cx="80" cy="560" r="150" fill="#000" opacity=".06"/>${mark(48, 48, 1.5)}${textLines(lines, 48, 330, 68, '#000', 800)}${textLines(['1 aylık abonelik'], 48, 540, 26, '#000', 400)}`, c)
    }

    case 'artist': {
      const dark = shade(c, -0.55)
      return frame(600, 600, `<defs><radialGradient id="ar" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="${shade(c, 0.35)}"/><stop offset=".6" stop-color="${c}"/><stop offset="1" stop-color="${dark}"/></radialGradient></defs><rect width="600" height="600" fill="url(#ar)"/><circle cx="300" cy="250" r="${(92 + r() * 14).toFixed(0)}" fill="${shade(c, -0.4)}"/><path d="M110 600 Q120 400 300 390 Q480 400 490 600 Z" fill="${shade(c, -0.45)}"/><circle cx="300" cy="300" r="270" fill="none" stroke="#fff" stroke-width="2" opacity=".15"/>`)
    }

    case 'banner': {
      const c2 = color2 ?? '#121212'
      let circles = ''
      for (let i = 0; i < 5; i++) circles += `<circle cx="${(760 + r() * 420).toFixed(0)}" cy="${(r() * 480).toFixed(0)}" r="${(60 + r() * 170).toFixed(0)}" fill="${i % 2 ? shade(c, 0.3) : c}" opacity="${(0.25 + r() * 0.4).toFixed(2)}"/>`
      let lines = ''
      for (let i = 0; i < 7; i++) lines += `<path d="M0 ${380 + i * 16} Q300 ${300 + i * 16} 600 ${380 + i * 16} T1200 ${360 + i * 16}" fill="none" stroke="#fff" stroke-width="2" opacity=".12"/>`
      return frame(1200, 480, `<defs><linearGradient id="bn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${shade(c, -0.2)}"/></linearGradient></defs><rect width="1200" height="480" fill="url(#bn)"/>${circles}${lines}`)
    }
  }
}
