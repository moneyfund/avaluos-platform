import { Link, useSearchParams } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, House, LandPlot, Layers3, MapPin, Route, Trees, Maximize2, Check } from 'lucide-react';
import { usePageMeta } from '../components/PublicLayout';
import { Intro, Features, Photo, Action } from '../components/Visuals';
import Reveal from '../components/Reveal';

const services = {
  vivienda: {
    title: 'vivienda',
    photo: 'interior',
    description: 'Estimamos por separado el valor del terreno y el de la construcción para explicar cuánto aporta cada parte al valor de tu casa.',
    factors: [
      [MapPin, 'Terreno y ubicación', 'Medimos el área del lote y evaluamos su forma, el acceso a la vivienda y los servicios del sector.'],
      [Layers3, 'Construcción y estado', 'Consideramos la superficie construida, los materiales, la antigüedad de la casa y su mantenimiento.'],
      [House, 'Espacios y mejoras', 'Revisamos la distribución, los acabados y las obras adicionales, desde un garaje hasta una terraza.'],
    ],
    report: ['Desglose del valor del terreno y la construcción', 'Rango de valor estimado y valor por metro cuadrado', 'Características de la casa y fotografías disponibles'],
  },
  terreno: {
    title: 'terreno',
    photo: 'terrenos',
    description: 'Estudiamos las condiciones físicas del lote, su entorno y sus posibilidades de uso en zonas urbanas y rurales.',
    factors: [
      [Maximize2, 'Área y forma', 'Revisamos la superficie, el frente, el fondo y la pendiente para entender cómo se puede aprovechar el terreno.'],
      [Route, 'Acceso y servicios', 'Consideramos el tipo de vía, la facilidad de acceso y la disponibilidad de agua, electricidad y drenaje.'],
      [Trees, 'Entorno y uso', 'Analizamos el desarrollo de la zona, el uso potencial del lote y, en terrenos rurales, sus recursos naturales.'],
    ],
    report: ['Superficie y características del lote', 'Rango de valor estimado y referencia por unidad de área', 'Condiciones del entorno y fotografías disponibles'],
  },
};

export default function ServicesPage() {
  const [params] = useSearchParams();
  const type = params.get('tipo') === 'terreno' ? 'terreno' : 'vivienda';
  const data = services[type];
  usePageMeta('Avalúos de viviendas y terrenos | AVALNIC',
    'Conoce los factores que influyen en el avalúo de tu vivienda o terreno y qué incluye el informe en PDF.');
  return <>
    <Intro label="Servicios" photo={data.photo} top="Avalúo de" accent={data.title + '.'} description={data.description}>
      <div className="av-actions">
        <Action gold to={'/contacto?tipo=' + type} />
        <a href="#informe" className="av-more">Qué incluye <ArrowDown /></a>
      </div>
    </Intro>
    <nav className="av-switch-wrap" aria-label="Tipo de propiedad">
      <div className="av-switch">
        {[[House, 'vivienda', 'Viviendas'], [LandPlot, 'terreno', 'Terrenos']].map(([Icon, key, name]) => (
          <Link key={key} to={'/servicios?tipo=' + key} aria-current={type === key ? 'page' : undefined}><Icon />{name}</Link>
        ))}
      </div>
    </nav>
    <Features key={type} label="Criterios de valoración" title={type === 'vivienda' ? 'Qué evaluamos en tu casa' : 'Qué evaluamos en tu terreno'} items={data.factors} />
    <section id="informe" className="av-wrap av-report">
      <Reveal className="av-report-shot"><Photo name="planos" alt="Revisión de medidas en un plano arquitectónico" /></Reveal>
      <Reveal className="av-report-copy">
        <p className="av-kicker">Informe en PDF</p>
        <h2>Qué recibes con el avalúo</h2>
        <ul className="av-points">{data.report.map(line => <li key={line}><Check />{line}</li>)}</ul>
        <Action to={'/contacto?tipo=' + type}>Solicitar avalúo</Action>
      </Reveal>
    </section>
    <aside className="av-wrap av-aside">
      <h2>¿Trabajas en una inmobiliaria?</h2>
      <Link className="av-link" to="/empresas">Explora AVALNIC para empresas <ArrowUpRight /></Link>
    </aside>
  </>;
}
