import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LA_LIBERTAD_CARDS,
  LA_LIBERTAD_HERO,
  MAIN_HERO_ARTICLE,
  PODCAST_FEATURED,
  REGIONAL_CARDS,
  SIDEBAR_REGIONAL,
  VIDEO_FEATURE,
} from '../data/newsData';
import { PodcastCard } from '../components/PodcastCard';
import { WordHighlightText } from '../components/WordHighlightText';
import { EasyReadBox } from '../components/EasyReadBox';

export const PortadaPage: React.FC = () => {
  const {
    activeRegion,
    highContrast,
    isReading,
    isReadingPaused,
    readingTargetId,
    readingElapsedSec,
    readingTotalSec,
    activeProfile,
    setActiveRegion,
    setActiveVideo,
    setIsRegionModalOpen,
    navigateToArticle,
    toggleReading,
  } = useApp();

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const isRegional = activeRegion !== 'Nacional';
  const heroArticle = isRegional
    ? {
      ...LA_LIBERTAD_HERO,
      category: activeRegion.toUpperCase(),
      title:
        activeRegion === 'La Libertad'
          ? LA_LIBERTAD_HERO.title
          : `${activeRegion}: los desafíos locales entre seguridad y servicios públicos`,
    }
    : MAIN_HERO_ARTICLE;

  const regionalCards = isRegional ? LA_LIBERTAD_CARDS : REGIONAL_CARDS;
  const isHeroPlaying = isReading && readingTargetId === 'hero-headline';

  return (
    <div className="px-4 md:px-10 lg:px-[80px] pt-[28px] pb-[56px] flex flex-col gap-[40px]">
      {/* Regional edition banner when a region is selected */}
      {isRegional && (
        <div className="flex flex-col gap-3">
          <div className={`text-[0.8125rem] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
            Inicio &gt; Ediciones &gt; <span className="font-semibold">{activeRegion}</span>
          </div>
          <div
            className={`rounded-[8px] px-5 py-3.5 flex flex-wrap items-center justify-between gap-4 border ${highContrast
              ? 'bg-[#1e1e1e] border-[#bfc3ca] text-white'
              : 'bg-[#edf2f8] border-[#dce0e6] text-[#111827]'
              }`}
          >
            <p className="font-lora font-bold text-[1.0625rem] md:text-[1.125rem]">
              Noticias de {activeRegion} — Actualidad y Cobertura Local
            </p>
            <button
              type="button"
              onClick={() => setActiveRegion('Nacional')}
              className={`h-[40px] px-4 rounded-[6px] border text-[0.8125rem] font-semibold flex items-center gap-2 cursor-pointer transition-colors ${highContrast
                ? 'bg-[#121212] border-[#bfc3ca] text-[#ffd700] hover:bg-[#2d2d2d]'
                : 'bg-white border-[#dce0e6] text-[#1a365d] hover:bg-[#f4f5f7]'
                }`}
            >
              <img
                src="./assets/2a9e9.svg"
                alt=""
                className={`w-[16px] h-[16px] ${highContrast ? 'invert' : ''}`}
              />
              <span>Restablecer a Edición Nacional</span>
            </button>
          </div>
        </div>
      )}

      {/* Main section: La noticia del día */}
      <section id="noticia-del-dia" tabIndex={-1} className="flex flex-col gap-[20px] outline-none">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-[10px]">
            <span
              className={`w-[4px] h-[24px] shrink-0 ${highContrast ? 'bg-[#ffd700]' : 'bg-[#d32f2f]'
                }`}
            />
            <h1 className="text-[1.375rem] font-normal">
              {isRegional ? `${activeRegion}, al día` : 'La noticia del día'}
            </h1>
          </div>
          <span
            className={`text-[0.75rem] font-semibold tracking-wider uppercase ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'
              }`}
          >
            {isRegional ? `EDICIÓN ${activeRegion.toUpperCase()}` : 'EDICIÓN NACIONAL'}
          </span>
        </div>

        <div
          className={`grid grid-cols-1 gap-[24px] items-start ${
            activeProfile === 'lectura-facil'
              ? 'max-w-[900px]'
              : 'lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_424px]'
          }`}
        >
          {/* Main Hero Article */}
          <article
            className={`rounded-[12px] overflow-hidden flex flex-col border transition-colors ${highContrast
              ? 'bg-[#1e1e1e] border-[#bfc3ca]'
              : 'bg-white border-transparent shadow-[0px_4px_16px_0px_rgba(17,24,39,0.04)]'
              }`}
          >
            <button
              type="button"
              onClick={() => navigateToArticle(heroArticle)}
              className="w-full h-[220px] sm:h-[320px] md:h-[400px] lg:h-[468px] relative overflow-hidden cursor-pointer border-0 p-0 block"
              aria-label={`Leer artículo: ${heroArticle.title}`}
            >
              <img
                src={heroArticle.image}
                alt={heroArticle.title}
                className="w-full h-full object-cover hover:scale-[1.01] transition-transform duration-300"
              />
            </button>

            <div className="p-[22px] md:p-[28px] flex flex-col gap-[16px]">
              <div className="flex items-center justify-between text-[0.75rem]">
                <span
                  className={`font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'
                    }`}
                >
                  {heroArticle.category}
                </span>
                <span className={highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}>
                  {heroArticle.badgeRight || 'ACTUALIDAD'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => navigateToArticle(heroArticle)}
                className="text-left bg-transparent border-0 p-0 cursor-pointer"
              >
                <h2
                  className={`font-lora font-bold text-[1.75rem] md:text-[2.25rem] leading-[1.15] hover:underline ${highContrast ? 'text-white' : 'text-[#111827]'
                    }`}
                >
                  <WordHighlightText text={heroArticle.title} targetId="hero-headline" />
                </h2>
              </button>

              <p
                className={`text-[1rem] md:text-[1.0625rem] leading-[1.55] ${highContrast ? 'text-[#e5e7eb]' : 'text-[#596273]'
                  }`}
              >
                <WordHighlightText
                  text={heroArticle.summary}
                  targetId="hero-headline"
                  wordOffset={heroArticle.title.trim().split(/\s+/).length}
                />
              </p>

              <p className={`text-[0.75rem] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
                {heroArticle.author} • {heroArticle.timeAgo} • {heroArticle.readTime}
              </p>

              <div
                className={`pt-[16px] border-t flex flex-wrap items-center gap-[16px] ${highContrast ? 'border-[#374151]' : 'border-[#dce0e6]'
                  }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    toggleReading('hero-headline', `${heroArticle.title} ${heroArticle.summary}`)
                  }
                  className={`min-h-[44px] px-[14px] py-2 rounded-[6px] border flex items-center gap-[8px] text-[0.875rem] font-semibold cursor-pointer transition-colors ${highContrast
                    ? 'bg-[#ffd700] border-[#ffd700] text-[#1e1e1e] hover:bg-[#facc15]'
                    : 'bg-[#edf2f8] border-[#edf2f8] text-[#1a365d] hover:bg-[#dce6f2]'
                    }`}
                >
                  <img
                    src="./assets/650ad.svg"
                    alt=""
                    className={`w-[20px] h-[20px] ${highContrast ? 'brightness-0' : ''}`}
                  />
                  <span>
                    {isHeroPlaying
                      ? isReadingPaused
                        ? 'Reanudar este artículo'
                        : 'Pausar este artículo'
                      : 'Escuchar este artículo'}
                  </span>
                </button>

                {isHeroPlaying ? (
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-[3px] h-[20px]" aria-hidden="true">
                      {[8, 16, 20, 12, 18, 10, 16].map((h, i) => (
                        <span
                          key={i}
                          style={{ height: `${h}px`, animationDelay: `${i * 0.1}s` }}
                          className={`w-[3px] rounded-[2px] ${isReadingPaused ? '' : 'animate-wave'
                            } ${highContrast ? 'bg-[#ffd700]' : 'bg-[#d32f2f]'}`}
                        />
                      ))}
                    </div>
                    <span
                      className={`text-[0.8125rem] font-semibold tabular-nums ${highContrast ? 'text-[#ffd700]' : 'text-[#596273]'
                        }`}
                    >
                      {formatClock(readingElapsedSec)} / {formatClock(readingTotalSec)}
                    </span>
                  </div>
                ) : (
                  <span className={`text-[0.75rem] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
                    4 min
                  </span>
                )}
              </div>

              <EasyReadBox article={heroArticle} />
            </div>
          </article>

          {/* Right Sidebar Stack (hidden in clean Lectura Fácil mode) */}
          {activeProfile !== 'lectura-facil' && (
          <aside className="flex flex-col gap-[20px]">
            {/* Video Card */}
            <article
              tabIndex={0}
              role="button"
              onClick={() => setActiveVideo(VIDEO_FEATURE)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveVideo(VIDEO_FEATURE);
                }
              }}
              className={`rounded-[12px] overflow-hidden border cursor-pointer group transition-colors ${highContrast
                ? 'bg-[#1e1e1e] border-[#bfc3ca]'
                : 'bg-white border-transparent shadow-sm hover:shadow-md'
                }`}
            >
              <div className="relative h-[204px] w-full overflow-hidden">
                <img
                  src={VIDEO_FEATURE.image}
                  alt={VIDEO_FEATURE.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-[#111827]/20" />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[56px] h-[56px] rounded-full bg-white flex items-center justify-center shadow-lg">
                  <img src="./assets/79f89.svg" alt="Reproducir video" className="w-[24px] h-[24px]" />
                </div>
                <span className="absolute bottom-[12px] right-[12px] bg-[#111827]/75 text-white text-[0.6875rem] px-[8px] py-[4px] rounded-[4px]">
                  {VIDEO_FEATURE.videoDuration}
                </span>
              </div>
              <div className="p-[20px] flex flex-col gap-[10px]">
                <span
                  className={`text-[0.6875rem] font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'
                    }`}
                >
                  VIDEO
                </span>
                <h3
                  className={`font-lora font-bold text-[1.375rem] md:text-[1.4375rem] leading-[1.2] group-hover:underline ${highContrast ? 'text-white' : 'text-[#111827]'
                    }`}
                >
                  {isRegional && activeRegion === 'La Libertad'
                    ? 'Trujillo: una mirada a la agenda de seguridad ciudadana'
                    : VIDEO_FEATURE.title}
                </h3>
              </div>
            </article>

            {/* Podcast Card */}
            <PodcastCard
              episode={PODCAST_FEATURED}
              titleOverride={
                isRegional
                  ? `Las Imperdibles de Correo: Voces y agenda de ${activeRegion}`
                  : PODCAST_FEATURED.title
              }
            />

            {/* Compact Regional Card */}
            <article
              tabIndex={0}
              role="button"
              onClick={() => navigateToArticle(SIDEBAR_REGIONAL)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigateToArticle(SIDEBAR_REGIONAL);
                }
              }}
              className={`rounded-[12px] p-4 sm:p-[18px] flex gap-3.5 sm:gap-[16px] items-start border cursor-pointer group transition-colors ${highContrast
                ? 'bg-[#1e1e1e] border-[#bfc3ca]'
                : 'bg-white border-transparent shadow-sm hover:shadow-md'
                }`}
            >
              <div className="w-[118px] h-[132px] rounded-[6px] overflow-hidden shrink-0">
                <img
                  src={SIDEBAR_REGIONAL.image}
                  alt={SIDEBAR_REGIONAL.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-[10px]">
                <span
                  className={`text-[0.6875rem] font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'
                    }`}
                >
                  {isRegional ? activeRegion.toUpperCase() : SIDEBAR_REGIONAL.category}
                </span>
                <h3
                  className={`font-lora font-bold text-[1.1875rem] md:text-[1.25rem] leading-[1.25] group-hover:underline ${highContrast ? 'text-white' : 'text-[#111827]'
                    }`}
                >
                  {isRegional
                    ? 'Seguridad local: prevención y diálogo en los barrios'
                    : SIDEBAR_REGIONAL.title}
                </h3>
              </div>
            </article>
          </aside>
          )}
        </div>
      </section>

      {/* Bottom section: El Perú, región por región */}
      <section
        className={`pt-[24px] border-t flex flex-col gap-[20px] ${highContrast ? 'border-[#374151]' : 'border-[#dce0e6]'
          }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-[10px]">
            <span
              className={`w-[4px] h-[24px] shrink-0 ${highContrast ? 'bg-[#ffd700]' : 'bg-[#d32f2f]'
                }`}
            />
            <h2 className="text-[1.375rem] font-normal">
              {isRegional ? `Más de ${activeRegion}` : 'Cobertura nacional, ciudad por ciudad'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsRegionModalOpen(true)}
            className={`h-[44px] px-[14px] rounded-[6px] flex items-center gap-[8px] text-[0.875rem] font-semibold cursor-pointer transition-colors border ${highContrast
              ? 'bg-[#1e1e1e] border-[#bfc3ca] text-[#ffd700] hover:bg-[#2d2d2d]'
              : 'bg-[#f4f5f7] border-[#f4f5f7] text-[#1a365d] hover:bg-[#e5e7eb]'
              }`}
          >
            <img
              src="./assets/cdd67.svg"
              alt=""
              className={`w-[20px] h-[20px] ${highContrast ? 'invert' : ''}`}
            />
            <span>{isRegional ? 'Toda la cobertura local' : 'Ver todas las ediciones'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[20px] lg:gap-[24px]">
          {regionalCards.map((card) => (
            <article
              key={card.id}
              tabIndex={0}
              role="button"
              onClick={() => navigateToArticle(card)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigateToArticle(card);
                }
              }}
              className={`rounded-[12px] overflow-hidden border cursor-pointer group flex flex-col transition-colors ${highContrast
                ? 'bg-[#1e1e1e] border-[#bfc3ca]'
                : 'bg-white border-transparent shadow-sm hover:shadow-md'
                }`}
            >
              <div className="h-[192px] w-full overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-[22px] flex flex-col gap-[12px] flex-1">
                <span
                  className={`text-[0.6875rem] font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'
                    }`}
                >
                  {card.category}
                </span>
                <h3
                  className={`font-lora font-bold text-[1.375rem] md:text-[1.4375rem] leading-[1.25] group-hover:underline ${highContrast ? 'text-white' : 'text-[#111827]'
                    }`}
                >
                  {card.title}
                </h3>
                <p
                  className={`text-[0.875rem] leading-[1.5] flex-1 ${highContrast ? 'text-[#e5e7eb]' : 'text-[#596273]'
                    }`}
                >
                  {card.summary}
                </p>
                <p className={`text-[0.6875rem] ${highContrast ? 'text-[#9ca3af]' : 'text-[#596273]'}`}>
                  {card.author}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
