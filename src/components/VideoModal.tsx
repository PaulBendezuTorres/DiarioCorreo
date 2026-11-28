import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';

export const VideoModal: React.FC = () => {
  const { activeVideo, setActiveVideo, highContrast, navigateToArticle } = useApp();
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [showCaptions, setShowCaptions] = useState(true);
  const totalSec = 165; // 02:45

  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const handleClose = () => {
    setActiveVideo(null);
    requestAnimationFrame(() => {
      previousFocusRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!activeVideo) return;
    setIsPlaying(true);
    setElapsedSec(0);
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  useEffect(() => {
    if (!activeVideo || !isPlaying) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= totalSec) {
          setIsPlaying(false);
          return totalSec;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeVideo, isPlaying]);

  if (!activeVideo) return null;

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={handleClose}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-[820px] rounded-[12px] overflow-hidden border shadow-2xl ${
          highContrast ? 'bg-[#121212] border-[#ffd700] text-white' : 'bg-white border-[#dce0e6] text-[#111827]'
        }`}
      >
        <div className="px-5 py-4 flex items-center justify-between gap-4 border-b border-[#dce0e6]/40">
          <div className="flex items-center gap-2.5">
            <span className={`text-[0.75rem] font-extrabold uppercase ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}`}>
              VIDEO · {activeVideo.videoDuration || '02:45'}
            </span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label="Cerrar reproductor de video"
            className={`min-h-[40px] px-3.5 rounded-[6px] border text-[0.8125rem] font-semibold cursor-pointer flex items-center gap-2 ${
              highContrast
                ? 'bg-[#000000] border-[#ffd700] text-[#ffd700]'
                : 'bg-white border-[#dce0e6] text-[#111827] hover:bg-[#f4f5f7]'
            }`}
          >
            <span>Cerrar</span>
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        {/* Simulated Video Viewport */}
        <div className="relative bg-black aspect-video w-full overflow-hidden">
          <img
            src={activeVideo.image}
            alt={activeVideo.title}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              isPlaying ? 'opacity-80 scale-[1.02]' : 'opacity-60'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

          {showCaptions && (
            <div className="absolute bottom-14 left-4 right-4 flex justify-center pointer-events-none">
              <p className="bg-black/80 text-white text-[0.875rem] px-3.5 py-1.5 rounded-[6px] text-center max-w-[90%]">
                {elapsedSec < 45
                  ? activeVideo.summary
                  : 'Las autoridades electorales presentaron el avance del procesamiento de actas en todo el país.'}
              </p>
            </div>
          )}

          {/* Controls Bar */}
          <div className="absolute bottom-0 left-0 right-0 px-4 py-3 flex items-center gap-3 bg-black/70 text-white">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className={`h-[34px] px-3 rounded-[6px] text-[0.8125rem] font-semibold cursor-pointer ${
                highContrast ? 'bg-[#ffd700] text-[#000000]' : 'bg-[#d32f2f] text-white'
              }`}
            >
              {isPlaying ? '❚❚ Pausar' : '▶ Reproducir'}
            </button>

            <input
              type="range"
              min={0}
              max={totalSec}
              value={elapsedSec}
              onChange={(e) => setElapsedSec(Number(e.target.value))}
              aria-label="Progreso del video"
              className="flex-1 accent-[#d32f2f] cursor-pointer"
            />

            <span className="text-[0.75rem] tabular-nums">
              {formatTime(elapsedSec)} / {formatTime(totalSec)}
            </span>

            <button
              type="button"
              onClick={() => setShowCaptions((c) => !c)}
              aria-pressed={showCaptions}
              className={`h-[30px] px-2.5 rounded border text-[0.75rem] font-semibold cursor-pointer ${
                showCaptions ? 'border-[#ffd700] text-[#ffd700]' : 'border-white/40 text-white/75'
              }`}
            >
              CC
            </button>
          </div>
        </div>

        <div className="p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex-1 min-w-[220px]">
            <h2 id="video-modal-title" className="font-lora font-bold text-[1.25rem] leading-snug">
              {activeVideo.title}
            </h2>
            <p className={`text-[0.875rem] mt-1 ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
              {activeVideo.summary}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const art = activeVideo;
              setActiveVideo(null);
              navigateToArticle(art);
            }}
            className={`h-[40px] px-4 rounded-[6px] border text-[0.8125rem] font-semibold cursor-pointer ${
              highContrast
                ? 'bg-[#ffd700] border-[#ffd700] text-[#000000]'
                : 'bg-[#edf2f8] border-[#dce0e6] text-[#1a365d] hover:bg-[#dce6f2]'
            }`}
          >
            Leer nota completa →
          </button>
        </div>
      </div>
    </div>
  );
};
