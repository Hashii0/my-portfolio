import Image from 'next/image';
import Link from 'next/link';
import {ArrowLeft, ArrowUpRight} from 'lucide-react';
import {notFound} from 'next/navigation';
import {artwork, projects} from '../../projects';
import Reveal from '../../reveal';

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
      <div><p>{project.description}</p><p className="tools">{project.tools}</p></div>
    </div>
    {project.video ? (
      <video className={portraitVideo ? 'project-video' : 'project-image'} {...project.video} controls playsInline preload="none" aria-label={project.title + ' video'}/>
    ) : (
      <Image className="project-image" src={artwork(project.image)} width={1500} height={844} sizes="96vw" alt={project.title + ' portfolio artwork'} preload/>
    )}
    {(gallery.length > 0 || project.clips?.length > 0) && <section className="process" aria-labelledby="process">
      <h2 id="process">Process &amp; details</h2>
      {project.clips?.length > 0 && <div className="process-clips">
        {project.clips.map(({label, ...media}) => (
          <video key={media.src} className="project-image" {...media} controls playsInline preload="none" aria-label={label}/>
        ))}
      </div>}
      {gallery.map((page,i) => <Reveal key={page}><Image className="project-image" src={artwork(page)} width={1500} height={844} sizes="96vw" alt={project.title + ' process board ' + (i+1)}/></Reveal>)}
    </section>}
    {closingClip && <section className="process" aria-labelledby="closing-clip">
      <h2 id="closing-clip">{closingClip.title}</h2>
      <video className="project-image" src={closingClip.src} poster={closingClip.poster} width={closingClip.width} height={closingClip.height} controls playsInline preload="none" aria-labelledby="closing-clip"/>
    </section>}
    <Link className="next-project" href={'/work/' + next.slug}><span><span className="eyebrow">NEXT PROJECT</span><strong>{next.title}</strong></span><span className="round" aria-hidden="true"><ArrowUpRight size={18}/></span></Link>
  </main>;
}
