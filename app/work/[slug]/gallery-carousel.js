'use client';

import {useEffect, useState} from 'react';
import Image from 'next/image';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';

/**
 * Interactive 3-view turnaround carousel with arrow buttons, keyboard ArrowLeft/ArrowRight navigation, and labeled tabs.
 */
export default function GalleryCarousel({slides, title}) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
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

      <div className="carousel-stage" style={{perspective: 1200}}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.src}
            className="carousel-card"
            initial={reduceMotion ? false : {rotateY: 85, opacity: 0.35, scale: 0.96}}
            animate={{rotateY: 0, opacity: 1, scale: 1}}
            exit={reduceMotion ? undefined : {rotateY: -85, opacity: 0.35, scale: 0.96}}
            transition={{duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1]}}
            style={{transformStyle: 'preserve-3d'}}
          >
            <Image
              className="project-image carousel-clickable"
              src={active.src}
              width={1500}
              height={844}
              sizes="(max-width: 960px) 96vw, 760px"
              alt={title + ' — ' + active.label}
              onClick={next}
            />
          </motion.div>
        </AnimatePresence>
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
        <span className="carousel-hint">Click image or use ← → keys to flip</span>
      </div>
    </div>
  );
}
