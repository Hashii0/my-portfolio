'use client';

import {useState} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {ArrowRight} from 'lucide-react';
import {artwork, projects} from './projects';
import Reveal from './reveal';

const filters = ['All Work', 'Environment', 'Character', 'Art & FX', 'Motion'];

export default function Work() {
  const [filter, setFilter] = useState(filters[0]);
  const visible = filter === filters[0] ? projects : projects.filter(project => project.category === filter);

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
            <Image src={artwork(project.image)} fill sizes={`(max-width: 640px) 95vw, ${full ? '95vw' : wide ? '58vw' : '42vw'}`} alt=""/>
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
