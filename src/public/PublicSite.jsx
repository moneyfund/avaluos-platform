import { MotionConfig } from 'framer-motion';
import PublicLayout from './components/PublicLayout';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import PlatformPage from './pages/PlatformPage';
import BusinessPage from './pages/BusinessPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import '../styles/publicSite.css';

const views = {
  '/': HomePage,
  '/servicios': ServicesPage,
  '/plataforma': PlatformPage,
  '/empresas': BusinessPage,
  '/nosotros': AboutPage,
  '/contacto': ContactPage,
};

export default function PublicSite({ path }) {
  const Page = views[path];
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: .55, ease: [.22, 1, .36, 1] }}>
      <PublicLayout>
        <Page />
      </PublicLayout>
    </MotionConfig>
  );
}
