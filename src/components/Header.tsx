import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { MAIN_HERO_ARTICLE, SECTIONS, SUGGESTED_SEARCHES } from '../data/newsData';

export const Header: React.FC = () => {
  const {
    activeSection,
    activeRegion,
    searchQuery,
    isSearchDropdownOpen,
    highContrast,
    fontScale,
    isReading,
    isVoiceListening,
    voiceFeedback,
    activeProfile,
    user,
    isSubscriber,
    navigateToPortada,
    navigateToSection,
    navigateToSearch,
    setSearchQuery,
    setIsSearchDropdownOpen,
    setIsRegionModalOpen,
    openAuthModal,
    setIsCorreoIAOpen,
    toggleHighContrast,
    increaseFont,
    decreaseFont,
    toggleReading,
    stopReading,
    toggleVoiceListening,
    applyAdaptiveProfile,
  } = useApp();

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchWrapperRef = useRef<HTMLDivElement>(null);
  const profileWrapperRef = useRef<HTMLDivElement>(null);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [todayDate, setTodayDate] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTodayDate(new Date());
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const formattedDate = useMemo(() => {
    const raw = new Intl.DateTimeFormat('es-PE', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(todayDate);
    return raw.charAt(0).toUpperCase() + raw.slice(1);
  }, [todayDate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        setIsSearchDropdownOpen(true);
      } else if (e.key === 'Escape') {
        setIsSearchDropdownOpen(false);
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchDropdownOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target as Node)) {
        setIsSearchDropdownOpen(false);
      }
      if (profileWrapperRef.current && !profileWrapperRef.current.contains(e.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setIsSearchDropdownOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigateToSearch(searchQuery.trim());
    }
  };

  return (
    <header className="w-full relative z-40">
      <a
        href="#noticia-del-dia"
        onClick={(e) => {
          e.preventDefault();
          const target =
            document.getElementById('noticia-del-dia') ||
            document.getElementById('main-content');
          if (target) {
            target.focus({ preventScroll: false });
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }}
        className="skip-link"
      >
        Saltar al contenido principal
      </a>

      {/* Top utility bar - fixed/sticky at top */}
      <div
        className={`sticky top-0 z-50 min-h-[52px] px-4 md:px-10 lg:px-[80px] py-2 flex flex-wrap items-center justify-between gap-2 md:gap-3 border-b ${highContrast ? 'bg-[#000000] border-[#ffd700]' : 'bg-[#1e1e1e] border-transparent'
          }`}
      >
        <p className="text-[12px] sm:text-[13px] text-white font-normal">
          Lima • {formattedDate}
        </p>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={decreaseFont}
            disabled={fontScale <= 0.85}
            aria-label="Disminuir tamaño de texto"
            title={`Tamaño actual: ${Math.round(fontScale * 100)}%`}
            className="bg-[#1e1e1e] hover:bg-[#2d2d2d] disabled:opacity-40 border border-[#1e1e1e] hover:border-[#4b5563] text-white text-[14px] font-semibold h-[40px] sm:h-[44px] min-w-[44px] px-[12px] sm:px-[14px] rounded-[6px] cursor-pointer transition-colors"
          >
            A-
          </button>
          <button
            type="button"
            onClick={increaseFont}
            disabled={fontScale >= 2.0}
            aria-label="Aumentar tamaño de texto"
            title={`Texto ampliado: ${Math.round(fontScale * 100)}%`}
            className="bg-[#1e1e1e] hover:bg-[#2d2d2d] disabled:opacity-40 border border-[#1e1e1e] hover:border-[#4b5563] text-white text-[14px] font-semibold h-[40px] sm:h-[44px] min-w-[44px] px-[12px] sm:px-[14px] rounded-[6px] cursor-pointer transition-colors"
          >
            A+{fontScale !== 1 ? ` ${Math.round(fontScale * 100)}%` : ''}
          </button>
          <button
            type="button"
            onClick={toggleHighContrast}
            aria-pressed={highContrast}
            className={`h-[44px] min-w-[44px] px-[14px] rounded-[6px] text-[14px] font-semibold cursor-pointer transition-colors flex items-center justify-center ${highContrast
              ? 'bg-[#ffd700] border-2 border-[#ffd700] text-[#1e1e1e]'
              : 'bg-[#1e1e1e] hover:bg-[#2d2d2d] border border-[#1e1e1e] hover:border-[#4b5563] text-white'
              }`}
          >
            Contraste ◐
          </button>
          <button
            type="button"
            onClick={() => {
              if (isReading) {
                stopReading();
              } else {
                toggleReading(
                  'hero-headline',
                  `${MAIN_HERO_ARTICLE.title} ${MAIN_HERO_ARTICLE.summary}`
                );
              }
            }}
            aria-pressed={isReading}
            className={`h-[44px] min-w-[44px] px-[14px] rounded-[6px] text-[14px] font-semibold cursor-pointer transition-colors flex items-center gap-2 ${isReading
              ? 'bg-[#d32f2f] border border-[#d32f2f] text-white'
              : 'bg-[#1e1e1e] hover:bg-[#2d2d2d] border border-[#1e1e1e] hover:border-[#4b5563] text-white'
              }`}
          >
            <img src="./assets/459fb.svg" alt="" className="w-[20px] h-[20px]" />
            <span>{isReading ? 'Detener' : 'Escuchar'}</span>
          </button>
          <button
            type="button"
            onClick={toggleVoiceListening}
            aria-pressed={isVoiceListening}
            aria-label="Activar comandos por voz"
            title='Prueba decir: "Abrir Ica", "Activar contraste" o "Escuchar noticia"'
            className={`h-[44px] min-w-[44px] px-[14px] rounded-[6px] text-[14px] font-semibold cursor-pointer transition-colors flex items-center gap-2 ${isVoiceListening
              ? 'bg-[#d32f2f] border border-[#ffd700] text-white'
              : 'bg-[#1e1e1e] hover:bg-[#2d2d2d] border border-[#1e1e1e] hover:border-[#4b5563] text-white'
              }`}
          >
            <img src="./assets/eb2ab.svg" alt="" className="w-[18px] h-[18px]" />
            <span>{isVoiceListening ? 'Detener voz' : 'Voz'}</span>
          </button>

          {/* Compact Adaptive Profiles Dropdown inside top bar */}
          <div ref={profileWrapperRef} className="relative">
            <button
              type="button"
              onClick={() => setIsProfileMenuOpen((o) => !o)}
              aria-expanded={isProfileMenuOpen}
              aria-haspopup="menu"
              className={`h-[44px] min-w-[44px] px-[14px] rounded-[6px] text-[14px] font-semibold cursor-pointer transition-colors flex items-center gap-1.5 ${activeProfile !== 'normal'
                  ? 'bg-[#ffd700] border border-[#ffd700] text-[#1e1e1e]'
                  : 'bg-[#1e1e1e] hover:bg-[#2d2d2d] border border-[#1e1e1e] hover:border-[#4b5563] text-white'
                }`}
            >
              <span>
                {activeProfile === 'baja-vision'
                  ? 'Baja Visión'
                  : activeProfile === 'lectura-facil'
                    ? 'Lectura Fácil'
                    : activeProfile === 'manos-libres'
                      ? 'Manos Libres'
                      : 'Perfiles ▾'}
              </span>
            </button>

            {isProfileMenuOpen && (
              <div
                role="menu"
                aria-label="Perfiles adaptativos"
                className={`absolute right-0 top-[48px] w-[240px] rounded-[8px] border shadow-xl z-50 overflow-hidden ${highContrast
                    ? 'bg-[#121212] border-[#ffd700] text-white'
                    : 'bg-white border-[#dce0e6] text-[#111827]'
                  }`}
              >
                {(
                  [
                    { id: 'baja-vision', title: 'Baja Visión', desc: 'Contraste 14:1 y texto 150%' },
                    { id: 'lectura-facil', title: 'Lectura Fácil', desc: 'Resumen IA y vista limpia' },
                    { id: 'manos-libres', title: 'Manos Libres', desc: 'Control por voz nativo' },
                    { id: 'normal', title: 'Estándar', desc: 'Restablecer configuración' },
                  ] as const
                ).map((item) => {
                  const isSelected = activeProfile === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isSelected}
                      onClick={() => {
                        applyAdaptiveProfile(item.id);
                        setIsProfileMenuOpen(false);
                      }}
                      className={`w-full px-4 py-2.5 text-left border-b last:border-b-0 cursor-pointer transition-colors ${highContrast
                          ? `border-[#374151] ${isSelected ? 'bg-[#ffd700] text-[#000000]' : 'hover:bg-[#1e1e1e]'}`
                          : `border-[#edf2f8] ${isSelected ? 'bg-[#edf2f8] text-[#1a365d]' : 'hover:bg-[#f4f5f7]'}`
                        }`}
                    >
                      <p className="text-[13px] font-bold">{item.title}</p>
                      <p className={`text-[11px] ${isSelected && highContrast ? 'text-[#1e1e1e]' : highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
                        {item.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          {isReading ? (
            <div className="flex items-center gap-[3px] h-[24px]" aria-label="Lectura de audio activa">
              {[10, 18, 24, 14, 20, 12, 22, 16, 10].map((h, idx) => (
                <span
                  key={idx}
                  style={{ height: `${h}px`, animationDelay: `${idx * 0.1}s` }}
                  className="w-[3px] rounded-[2px] bg-white animate-wave"
                />
              ))}
            </div>
          ) : (
            <p className="text-[12px] font-medium text-[#9ca3af] whitespace-nowrap">
              Pulsa Tab para navegar con el teclado
            </p>
          )}
        </div>
      </div>

        { voiceFeedback && (isVoiceListening || !voiceFeedback.startsWith('Escuchando')) && (
          <div
            role="status"
            aria-live="polite"
            className={`px-4 md:px-10 lg:px-[80px] py-2 text-[13px] font-medium flex items-center gap-2.5 border-b ${highContrast
                ? 'bg-[#121212] border-[#ffd700] text-[#ffd700]'
                : 'bg-[#1a365d] border-[#1a365d] text-white'
              }`}
          >
            <img src="./assets/eb2ab.svg" alt="" className="w-[16px] h-[16px] shrink-0" />
            <span>{voiceFeedback}</span>
          </div>
        )}

      {/* Brand + Search + Regions */}
      <div
        className={`min-h-[116px] px-4 md:px-10 lg:px-[80px] py-4 flex flex-wrap items-center justify-between gap-4 lg:gap-6 transition-colors ${highContrast ? 'bg-[#1e1e1e]' : 'bg-white'
          }`}
      >
        <div className="flex items-center gap-3 sm:gap-4 shrink-0 order-1">
          <button
            type="button"
            onClick={navigateToPortada}
            className="flex flex-col items-start text-left cursor-pointer shrink-0 bg-transparent border-0 p-0"
            aria-label="Ir a la portada de Diario Correo"
          >
            <span
              className={`font-black italic leading-none text-[36px] sm:text-[44px] lg:text-[54px] tracking-tight ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'
                }`}
            >
              CORREO
            </span>
            <span
              className={`font-bold text-[9px] sm:text-[10px] tracking-[0.04em] mt-[3px] ${highContrast ? 'text-white' : 'text-[#111827]'
                }`}
            >
              EL DIARIO DE LA GENTE
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsCorreoIAOpen(true)}
            className={`hidden sm:inline-flex items-center gap-2 h-[42px] px-4 rounded-full border text-[13px] font-semibold cursor-pointer transition-all shadow-sm ${
              highContrast
                ? 'bg-[#121212] border-[#ffd700] text-[#ffd700] hover:bg-[#2d2d2d]'
                : 'bg-[#f4f5f7] border-[#dce0e6] text-[#111827] hover:bg-[#edf2f8] hover:border-[#1a365d]'
            }`}
          >
            <span aria-hidden="true" className={highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}>
              ✦
            </span>
            <span>Pregúntale a Correo IA</span>
          </button>
        </div>

        {/* Search box with dropdown */}
        <div ref={searchWrapperRef} className="relative w-full md:w-auto md:flex-1 md:max-w-[550px] order-3 md:order-2">
          <form
            onSubmit={handleSearchSubmit}
            className={`flex items-center gap-[12px] h-[50px] px-[16px] rounded-[6px] border transition-colors ${highContrast
              ? 'bg-[#1e1e1e] border-[#bfc3ca]'
              : isSearchDropdownOpen
                ? 'bg-white border-[#d32f2f] ring-1 ring-[#d32f2f]/20'
                : 'bg-white border-[#dce0e6]'
              }`}
          >
            <img
              src="./assets/f70bb.svg"
              alt=""
              className={`w-[20px] h-[20px] shrink-0 ${highContrast ? 'invert' : ''}`}
            />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchDropdownOpen(true)}
              placeholder="Buscar noticias..."
              aria-label="Buscar noticias"
              className={`flex-1 min-w-0 bg-transparent border-0 outline-none text-[15px] ${highContrast
                ? 'text-white placeholder:text-[#d1d5db]'
                : 'text-[#111827] placeholder:text-[#596273]'
                }`}
            />
            <kbd
              className={`hidden sm:inline-flex items-center px-[9px] py-[5px] rounded-[4px] text-[11px] font-medium border ${highContrast
                ? 'bg-[#121212] border-[#bfc3ca] text-white'
                : 'bg-[#edf2f8] border-[#dce0e6] text-[#596273]'
                }`}
            >
              Ctrl K
            </kbd>
          </form>

          {isSearchDropdownOpen && (
            <div
              className={`absolute left-0 right-0 top-[56px] rounded-[8px] border shadow-xl z-50 overflow-hidden ${highContrast
                ? 'bg-[#1e1e1e] border-[#bfc3ca]'
                : 'bg-white border-[#dce0e6]'
                }`}
            >
              <div
                className={`px-4 py-2.5 text-[11px] font-bold tracking-wider uppercase border-b ${highContrast
                  ? 'text-[#ffd700] border-[#374151]'
                  : 'text-[#596273] border-[#edf2f8]'
                  }`}
              >
                BÚSQUEDAS SUGERIDAS
              </div>
              <ul className="divide-y divide-[#edf2f8] dark:divide-[#374151]">
                {SUGGESTED_SEARCHES.filter(
                  (item) =>
                    !searchQuery.trim() ||
                    item.toLowerCase().includes(searchQuery.toLowerCase())
                ).map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => navigateToSearch(item)}
                      className={`w-full px-4 py-3 flex items-center justify-between text-left text-[14px] cursor-pointer transition-colors ${highContrast
                        ? 'text-white hover:bg-[#2d2d2d]'
                        : 'text-[#111827] hover:bg-[#f4f5f7]'
                        }`}
                    >
                      <span className="flex items-center gap-3">
                        <img
                          src="./assets/f70bb.svg"
                          alt=""
                          className={`w-[16px] h-[16px] opacity-60 ${highContrast ? 'invert' : ''}`}
                        />
                        <span>{item}</span>
                      </span>
                      <img
                        src="./assets/4b88a.svg"
                        alt=""
                        className={`w-[16px] h-[16px] opacity-60 ${highContrast ? 'invert' : ''}`}
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Region, Subscribe & Login buttons */}
        <div className="flex items-center gap-2 shrink-0 order-2 md:order-3">
          <button
            type="button"
            onClick={() => setIsRegionModalOpen(true)}
            className={`h-[44px] min-w-[44px] px-[12px] rounded-[6px] border flex items-center gap-[8px] text-[13px] font-semibold cursor-pointer transition-colors shrink-0 ${highContrast
              ? 'bg-[#ffd700] border-[#ffd700] text-[#1e1e1e]'
              : 'bg-[#1a365d] hover:bg-[#142a4a] border-[#1a365d] text-white'
              }`}
          >
            <img
              src="./assets/fd0b7.svg"
              alt=""
              className={`w-[18px] h-[18px] ${highContrast ? 'invert' : ''}`}
            />
            <span>{activeRegion === 'Nacional' ? 'Ediciones ▾' : `${activeRegion} ▾`}</span>
          </button>

          <button
            type="button"
            onClick={() => openAuthModal('plans')}
            className={`hidden lg:inline-flex h-[44px] px-4 rounded-full border items-center text-[13px] font-bold tracking-wide cursor-pointer transition-colors shrink-0 ${
              highContrast
                ? 'bg-[#1e1e1e] border-[#ffd700] text-[#ffd700] hover:bg-[#2d2d2d]'
                : 'bg-[#edf2f8] border-[#1a365d]/30 text-[#1a365d] hover:bg-[#dce6f2]'
            }`}
          >
            SUSCRÍBETE
          </button>

          <button
            type="button"
            onClick={() => openAuthModal('login')}
            className={`h-[44px] min-w-[44px] px-4 rounded-full border flex items-center gap-2 text-[13px] font-semibold cursor-pointer transition-colors shrink-0 shadow-sm ${
              isSubscriber
                ? highContrast
                  ? 'bg-[#ffd700] border-[#ffd700] text-[#000000]'
                  : 'bg-[#111827] border-[#111827] text-white ring-2 ring-[#1a365d]/30'
                : highContrast
                ? 'bg-[#1e1e1e] border-white text-white hover:border-[#ffd700]'
                : 'bg-[#111827] hover:bg-[#1f2937] border-[#111827] text-white'
            }`}
          >
            <span aria-hidden="true">◉</span>
            <span>
              {user
                ? isSubscriber
                  ? 'Suscriptor'
                  : user.name.split(' ')[0]
                : 'Inicia sesión'}
            </span>
          </button>
        </div>
      </div>

      {/* Sections Nav */}
      <nav
        aria-label="Secciones principales"
        className={`min-h-[52px] px-4 md:px-10 lg:px-[80px] border-t border-b flex items-center gap-5 sm:gap-[28px] overflow-x-auto no-scrollbar ${highContrast
          ? 'bg-[#1e1e1e] border-[#bfc3ca]'
          : 'bg-white border-[#dce0e6]'
          }`}
      >
        {SECTIONS.map((sec) => {
          const isActive = activeSection === sec;
          return (
            <button
              key={sec}
              type="button"
              onClick={() => navigateToSection(sec)}
              className={`h-[56px] flex items-center whitespace-nowrap text-[14px] cursor-pointer transition-colors border-b-[3px] shrink-0 bg-transparent ${isActive
                ? highContrast
                  ? 'border-[#ffd700] text-[#ffd700] font-bold'
                  : 'border-[#d32f2f] text-[#d32f2f] font-bold'
                : highContrast
                  ? 'border-transparent text-[#ffd700] font-medium hover:text-white'
                  : 'border-transparent text-[#1a365d] font-medium hover:text-[#d32f2f]'
                }`}
            >
              {sec}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
