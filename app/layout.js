import Link from 'next/link';
import Image from 'next/image';
import {ArrowUp, Mail} from 'lucide-react';
import './style.css';
import Reveal from './reveal';
import ThemeToggle from './theme-toggle';
import Script from 'next/script';

export const metadata = {
  title: { default: 'Hashi Anuththara | 3D Generalist', template: '%s | Hashi Anuththara' },
  description: 'Hashi Anuththara’s 2026 portfolio of 3D environments, characters, effects and animation.',
};

export default function Layout({children}) {
  return <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning><body>
    <Script id="portfolio-theme" strategy="beforeInteractive">{`
      try {
        const theme = localStorage.getItem('portfolio-theme');
        if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
      } catch {}
    `}</Script>
    <header className="header wrap">
      <Link href="/" className="brand" aria-label="Hashi Anuththara home">
        <Image className="brand-logo brand-logo-light" src="/portfolio/logo-light.png" width={46} height={33} alt=""/>
        <Image className="brand-logo brand-logo-dark" src="/portfolio/logo-dark.png" width={46} height={33} alt=""/>
        <span>HASHI<br/>ANUTHTHARA</span>
      </Link>
      <nav aria-label="Main navigation"><Link href="/#work">Work</Link><Link href="/#about">About</Link><Link className="contact-link" href="/#contact"><Mail aria-hidden="true" size={16}/> Contact</Link><ThemeToggle/></nav>
    </header>
    {children}
    <footer id="contact" className="footer">
      <div className="wrap">
        <Reveal>
        <p className="eyebrow"><span className="dot"/> CONTACT</p>
        <h2>Let’s work together.</h2>
        <a className="email" href="mailto:alily8335@gmail.com"><Mail aria-hidden="true" size={18}/> alily8335@gmail.com</a>
        </Reveal>
        <div className="footer-bottom"><span>© 2026 Hashi Anuththara</span><a href="#top">Back to top <ArrowUp aria-hidden="true" size={14}/></a></div>
      </div>
    </footer>
  </body></html>;
}
