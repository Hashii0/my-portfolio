'use client';

import {useEffect, useRef, useState} from 'react';
import {Pause, Play} from 'lucide-react';

export default function HeroVideo() {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const player = video.current;
    function syncPlayback() {
      if (preference.matches) player.pause();
      else player.play().catch(() => setPlaying(false));
    }
    syncPlayback();
    preference.addEventListener('change', syncPlayback);
    return () => preference.removeEventListener('change', syncPlayback);
  }, []);

  function togglePlayback() {
    const player = video.current;
    if (player.paused) player.play().catch(() => setPlaying(false));
    else player.pause();
  }

  return <>
    <video
      ref={video}
      className="hero-video"
      src="/portfolio/festive-mechanics.mp4"
      poster="/portfolio/festive-mechanics.jpg"
      preload="none"
      muted
      loop
      playsInline
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
    />
    <button className="hero-playback" type="button" aria-label={playing ? 'Pause background video' : 'Play background video'} onClick={togglePlayback}>
      {playing ? <Pause size={17} aria-hidden="true"/> : <Play size={17} aria-hidden="true"/>}
    </button>
  </>;
}
