import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  PODCAST_FEATURED,
  REGIONAL_CARDS,
  SIDEBAR_REGIONAL,
  VIDEO_FEATURE,
} from '../data/newsData';
import { PodcastCard } from '../components/PodcastCard';
import { WordHighlightText } from '../components/WordHighlightText';

export const ArticuloPage: React.FC = () => {
  const {
    selectedArticle,
    highContrast,
    isReading,
    isReadingPaused,
    readingTargetId,
    readingElapsedSec,
    readingTotalSec,
    savedIds,
    navigateToPortada,
    navigateToSection,
    navigateToArticle,
    navigateToSearch,
    setActiveVideo,
    toggleReading,
    toggleSaved,
  } = useApp();

  const [copiedLink, setCopiedLink] = useState(false);
  const isSaved = savedIds.includes(selectedArticle.id);
  const isArticleReading = isReading && readingTargetId === `article-${selectedArticle.id}`;

  const fullText = [
    selectedArticle.title,
    selectedArticle.summary,
    selectedArticle.body.lead,
    ...selectedArticle.body.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
    selectedArticle.body.closing,
  ].join('. ');

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="px-4 md:px-10 lg:px-[80px] pt-[28px] pb-[56px] flex flex-col gap-[32px]">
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
        <button
          type="button"
          onClick={() => navigateToSection((selectedArticle.section as any) || 'Política')}
          className="hover:underline cursor-pointer bg-transparent border-0 p-0 text-inherit"
        >
          {selectedArticle.section}
        </button>
        <span>&gt;</span>
        <span className="font-semibold">Actualidad</span>
      </div>

      {/* Article Header */}
      <div className="max-w-[920px] flex flex-col gap-4">
        <span className={`text-[0.75rem] font-extrabold uppercase tracking-wide ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}`}>
          {selectedArticle.category} · {selectedArticle.badgeRight || 'ACTUALIDAD'}
        </span>

        <h1 className="font-lora font-bold text-[2rem] md:text-[2.625rem] leading-[1.15]">
          <WordHighlightText text={selectedArticle.title} targetId={`article-${selectedArticle.id}`} />
        </h1>

        <p className={`text-[1.0625rem] md:text-[1.125rem] leading-[1.55] ${highContrast ? 'text-[#e5e7eb]' : 'text-[#596273]'}`}>
          {selectedArticle.summary}
        </p>

        <p className={`text-[0.8125rem] ${highContrast ? 'text-[#9ca3af]' : 'text-[#596273]'}`}>
          {selectedArticle.author} • {selectedArticle.timeAgo} • {selectedArticle.readTime}
        </p>
      </div>

      {/* Audio & Action Bar */}
      <div
        className={`rounded-[12px] px-5 py-3.5 border flex flex-wrap items-center justify-between gap-4 ${
          highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-white border-[#dce0e6]'
        }`}
      >
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => toggleReading(`article-${selectedArticle.id}`, fullText)}
            aria-label={
              isArticleReading
                ? isReadingPaused
                  ? 'Reanudar lectura'
                  : 'Pausar lectura'
                : 'Escuchar este artículo'
            }
            className={`w-[40px] h-[40px] rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-105 ${
              highContrast ? 'bg-[#ffd700] text-[#1e1e1e]' : 'bg-[#d32f2f] text-white'
            }`}
          >
            {isArticleReading && !isReadingPaused ? (
              <span className="font-bold text-[0.75rem]">❚❚</span>
            ) : (
              <span className="ml-0.5 text-[0.875rem]">▶</span>
            )}
          </button>
          <span className="text-[0.8125rem] font-bold tabular-nums">
            {isArticleReading
              ? `${String(Math.floor(readingElapsedSec / 60)).padStart(2, '0')}:${String(
                  readingElapsedSec % 60
                ).padStart(2, '0')} / ${String(Math.floor(readingTotalSec / 60)).padStart(2, '0')}:00`
              : '4 min'}
          </span>
          <span className={`text-[0.875rem] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
            {isArticleReading
              ? isReadingPaused
                ? 'Lectura en pausa — pulsa ▶ para reanudar'
                : 'Pausar este artículo'
              : 'Escuchar este artículo'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => toggleSaved(selectedArticle.id)}
            className={`h-[40px] px-4 rounded-[6px] border text-[0.8125rem] font-semibold flex items-center gap-2 cursor-pointer ${
              isSaved
                ? highContrast
                  ? 'bg-[#ffd700] border-[#ffd700] text-[#1e1e1e]'
                  : 'bg-[#edf2f8] border-[#1a365d] text-[#1a365d]'
                : highContrast
                ? 'bg-[#121212] border-[#bfc3ca] text-white'
                : 'bg-white border-[#dce0e6] text-[#111827] hover:bg-[#f4f5f7]'
            }`}
          >
            <img
              src="/assets/e5422.svg"
              alt=""
              className={`w-[16px] h-[16px] ${highContrast && !isSaved ? 'invert' : ''}`}
            />
            <span>{isSaved ? 'Guardado' : 'Guardar'}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className={`h-[40px] px-4 rounded-[6px] border text-[0.8125rem] font-semibold flex items-center gap-2 cursor-pointer ${
              highContrast
                ? 'bg-[#121212] border-[#bfc3ca] text-white'
                : 'bg-white border-[#dce0e6] text-[#111827] hover:bg-[#f4f5f7]'
            }`}
          >
            <img
              src="/assets/749b3.svg"
              alt=""
              className={`w-[16px] h-[16px] ${highContrast ? 'invert' : ''}`}
            />
            <span>{copiedLink ? 'Enlace copiado' : 'Compartir'}</span>
          </button>
        </div>
      </div>

      {/* Main Content + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px] gap-[28px] lg:gap-[32px] items-start">
        <div className="flex flex-col gap-6">
          <figure className="flex flex-col gap-2">
            <div className="rounded-[12px] overflow-hidden h-[220px] sm:h-[340px] md:h-[420px] w-full">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
            </div>
            {selectedArticle.imageCaption && (
              <figcaption className={`text-[0.75rem] ${highContrast ? 'text-[#9ca3af]' : 'text-[#596273]'}`}>
                {selectedArticle.imageCaption}
              </figcaption>
            )}
          </figure>

          <div
            className={`rounded-[12px] p-6 md:p-10 border flex flex-col gap-6 ${
              highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-white border-[#dce0e6]/60'
            }`}
          >
            <p className="text-[1.0625rem] leading-[1.7]">{selectedArticle.body.lead}</p>

            {selectedArticle.body.sections.map((sec) => (
              <div key={sec.heading} className="flex flex-col gap-3">
                <h2 className="font-lora font-bold text-[1.5rem] leading-snug">{sec.heading}</h2>
                {sec.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className={`text-[1rem] leading-[1.7] ${
                      highContrast ? 'text-[#e5e7eb]' : 'text-[#374151]'
                    }`}
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}

            <p className={`text-[1rem] leading-[1.7] ${highContrast ? 'text-[#e5e7eb]' : 'text-[#374151]'}`}>
              {selectedArticle.body.closing}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <span className={`text-[0.8125rem] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>Temas:</span>
            {selectedArticle.tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => navigateToSearch(tag)}
                className={`h-[34px] px-3.5 rounded-[6px] border text-[0.8125rem] font-medium cursor-pointer ${
                  highContrast
                    ? 'bg-[#1e1e1e] border-[#bfc3ca] text-white hover:border-[#ffd700]'
                    : 'bg-white border-[#dce0e6] text-[#111827] hover:border-[#1a365d]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Right Sidebar: Más actualidad */}
        <aside className="flex flex-col gap-5">
          <div className="flex items-center gap-[10px]">
            <span className={`w-[4px] h-[24px] ${highContrast ? 'bg-[#ffd700]' : 'bg-[#d32f2f]'}`} />
            <h2 className="text-[1.25rem] font-normal">Más actualidad</h2>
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
            className={`rounded-[12px] overflow-hidden border cursor-pointer group ${
              highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-white border-transparent shadow-sm'
            }`}
          >
            <div className="relative h-[180px] w-full overflow-hidden">
              <img src={VIDEO_FEATURE.image} alt={VIDEO_FEATURE.title} className="w-full h-full object-cover" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[48px] h-[48px] rounded-full bg-white flex items-center justify-center shadow">
                <img src="/assets/79f89.svg" alt="" className="w-[20px] h-[20px]" />
              </div>
              <span className="absolute bottom-[10px] right-[10px] bg-[#111827]/75 text-white text-[0.6875rem] px-2 py-0.5 rounded">
                {VIDEO_FEATURE.videoDuration}
              </span>
            </div>
            <div className="p-4 flex flex-col gap-2">
              <span className={`text-[0.6875rem] font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}`}>
                VIDEO
              </span>
              <h3 className="font-lora font-bold text-[1.125rem] leading-[1.25] group-hover:underline">
                {VIDEO_FEATURE.title}
              </h3>
            </div>
          </article>

          <PodcastCard episode={PODCAST_FEATURED} />

          <article
            onClick={() => navigateToArticle(SIDEBAR_REGIONAL)}
            className={`rounded-[12px] overflow-hidden border cursor-pointer group ${
              highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-white border-transparent shadow-sm'
            }`}
          >
            <div className="h-[160px] w-full overflow-hidden">
              <img src={SIDEBAR_REGIONAL.image} alt={SIDEBAR_REGIONAL.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 flex flex-col gap-2">
              <span className={`text-[0.6875rem] font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}`}>
                {SIDEBAR_REGIONAL.category}
              </span>
              <h3 className="font-lora font-bold text-[1.125rem] leading-[1.25] group-hover:underline">
                {SIDEBAR_REGIONAL.title}
              </h3>
            </div>
          </article>
        </aside>
      </div>

      {/* Bottom: También te puede interesar */}
      <section className={`pt-6 border-t flex flex-col gap-5 ${highContrast ? 'border-[#374151]' : 'border-[#dce0e6]'}`}>
        <div className="flex items-center gap-[10px]">
          <span className={`w-[4px] h-[24px] ${highContrast ? 'bg-[#ffd700]' : 'bg-[#d32f2f]'}`} />
          <h2 className="text-[1.375rem] font-normal">También te puede interesar</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
          {[VIDEO_FEATURE, REGIONAL_CARDS[1], REGIONAL_CARDS[2]].map((item) => (
            <article
              key={item.id}
              onClick={() => navigateToArticle(item)}
              className={`rounded-[12px] overflow-hidden border cursor-pointer group ${
                highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-white border-transparent shadow-sm'
              }`}
            >
              <div className="h-[180px] w-full overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 flex flex-col gap-2">
                <span className={`text-[0.6875rem] font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}`}>
                  {item.type === 'video' ? `VIDEO · ${item.videoDuration}` : item.category}
                </span>
                <h3 className="font-lora font-bold text-[1.25rem] leading-[1.25] group-hover:underline">
                  {item.title}
                </h3>
                <p className={`text-[0.75rem] ${highContrast ? 'text-[#9ca3af]' : 'text-[#596273]'}`}>
                  {item.author}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
