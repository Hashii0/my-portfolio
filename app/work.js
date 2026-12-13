'use client';

import {useEffect, useRef, useState} from 'react';
import {useInView, useMotionValueEvent, useReducedMotion, useScroll} from 'motion/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import Image from 'next/image';
import Link from 'next/link';
import {ArrowRight} from 'lucide-react';
import {artwork, projects} from './projects';
import Reveal from './reveal';

const filters = ['All Work', 'Environment', 'Character', 'Art & FX', 'Motion'];
const previewFrameRate = 15;

function ScrollPreview({src, poster}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const nearViewport = useInView(ref, {margin: '320px 0px', once: true});
  const {scrollYProgress} = useScroll({target: ref, offset: ['start end', 'start 20%']});

  function seek(progress) {
    const video = ref.current;
    if (reducedMotion || !video || video.seeking || !Number.isFinite(video.duration)) return;

    const lastFrame = Math.round(video.duration * previewFrameRate) - 1;
    const time = Math.round(progress * lastFrame) / previewFrameRate;
    if (Math.abs(video.currentTime - time) > 0.001) video.currentTime = time;
  }

  useMotionValueEvent(scrollYProgress, 'change', seek);

  function syncFrame() {
    seek(scrollYProgress.get());
  }

  return <video
    ref={ref}
    src={src}
    poster={poster}
    muted
    playsInline
    preload={!reducedMotion && nearViewport ? 'auto' : 'none'}
    onLoadedMetadata={syncFrame}
    onSeeked={syncFrame}
    aria-hidden="true"
  />;
}

export default function Work() {
  const [filter, setFilter] = useState(filters[0]);
  const visible = filter === filters[0] ? projects : projects.filter(project => project.category === filter);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis;
    function syncScrolling() {
      lenis?.destroy();
      lenis = preference.matches ? undefined : new Lenis({autoRaf: true, anchors: true});
    }
    syncScrolling();
    preference.addEventListener('change', syncScrolling);
    return () => {
      preference.removeEventListener('change', syncScrolling);
      lenis?.destroy();
    };
  }, []);

  return <section id="work" className="work" aria-labelledby="work-heading">
    <div className="work-top">
      <Reveal><h2 id="work-heading">Selected <em>work.</em></h2></Reveal>
      <div className="filters" role="group" aria-label="Filter projects">{filters.map(name =>
        <button type="button" key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
      )}</div>
    </div>
    <p className="sr-only" aria-live="polite">{visible.length} projects shown</p>
    <div className="grid">{visible.map((project, index) => {
      const full = index === visible.length - 1 && index % 2 === 0;
      const wide = index % 4 === 0 || index % 4 === 3;
      return <Reveal key={project.slug} className={full ? 'tile-full' : wide ? 'tile-wide' : ''} delay={(index % 2) * 0.1}>
        <Link className="card" href={'/work/' + project.slug}>
          <div className="card-image">
            {project.preview ? (
              <ScrollPreview src={project.preview} poster={artwork(project.image)}/>
            ) : (
              <Image src={project.video?.poster ?? artwork(project.image)} fill sizes={`(max-width: 640px) 95vw, ${full ? '95vw' : wide ? '58vw' : '42vw'}`} alt=""/>
            )}
          </div>
          <div className="card-caption">
            <div><p className="eyebrow">{project.category}</p><h3>{project.title}</h3></div>
            <span className="round" aria-hidden="true"><ArrowRight size={19}/></span>
          </div>
        </Link>
      </Reveal>;
    })}</div>
  </section>;
}
