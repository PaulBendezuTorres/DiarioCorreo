import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { MACRO_REGIONS } from '../data/newsData';

export const RegionModal: React.FC = () => {
  const { isRegionModalOpen, setIsRegionModalOpen, activeRegion, setActiveRegion, highContrast } =
    useApp();

  useEffect(() => {
    if (!isRegionModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsRegionModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isRegionModalOpen, setIsRegionModalOpen]);

  if (!isRegionModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 flex items-start justify-center pt-10 md:pt-16 px-4 pb-8 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="region-modal-title"
      onClick={() => setIsRegionModalOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-[1080px] rounded-[12px] shadow-2xl p-6 md:p-8 border ${highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca] text-white' : 'bg-white border-[#dce0e6] text-[#111827]'
          }`}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2 id="region-modal-title" className="font-lora font-bold text-[26px] md:text-[30px] leading-tight">
              Selecciona una Edición
            </h2>
            <p className={`text-[14px] mt-1 ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
              Encuentra las noticias de tu comunidad.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsRegionModalOpen(false)}
            className={`h-[40px] px-4 rounded-[6px] border text-[13px] font-semibold cursor-pointer flex items-center gap-2 ${highContrast
                ? 'bg-[#121212] border-[#bfc3ca] text-white hover:bg-[#2d2d2d]'
                : 'bg-white border-[#dce0e6] text-[#111827] hover:bg-[#f4f5f7]'
              }`}
          >
            <span>Cerrar</span>
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        {/* Current edition banner */}
        <div
          className={`rounded-[8px] px-4 py-3 mb-6 flex flex-wrap items-center justify-between gap-3 ${highContrast ? 'bg-[#121212] border border-[#bfc3ca]' : 'bg-[#edf2f8]'
            }`}
        >
          <div className="flex items-center gap-2.5 text-[13px] font-medium">
            <img
              src="/assets/86410.svg"
              alt=""
              className={`w-[18px] h-[18px] ${highContrast ? 'invert' : ''}`}
            />
            <span>
              Edición actual: <strong>{activeRegion}</strong>
            </span>
          </div>
          {activeRegion !== 'Nacional' && (
            <button
              type="button"
              onClick={() => setActiveRegion('Nacional')}
              className={`text-[13px] font-semibold underline cursor-pointer bg-transparent border-0 ${highContrast ? 'text-[#ffd700]' : 'text-[#1a365d]'
                }`}
            >
              Volver a Edición Nacional
            </button>
          )}
        </div>

        {/* 4 Macro regions grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MACRO_REGIONS.map((macro) => (
            <div key={macro.name} className="flex flex-col gap-2.5">
              <h3
                className={`text-[13px] font-semibold pb-1 ${highContrast ? 'text-[#ffd700]' : 'text-[#596273]'
                  }`}
              >
                {macro.name}
              </h3>
              <div className="flex flex-col gap-2">
                {macro.regions.map((region) => {
                  const isSelected = activeRegion === region || (activeRegion === 'Nacional' && region === 'La Libertad');
                  const isTrulyActive = activeRegion === region;
                  return (
                    <button
                      key={region}
                      type="button"
                      onClick={() => setActiveRegion(region)}
                      className={`h-[42px] px-4 rounded-[6px] border text-left text-[14px] flex items-center justify-between cursor-pointer transition-colors ${isTrulyActive || isSelected
                          ? highContrast
                            ? 'border-[#ffd700] bg-[#121212] text-[#ffd700] font-semibold'
                            : 'border-[#d32f2f] bg-white text-[#d32f2f] font-semibold'
                          : highContrast
                            ? 'border-[#374151] bg-[#1e1e1e] text-white hover:border-[#ffd700]'
                            : 'border-[#dce0e6] bg-white text-[#111827] hover:border-[#1a365d]'
                        }`}
                    >
                      <span>{region}</span>
                      {(isTrulyActive || isSelected) && <span aria-hidden="true">→</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <p className={`text-[12px] mt-6 ${highContrast ? 'text-[#9ca3af]' : 'text-[#596273]'}`}>
          Puedes volver a la edición nacional desde la cabecera de tu edición.
        </p>
      </div>
    </div>
  );
};
