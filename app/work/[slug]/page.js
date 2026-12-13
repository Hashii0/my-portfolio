import Image from 'next/image';
import Link from 'next/link';
import {ArrowLeft, ArrowUpRight} from 'lucide-react';
import {notFound} from 'next/navigation';
import {artwork, projects} from '../../projects';
import Reveal from '../../reveal';
import SoftwareTools from '../../software-tools';
import ProcessBreakdown from './process-breakdown';
import GalleryCarousel from './gallery-carousel';

export function generateStaticParams() {
  return projects.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}) {
  const {slug} = await params;
  const project = projects.find(item => item.slug === slug);
  return project ? {title:project.title, description:project.description} : {};
}

export default async function Project({params}) {
  const {slug} = await params;
  const index = projects.findIndex(project => project.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const portraitVideo = project.video && project.video.height > project.video.width;
  const gallery = project.gallery.filter(page => project.video || page !== project.image);
  const closingClip = project.closingClip;

  return <main className={portraitVideo ? 'wrap project project-with-video' : 'wrap project'} id="top">
    <Link className="back" href="/#work"><ArrowLeft aria-hidden="true" size={16}/> All work</Link>
    <div className="project-heading">
      <div><p className="eyebrow"><span className="dot"/> {project.category}</p><h1>{project.title}<span>.</span></h1></div>
      <div><p>{project.description}</p><SoftwareTools tools={project.tools} className="tools-list"/></div>
    </div>
    {project.video ? (
      <video className={portraitVideo ? 'project-video' : 'project-image'} {...project.video} controls autoPlay muted loop playsInline aria-label={project.title + ' video'}/>
    ) : (
      <Image className="project-image" src={artwork(project.image)} width={1500} height={844} sizes="96vw" alt={project.title + ' portfolio artwork'} preload/>
    )}
    {(gallery.length > 0 || project.clips?.length > 0 || project.overviewSteps?.length > 0 || project.processSteps?.length > 0 || project.turnaroundSlides?.length > 0 || project.sections?.length > 0) && <section className="process" aria-labelledby="process">
      <h2 id="process">Process &amp; details</h2>
      {project.clips?.length > 0 && <div className="process-clips">
        {project.clips.map(({label, ...media}) => (
          <video key={media.src} className="project-image" {...media} controls autoPlay muted loop playsInline aria-label={label}/>
        ))}
      </div>}
      {project.sections?.length > 0 && (
        <div className="project-sections">
          <nav className="section-nav" aria-label="Jump to section">
            {project.sections.map((section, i) => (
              <a key={section.id} className="section-nav-link" href={'#' + section.id}>
                <span>{String(i + 1).padStart(2, '0')}</span> {section.title}
              </a>
            ))}
          </nav>
          {project.sections.map((section, i) => (
            <section key={section.id} id={section.id} className="project-section-item" aria-labelledby={section.id + '-heading'}>
              <p className="eyebrow"><span className="dot"/> {String(i + 1).padStart(2, '0')}</p>
              <h3 id={section.id + '-heading'}>{section.title}</h3>
              <p>{section.text}</p>
              {section.link && (
                <p><Link className="contact-link" href={section.link.href}>{section.link.label} <ArrowUpRight aria-hidden="true" size={16}/></Link></p>
              )}
              {section.image && <Image className="project-image" src={section.image} width={1500} height={844} sizes="96vw" alt={section.title}/>}
              {section.images?.map((src, idx) => (
                <Image key={src} className="project-image" src={src} width={1500} height={844} sizes="96vw" alt={section.title + ' ' + (idx + 1)}/>
              ))}
              {section.subsections?.map(sub => (
                <div key={sub.title} className="project-subsection">
                  <h4>{sub.title}</h4>
                  <p>{sub.text}</p>
                  {sub.image && <Image className="project-image" src={sub.image} width={1500} height={844} sizes="96vw" alt={sub.title}/>}
                </div>
              ))}
              {section.carouselSlides?.length > 0 && (
                <GalleryCarousel slides={section.carouselSlides} title={section.title}/>
              )}
            </section>
          ))}
        </div>
      )}
      {project.overviewSteps?.length > 0 && (
        <ProcessBreakdown heading="Overview of the process — Body, Face & Hair" steps={project.overviewSteps} image={project.overviewImage} title={project.title}/>
      )}
      {project.processSteps?.length > 0 && (
        <ProcessBreakdown heading={project.processHeading} steps={project.processSteps} image={project.processImage} title={project.title}/>
      )}
      {project.turnaroundSlides?.length > 0 && (
        <GalleryCarousel slides={project.turnaroundSlides} title={project.title}/>
      )}
      {project.frameSet?.length > 0 && (
        <div className="frame-set" aria-label={project.title + ' frame sequence'}>
          {project.frameSet.map((src, i) => (
            <Image key={src} className="frame-set-item" src={src} width={960} height={540} sizes="(max-width: 640px) 46vw, (max-width: 960px) 30vw, 15vw" alt={project.title + ' frame ' + (i + 1)}/>
          ))}
        </div>
      )}
      {gallery.map((page,i) => <Reveal key={page}><Image className="project-image" src={artwork(page)} width={1500} height={844} sizes="96vw" alt={project.title + ' process board ' + (i+1)}/></Reveal>)}
    </section>}
    {closingClip && <section className="process" aria-labelledby="closing-clip">
      <h2 id="closing-clip">{closingClip.title}</h2>
      <video className="project-image" src={closingClip.src} poster={closingClip.poster} width={closingClip.width} height={closingClip.height} controls autoPlay muted loop playsInline aria-labelledby="closing-clip"/>
    </section>}
    <Link className="next-project" href={'/work/' + next.slug}><span><span className="eyebrow">NEXT PROJECT</span><strong>{next.title}</strong></span><span className="round" aria-hidden="true"><ArrowUpRight size={18}/></span></Link>
  </main>;
}
