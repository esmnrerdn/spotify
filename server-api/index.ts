// Express katalog API'si — yerel JSON dosyalarından herkese açık katalog verisi sunar.
// Çalıştırma: npm run api  (varsayılan port 3001)
// Tüm uçlar { success, data } veya { success: false, error: { code, message } } döner.
import cors from 'cors'
import express, { type NextFunction, type Request, type Response } from 'express'
import type {
  Brand, Campaign, Category, HelpArticleDetail, HelpArticleSummary, HelpIndex, Product, SearchResult, SearchSuggestion, SupportArticle, SupportIndex, SupportIndexEntry, MusicCatalog,
} from '../types'
import { ART_KINDS, type ArtKind, renderArt } from './lib/art'
import { brandBySlug, campaignBySlug, categoryBySlug, db, productById } from './lib/data'
import { HttpError, badParam, notFound, qEnum, qInt, qList, qStr, send, sendError } from './lib/http'
import { filterProducts, listProducts, norm, parseListParams, sortProducts } from './lib/query'

const app = express()
const PORT = Number(process.env.API_PORT ?? 3001)

app.use(cors()) // Nuxt (localhost:3000) tarayıcıdan doğrudan istek atabilsin
app.use(express.json())
app.disable('x-powered-by')

// Küçük istek günlüğü (geliştirme sırasında hangi ucun çağrıldığını görmek için)
app.use((req, _res, next) => {
  if (req.path.startsWith('/api/')) console.log(`[api] ${req.method} ${req.originalUrl}`)
  next()
})

const summary = (a: { slug: string; title: string; category: string; summary: string }): HelpArticleSummary => ({
  slug: a.slug, title: a.title, category: a.category, summary: a.summary,
})

// 1) Sağlık kontrolü
app.get('/api/health', (req, res) => {
  send(req, res, { status: 'ok', products: db.products.length, time: new Date().toISOString() })
})

// 2) Ürün listesi — filtre (category, brand, campaign, q, ids, tag, minPrice, maxPrice, inStock), sıralama (sort), sayfalama (page, limit)
app.get('/api/products', (req, res) => {
  send(req, res, listProducts(db.products, parseListParams(req)))
})

// 3) Ürün detayı
app.get('/api/products/:id', (req, res) => {
  const product = productById.get(req.params.id)
  if (!product) throw notFound('Ürün')
  send(req, res, product)
})

// 4) Benzer ürünler (aynı kategori/marka)
app.get('/api/products/:id/similar', (req, res) => {
  const product = productById.get(req.params.id)
  if (!product) throw notFound('Ürün')
  const limit = qInt(req, 'limit', { def: 10, min: 1, max: 30 })
  const scored = db.products
    .filter((p) => p.id !== product.id && (p.categoryId === product.categoryId || p.brandId === product.brandId))
    .map((p) => ({ p, s: (p.categoryId === product.categoryId ? 2 : 0) + (p.brandId === product.brandId ? 1 : 0) + p.popularity / 1000 }))
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((x) => x.p)
  send(req, res, scored)
})

// 5) Kategoriler
app.get('/api/categories', (req, res) => {
  send(req, res, db.categories)
})

// 6) Kategori detayı
app.get('/api/categories/:slug', (req, res) => {
  const category = categoryBySlug.get(req.params.slug)
  if (!category) throw notFound('Kategori')
  send(req, res, category)
})

// 7) Markalar (sanatçı / yayınevi / resmî) — ?kind=artist
app.get('/api/brands', (req, res) => {
  const kind = qEnum(req, 'kind', ['all', 'artist', 'publisher', 'official'] as const, 'all')
  const list: Brand[] = kind === 'all' ? db.brands : db.brands.filter((b) => b.kind === kind)
  send(req, res, list)
})

// 8) Marka / mağaza detayı
app.get('/api/brands/:slug', (req, res) => {
  const brand = brandBySlug.get(req.params.slug)
  if (!brand) throw notFound('Marka')
  send(req, res, brand)
})

