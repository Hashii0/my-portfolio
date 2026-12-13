'use client';

import {useEffect, useState} from 'react';
import Image from 'next/image';
import {ChevronLeft, ChevronRight} from 'lucide-react';

/**
 * Interactive 3-view turnaround carousel with arrow buttons, keyboard ArrowLeft/ArrowRight navigation, and labeled tabs.
 */
export default function GalleryCarousel({slides, title}) {
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const active = slides[index];

  const prev = () => setIndex(current => (current - 1 + total) % total);
  const next = () => setIndex(current => (current + 1) % total);

  useEffect(() => {
    const onKeyDown = (event) => {
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setIndex(current => (current - 1 + total) % total);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setIndex(current => (current + 1) % total);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [total]);

  return (
    <div
      className="gallery-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={title + ' turnaround views'}
    >
      <div className="carousel-tabs" role="tablist" aria-label="Turnaround view mode">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={i === index ? 'carousel-tab is-active' : 'carousel-tab'}
            onClick={() => setIndex(i)}
          >
            {slide.label}
          </button>
        ))}
      </div>

      <div className="carousel-stage">
        <Image
          key={active.src}
          className="project-image"
          src={active.src}
          width={1500}
          height={844}
          sizes="96vw"
          alt={title + ' — ' + active.label}
        />
        <button
          type="button"
          className="carousel-arrow carousel-prev"
          onClick={prev}
          aria-label="Previous view"
        >
          <ChevronLeft aria-hidden="true" size={22}/>
        </button>
        <button
          type="button"
          className="carousel-arrow carousel-next"
          onClick={next}
          aria-label="Next view"
        >
          <ChevronRight aria-hidden="true" size={22}/>
        </button>
      </div>

      <div className="carousel-bar">
        <span className="carousel-count">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} — {active.label}
        </span>
        <span className="carousel-hint">Use ← → arrow keys or click arrows</span>
      </div>
    </div>
  );
}
