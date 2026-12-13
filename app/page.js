import Image from 'next/image';
import Link from 'next/link';
import {ArrowDownRight, ArrowUpRight} from 'lucide-react';
import Work from './work';
import Reveal from './reveal';
import SoftwareTools from './software-tools';
import HeroVideo from './hero-video';

export default function Home() {
  return <main id="top" className="wrap">
    <section className="hero" aria-labelledby="intro">
      <HeroVideo/>
      <div className="hero-copy">
        <p className="eyebrow"><span className="dot"/> 3D GENERALIST · PORTFOLIO 2026</p>
        <h1 id="intro">Hashi<br/>Anuththara<span>.</span></h1>
        <p className="intro">I build worlds in 3D, from atmospheric environments and stylized characters to motion and effects.</p>
        <a href="#work" className="button">Explore my work <ArrowDownRight aria-hidden="true" size={17}/></a>
      </div>
      <Link className="hero-credit" href="/work/festive-mechanics">
        <div><span className="eyebrow">FEATURED MOTION</span><strong>Festive Mechanics</strong></div>
        <ArrowUpRight size={17} aria-hidden="true"/>
      </Link>
    </section>
    <Work/>
    <section className="about" id="about" aria-labelledby="about-heading">
      <Reveal className="portrait"><Image src="/portfolio/hashi-portrait.webp" fill sizes="(max-width: 760px) 95vw, 40vw" alt="Portrait of Hashi Anuththara"/></Reveal>
      <Reveal delay={0.12}>
        <p className="eyebrow"><span className="dot"/> ABOUT ME</p>
        <h2 id="about-heading">Hi, I’m Hashi.</h2>
        <p>I’m a 3D generalist studying Animation &amp; VFX. I love building worlds from scratch, from the characters who live in them to the environments they move through.</p>
        <p>I work with Blender, ZBrush, Substance Painter, and Marvelous Designer across modeling, texturing, lighting, and animation.</p>
        <SoftwareTools tools="Blender, ZBrush, Substance Painter, Marvelous Designer" className="about-tools"/>
      </Reveal>
    </section>
  </main>;
}
