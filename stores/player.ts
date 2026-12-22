// Web çalar: gerçek ses dosyası yok, çalma bir sayaçla simüle edilir. Beğeniler localStorage'da tutulur.
import type { Song } from '~/types'

export const usePlayerStore = defineStore('player', () => {
  const queue = ref<Song[]>([])
  const index = ref(-1)
  const isPlaying = ref(false)
  const progress = ref(0)
  const volume = ref(70)
  const liked = ref<number[]>([])
  let timer: ReturnType<typeof setInterval> | null = null

  const current = computed<Song | null>(() => queue.value[index.value] ?? null)
  const isLiked = (id: number): boolean => liked.value.includes(id)

  function loadLiked() {
    try {
      liked.value = JSON.parse(localStorage.getItem('liked') || '[]') as number[]
    } catch {
      liked.value = []
    }
  }

  function stopTimer() {
    if (timer) clearInterval(timer)
    timer = null
  }
  function start() {
    isPlaying.value = true
    stopTimer()
    timer = setInterval(() => {
      const song = current.value
      if (!song) return
      if (progress.value >= song.duration) next()
      else progress.value++
    }, 1000)
  }
  function pause() {
    isPlaying.value = false
    stopTimer()
  }
  function playSong(song: Song, list: Song[] = [song]) {
    queue.value = list
    index.value = list.findIndex((s) => s.id === song.id)
    progress.value = 0
    start()
  }
  function toggle() {
    if (!current.value) return
    if (isPlaying.value) pause()
    else start()
  }
  function next() {
    if (!queue.value.length) return
    index.value = (index.value + 1) % queue.value.length
    progress.value = 0
  }
  function prev() {
    if (!queue.value.length) return
    if (progress.value > 3) {
      progress.value = 0
      return
    }
    index.value = (index.value - 1 + queue.value.length) % queue.value.length
    progress.value = 0
  }
  function seek(value: number) {
    progress.value = Number(value)
  }
  function toggleLike(id: number) {
    const i = liked.value.indexOf(id)
    if (i === -1) liked.value.push(id)
    else liked.value.splice(i, 1)
    try {
      localStorage.setItem('liked', JSON.stringify(liked.value))
    } catch {
      /* localStorage kapalıysa sessizce geç */
    }
  }

  return { queue, index, isPlaying, progress, volume, liked, current, isLiked, loadLiked, playSong, toggle, next, prev, seek, toggleLike }
})
