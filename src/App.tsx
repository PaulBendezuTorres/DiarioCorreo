import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { RegionModal } from './components/RegionModal';
import { VideoModal } from './components/VideoModal';
import { PortadaPage } from './pages/PortadaPage';
import { SeccionPage } from './pages/SeccionPage';
import { ArticuloPage } from './pages/ArticuloPage';
import { PodcastsPage } from './pages/PodcastsPage';
import { BusquedaPage } from './pages/BusquedaPage';

const AppShell: React.FC = () => {
  const { route, highContrast } = useApp();

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors ${highContrast ? 'bg-[#000000] text-white' : 'bg-[#f4f5f7] text-[#111827]'
      }`}
    >
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 w-full max-w-[1440px] mx-auto outline-none">
        {route === 'portada' && <PortadaPage />}
        {route === 'seccion' && <SeccionPage />}
        {route === 'articulo' && <ArticuloPage />}
        {route === 'podcasts' && <PodcastsPage />}
        {route === 'busqueda' && <BusquedaPage />}
      </main>
      <Footer />
      <RegionModal />
      <VideoModal />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
