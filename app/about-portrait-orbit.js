'use client';

import {useRef, useState} from 'react';
import Image from 'next/image';
import {SOFTWARE_ICONS} from './software-tools';

const SKILLS = [
  {name: 'Blender', angle: -52},
  {name: 'ZBrush', angle: -31},
  {name: 'Substance Painter', angle: -10},
  {name: 'Marvelous Designer', angle: 11},
  {name: 'Unity', angle: 32},
  {name: 'Unreal Engine', angle: 52},
];

/**
 * Portrait with soft circular halos and a curved arc of skill icons that react to nearby pointer movement.
 */
export default function AboutPortraitOrbit() {
  const stageRef = useRef(null);
  const [pointer, setPointer] = useState(null);

  const onPointerMove = (event) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPointer({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      width: rect.width,
      height: rect.height,
    });
  };

  let portraitTransform = 'translate3d(0, 0, 0) scale(1)';
  let outerHaloTransform = 'translate3d(0, 0, 0)';
  let innerHaloTransform = 'translate3d(0, 0, 0)';

  if (pointer) {
    const nx = (pointer.x / pointer.width - 0.5) * 2;
    const ny = (pointer.y / pointer.height - 0.5) * 2;
    portraitTransform = `perspective(900px) translate3d(${(nx * 14).toFixed(1)}px, ${(ny * 14).toFixed(1)}px, 0) rotateY(${(nx * 6).toFixed(2)}deg) rotateX(${(-ny * 6).toFixed(2)}deg) scale(1.02)`;
    outerHaloTransform = `translate3d(${(-nx * 10).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px, 0)`;
    innerHaloTransform = `translate3d(${(nx * 7).toFixed(1)}px, ${(ny * 7).toFixed(1)}px, 0)`;
  }

  return (
    <div
      ref={stageRef}
      className="orbit-stage"
      onPointerMove={onPointerMove}
      onPointerLeave={() => setPointer(null)}
    >
      <div className="orbit-halo orbit-halo-outer" style={{transform: outerHaloTransform}} aria-hidden="true"/>
      <div className="orbit-halo orbit-halo-inner" style={{transform: innerHaloTransform}} aria-hidden="true"/>
      <div className="portrait" style={{transform: portraitTransform}}>
        <Image
          src="/portfolio/hashi-portrait.webp"
          fill
          sizes="(max-width: 760px) 95vw, 40vw"
          alt="Portrait of Hashi Anuththara"
        />
      </div>

      <div className="orbit-arc" aria-label="Software skills">
        {SKILLS.map(({name, angle}) => {
          const rad = (angle * Math.PI) / 180;
          const xPct = 46 + Math.cos(rad) * 46;
          const yPct = 50 + Math.sin(rad) * 43;

          let tx = 0;
          let ty = 0;
          let scale = 1;

          if (pointer) {
            const ix = (xPct / 100) * pointer.width;
            const iy = (yPct / 100) * pointer.height;
            const dx = pointer.x - ix;
            const dy = pointer.y - iy;
            const dist = Math.hypot(dx, dy);
            const radius = 120;
            if (dist < radius && dist > 0.01) {
              const strength = (1 - dist / radius);
              tx = (dx / dist) * strength * 12;
              ty = (dy / dist) * strength * 12;
              scale = 1 + strength * 0.22;
            }
          }

          return (
            <span
              key={name}
              className="orbit-skill"
              title={name}
              aria-label={name}
              style={{
                left: `${xPct}%`,
                top: `${yPct}%`,
                transform: `translate(-50%, -50%) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
              }}
            >
              {SOFTWARE_ICONS[name]?.icon}
            </span>
          );
        })}
      </div>
    </div>
  );
}
