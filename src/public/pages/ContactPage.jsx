import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { usePageMeta } from '../components/PublicLayout';
import { phone, whatsapp } from '../site';
import { Depth, Headline, Photo } from '../components/Visuals';

const topics = [
  ['propiedad', 'Avalúo de una propiedad', 'Tipo de inmueble, ubicación, área aproximada y motivo del avalúo'],
  ['vivienda', 'Avalúo de vivienda', 'Ubicación de la casa, área construida y motivo del avalúo'],
  ['terreno', 'Avalúo de terreno', 'Ubicación del lote, extensión aproximada y tipo de acceso'],
  ['empresa', 'Plataforma para mi empresa', 'Nombre de tu empresa, tamaño del equipo y tipo de avalúos que realizan'],
  ['integracion', 'Integración con una inmobiliaria', 'Cuéntanos cómo trabaja tu inmobiliaria y qué te gustaría integrar'],
  ['consulta', 'Información general', 'Escribe tu consulta para el equipo de AVALNIC'],
];

function Request({ topic, setTopic }) {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [message, setMessage] = useState('');
  const [, label, hint] = topics.find(([id]) => id === topic) || topics[0];

  function prepare(event) {
    event.preventDefault();
    if (!name.trim() || !message.trim()) return;
    const text = [
      'Hola, AVALNIC. Me interesa recibir información.',
      'Nombre: ' + name.trim(),
      number.trim() && 'Teléfono: ' + number.trim(),
      'Interés: ' + label,
      'Mensaje: ' + message.trim(),
    ].filter(Boolean).join('\n');
    window.open(whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
  }

  return <form className="av-form" onSubmit={prepare}>
    <h2>Tu solicitud</h2>
    <label>¿Qué necesitas?
      <span className="av-select">
        <select value={topic} onChange={event => setTopic(event.target.value)}>
          {topics.map(([id, title]) => <option key={id} value={id}>{title}</option>)}
        </select>
        <ChevronDown size={19} />
      </span>
    </label>
    <div className="av-fields">
      <label>Nombre
        <input name="nombre" autoComplete="name" required maxLength={90} value={name}
          placeholder="Tu nombre" onChange={event => setName(event.target.value)} />
      </label>
      <label>Teléfono <span>(opcional)</span>
        <input name="telefono" autoComplete="tel" type="tel" maxLength={25} value={number}
          placeholder="+505" onChange={event => setNumber(event.target.value)} />
      </label>
    </div>
    <label>Mensaje
      <textarea required rows={4} maxLength={1000} placeholder={hint} value={message}
        onChange={event => setMessage(event.target.value)} />
    </label>
    <button type="submit" className="av-btn av-ink" disabled={!name.trim() || !message.trim()}>
      <MessageCircle /> Continuar a WhatsApp <ArrowUpRight />
    </button>
    <p>Podrás revisar el mensaje en WhatsApp antes de enviarlo.</p>
  </form>;
}

function Contact({ initial }) {
  const [topic, setTopic] = useState(initial);
  const company = ['empresa', 'integracion'].includes(topic);
  return <section className="av-contact">
    <Depth><Photo name="oficina" eager /></Depth>
    <div className="av-wrap">
      <div className="av-contact-copy">
        <p className="av-kicker">Contacto</p>
        <Headline top="Hablemos de" accent={company ? 'tu empresa.' : 'tu avalúo.'} />
        <p className="av-lead">{company
          ? 'Cuéntanos cómo trabaja tu equipo. Podemos mostrarte cómo organizar los expedientes y preparar informes con tu marca.'
          : 'Indícanos dónde está la propiedad y para qué necesitas el avalúo. Te orientamos sobre los datos y los pasos para empezar.'}</p>
        <a href={whatsapp} target="_blank" rel="noreferrer" className="av-phone"><Phone />{phone}<ArrowUpRight /></a>
      </div>
      <Request topic={topic} setTopic={setTopic} />
    </div>
  </section>;
}

export default function ContactPage() {
  const [params] = useSearchParams();
  const initial = topics.find(([id]) => id === params.get('tipo'))?.[0] || 'propiedad';
  usePageMeta('Contacto | Solicita tu avalúo con AVALNIC',
    'Solicita la valoración de una propiedad, consulta la disponibilidad en tu zona o pide una demostración de AVALNIC para tu empresa.');
  return <Contact key={initial} initial={initial} />;
}
