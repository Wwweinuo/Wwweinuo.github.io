import { withBase } from 'vitepress'
import artworks from './artworks.json'
import rooftop from './rikka/rooftop-dusk.webp'

export interface Artwork {
  file: string
  name: string
  width: number
  height: number
  bytes: number
  alt: string
}

export interface Album {
  slug: string
  name: string
  series: string
  subtitle: string
  cover: string
  archive: string
  archiveName: string
  artworks: Artwork[]
}

export const rikka: Album = {
  slug: 'rikka',
  name: '小鸟游六花',
  series: '中二病也要谈恋爱！',
  subtitle: '邪王真眼 · 头像画廊',
  cover: rooftop,
  archive: 'rikka-avatars.zip',
  archiveName: '六花头像.zip',
  artworks: artworks.rikka,
}

export const keqing: Album = {
  slug: 'keqing',
  name: '刻晴',
  series: '原神',
  subtitle: '璃月七星 · 玉衡星',
  cover: '/gallery/keqing/files/keqing-05.webp',
  archive: 'keqing.zip',
  archiveName: '刻晴.zip',
  artworks: artworks.keqing,
}

export const albums = [rikka, keqing]
export const albumUrl = (album: Album) => withBase(`/gallery/${album.slug}/`)
export const artworkTitle = (art: Artwork) => art.name.slice(0, art.name.lastIndexOf('.'))
export const thumbnailFile = (art: Artwork) => art.file.replace(/\.[^.]+$/, '.webp')
export const fileFormat = (art: Artwork) => art.file.split('.').pop()!.toUpperCase().replace(/^JPG$/, 'JPEG')
