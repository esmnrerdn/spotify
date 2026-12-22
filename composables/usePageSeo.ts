// Herkese açık sayfalarda başlık, açıklama ve Open Graph etiketleri.
export function usePageSeo(opts: {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  image?: MaybeRefOrGetter<string | undefined>
  type?: 'website' | 'article' | 'product'
}) {
  const site = useRuntimeConfig().public.siteUrl
  const route = useRoute()
  useSeoMeta({
    title: opts.title,
    description: opts.description,
    ogTitle: () => `${toValue(opts.title)} - Spotify`,
    ogDescription: opts.description,
    ogImage: () => toValue(opts.image) || `${site}/og-image.jpg`,
    ogType: opts.type === 'product' ? 'website' : (opts.type ?? 'website'),
    ogUrl: () => `${site}${route.path}`,
    ogLocale: 'tr_TR',
    ogSiteName: 'Spotify',
    twitterCard: 'summary_large_image',
  })
  useHead({ link: [{ rel: 'canonical', href: () => `${site}${route.path}` }] })
}
