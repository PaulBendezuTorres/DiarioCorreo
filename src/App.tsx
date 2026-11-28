import React, { useEffect } from 'react';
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

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key !== 'ArrowRight' &&
        e.key !== 'ArrowLeft' &&
        e.key !== 'ArrowDown' &&
        e.key !== 'ArrowUp'
      ) {
        return;
      }

      const active = document.activeElement as HTMLElement | null;
      if (
        active &&
        (active.tagName === 'INPUT' ||
          active.tagName === 'TEXTAREA' ||
          active.tagName === 'SELECT' ||
          active.isContentEditable)
      ) {
        return;
      }

      e.preventDefault();

      const openDialog = document.querySelector<HTMLElement>('[role="dialog"]');
      const scope: ParentNode = openDialog || document;
      const focusables = Array.from(
        scope.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => {
        const style = window.getComputedStyle(el);
        return style.display !== 'none' && style.visibility !== 'hidden' && el.offsetParent !== null;
      });

      if (focusables.length === 0) return;

      const currentIdx = active ? focusables.indexOf(active) : -1;
      const isForward = e.key === 'ArrowRight' || e.key === 'ArrowDown';

      let nextIdx: number;
      if (currentIdx === -1) {
        nextIdx = isForward ? 0 : focusables.length - 1;
      } else if (isForward) {
        nextIdx = (currentIdx + 1) % focusables.length;
      } else {
        nextIdx = (currentIdx - 1 + focusables.length) % focusables.length;
      }

      const nextEl = focusables[nextIdx];
      nextEl.focus();
      nextEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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
