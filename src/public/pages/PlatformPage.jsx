import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, FolderOpen, Maximize2, Settings2, UsersRound, X, Palette, LandPlot } from 'lucide-react';
import { usePageMeta } from '../components/PublicLayout';
import { Action, Closing, Headline, Features } from '../components/Visuals';

const screens = [
  ['informe', 'Informe', 'Datos del responsable y carga de fotografías de la vivienda'],
  ['ubicacion', 'Ubicación', 'Registro de ciudad, zona y superficie del terreno'],
  ['acceso', 'Acceso', 'Evaluación de vías y acceso al terreno'],
];

const features = [
  [LandPlot, 'Viviendas y terrenos', 'Cada tipo de propiedad cuenta con su propio formulario de inspección y sus criterios de valoración.'],
  [FolderOpen, 'Historial de avalúos', 'Vuelve a un expediente guardado para consultar los datos del inmueble y los resultados del análisis.'],
  [FileText, 'Informes en PDF', 'Presenta la estimación, el rango de valor y la evidencia fotográfica en un documento listo para compartir.'],
  [UsersRound, 'Usuarios y permisos', 'Asigna a cada persona los permisos de consulta, edición o administración que necesita.'],
  [Palette, 'Identidad visual', 'Adapta el logotipo y los colores de tu espacio de trabajo a la identidad de tu organización.'],
  [Settings2, 'Módulos y licencias', 'Configura los tipos de avalúo disponibles y la capacidad de tu equipo según tu licencia.'],
];

function Tour() {
  const [active, setActive] = useState(0);
  const modal = useRef(null);
  const [name, label, description] = screens[active];
  const src = '/images/panel-' + name + '.webp';
  return <div className="av-tour">
    <button className="av-screen" aria-label={'Ampliar captura de ' + label} aria-haspopup="dialog" onClick={() => modal.current.showModal()}>
      <img key={name} src={src} alt={description} />
      <span className="av-round"><Maximize2 /></span>
    </button>
    <div className="av-tour-select" role="group" aria-label="Vistas de la plataforma">
      {screens.map(([id, text], i) => <button key={id} aria-pressed={active === i} onClick={() => setActive(i)}>{text}</button>)}
    </div>
    <dialog className="av-zoom" ref={modal} aria-label={description}
      onClick={event => { if (event.target === modal.current) modal.current.close(); }}>
      <div className="av-zoom-bar"><span>{description}</span>
        <button className="av-round" aria-label="Cerrar captura" onClick={() => modal.current.close()}><X /></button>
      </div>
      <div className="av-zoom-image"><img src={src} alt={description} /></div>
    </dialog>
  </div>;
}

export default function PlatformPage() {
  usePageMeta('Plataforma de avalúos | AVALNIC',
    'Explora el registro de la propiedad, las fotografías, el historial de avalúos y los informes en PDF para tu organización.');
  return <>
    <section className="av-platform">
      <div className="av-wrap">
        <div>
          <p className="av-kicker">Plataforma AVALNIC</p>
          <Headline top="Del terreno" accent="al informe." />
          <p className="av-lead">Registra las características del inmueble, evalúa sus condiciones y prepara el informe sin perder de vista el expediente.</p>
          <div className="av-actions">
            <Action to="/contacto?tipo=empresa" gold>Solicitar demo</Action>
            <Link className="av-more" to="/acceso">Ingresar <ArrowUpRight /></Link>
          </div>
        </div>
        <Tour />
      </div>
    </section>
    <Features label="Herramientas" title="Todo lo que acompaña al avalúo" items={features} />
    <aside className="av-wrap av-aside av-zones">
      <div>
        <h2>Zonas disponibles</h2>
        <p className="av-body">La plataforma incluye zonas de Matagalpa y Estelí. Si tu propiedad está en otro municipio, consulta la disponibilidad con el equipo.</p>
      </div>
      <Link to="/contacto?tipo=consulta" className="av-link">Consultar mi zona <ArrowUpRight /></Link>
    </aside>
    <Closing business />
  </>;
}
