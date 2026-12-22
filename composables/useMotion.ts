// Tüm arka plan animasyonları / videolar için ortak "oynat – duraklat" durumu.
// useState kullanıldığı için SSR ve istemci aynı değerle başlar.
export function useMotion() {
  const playing = useState<boolean>('motion-playing', () => true)
  const toggle = () => {
    playing.value = !playing.value
  }
  return { playing, toggle }
}
