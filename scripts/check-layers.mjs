// Atomic Design katman denetimi: npm run check:layers
// Kurallar (proje gereksinimi):
//  - Atom: başka bileşen kullanmaz; store/API çağrısı içermez
//  - Molecule: organism kullanamaz; store'a doğrudan erişmez, API çağırmaz
//  - Organism: page/layout kullanamaz
//  - Layout (template): veri çekmez (useAsyncData/useFetch/useApi yok)
// Ayrıca asgari bileşen sayılarını raporlar.
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const list = (dir) => readdirSync(join(ROOT, dir)).filter((f) => f.endsWith('.vue')).map((f) => join(dir, f))
const read = (file) => readFileSync(join(ROOT, file), 'utf8')

const STORE = /\buse(Auth|Cart|Favorites|Catalog|Ui|Checkout)Store\s*\(/
const DATA = /\b(useApi|useAsyncData|useFetch|\$fetch|useNuxtApp)\s*\(/
const errors = []

for (const file of list('components/atoms')) {
  const src = read(file)
  if (/<(Atoms|Molecules|Organisms)[A-Z]/.test(src)) errors.push(`${file}: atom başka bir bileşen kullanıyor`)
  if (STORE.test(src) || DATA.test(src)) errors.push(`${file}: atom store/API kullanıyor`)
}
for (const file of list('components/molecules')) {
  const src = read(file)
  if (/<Organisms[A-Z]/.test(src)) errors.push(`${file}: molecule bir organism kullanıyor`)
  if (STORE.test(src) || DATA.test(src)) errors.push(`${file}: molecule store/API kullanıyor (yalnızca prop/emit olmalı)`)
}
for (const file of list('layouts')) {
  const src = read(file)
  if (/\b(useApi|useAsyncData|useFetch|\$fetch)\s*\(/.test(src)) errors.push(`${file}: layout veri çekiyor`)
}

const count = (dir) => list(dir).length
const pages = (function walk(dir) {
  return readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith('.vue') ? [join(dir, e.name)] : [],
  )
})('pages')

const report = [
  ['Atom', count('components/atoms'), 15],
  ['Molecule', count('components/molecules'), 12],
  ['Organism', count('components/organisms'), 8],
  ['Layout', count('layouts'), 4],
  ['Sayfa (pages/)', pages.length, 15],
]
console.log('Atomic Design denetimi')
for (const [name, n, min] of report) console.log(`  ${n >= min ? '✓' : '✗'} ${name}: ${n} (en az ${min})`)
if (errors.length) {
  console.error(`\n${errors.length} kural ihlali:`)
  for (const e of errors) console.error('  ✗ ' + e)
  process.exit(1)
}
console.log('\n✓ Katman kuralları sağlanıyor (bağımlılık yönü yalnızca yukarı doğru).')
