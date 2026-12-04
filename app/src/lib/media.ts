import type { Media, Video } from '@/payload-types'

type Ref<T> = T | number | string | null | undefined

const isDoc = <T extends object>(v: Ref<T>): v is T => typeof v === 'object' && v !== null

export const asMedia = (v: Ref<Media>): Media | null => (isDoc(v) ? v : null)
export const asVideo = (v: Ref<Video>): Video | null => (isDoc(v) ? v : null)

export type ImageSize = 'thumb' | 'card' | 'hero'

/** Best URL for an image at a given size, falling back to the original. */
export const imageUrl = (v: Ref<Media>, size: ImageSize = 'card'): string | null => {
  const m = asMedia(v)
  if (!m) return null
  return m.sizes?.[size]?.url || m.url || null
}

export type VideoSource = { hls: string | null; file: string | null; poster: string | null }

export const videoSource = (v: Ref<Video>): VideoSource | null => {
  const video = asVideo(v)
  if (!video) return null
  return {
    hls: video.status === 'ready' ? video.hlsUrl || null : null,
    file: video.url || null,
    poster: imageUrl(video.poster, 'hero'),
  }
}
