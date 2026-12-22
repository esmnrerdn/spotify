// Tema (koyu / açık): Mağaza ve hesap sayfalarında kullanılır. Seçim tarayıcıda (localStorage) saklanır.
// Spotify'ın kendi sayfaları (ana sayfa, Premium, Destek, Web Player) orijinaldeki gibi her zaman koyudur.
export type ThemeName = 'dark' | 'light'

const STORAGE_KEY = 'tema'

export function useTheme() {
  const theme = useState<ThemeName>('tema', () => 'dark')

  function setTheme(next: ThemeName) {
    theme.value = next
    if (import.meta.client) {
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // depolama kapalıysa seçim yalnızca bu oturumda kalır
      }
    }
  }
  function toggleTheme() {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }
  function loadTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'light' || saved === 'dark') theme.value = saved
    } catch {
      // yok say
    }
  }
  return { theme, setTheme, toggleTheme, loadTheme }
}
