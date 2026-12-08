import { useEffect, useMemo, useRef, useState } from 'react'

import { galleryCategories, galleryItems } from '@/data/gallery'
import type { GalleryCategory } from '@/data/gallery'
import '@/styles/gallery.css'

export function GalleryGrid() {
  const [category, setCategory] = useState<GalleryCategory>('All')
  const [activeId, setActiveId] = useState<string | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const filtered = useMemo(
    () =>
      category === 'All'
        ? galleryItems
        : galleryItems.filter((item) => item.category === category),
    [category],
  )

  const activeIndex = activeId
    ? filtered.findIndex((item) => item.id === activeId)
    : -1
  const active = activeIndex >= 0 ? filtered[activeIndex] : null

  const countFor = (option: GalleryCategory) =>
    option === 'All'
      ? galleryItems.length
      : galleryItems.filter((item) => item.category === option).length

  useEffect(() => {
    if (!active) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveId(null)
      }
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault()
        const direction = event.key === 'ArrowRight' ? 1 : -1
        const nextIndex = (activeIndex + direction + filtered.length) % filtered.length
        setActiveId(filtered[nextIndex].id)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [active, activeIndex, filtered])

  const step = (direction: number) => {
    if (filtered.length < 2) return
    const nextIndex = (activeIndex + direction + filtered.length) % filtered.length
    setActiveId(filtered[nextIndex].id)
  }

  return (
    <>
      <div className="gallery-filters" role="group" aria-label="Filter gallery">
        {galleryCategories.map((option) => (
          <button
            key={option}
            type="button"
            className={`gallery-filter${category === option ? ' active' : ''}`}
            aria-pressed={category === option}
            onClick={() => {
              setCategory(option)
              setActiveId(null)
            }}
          >
            {option}
            <span className="filter-count">{countFor(option)}</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="gallery-empty">No gallery items in this category yet.</p>
      ) : (
        <div className="gallery-masonry">
          {filtered.map((item, index) => (
            <article
              key={`${category}-${item.id}`}
              className={`gallery-card gallery-card--${item.aspect}`}
              style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
            >
              <button
                type="button"
                className="gallery-media"
                onClick={() => setActiveId(item.id)}
                aria-label={`Open ${item.kind === 'video' ? 'video' : 'image'}: ${item.title}`}
              >
                <img
                  src={item.kind === 'video' ? item.poster : item.src}
                  alt={item.title}
                  loading="lazy"
                />
                {item.kind === 'video' && (
                  <>
                    <span className="gallery-video-badge">
                      <i className="bi bi-camera-video-fill"></i>
                      Video
                    </span>
                    <span className="gallery-play" aria-hidden="true">
                      <i className="bi bi-play-fill"></i>
                    </span>
                  </>
                )}
                <span className="gallery-hover">
                  <span className="gallery-hover-icon" aria-hidden="true">
                    <i
                      className={
                        item.kind === 'video' ? 'bi bi-play-fill' : 'bi bi-arrows-angle-expand'
                      }
                    ></i>
                  </span>
                  <span className="gallery-hover-text">
                    <strong>{item.title}</strong>
                    <small>{item.category}</small>
                  </span>
                </span>
              </button>
            </article>
          ))}
        </div>
      )}

      {active && (
        <div
          className="gallery-modal"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActiveId(null)}
        >
          <button
            ref={closeButtonRef}
            type="button"
            className="gallery-modal-close"
            aria-label="Close preview"
            onClick={() => setActiveId(null)}
          >
            <i className="bi bi-x-lg"></i>
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                className="gallery-modal-nav prev"
                aria-label="Previous item"
                onClick={(event) => {
                  event.stopPropagation()
                  step(-1)
                }}
              >
                <i className="bi bi-chevron-left"></i>
              </button>
              <button
                type="button"
                className="gallery-modal-nav next"
                aria-label="Next item"
                onClick={(event) => {
                  event.stopPropagation()
                  step(1)
                }}
              >
                <i className="bi bi-chevron-right"></i>
              </button>
            </>
          )}

          <div className="gallery-modal-figure" onClick={(event) => event.stopPropagation()}>
            <div className="gallery-modal-media">
              {active.kind === 'video' ? (
                <iframe
                  className="gallery-modal-video"
                  src={`https://www.youtube.com/embed/${active.videoId}?autoplay=1&rel=0`}
                  title={active.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <img src={active.src} alt={active.title} />
              )}
            </div>
            <div className="gallery-modal-caption">
              <div>
                <h3>{active.title}</h3>
                <span>{active.category}</span>
              </div>
              <span className="gallery-modal-counter">
                {activeIndex + 1} / {filtered.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
