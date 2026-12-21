import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Building2, House, LandPlot } from 'lucide-react';
import { usePageMeta } from '../components/PublicLayout';
import { Action, Closing, Depth, Headline, Photo } from '../components/Visuals';
import MeasureLight from '../components/MeasureLight';
import Process from '../components/Process';
import Reveal from '../components/Reveal';

const scenes = [
  {
    photo: 'viviendas',
    label: 'Avalúos inmobiliarios en Nicaragua',
    top: 'Conoce el valor de', accent: 'tu propiedad.',
    description: 'Recibe un informe técnico que explica cuánto vale tu vivienda o terreno y qué factores influyen en su valor.',
    action: 'Solicitar avalúo', to: '/contacto',
  },
  {
    photo: 'terrenos',
    label: 'Avalúo de terrenos',
    top: 'El valor de', accent: 'tu terreno.',
    description: 'Estudiamos la ubicación, el acceso, la topografía y los servicios que influyen en el valor de tu lote.',
    action: 'Valorar mi terreno', to: '/contacto?tipo=terreno',
  },
  {
    photo: 'empresas',
    label: 'AVALNIC para empresas',
    top: 'Tus avalúos,', accent: 'tu marca.',
    description: 'Reúne expedientes, usuarios e informes en un espacio de trabajo con la identidad de tu empresa.',
    action: 'Ver plataforma', to: '/plataforma',
  },
];

function Cover() {
  const [index, setIndex] = useState(0);
  const current = scenes[index];
  const touch = useRef(null);
  const move = delta => setIndex(i => (i + delta + scenes.length) % scenes.length);
  const swipe = event => {
    if (!touch.current || event.changedTouches.length !== 1) return;
    const dx = event.changedTouches[0].clientX - touch.current.clientX;
    const dy = event.changedTouches[0].clientY - touch.current.clientY;
    touch.current = null;
    if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 2) move(dx < 0 ? 1 : -1);
  };
  return (
    <section className="av-cover" aria-roledescription="carrusel" aria-label="Soluciones AVALNIC"
      onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
      onTouchEnd={swipe}>
      <Depth>
        {scenes.map(({ photo }, i) => (
          <div key={photo} className={'av-scene av-scene-' + photo + (i === index ? ' is-current' : '')}>
            <Photo name={photo} eager={i === index} sizes={i === index ? '100vw' : '1px'} />
            {i === 0 && index === 0 && <MeasureLight />}
          </div>
        ))}
      </Depth>

      <div className="av-wrap av-cover-wrap">
        <div className="av-cover-copy" aria-live="polite" aria-atomic="true">
          <div key={current.photo}>
            <p className="av-kicker">{current.label}</p>
            <Headline {...current} />
            <p className="av-lead">{current.description}</p>
            <div className="av-actions">
              <Action gold to={current.to}>{current.action}</Action>
              {index === 2
                ? <Link className="av-more" to="/empresas">Para empresas <ArrowUpRight /></Link>
                : <a href="#proceso" className="av-more">Cómo funciona <ArrowDown /></a>}
            </div>
          </div>
        </div>
        <div className="av-slides">
          <div className="av-position" aria-hidden="true">
            <span>0{index + 1}</span><i><b style={{ width: (index + 1) * 100 / scenes.length + '%' }} /></i>0{scenes.length}
          </div>
          <button type="button" className="av-round" aria-label="Anterior" onClick={() => move(-1)}><ArrowLeft /></button>
          <button type="button" className="av-round" aria-label="Siguiente" onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </div>
    </section>
  );
}

const categories = [
  [House, 'Viviendas', 'Terreno y construcción', 'fachada', '/servicios?tipo=vivienda'],
  [LandPlot, 'Terrenos', 'Ubicación y entorno', 'terrenos-card', '/servicios?tipo=terreno'],
  [Building2, 'Empresas', 'Plataforma para equipos', 'empresas-card', '/empresas'],
];

function ServiceCards() {
  return <nav className="av-wrap av-cards" aria-label="Explorar servicios">
    {categories.map(([Icon, title, info, photo, path], i) => (
      <Link key={path} to={path} className="av-card" style={{ '--delay': (i * .09 + .27) + 's' }}>
        <Photo name={photo} sizes="(max-width: 760px) 65vw, 25vw" eager priority="auto" />
        <div className="av-card-caption">
          <Icon className="av-card-icon" />
          <h2>{title}</h2>
          <p>{info}</p>
        </div>
        <span className="av-round"><ArrowUpRight /></span>
      </Link>
    ))}
  </nav>;
}

export default function HomePage() {
  usePageMeta('AVALNIC | Avalúos inmobiliarios en Nicaragua',
    'Solicita el avalúo de tu vivienda o terreno en Nicaragua. Conoce el análisis, el informe y la plataforma de AVALNIC para equipos inmobiliarios.');

  return <>
    <Cover />
    <ServiceCards />
    <Process />
    <section className="av-business">
      <Depth><Photo name="oficina" /></Depth>
      <div className="av-wrap">
        <Reveal>
          <p className="av-kicker">Plataforma AVALNIC</p>
          <h2>Un espacio para los avalúos de <em>tu equipo.</em></h2>
          <p className="av-body">Guarda el historial de cada inmueble, decide quién puede editarlo y prepara informes con la identidad de tu empresa.</p>
          <div className="av-actions">
            <Action gold to="/plataforma">Ver plataforma</Action>
            <Link className="av-more" to="/empresas">Para empresas <ArrowUpRight /></Link>
          </div>
        </Reveal>
      </div>
    </section>
    <section className="av-wrap av-section av-country">
      <Reveal className="av-country-image">
        <Photo name="managua" alt="Vista aérea del centro histórico de Managua y el lago Xolotlán" sizes="(max-width: 740px) 100vw, 52vw" />
        <span>Managua, Nicaragua</span>
      </Reveal>
      <Reveal delay={.08}>
        <p className="av-kicker">Sobre AVALNIC</p>
        <h2>El entorno también cuenta.</h2>
        <p className="av-body">Dos terrenos de la misma área pueden tener valores distintos. Una calle pavimentada, la pendiente del lote o la cercanía a servicios cambian lo que puedes hacer con cada uno.</p>
        <Link to="/nosotros" className="av-link">Conoce nuestro enfoque <ArrowUpRight /></Link>
      </Reveal>
    </section>
    <Closing />
  </>;
}
