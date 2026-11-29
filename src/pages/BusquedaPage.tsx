import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { ALL_ARTICLES, PODCAST_FEATURED } from '../data/newsData';

export const BusquedaPage: React.FC = () => {
  const {
    searchQuery,
    highContrast,
    navigateToPortada,
    navigateToSection,
    navigateToArticle,
    navigateToPodcasts,
    navigateToSearch,
  } = useApp();

  const [filter, setFilter] = useState<'Todas' | 'Noticias' | 'Videos' | 'Podcasts'>('Todas');
  const displayQuery = searchQuery.trim() || 'Elecciones Generales';

  const results = useMemo(() => {
    const q = displayQuery.toLowerCase();
    const matchedArticles = ALL_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
    );
    const baseArticles = matchedArticles.length > 0 ? matchedArticles : ALL_ARTICLES.slice(0, 5);

    return baseArticles.filter((item) => {
      if (filter === 'Noticias') return item.type === 'noticia';
      if (filter === 'Videos') return item.type === 'video';
      if (filter === 'Podcasts') return false;
      return true;
    });
  }, [displayQuery, filter]);

  const showPodcastResult = filter === 'Todas' || filter === 'Podcasts';

  return (
    <div className="px-4 md:px-10 lg:px-[80px] pt-[28px] pb-[56px] flex flex-col gap-[28px]">
      {/* Breadcrumb */}
      <div className={`text-[0.8125rem] flex items-center gap-2 ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
        <button
          type="button"
          onClick={navigateToPortada}
          className="hover:underline cursor-pointer bg-transparent border-0 p-0 text-inherit"
        >
          Inicio
        </button>
        <span>&gt;</span>
        <span className="font-semibold">Resultados de búsqueda</span>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-2">
        <span className={`text-[0.6875rem] font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}`}>
          RESULTADOS DE BÚSQUEDA
        </span>
        <h1 className="font-lora font-bold text-[2.25rem] md:text-[2.625rem] leading-tight">
          {displayQuery}
        </h1>
        <p className={`text-[0.875rem] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
          {results.length + (showPodcastResult ? 1 : 0)} resultados mostrados · Noticias, videos y podcasts
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {(['Todas', 'Noticias', 'Videos', 'Podcasts'] as const).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`h-[40px] px-4 rounded-[6px] border text-[0.8125rem] font-semibold cursor-pointer transition-colors ${active
                    ? highContrast
                      ? 'bg-[#ffd700] border-[#ffd700] text-[#1e1e1e]'
                      : 'bg-[#d32f2f] border-[#d32f2f] text-white'
                    : highContrast
                      ? 'bg-[#1e1e1e] border-[#bfc3ca] text-white'
                      : 'bg-white border-[#dce0e6] text-[#111827] hover:bg-[#f4f5f7]'
                  }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-[0.8125rem]">
          <span className={highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}>Ordenar por</span>
          <span
            className={`px-3 py-1.5 rounded-[6px] border font-semibold ${highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-white border-[#dce0e6]'
              }`}
          >
            Más recientes ▾
          </span>
        </div>
      </div>

      {/* Results + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_340px] gap-[28px] lg:gap-[32px] items-start">
        <div className="flex flex-col gap-4">
          {results.map((item) => (
            <article
              key={item.id}
              onClick={() => navigateToArticle(item)}
              className={`rounded-[12px] p-4 sm:p-5 border flex flex-col sm:flex-row gap-4 sm:gap-5 cursor-pointer group transition-colors ${highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-white border-[#dce0e6]/70 shadow-sm hover:shadow-md'
                }`}
            >
              <div className="relative w-full sm:w-[200px] md:w-[220px] h-[180px] sm:h-[140px] rounded-[8px] overflow-hidden shrink-0">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                {item.type === 'video' && (
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[40px] h-[40px] rounded-full bg-white flex items-center justify-center shadow">
                    <img src="./assets/79f89.svg" alt="" className="w-[16px] h-[16px]" />
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between gap-2">
                <div className="flex flex-col gap-1.5">
                  <span className={`text-[0.6875rem] font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}`}>
                    {item.type === 'video' ? `VIDEO · ${item.videoDuration}` : item.category}
                  </span>
                  <h2 className="font-lora font-bold text-[1.3125rem] leading-[1.25] group-hover:underline">
                    {item.title}
                  </h2>
                  <p className={`text-[0.875rem] leading-[1.5] ${highContrast ? 'text-[#e5e7eb]' : 'text-[#596273]'}`}>
                    {item.summary}
                  </p>
                </div>
                <p className={`text-[0.75rem] ${highContrast ? 'text-[#9ca3af]' : 'text-[#596273]'}`}>
                  {item.section} · {item.author} · {item.readTime}
                </p>
              </div>
            </article>
          ))}

          {showPodcastResult && (
            <article
              onClick={() => navigateToPodcasts(PODCAST_FEATURED)}
              className={`rounded-[12px] p-5 border flex flex-col sm:flex-row gap-5 cursor-pointer group ${highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-white border-[#dce0e6]/70 shadow-sm hover:shadow-md'
                }`}
            >
              <div className="w-full sm:w-[220px] h-[140px] rounded-[8px] bg-[#1a365d] text-white flex flex-col items-center justify-center gap-2 shrink-0">
                <img src="./assets/eb2ab.svg" alt="" className="w-[20px] h-[20px]" />
                <span className={`font-black italic text-[1.375rem] ${highContrast ? 'text-[#ffd700]' : 'text-white'}`}>
                  CORREO
                </span>
              </div>

              <div className="flex flex-col justify-between gap-2">
                <div className="flex flex-col gap-1.5">
                  <span className={`text-[0.6875rem] font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}`}>
                    PODCAST · {PODCAST_FEATURED.duration}
                  </span>
                  <h2 className="font-lora font-bold text-[1.3125rem] leading-[1.25] group-hover:underline">
                    {PODCAST_FEATURED.title}
                  </h2>
                  <p className={`text-[0.875rem] leading-[1.5] ${highContrast ? 'text-[#e5e7eb]' : 'text-[#596273]'}`}>
                    {PODCAST_FEATURED.description}
                  </p>
                </div>
                <p className={`text-[0.75rem] ${highContrast ? 'text-[#9ca3af]' : 'text-[#596273]'}`}>
                  Podcasts · Redacción Correo
                </p>
              </div>
            </article>
          )}
        </div>

        {/* Right Sidebar */}
        <aside className="flex flex-col gap-5">
          <div
            className={`rounded-[12px] p-5 border flex flex-col gap-3 ${highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-white border-[#dce0e6]'
              }`}
          >
            <div className="flex items-center gap-2.5 mb-1">
              <span className={`w-[4px] h-[20px] ${highContrast ? 'bg-[#ffd700]' : 'bg-[#d32f2f]'}`} />
              <h3 className="font-bold text-[1.125rem]">Temas relacionados</h3>
            </div>
              {
                ['Información electoral', 'Congreso', 'Agenda local', 'Debate público'].map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => navigateToSearch(topic)}
                    className={`py-2.5 border-b last:border-b-0 flex items-center justify-between text-[0.875rem] cursor-pointer bg-transparent text-left ${highContrast ? 'border-[#374151] text-white hover:text-[#ffd700]' : 'border-[#edf2f8] text-[#111827] hover:text-[#d32f2f]'
                      }`}
                  >
                    <span>{topic}</span>
                    <span>→</span>
                  </button>
                ))
              }
          </div>

          <div
            className={`rounded-[12px] p-5 border flex flex-col gap-2 ${highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-[#edf2f8] border-[#dce0e6]'
              }`}
          >
            <h3 className="font-bold text-[1rem]">Afina tu búsqueda</h3>
            <p className={`text-[0.8125rem] leading-[1.5] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
              Prueba con un tema o una ciudad. Usa los filtros para ver solo noticias, videos o podcasts.
            </p>
          </div>

          <div
            className={`rounded-[12px] p-5 border flex flex-col gap-3 ${highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-white border-[#dce0e6]'
              }`}
          >
            <h3 className="font-bold text-[1rem]">Toda la agenda política</h3>
            <p className={`text-[0.8125rem] leading-[1.5] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
              Consulta la sección para seguir el debate legislativo y la conversación nacional.
            </p>
            <button
              type="button"
              onClick={() => navigateToSection('Política')}
              className={`self-start h-[40px] px-4 rounded-[6px] border text-[0.8125rem] font-semibold flex items-center gap-2 cursor-pointer ${highContrast
                  ? 'bg-[#ffd700] border-[#ffd700] text-[#1e1e1e]'
                  : 'bg-white border-[#dce0e6] text-[#111827] hover:bg-[#f4f5f7]'
                }`}
            >
              <span>→</span>
              <span>Ir a Política</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
