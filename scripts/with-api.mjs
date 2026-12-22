// Bir komutu, Express API çalışırken yürütür (ör. `nuxt generate` ana sayfayı önceden üretirken API'den plan çeker).
// Kullanım: node scripts/with-api.mjs nuxt generate
import { spawn } from 'node:child_process'

const PORT = Number(process.env.API_PORT ?? 3001)
const [cmd, ...args] = process.argv.slice(2)
if (!cmd) {
  console.error('Kullanım: node scripts/with-api.mjs <komut> [argümanlar]')
  process.exit(1)
}

async function apiUp() {
  try {
    const res = await fetch(`http://localhost:${PORT}/api/health`)
    return res.ok
  } catch {
    return false
  }
}

let api = null
if (!(await apiUp())) {
  // API'yi doğrudan node + tsx ile başlat (npx ara süreci olmadan; böylece iş bitince kesin kapanır)
  api = spawn(process.execPath, ['--import', 'tsx', 'server-api/index.ts'], { stdio: 'inherit' })
  const started = Date.now()
  while (!(await apiUp())) {
    if (Date.now() - started > 20_000) {
      console.error('API 20 saniye içinde başlamadı.')
      api.kill()
      process.exit(1)
    }
    await new Promise((r) => setTimeout(r, 300))
  }
}

const child = spawn('npx', [cmd, ...args], { stdio: 'inherit', shell: process.platform === 'win32' })
child.on('exit', (code) => {
  api?.kill()
  process.exit(code ?? 0)
})
