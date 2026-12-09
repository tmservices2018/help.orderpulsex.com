'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

type Img = { id: number; url: string; alt: string; caption: string }

/** Product screenshots as a swipeable slider. Uses native scroll snapping, so touch and trackpad swipes just work. */
export function ProductSlider({ images, name }: { images: Img[]; name: string }) {
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = images.length

  const go = useCallback((i: number) => {
    const el = track.current
    if (!el) return
    const next = (i + n) % n
    el.scrollTo({ left: next * el.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [n])

  useEffect(() => {
    const el = track.current
    if (!el) return
    let t: ReturnType<typeof setTimeout>
    const onScroll = () => {
      clearTimeout(t)
      t = setTimeout(() => setIndex(Math.round(el.scrollLeft / el.clientWidth)), 60)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  // Gentle autoplay, paused on hover, focus, hidden tabs and for people who prefer less motion.
  useEffect(() => {
    if (n < 2 || paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => !document.hidden && go(index + 1), 6000)
    return () => clearInterval(t)
  }, [index, paused, n, go])

  if (!n) return null
  return (
    <section
      className="slider"
      aria-roledescription="carousel"
      aria-label={`${name} screenshots`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') (e.preventDefault(), go(index + 1))
        if (e.key === 'ArrowLeft') (e.preventDefault(), go(index - 1))
      }}
    >
      <div className="slider-track" ref={track} tabIndex={0} aria-live={paused ? 'polite' : 'off'}>
        {images.map((img, i) => (
          <figure key={img.id} className="slider-slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`}>
            <img src={img.url} alt={img.alt || `${name} screenshot ${i + 1}`} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" draggable={false} />
            {img.caption && <figcaption>{img.caption}</figcaption>}
          </figure>
        ))}
      </div>
      {n > 1 && (
        <>
          <button type="button" className="slider-arrow prev" onClick={() => go(index - 1)} aria-label="Previous image">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
          <button type="button" className="slider-arrow next" onClick={() => go(index + 1)} aria-label="Next image">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
          </button>
          <div className="slider-dots">
            {images.map((img, i) => (
              <button key={img.id} type="button" className={i === index ? 'on' : ''} onClick={() => go(i)} aria-label={`Show image ${i + 1}`} aria-current={i === index} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
