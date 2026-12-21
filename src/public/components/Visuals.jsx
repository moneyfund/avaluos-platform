import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';

const responsivePhotos = new Set(['viviendas', 'terrenos', 'empresas', 'interior', 'nicaragua', 'leon', 'managua']);

export function Photo({ name, alt = '', eager = false, priority = eager ? 'high' : 'auto', sizes = '100vw', className }) {
  const src = '/images/' + name;
  const width = ['leon', 'managua', 'interior'].includes(name) ? 1440 : 2200;
  return <img
    className={className}
    src={src + '.webp'}
    srcSet={responsivePhotos.has(name) ? src + '-820.webp 820w, ' + src + '.webp ' + width + 'w' : undefined}
    sizes={sizes}
    alt={alt}
    loading={eager ? 'eager' : 'lazy'}
    fetchpriority={priority}
    decoding="async"
  />;
}

// Move only the background layer. Text and controls remain anchored to the page.
export function Depth({ children, className = '' }) {
  const frame = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  return <div className={'av-depth ' + className} ref={frame} aria-hidden="true">
    <motion.div style={{ y: reduce ? 0 : y }}>{children}</motion.div>
  </div>;
}

export function Headline({ top, bottom, accent }) {
  return <h1 className="av-title">
    <span><span>{top}</span></span>{' '}
    <span><span>{bottom && bottom + ' '}<em>{accent}</em></span></span>
  </h1>;
}

export function Action({ to = '/contacto', gold = false, children = 'Solicitar avalúo' }) {
  return <Link className={'av-btn ' + (gold ? 'av-gold' : 'av-ink')} to={to}>{children}<ArrowUpRight size={19} /></Link>;
}

export function Intro({ photo, label, top, bottom, accent, description, children }) {
  return <section className={'av-intro av-intro-' + photo}>
    <Depth><Photo name={photo} eager /></Depth>
    <div className="av-wrap">
      <p className="av-kicker">{label}</p>
      <Headline top={top} bottom={bottom} accent={accent} />
      <p className="av-lead">{description}</p>
      {children}
    </div>
  </section>;
}

export function Closing({ business = false }) {
  return <section className="av-closing">
    <Depth><Photo name="nicaragua" /></Depth>
    <div className="av-wrap">
      <Reveal>
        <h2>{business ? '¿Cómo trabaja tu equipo?' : '¿Qué propiedad quieres valorar?'}</h2>
        <p>{business ? 'Cuéntanos qué tipo de avalúos realizas y cuántas personas participan.' : 'Indícanos el tipo de inmueble y su ubicación para empezar.'}</p>
      </Reveal>
      <Action gold to={business ? '/contacto?tipo=empresa' : '/contacto'}>{business ? 'Solicitar demostración' : 'Solicitar avalúo'}</Action>
    </div>
  </section>;
}

export function Features({ label, title, items }) {
  return <section className="av-wrap av-section">
    <Reveal className="av-section-title">
      <p className="av-kicker">{label}</p>
      <h2>{title}</h2>
    </Reveal>
    <div className="av-features">
      {items.map(([Icon, heading, copy], i) => (
        <Reveal key={heading} delay={.07 * (i % 3)}>
          <div className="av-feature"><Icon /><h3>{heading}</h3><p>{copy}</p></div>
        </Reveal>
      ))}
    </div>
  </section>;
}
