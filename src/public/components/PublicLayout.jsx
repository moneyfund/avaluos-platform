import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Menu, UserRound, X } from 'lucide-react';
import { pages, phone, whatsapp } from '../site';

export function usePageMeta(title, description) {
  const { pathname } = useLocation();
  useEffect(() => {
    const original = document.title;
    document.title = title;
    const canonical = 'https://avaluos-platform.vercel.app' + pathname;
    document.querySelector('link[rel="canonical"]').href = canonical;
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:title"]').content = title;
    document.querySelector('meta[property="og:description"]').content = description;
    document.querySelector('meta[property="og:url"]').content = canonical;
    return () => { document.title = original; };
  }, [title, description, pathname]);
}

function Brand({ onClick }) {
  return <Link to="/" className="av-brand" aria-label="AVALNIC, inicio" onClick={onClick}>
    <img src="/images/simbolo.webp" width="42" height="44" alt="" />
    <img src="/images/avalnic.webp" width="136" height="21" alt="AVALNIC" />
  </Link>;
}

function Header() {
  const menu = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const close = () => menu.current?.close();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    const desktop = window.matchMedia('(min-width: 1025px)');
    update();
    window.addEventListener('scroll', update, { passive: true });
    desktop.addEventListener('change', close);
    return () => {
      window.removeEventListener('scroll', update);
      desktop.removeEventListener('change', close);
    };
  }, []);

  const nav = pages.map(({ path, label }) => (
    <NavLink key={path} to={path} end onClick={close}>{label}</NavLink>
  ));

  return <header className={'av-header' + (scrolled ? ' av-header-solid' : '')}>
    <div className="av-wrap av-nav">
      <Brand />
      <nav className="av-desktop" aria-label="Principal">{nav}</nav>
      <Link className="av-login" to="/acceso"><UserRound size={17} /> Acceso clientes</Link>
      <button className="av-menu-icon" aria-label="Abrir menú" aria-haspopup="dialog" onClick={() => menu.current.showModal()}><Menu /></button>
    </div>
    <dialog className="av-menu" aria-label="Navegación" ref={menu} onClick={event => {
      if (event.target === menu.current) close();
    }}>
      <div className="av-wrap">
        <div className="av-nav"><Brand onClick={close} /><button className="av-menu-icon" aria-label="Cerrar menú" onClick={close}><X /></button></div>
        <nav>{nav}</nav>
        <Link className="av-btn av-gold" to="/acceso" onClick={close}>Acceso clientes <ArrowUpRight /></Link>
      </div>
    </dialog>
  </header>;
}

function Footer() {
  return <footer className="av-footer">
    <div className="av-wrap">
      <div className="av-footer-main">
        <div><Brand /><p>Valoración inmobiliaria de viviendas y terrenos en Nicaragua.</p></div>
        <div><h3>Soluciones</h3>
          <Link to="/servicios?tipo=vivienda">Avalúo de vivienda</Link>
          <Link to="/servicios?tipo=terreno">Avalúo de terreno</Link>
          <Link to="/empresas">Para empresas</Link>
        </div>
        <div><h3>AVALNIC</h3>
          <Link to="/nosotros">Nosotros</Link>
          <Link to="/plataforma">Plataforma</Link>
          <Link to="/acceso">Acceso clientes</Link>
        </div>
        <div><h3>Contacto</h3>
          <a href={whatsapp} target="_blank" rel="noreferrer">{phone} <ArrowUpRight size={14} /></a>
          <Link to="/contacto">Solicitar avalúo</Link>
        </div>
        <button className="av-round" aria-label="Volver arriba" onClick={() => window.scrollTo({ top: 0 })}><ArrowUp /></button>
      </div>
      <div className="av-footer-base">
        <span>© {new Date().getFullYear()} AVALNIC. Todos los derechos reservados.</span>
        <a href="https://xarcontech.com" target="_blank" rel="noreferrer">Desarrollo por <b>XARCON TECH</b> <ArrowUpRight size={14} /></a>
      </div>
    </div>
  </footer>;
}

export default function PublicLayout({ children }) {
  const { pathname, hash, key } = useLocation();
  const main = useRef(null);

  useLayoutEffect(() => () => window.scrollTo({ top: 0, behavior: 'instant' }), []);

  useLayoutEffect(() => {
    const destination = hash && document.getElementById(hash.slice(1));
    if (destination) destination.scrollIntoView();
    else {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (key !== 'default') main.current.focus({ preventScroll: true });
    }
  }, [pathname, hash, key]);

  return <div className="avalnic-public">
    <a className="av-skip" href="#principal">Ir al contenido</a>
    <Header />
    <main id="principal" ref={main} tabIndex={-1}>
      {children}
    </main>
    <Footer />
  </div>;
}
