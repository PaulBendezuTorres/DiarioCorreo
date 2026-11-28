import React from 'react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { highContrast, navigateToSection, setActiveRegion } = useApp();

  return (
    <footer className="bg-[#1e1e1e] text-white pt-[48px] pb-[24px] px-4 md:px-10 lg:px-[80px] w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[300px_1fr_1fr_1fr] xl:grid-cols-[350px_1fr_1fr_1fr] gap-8 lg:gap-[48px] xl:gap-[56px] pb-[28px]">
          <div className="flex flex-col gap-[18px]">
            <p
              className={`font-black italic text-[2.5rem] leading-none ${highContrast ? 'text-[#ffd700]' : 'text-white'
                }`}
            >
              CORREO
            </p>
            <p className="text-[0.875rem] leading-[1.65] text-[#9ca3af]">
              El diario de la gente. Actualidad, historias y voces del país, con una mirada nacional y local.
            </p>
            <p className="text-[0.75rem] text-[#9ca3af]">Lima · Edición digital</p>
          </div>

          <div className="flex flex-col gap-[8px]">
            <p className="text-[0.875rem] font-bold text-white">Secciones</p>
            <div className="flex flex-col">
              {(['Política', 'Economía', 'Mundo', 'Podcasts'] as const).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => navigateToSection(sec)}
                  className="min-h-[44px] flex items-center text-left text-[0.8125rem] text-[#9ca3af] hover:text-white cursor-pointer bg-transparent border-0 p-0 transition-colors"
                >
                  {sec}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[8px]">
            <p className="text-[0.875rem] font-bold text-white">Ediciones locales</p>
            <div className="flex flex-col">
              {['La Libertad', 'Arequipa', 'Piura', 'Puno'].map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setActiveRegion(reg)}
                  className="min-h-[44px] flex items-center text-left text-[0.8125rem] text-[#9ca3af] hover:text-white cursor-pointer bg-transparent border-0 p-0 transition-colors"
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[8px]">
            <p className="text-[0.875rem] font-bold text-white">Ayuda y términos</p>
            <div className="flex flex-col">
              {['Contáctanos', 'Aviso de privacidad', 'Términos y condiciones', 'Libro de reclamaciones'].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={(e) => e.preventDefault()}
                    className="min-h-[44px] flex items-center text-[0.8125rem] text-[#9ca3af] hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 pt-[22px] flex flex-wrap items-center justify-between gap-4 text-[0.75rem] text-[#9ca3af]">
          <p>© 2026 Diario Correo. Todos los derechos reservados.</p>
          <p>Información que nos conecta.</p>
        </div>
    </footer>
  );
};