// 9) Kampanyalar (yalnızca süresi dolmamış olanlar)
app.get('/api/campaigns', (req, res) => {
  const now = new Date().toISOString()
  const active: Campaign[] = db.campaigns.filter((k) => k.endsAt > now)
  send(req, res, active)
})

// 10) Kampanya detayı
app.get('/api/campaigns/:slug', (req, res) => {
  const campaign = campaignBySlug.get(req.params.slug)
  if (!campaign) throw notFound('Kampanya')
  send(req, res, campaign)
})

// 11) Bannerlar — ?placement=store|home
app.get('/api/banners', (req, res) => {
  const placement = qEnum(req, 'placement', ['all', 'home', 'store', 'category'] as const, 'all')
  send(req, res, placement === 'all' ? db.banners : db.banners.filter((b) => b.placement === placement))
})

// 12) Arama — ürünler (filtre + sıralama + sayfalama) ile eşleşen sanatçı ve kategoriler
app.get('/api/search', (req, res) => {
  const q = qStr(req, 'q') ?? ''
  const params = parseListParams(req)
  const words = norm(q).split(/\s+/).filter(Boolean)
  const hit = (text: string) => words.length > 0 && words.every((w) => norm(text).includes(w))
  const result: SearchResult = {
    query: q,
    products: listProducts(db.products, params),
    brands: q ? db.brands.filter((b) => hit(`${b.name} ${b.genre}`)) : [],
    categories: q ? db.categories.filter((c) => hit(`${c.name} ${c.description}`)) : [],
  }
  send(req, res, result)
})

// 13) Arama önerileri (otomatik tamamlama)
app.get('/api/search/suggestions', (req, res) => {
  const q = qStr(req, 'q', 60)
  if (!q) throw badParam('q', 'boş olamaz')
  const n = norm(q)
  const out: SearchSuggestion[] = []
  for (const c of db.categories) if (norm(c.name).includes(n)) out.push({ type: 'category', id: c.id, label: c.name, sublabel: 'Kategori', link: `/magaza/kategori/${c.slug}`, image: '' })
  for (const b of db.brands) if (norm(b.name).includes(n)) out.push({ type: 'brand', id: b.id, label: b.name, sublabel: b.kind === 'artist' ? 'Sanatçı' : 'Mağaza', link: `/magaza/sanatci/${b.slug}`, image: b.image })
  const products = sortProducts(filterProducts(db.products, { categories: [], brands: [], ids: [], inStock: false, q }), 'cok-satan')
  for (const p of products.slice(0, 6)) out.push({ type: 'product', id: p.id, label: p.title, sublabel: `${p.categoryName} · ${p.brandName}`, link: `/magaza/urun/${p.id}`, image: p.images[0] ?? '' })
  send(req, res, out.slice(0, 9))
})

