'use client'

import { useEffect, useRef } from 'react'

import type { VideoSource } from '@/lib/media'

type Props = {
  source: VideoSource
  /** Background loop: muted, autoplay, no controls, pauses off screen. */
  ambient?: boolean
  className?: string
  label?: string
}

/**
 * Plays HLS when the encoder has produced it (hls.js, or native on Safari),
 * otherwise the uploaded file. Ambient loops pause when scrolled out of view
 * to save battery and bandwidth.
 */
export function VideoPlayer({ source, ambient = false, className, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let destroy: (() => void) | undefined
    let cancelled = false

    if (source.hls && !el.canPlayType('application/vnd.apple.mpegurl')) {
      import('hls.js').then(({ default: Hls }) => {
        if (cancelled) return
        if (Hls.isSupported()) {
          const hls = new Hls({ capLevelToPlayerSize: true })
          hls.loadSource(source.hls!)
          hls.attachMedia(el)
          destroy = () => hls.destroy()
        } else if (source.file) {
          el.src = source.file
        }
      })
    } else {
      el.src = source.hls || source.file || ''
    }

    let observer: IntersectionObserver | undefined
    if (ambient) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !reduce) el.play().catch(() => {})
        else el.pause()
      })
      observer.observe(el)
    }

    return () => {
      cancelled = true
      observer?.disconnect()
      destroy?.()
    }
  }, [source.hls, source.file, ambient])

  return (
    <video
      ref={ref}
      className={className}
      poster={source.poster || undefined}
      aria-label={label}
      playsInline
      preload={ambient ? 'auto' : 'metadata'}
      {...(ambient ? { muted: true, loop: true, 'aria-hidden': true } : { controls: true })}
    />
  )
}
