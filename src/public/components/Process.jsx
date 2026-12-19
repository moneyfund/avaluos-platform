import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import Reveal from './Reveal';
import { Photo } from './Visuals';

const steps = [
  {
    title: 'Cuéntanos sobre el inmueble',
    details: 'Indica dónde se encuentra, si es una vivienda o un terreno y para qué necesitas el avalúo. Si conoces el área aproximada, inclúyela en tu solicitud.',
    photo: 'jardin', alt: 'Exterior de una vivienda con jardín',
  },
  {
    title: 'Analizamos sus características',
    details: 'Revisamos el acceso, los servicios y la forma del terreno. Para una vivienda también consideramos el área construida, los materiales, la antigüedad y el estado de conservación.',
    photo: 'interior', alt: 'Distribución y materiales de un espacio residencial',
  },
  {
    title: 'Recibe tu informe',
    details: 'El informe en PDF reúne la descripción del inmueble, las fotografías disponibles, el rango de valor estimado y los factores que explican el resultado.',
    photo: 'planos', alt: 'Profesionales revisando la documentación de una vivienda',
  },
];

export default function Process() {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [expanded, setExpanded] = useState(true);
  const active = expanded ? photoIndex : -1;
  const toggle = i => {
    setExpanded(i !== active);
    setPhotoIndex(i);
  };
  return <section id="proceso" className="av-wrap av-section av-process">
    <Reveal className="av-process-copy">
      <p className="av-kicker">Cómo funciona</p>
      <h2>Tu avalúo en tres pasos.</h2>
      <div className="av-steps">
        {steps.map(({ title, details }, i) => (
          <div key={title} className={'av-step' + (active === i ? ' is-open' : '')}>
            <h3><button onClick={() => toggle(i)} aria-expanded={active === i} aria-controls={'paso-' + i}>
              <span>0{i + 1}</span>{title}{active === i ? <Minus /> : <Plus />}
            </button></h3>
            <div className="av-step-panel" id={'paso-' + i} aria-hidden={active !== i}><div><p>{details}</p></div></div>
          </div>
        ))}
      </div>
      <Link to="/servicios" className="av-link">Ver servicios <ArrowUpRight /></Link>
    </Reveal>
    <Reveal className="av-process-images" delay={.1}>
      {steps.map(({ photo, alt }, i) => (
        <Photo key={photo} name={photo} className={i === photoIndex ? 'is-open' : ''} alt={i === photoIndex ? alt : ''} sizes="(max-width: 760px) 100vw, 48vw" />
      ))}
    </Reveal>
  </section>;
}
