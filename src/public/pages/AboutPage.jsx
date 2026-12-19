import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, ScanLine, FileCheck2 } from 'lucide-react';
import { usePageMeta } from '../components/PublicLayout';
import { Action, Features, Intro, Photo } from '../components/Visuals';
import Reveal from '../components/Reveal';

const values = [
  [Compass, 'Contexto local', 'Consideramos la zona, los accesos y los servicios que rodean al inmueble.'],
  [ScanLine, 'Criterio técnico', 'Separamos el análisis del terreno y la construcción para que cada componente tenga una explicación.'],
  [FileCheck2, 'Información clara', 'Documentamos los datos, las fotografías y los factores que dan lugar al rango de valor.'],
];

export default function AboutPage() {
  usePageMeta('Sobre AVALNIC | Valoración inmobiliaria en Nicaragua',
    'Somos un proyecto nicaragüense que combina el análisis técnico del inmueble con una plataforma para registrar y explicar cada avalúo.');
  return <>
    <Intro photo="nicaragua" label="Sobre AVALNIC" top="Nacimos en" accent="Nicaragua."
      description="Reunimos el análisis inmobiliario y el desarrollo de software para que propietarios y profesionales entiendan de dónde sale el valor de una propiedad." />
    <section className="av-wrap av-section av-country av-origin">
      <Reveal className="av-country-image">
        <Photo name="leon" alt="Vista de León, Nicaragua" sizes="(max-width: 740px) 100vw, 48vw" />
        <span>León, Nicaragua</span>
      </Reveal>
      <Reveal>
        <p className="av-kicker">Nuestro origen</p>
        <h2>Una pregunta detrás de cada cifra</h2>
        <p className="av-body">¿Por qué dos casas del mismo tamaño pueden tener precios tan distintos? La respuesta puede estar en los materiales, el mantenimiento o incluso en la calle de acceso.</p>
        <p className="av-body">Creamos AVALNIC para reunir las medidas, las fotos y las observaciones de cada propiedad en un expediente que permita explicar esas diferencias.</p>
        <Link to="/plataforma" className="av-link">Conocer la plataforma <ArrowUpRight /></Link>
      </Reveal>
    </section>
    <div className="av-values">
      <Features label="Nuestro enfoque" title="Cómo trabajamos" items={values} />
    </div>
    <aside className="av-wrap av-aside"><h2>Hablemos de tu propiedad</h2><Action to="/contacto">Contactar al equipo</Action></aside>
  </>;
}