// 14) Öneriler — ?exclude=p001,p002&category=plak
app.get('/api/recommendations', (req, res) => {
  const exclude = new Set(qList(req, 'exclude'))
  const prefer = new Set(qList(req, 'category').map((s) => categoryBySlug.get(s)?.id))
  const limit = qInt(req, 'limit', { def: 10, min: 1, max: 30 })
  const list: Product[] = db.products
    .filter((p) => !exclude.has(p.id) && p.stock > 0 && p.categoryId !== 'c-premium')
    .map((p) => ({ p, s: p.rating * 100 + p.popularity * 0.4 + (prefer.has(p.categoryId) ? 400 : 0) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((x) => x.p)
  send(req, res, list)
})

// 15) Premium planları
app.get('/api/plans', (req, res) => {
  send(req, res, db.plans)
})

// 16) Plan detayı
app.get('/api/plans/:slug', (req, res) => {
  const plan = db.plans.find((p) => p.slug === req.params.slug)
  if (!plan) throw notFound('Plan')
  send(req, res, plan)
})

// 17) Yardım merkezi dizini — ?category=hesap
app.get('/api/help', (req, res) => {
  const category = qStr(req, 'category')
  if (category && !db.helpCategories.some((c) => c.id === category)) throw badParam('category', 'böyle bir yardım kategorisi yok')
  const articles = db.helpArticles.filter((a) => !category || a.category === category).map(summary)
  const body: HelpIndex = { categories: db.helpCategories, articles }
  send(req, res, body)
})

// 18) Yardım makalesi
app.get('/api/help/:slug', (req, res) => {
  const article = db.helpArticles.find((a) => a.slug === req.params.slug)
  if (!article) throw notFound('Makale')
  const category = db.helpCategories.find((c) => c.id === article.category)
  if (!category) throw notFound('Yardım kategorisi')
  const related = article.related
    .map((slug) => db.helpArticles.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .map(summary)
  const body: HelpArticleDetail = { article, category, related }
  send(req, res, body)
})

// 19) Destek merkezi dizini (kategoriler, hızlı yardım, makale listesi)
app.get('/api/support', (req, res) => {
  const body: SupportIndex = { categories: db.support.categories, quickHelp: db.support.quickHelp, index: db.support.index }
  send(req, res, body)
})

// 20) Destek makalesi (içeriği henüz yazılmamış başlıklarda blocks null döner)
app.get('/api/support/:slug', (req, res) => {
  const entry = db.support.index.find((e) => e.slug === req.params.slug) ?? db.support.extra.find((e) => e.slug === req.params.slug)
  if (!entry) throw notFound('Destek makalesi')
  const category = db.support.categories.find((c) => c.id === entry.category)
  if (!category) throw notFound('Destek kategorisi')
  const content = db.support.articles[entry.slug]
  const related = (content?.related ?? [])
    .map((title) => db.support.index.find((e) => e.title === title) ?? db.support.extra.find((e) => e.title === title))
    .filter((e): e is SupportIndexEntry => Boolean(e))
    .map((e) => ({ slug: e.slug, title: e.title }))
  const body: SupportArticle = { slug: entry.slug, title: content?.title ?? entry.title, category, group: entry.group, blocks: content?.blocks ?? null, related }
  send(req, res, body)
})

// 21) Web çalar kataloğu (örnek şarkılar, çalma listeleri, türler)
app.get('/api/music', (req, res) => {
  const body: MusicCatalog = db.music
  send(req, res, body)
})

// 22) Tek çalma listesi (şarkılarıyla)
app.get('/api/music/playlists/:id', (req, res) => {
  const playlist = db.music.playlists.find((p) => p.id === req.params.id)
  if (!playlist) throw notFound('Çalma listesi')
  const songs = playlist.songIds.map((id) => db.music.songs.find((s) => s.id === id)).filter((s): s is NonNullable<typeof s> => Boolean(s))
  send(req, res, { playlist, songs })
})

// Yer tutucu görseller (SVG) — JSON ucu değildir
app.get('/img/:kind/:file', (req, res) => {
  const kind = req.params.kind as ArtKind
  if (!ART_KINDS.includes(kind)) throw notFound('Görsel türü')
  const hexOk = (v: string | undefined) => (v && /^[0-9a-f]{6}$/i.test(v) ? `#${v}` : null)
  const svg = renderArt({
    kind,
    seed: req.params.file.replace(/\.svg$/, ''),
    color: hexOk(qStr(req, 'c')) ?? '#1ed760',
    color2: hexOk(qStr(req, 'c2')),
    label: (qStr(req, 'l', 60) ?? '').slice(0, 40),
    sub: (qStr(req, 's', 80) ?? '').slice(0, 60),
  })
  res.type('image/svg+xml').set('Cache-Control', 'public, max-age=86400').send(svg)
})

// Tanımsız uçlar → 404
app.use((req, res) => {
  sendError(res, new HttpError(404, 'NOT_FOUND', `Uç bulunamadı: ${req.method} ${req.path}`))
})

// Hata yakalayıcı (Express 5 async hataları da buraya düşer)
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof HttpError) return sendError(res, err)
  console.error('[api] beklenmeyen hata', err)
  sendError(res, new HttpError(500, 'SERVER_ERROR', 'Sunucuda beklenmeyen bir hata oluştu'))
})

app.listen(PORT, () => {
  console.log(`[api] Katalog API http://localhost:${PORT} adresinde çalışıyor (${db.products.length} ürün)`)
})
