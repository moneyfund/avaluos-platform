import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, UsersRound, BriefcaseBusiness, Check } from 'lucide-react';
import { usePageMeta } from '../components/PublicLayout';
import { Action, Closing, Features, Intro, Photo } from '../components/Visuals';
import Reveal from '../components/Reveal';

const audiences = [
  [Building2, 'Inmobiliarias', 'Prepara una estimación documentada para acompañar al propietario desde la captación de su inmueble.'],
  [UsersRound, 'Equipos de agentes', 'Utiliza los mismos criterios de registro en cada visita y conserva los expedientes de tu equipo en un solo lugar.'],
  [BriefcaseBusiness, 'Firmas de valuación', 'Organiza el acceso para quienes registran, revisan y presentan los informes de cada propiedad.'],
];

export default function BusinessPage() {
  usePageMeta('Avalúos para empresas e inmobiliarias | AVALNIC',
    'Integra la valoración de viviendas y terrenos a tu inmobiliaria. Gestiona usuarios y expedientes con la identidad de tu empresa.');
  return <>
    <Intro photo="empresas" label="Para empresas" top="Tu equipo." accent="Tu marca."
      description="Incorpora los avalúos a tu oferta inmobiliaria. Tus agentes trabajan con los mismos criterios y tus clientes reciben informes con tu identidad.">
      <div className="av-actions">
        <Action gold to="/contacto?tipo=empresa">Solicitar demo</Action>
        <Link className="av-more" to="/plataforma">Ver plataforma <ArrowUpRight /></Link>
      </div>
    </Intro>
    <Features label="Soluciones por equipo" title="Cómo usar AVALNIC en tu empresa" items={audiences} />
    <section className="av-wrap av-report av-enterprise">
      <Reveal className="av-report-shot"><Photo name="oficina" alt="Interior de un espacio de trabajo" /></Reveal>
      <Reveal className="av-report-copy">
        <p className="av-kicker">Configuración</p>
        <h2>Un espacio propio para tu empresa</h2>
        <ul className="av-points">
          <li><Check />Logotipo, colores y presentación de informes</li>
          <li><Check />Usuarios, permisos y expedientes por organización</li>
          <li><Check />Módulos de vivienda y terreno según la licencia</li>
        </ul>
        <Link to="/plataforma" className="av-link">Explorar la plataforma <ArrowUpRight /></Link>
      </Reveal>
    </section>
    <Closing business />
  </>;
}
