import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { PODCAST_EPISODES, PODCAST_FEATURED } from '../data/newsData';

function formatTime(sec: number) {
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(2, '0');
  const s = Math.floor(sec % 60)
    .toString()
    .padStart(2, '0');
  return `${m}:${s}`;
}

export const PodcastsPage: React.FC = () => {
  const { selectedPodcast, highContrast, savedIds, navigateToPortada, navigateToPodcasts, toggleSaved } =
    useApp();

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSec, setCurrentSec] = useState(0);
  const [speed, setSpeed] = useState<1 | 1.5 | 2>(1);
  const [volume, setVolume] = useState(80);
  const [copied, setCopied] = useState(false);

  const isSaved = savedIds.includes(selectedPodcast.id);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentSec(0);
  }, [selectedPodcast.id]);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setCurrentSec((prev) => {
        if (prev + speed >= selectedPodcast.durationSeconds) {
          setIsPlaying(false);
          return selectedPodcast.durationSeconds;
        }
        return prev + speed;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isPlaying, speed, selectedPodcast.durationSeconds]);

  const progressPct = Math.min(100, (currentSec / selectedPodcast.durationSeconds) * 100);
  const totalBars = 56;
  const activeBarCount = Math.round((progressPct / 100) * totalBars);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="px-4 md:px-10 lg:px-[80px] pt-[28px] pb-[56px] flex flex-col gap-[36px]">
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
          onClick={() => navigateToPodcasts(PODCAST_FEATURED)}
          className="hover:underline cursor-pointer bg-transparent border-0 p-0 text-inherit"
        >
          Podcasts
        </button>
        <span>&gt;</span>
        <span className="font-semibold">Las Imperdibles de Correo</span>
      </div>

      {/* Main Episode Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-[320px_1fr] xl:grid-cols-[360px_1fr] gap-6 lg:gap-[40px] items-stretch">
        {/* Left Artwork Card */}
        <div
          className={`rounded-[12px] p-6 lg:p-[32px] flex flex-col justify-between min-h-[340px] lg:min-h-[460px] border ${
            highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca] text-white' : 'bg-[#1a365d] border-[#1a365d] text-white'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className={`font-black italic text-[1.75rem] leading-none ${highContrast ? 'text-[#ffd700]' : 'text-white'}`}>
              CORREO
            </span>
            <img src="./assets/eb2ab.svg" alt="" className="w-[24px] h-[24px]" />
          </div>

          <div className="flex flex-col gap-5 my-8">
            <span className={`w-[48px] h-[4px] rounded ${highContrast ? 'bg-[#ffd700]' : 'bg-[#d32f2f]'}`} />
            <h2 className="font-lora font-bold text-[2.5rem] leading-[1.08]">
              Las Imperdibles de Correo
            </h2>
            <p className="text-[0.9375rem] leading-[1.45] text-white/85">
              El país, en contexto. Una pausa para entender.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-[4px] h-[36px]" aria-hidden="true">
              {[6, 11, 18, 9, 22, 14, 26, 16, 8, 20, 29, 13, 23, 10, 17, 27].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}px` }}
                  className={`w-[4px] rounded-full ${
                    isPlaying ? 'animate-wave' : ''
                  } ${highContrast ? 'bg-[#ffd700]' : 'bg-white/70'}`}
                />
              ))}
            </div>
            <div className="flex items-center justify-between text-[0.6875rem] font-semibold tracking-wider uppercase text-white/80">
              <span>PODCAST CORREO</span>
              <span>{selectedPodcast.duration}</span>
            </div>
          </div>
        </div>

        {/* Right Episode Info & Player */}
        <div className="flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 text-[0.75rem]">
              <span className={`font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}`}>
                {selectedPodcast.category}
              </span>
              <span className={highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}>
                {selectedPodcast.duration}
              </span>
            </div>

            <h1 className="font-lora font-bold text-[2rem] md:text-[2.5rem] leading-[1.15]">
              {selectedPodcast.title}
            </h1>

            <p className={`text-[1rem] leading-[1.6] ${highContrast ? 'text-[#e5e7eb]' : 'text-[#596273]'}`}>
              {selectedPodcast.description}
            </p>

            <p className={`text-[0.8125rem] ${highContrast ? 'text-[#9ca3af]' : 'text-[#596273]'}`}>
              {selectedPodcast.author} • {selectedPodcast.date}
            </p>
          </div>

          {/* Audio Player Box */}
          <div
            className={`rounded-[12px] p-6 flex flex-col gap-5 border ${
              highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca] text-white' : 'bg-[#1a365d] border-[#1a365d] text-white'
            }`}
          >
            <div className="flex items-center justify-between text-[0.8125rem]">
              <span className="font-semibold">Escucha el episodio</span>
              <span className="text-white/80">
                {isPlaying ? 'Reproduciendo' : currentSec > 0 ? 'Pausado' : 'Sin iniciar'}
              </span>
            </div>

            {/* Waveform Scrubber */}
            <div
              className="flex items-center justify-between gap-[3px] h-[44px] cursor-pointer"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                setCurrentSec(Math.round(ratio * selectedPodcast.durationSeconds));
              }}
              role="slider"
              aria-label="Progreso del episodio"
              aria-valuemin={0}
              aria-valuemax={selectedPodcast.durationSeconds}
              aria-valuenow={Math.round(currentSec)}
            >
              {Array.from({ length: totalBars }).map((_, i) => {
                const height = 10 + ((i * 17) % 28);
                const isPlayed = i < activeBarCount;
                return (
                  <span
                    key={i}
                    style={{ height: `${height}px` }}
                    className={`w-[3px] rounded-full transition-colors ${
                      isPlayed
                        ? highContrast
                          ? 'bg-[#ffd700]'
                          : 'bg-[#d32f2f]'
                        : 'bg-white/35'
                    }`}
                  />
                );
              })}
            </div>

            {/* Progress bar + time */}
            <div className="flex flex-col gap-1.5">
              <div className="h-[4px] w-full bg-white/20 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all ${highContrast ? 'bg-[#ffd700]' : 'bg-[#d32f2f]'}`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[0.75rem] text-white/80">
                <span>{formatTime(currentSec)}</span>
                <span>{formatTime(selectedPodcast.durationSeconds)}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className={`h-[44px] px-5 rounded-[6px] font-semibold text-[0.875rem] flex items-center gap-2 cursor-pointer transition-colors ${
                  highContrast
                    ? 'bg-[#ffd700] text-[#1e1e1e] hover:bg-[#facc15]'
                    : 'bg-[#d32f2f] text-white hover:bg-[#b71c1c]'
                }`}
              >
                <span>{isPlaying ? '❚❚' : '▶'}</span>
                <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
              </button>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  {([1, 1.5, 2] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSpeed(s)}
                      className={`h-[34px] px-2.5 rounded-[6px] text-[0.75rem] font-semibold cursor-pointer border ${
                        speed === s
                          ? highContrast
                            ? 'bg-[#ffd700] border-[#ffd700] text-[#1e1e1e]'
                            : 'bg-[#d32f2f] border-[#d32f2f] text-white'
                          : 'bg-transparent border-white/25 text-white hover:border-white'
                      }`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>

                <div className="hidden sm:flex items-center gap-2">
                  <img src="./assets/459fb.svg" alt="Volumen" className="w-[18px] h-[18px]" />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    aria-label="Volumen"
                    className="w-[80px] accent-[#d32f2f] cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transcript & Share Bar */}
      <div
        className={`rounded-[12px] px-5 py-3.5 border flex flex-wrap items-center justify-between gap-4 ${
          highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-white border-[#dce0e6]'
        }`}
      >
        <div className="flex items-center gap-2.5 text-[0.875rem]">
          <img
            src="./assets/aca10.svg"
            alt=""
            className={`w-[18px] h-[18px] ${highContrast ? 'invert' : ''}`}
          />
          <span>Transcripción completa disponible abajo</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => toggleSaved(selectedPodcast.id)}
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
              src="./assets/e5422.svg"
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
              src="./assets/749b3.svg"
              alt=""
              className={`w-[16px] h-[16px] ${highContrast ? 'invert' : ''}`}
            />
            <span>{copied ? 'Enlace copiado' : 'Compartir'}</span>
          </button>
        </div>
      </div>

      {/* Más episodios Grid */}
      <section className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-[10px]">
            <span className={`w-[4px] h-[24px] ${highContrast ? 'bg-[#ffd700]' : 'bg-[#d32f2f]'}`} />
            <h2 className="text-[1.375rem] font-normal">Más episodios</h2>
          </div>
          <span className={`text-[0.75rem] ${highContrast ? 'text-[#9ca3af]' : 'text-[#596273]'}`}>
            Las Imperdibles de Correo
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
          {PODCAST_EPISODES.map((ep) => (
            <article
              key={ep.id}
              className={`rounded-[12px] overflow-hidden border flex flex-col justify-between ${
                highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-white border-[#dce0e6]/70 shadow-sm'
              }`}
            >
              <div>
                <div className="bg-[#1a365d] px-5 py-4 flex items-center justify-between text-white">
                  <span className={`font-black italic text-[1.25rem] ${highContrast ? 'text-[#ffd700]' : 'text-white'}`}>
                    CORREO
                  </span>
                  <div className="flex items-center gap-[3px] h-[20px]" aria-hidden="true">
                    {[6, 12, 18, 9, 16, 11, 20, 14, 7].map((h, i) => (
                      <span key={i} style={{ height: `${h}px` }} className="w-[3px] rounded-full bg-white/60" />
                    ))}
                  </div>
                </div>

                <div className="p-5 flex flex-col gap-2.5">
                  <span className={`text-[0.6875rem] font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}`}>
                    {ep.category}
                  </span>
                  <h3 className="font-lora font-bold text-[1.3125rem] leading-[1.25]">{ep.title}</h3>
                  <p className={`text-[0.875rem] leading-[1.5] ${highContrast ? 'text-[#e5e7eb]' : 'text-[#596273]'}`}>
                    {ep.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 flex flex-col gap-3">
                <div className="flex items-center justify-between pt-3 border-t border-[#dce0e6]/40">
                  <button
                    type="button"
                    onClick={() => {
                      navigateToPodcasts(ep);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`h-[38px] px-4 rounded-[6px] border text-[0.8125rem] font-semibold flex items-center gap-2 cursor-pointer ${
                      highContrast
                        ? 'bg-[#121212] border-[#bfc3ca] text-white hover:border-[#ffd700]'
                        : 'bg-[#f4f5f7] border-[#dce0e6] text-[#111827] hover:bg-[#e5e7eb]'
                    }`}
                  >
                    <span>▶</span>
                    <span>Ver episodio</span>
                  </button>
                  <span className={`text-[0.75rem] ${highContrast ? 'text-[#9ca3af]' : 'text-[#596273]'}`}>
                    {ep.duration}
                  </span>
                </div>
                <p className={`text-[0.6875rem] ${highContrast ? 'text-[#9ca3af]' : 'text-[#596273]'}`}>
                  {ep.author}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* En este episodio (Chapters) */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-[10px]">
          <span className={`w-[4px] h-[24px] ${highContrast ? 'bg-[#ffd700]' : 'bg-[#d32f2f]'}`} />
          <h2 className="text-[1.375rem] font-normal">En este episodio</h2>
        </div>

        <div
          className={`rounded-[12px] border divide-y ${
            highContrast
              ? 'bg-[#1e1e1e] border-[#bfc3ca] divide-[#374151]'
              : 'bg-white border-[#dce0e6] divide-[#edf2f8]'
          }`}
        >
          {selectedPodcast.chapters.map((ch) => (
            <button
              key={ch.time}
              type="button"
              onClick={() => {
                setCurrentSec(ch.seconds);
                setIsPlaying(true);
              }}
              className={`w-full px-5 py-4 flex items-center gap-6 text-left cursor-pointer transition-colors bg-transparent border-0 ${
                highContrast ? 'hover:bg-[#2d2d2d]' : 'hover:bg-[#f4f5f7]'
              }`}
            >
              <span className={`text-[0.8125rem] font-bold w-[48px] ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}`}>
                {ch.time}
              </span>
              <span className="text-[0.9375rem] font-medium">{ch.title}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Transcripción completa */}
      <section id="transcripcion-completa" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-[10px]">
            <span className={`w-[4px] h-[24px] ${highContrast ? 'bg-[#ffd700]' : 'bg-[#d32f2f]'}`} />
            <h2 className="text-[1.375rem] font-normal">Transcripción completa</h2>
          </div>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(selectedPodcast.transcript.join('\n\n'));
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className={`min-h-[38px] px-3.5 rounded-[6px] border text-[0.8125rem] font-semibold flex items-center gap-2 cursor-pointer ${
              highContrast
                ? 'bg-[#121212] border-[#bfc3ca] text-white hover:border-[#ffd700]'
                : 'bg-white border-[#dce0e6] text-[#111827] hover:bg-[#f4f5f7]'
            }`}
          >
            <img
              src="./assets/5d61a.svg"
              alt=""
              className={`w-[14px] h-[14px] ${highContrast ? 'invert' : ''}`}
            />
            <span>{copied ? 'Transcripción copiada' : 'Copiar texto'}</span>
          </button>
        </div>

        <div
          className={`rounded-[12px] p-6 border space-y-3 text-[0.9375rem] leading-[1.65] ${
            highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca] text-[#e5e7eb]' : 'bg-white border-[#dce0e6] text-[#374151]'
          }`}
        >
          {selectedPodcast.transcript.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Bottom Editorial Banner */}
      <div
        className={`rounded-[12px] p-6 md:p-8 border flex flex-col gap-3 ${
          highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-[#edf2f8] border-[#dce0e6]'
        }`}
      >
        <span className={`text-[0.6875rem] font-extrabold uppercase tracking-wider ${highContrast ? 'text-[#ffd700]' : 'text-[#1a365d]'}`}>
          DOS MIRADAS, UN PAÍS
        </span>
        <p className="font-lora font-bold text-[1.375rem]">Agenda política y debate legislativo.</p>
        <span className={`w-[32px] h-[3px] ${highContrast ? 'bg-[#ffd700]' : 'bg-[#d32f2f]'}`} />
        <p className="font-lora font-bold text-[1.375rem]">Las claves de la actualidad regional.</p>
        <p className={`text-[0.8125rem] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
          Un recorrido editorial para distinguir las etapas del debate y conservar el contexto de cada territorio.
        </p>
      </div>
    </div>
  );
};
