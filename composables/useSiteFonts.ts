// Spotify sayfalarının yazı tipleri (destek sayfaları Figtree, Bireysel başlıkları Archivo).
// Yalnızca Spotify sayfalarının düzenlerinde çağrılır; Mağaza ve Web Player bu dış dosyayı beklemez (Lighthouse).
export function useSiteFonts() {
  useHead({
    link: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&display=swap' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,125,900;1,125,900&display=swap' },
    ],
  })
}
