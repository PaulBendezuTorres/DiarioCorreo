import React from 'react';
import { useApp } from '../context/AppContext';
import {
  MAIN_HERO_ARTICLE,
  PODCAST_FEATURED,
  POLITICA_AGENDA_NOTES,
  VIDEO_FEATURE,
} from '../data/newsData';
import { PodcastCard } from '../components/PodcastCard';

export const SeccionPage: React.FC = () => {
  const {
    activeSection,
    highContrast,
    navigateToPortada,
    navigateToArticle,
    navigateToSearch,
    setIsRegionModalOpen,
    setActiveVideo,
    toggleReading,
  } = useApp();

  const topics = ['Congreso', 'Ejecutivo', 'Elecciones Generales', 'Agenda local'];

  return (
    <div className="px-4 md:px-10 lg:px-[80px] pt-[28px] pb-[56px] flex flex-col gap-[36px]">
      {/* Breadcrumb & Section Header */}
      <div className="flex flex-col gap-3">
        <div className={`text-[0.8125rem] flex items-center gap-2 ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
          <button
            type="button"
            onClick={navigateToPortada}
            className="hover:underline cursor-pointer bg-transparent border-0 p-0 text-inherit"
          >
            Inicio
          </button>
          <span>&gt;</span>
          <span className="font-semibold">{activeSection}</span>
        </div>

        <h1 className="font-lora font-bold text-[2.25rem] md:text-[2.75rem] leading-tight">
          {activeSection}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className={`text-[0.9375rem] ${highContrast ? 'text-[#e5e7eb]' : 'text-[#596273]'}`}>
            Agenda legislativa, debate público y claves de la conversación nacional.
          </p>
          <span className={`text-[0.75rem] font-semibold uppercase ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
            EDICIÓN NACIONAL
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <span className={`text-[0.8125rem] mr-1 ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
            Explora
          </span>
          {topics.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => navigateToSearch(topic)}
              className={`h-[36px] px-4 rounded-[6px] border text-[0.8125rem] font-medium cursor-pointer transition-colors ${highContrast
                  ? 'bg-[#1e1e1e] border-[#bfc3ca] text-white hover:border-[#ffd700]'
                  : 'bg-white border-[#dce0e6] text-[#111827] hover:border-[#1a365d]'
                }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal Featured Article */}
      <article
        className={`rounded-[12px] overflow-hidden border grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] transition-colors ${highContrast
            ? 'bg-[#1e1e1e] border-[#bfc3ca]'
            : 'bg-white border-transparent shadow-[0px_4px_16px_0px_rgba(17,24,39,0.04)]'
          }`}
      >
        <button
          type="button"
          onClick={() => navigateToArticle(MAIN_HERO_ARTICLE)}
          className="h-[220px] sm:h-[300px] lg:h-full lg:min-h-[360px] w-full overflow-hidden cursor-pointer border-0 p-0 block"
        >
          <img
            src={MAIN_HERO_ARTICLE.image}
            alt={MAIN_HERO_ARTICLE.title}
            className="w-full h-full object-cover hover:scale-[1.01] transition-transform"
          />
        </button>

        <div className="p-[28px] flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between text-[0.75rem]">
              <span className={`font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}`}>
                {activeSection.toUpperCase()}
              </span>
              <span className={highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}>ACTUALIDAD</span>
            </div>

            <button
              type="button"
              onClick={() => navigateToArticle(MAIN_HERO_ARTICLE)}
              className="text-left bg-transparent border-0 p-0 cursor-pointer"
            >
              <h2 className="font-lora font-bold text-[1.625rem] md:text-[2rem] leading-[1.18] hover:underline">
                {MAIN_HERO_ARTICLE.title}
              </h2>
            </button>

            <p className={`text-[0.9375rem] leading-[1.55] ${highContrast ? 'text-[#e5e7eb]' : 'text-[#596273]'}`}>
              {MAIN_HERO_ARTICLE.summary}
            </p>

            <p className={`text-[0.75rem] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
              {MAIN_HERO_ARTICLE.author} • {MAIN_HERO_ARTICLE.timeAgo} • {MAIN_HERO_ARTICLE.readTime}
            </p>
          </div>

          <div
            className={`pt-4 border-t flex items-center gap-4 ${highContrast ? 'border-[#374151]' : 'border-[#dce0e6]'
              }`}
          >
            <button
              type="button"
              onClick={() =>
                toggleReading(
                  'section-hero',
                  `${MAIN_HERO_ARTICLE.title}. ${MAIN_HERO_ARTICLE.summary}`
                )
              }
              className={`h-[44px] px-[14px] rounded-[6px] flex items-center gap-2 text-[0.875rem] font-semibold cursor-pointer ${highContrast
                  ? 'bg-[#ffd700] text-[#1e1e1e]'
                  : 'bg-[#edf2f8] text-[#1a365d] hover:bg-[#dce6f2]'
                }`}
            >
              <img
                src="/assets/650ad.svg"
                alt=""
                className={`w-[20px] h-[20px] ${highContrast ? 'brightness-0' : ''}`}
              />
              <span>Escuchar este artículo</span>
            </button>
            <span className={`text-[0.75rem] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>4 min</span>
          </div>
        </div>
      </article>

      {/* Para entender la agenda */}
      <section className="flex flex-col gap-5">
        <div className="flex items-center gap-[10px]">
          <span className={`w-[4px] h-[24px] ${highContrast ? 'bg-[#ffd700]' : 'bg-[#d32f2f]'}`} />
          <h2 className="text-[1.375rem] font-normal">Para entender la agenda</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
          {POLITICA_AGENDA_NOTES.map((note) => (
            <article
              key={note.id}
              className={`rounded-[12px] p-[24px] border flex flex-col justify-between gap-5 ${highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-white border-transparent shadow-sm'
                }`}
            >
              <div className="flex flex-col gap-3">
                <span className={`text-[0.6875rem] font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}`}>
                  {note.category}
                </span>
                <h3 className="font-lora font-bold text-[1.375rem] leading-[1.25]">{note.title}</h3>
                <p className={`text-[0.875rem] leading-[1.55] ${highContrast ? 'text-[#e5e7eb]' : 'text-[#596273]'}`}>
                  {note.summary}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <p className={`text-[0.75rem] ${highContrast ? 'text-[#9ca3af]' : 'text-[#596273]'}`}>
                  {note.author} · {note.readTime}
                </p>
                <button
                  type="button"
                  onClick={() => navigateToArticle(note)}
                  className={`self-start h-[40px] px-4 rounded-[6px] border text-[0.8125rem] font-semibold flex items-center gap-2 cursor-pointer transition-colors ${highContrast
                      ? 'bg-[#121212] border-[#bfc3ca] text-white hover:border-[#ffd700]'
                      : 'bg-white border-[#dce0e6] text-[#111827] hover:bg-[#f4f5f7]'
                    }`}
                >
                  <span>→</span>
                  <span>Leer nota</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Two-column split: La actualidad en video & Las voces de la actualidad */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-[24px]">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-[10px]">
            <span className={`w-[4px] h-[24px] ${highContrast ? 'bg-[#ffd700]' : 'bg-[#d32f2f]'}`} />
            <h2 className="text-[1.375rem] font-normal">La actualidad en video</h2>
          </div>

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
            className={`rounded-[12px] overflow-hidden border cursor-pointer group flex-1 ${highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-white border-transparent shadow-sm'
              }`}
          >
            <div className="relative h-[260px] w-full overflow-hidden">
              <img src={VIDEO_FEATURE.image} alt={VIDEO_FEATURE.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-[#111827]/20" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[56px] h-[56px] rounded-full bg-white flex items-center justify-center shadow-lg">
                <img src="/assets/79f89.svg" alt="Reproducir" className="w-[24px] h-[24px]" />
              </div>
              <span className="absolute bottom-[12px] right-[12px] bg-[#111827]/75 text-white text-[0.6875rem] px-[8px] py-[4px] rounded-[4px]">
                {VIDEO_FEATURE.videoDuration}
              </span>
            </div>
            <div className="p-[24px] flex flex-col gap-2">
              <span className={`text-[0.6875rem] font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}`}>
                VIDEO
              </span>
              <h3 className="font-lora font-bold text-[1.5rem] leading-[1.2] group-hover:underline">
                {VIDEO_FEATURE.title}
              </h3>
            </div>
          </article>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-[10px]">
            <span className={`w-[4px] h-[24px] ${highContrast ? 'bg-[#ffd700]' : 'bg-[#d32f2f]'}`} />
            <h2 className="text-[1.375rem] font-normal">Las voces de la actualidad</h2>
          </div>

          <div className="flex flex-col gap-5">
            <PodcastCard episode={PODCAST_FEATURED} />

            <article
              onClick={() => navigateToArticle(MAIN_HERO_ARTICLE)}
              className={`rounded-[12px] p-[22px] border cursor-pointer group ${highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-white border-transparent shadow-sm'
                }`}
            >
              <span className={`text-[0.6875rem] font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}`}>
                DEBATE PÚBLICO
              </span>
              <h3 className="font-lora font-bold text-[1.25rem] leading-[1.25] mt-2 group-hover:underline">
                Información y opinión: dos lecturas distintas de la coyuntura
              </h3>
              <p className={`text-[0.875rem] leading-[1.5] mt-2 ${highContrast ? 'text-[#e5e7eb]' : 'text-[#596273]'}`}>
                Preguntas para reconocer lo que está bajo evaluación y distinguirlo de las interpretaciones del debate.
              </p>
              <p className={`text-[0.75rem] mt-3 ${highContrast ? 'text-[#9ca3af]' : 'text-[#596273]'}`}>
                Redacción Correo · 3 min de lectura
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Bottom Local CTA Banner */}
      <div
        className={`rounded-[12px] p-6 md:p-8 flex flex-wrap items-center justify-between gap-4 border ${highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-[#edf2f8] border-[#dce0e6]'
          }`}
      >
        <div>
          <h3 className="font-lora font-bold text-[1.375rem]">
            La conversación nacional también se lee desde lo local
          </h3>
          <p className={`text-[0.875rem] mt-1 ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
            Encuentra la agenda local y las prioridades de tu comunidad en las ediciones locales de Correo.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsRegionModalOpen(true)}
          className={`h-[44px] px-5 rounded-[6px] flex items-center gap-2 text-[0.875rem] font-semibold cursor-pointer ${highContrast
              ? 'bg-[#ffd700] text-[#1e1e1e]'
              : 'bg-[#1a365d] text-white hover:bg-[#142a4a]'
            }`}
        >
          <img
            src="/assets/fd0b7.svg"
            alt=""
            className={`w-[18px] h-[18px] ${highContrast ? 'invert' : ''}`}
          />
          <span>Ver todas las ediciones</span>
        </button>
      </div>
    </div>
  );
};
