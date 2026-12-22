// Web çalar (müzik uygulaması) — örnek (kurgusal) şarkı ve çalma listesi tipleri.
export interface Song {
  id: number
  title: string
  artist: string
  album: string
  duration: number
  colors: [string, string]
}

export interface MusicPlaylist {
  id: string
  name: string
  description: string
  colors: [string, string]
  songIds: number[]
}

export interface MusicGenre {
  name: string
  colors: [string, string]
}

export interface MusicCatalog {
  songs: Song[]
  playlists: MusicPlaylist[]
  genres: MusicGenre[]
}
