import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, matchPath, useLocation } from 'react-router-dom';
import { pages } from './public/site';
import './styles/index.css';

const Portal = lazy(() => import('./App'));
const PublicSite = lazy(() => import('./public/PublicSite'));

function Entry() {
  const { pathname, search } = useLocation();
  // Los enlaces de organización siguen abriendo el acceso con su propia identidad.
  const tenantAccess = pathname === '/' && new URLSearchParams(search).get('tenant');
  const page = !tenantAccess && pages.find(({ path }) => matchPath(path, pathname));

  return <Suspense fallback={<div className="av-loader" role="status"><img src="/images/simbolo.webp" alt="Cargando AVALNIC" /></div>}>
    {page ? <PublicSite path={page.path} /> : <Portal />}
  </Suspense>;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><Entry /></BrowserRouter>
  </React.StrictMode>,
);
