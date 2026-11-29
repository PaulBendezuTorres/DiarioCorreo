import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PODCAST_FEATURED, type PodcastEpisode } from '../data/newsData';

interface PodcastCardProps {
  episode?: PodcastEpisode;
  titleOverride?: string;
}

export const PodcastCard: React.FC<PodcastCardProps> = ({
  episode = PODCAST_FEATURED,
  titleOverride,
}) => {
  const { highContrast, navigateToPodcasts } = useApp();
  const [showTranscript, setShowTranscript] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = episode.transcript.join('\n\n');
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`rounded-[12px] p-[22px] flex flex-col gap-[14px] border transition-colors ${
        highContrast
          ? 'bg-[#1e1e1e] border-[#bfc3ca] text-white'
          : 'bg-[#1a365d] border-[#1a365d] text-white'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-[8px]">
          <img
            src="./assets/eb2ab.svg"
            alt=""
            className="w-[20px] h-[20px]"
          />
          <span
            className={`text-[0.6875rem] font-bold tracking-wider uppercase ${
              highContrast ? 'text-[#ffd700]' : 'text-white'
            }`}
          >
            {episode.category}
          </span>
        </div>
        <span className="text-[0.75rem] text-white/85">{episode.duration}</span>
      </div>

      <button
        type="button"
        onClick={() => navigateToPodcasts(episode)}
        className="text-left font-lora font-bold text-[1.375rem] md:text-[1.4375rem] leading-[1.25] text-white hover:underline cursor-pointer bg-transparent border-0 p-0"
      >
        {titleOverride || episode.title}
      </button>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setShowTranscript((prev) => !prev)}
          aria-expanded={showTranscript}
          className={`h-[44px] px-[14px] rounded-[6px] border flex items-center gap-[8px] text-[0.875rem] font-semibold cursor-pointer transition-colors ${
            highContrast
              ? 'bg-[#121212] border-[#bfc3ca] text-white hover:border-[#ffd700]'
              : 'bg-[#1a365d] hover:bg-[#234575] border-white/35 text-white'
          }`}
        >
          <img
            src="./assets/86d8d.svg"
            alt=""
            className={`w-[20px] h-[20px] transition-transform ${showTranscript ? 'rotate-180' : ''}`}
          />
          <span>Ver transcripción</span>
        </button>

        {/* Audio wave bars */}
        <div className="flex items-center gap-[3px] h-[28px]" aria-hidden="true">
          {[8.4, 18.2, 28, 14, 22.4, 11.2, 25.2, 16.8, 8.4].map((h, i) => (
            <span
              key={i}
              style={{ height: `${h}px` }}
              className={`w-[3px] rounded-[2px] ${
                highContrast ? 'bg-[#ffd700]' : 'bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>

      {showTranscript && (
        <div
          className={`mt-1 rounded-[8px] p-4 flex flex-col gap-3 ${
            highContrast ? 'bg-[#121212] border border-[#bfc3ca] text-white' : 'bg-white text-[#111827]'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-bold text-[0.9375rem]">Transcripción del podcast</p>
              <p className={`text-[0.75rem] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
                {episode.duration}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowTranscript(false)}
              className={`px-3 py-1.5 rounded-[6px] border text-[0.75rem] font-semibold cursor-pointer ${
                highContrast
                  ? 'border-[#bfc3ca] text-white hover:bg-[#2d2d2d]'
                  : 'border-[#dce0e6] text-[#111827] hover:bg-[#f4f5f7]'
              }`}
            >
              Cerrar
            </button>
          </div>

          <div className={`text-[0.8125rem] leading-[1.6] space-y-2 ${highContrast ? 'text-[#e5e7eb]' : 'text-[#374151]'}`}>
            {episode.transcript.slice(0, 2).map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#dce0e6]/40">
            <button
              type="button"
              onClick={() => navigateToPodcasts(episode)}
              className={`text-[0.75rem] font-semibold underline cursor-pointer bg-transparent border-0 p-0 ${
                highContrast ? 'text-[#ffd700]' : 'text-[#1a365d]'
              }`}
            >
              Abrir reproductor completo
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className={`h-[36px] px-3 rounded-[6px] border text-[0.75rem] font-semibold flex items-center gap-2 cursor-pointer ${
                highContrast
                  ? 'border-[#bfc3ca] text-white hover:bg-[#2d2d2d]'
                  : 'border-[#dce0e6] bg-[#f4f5f7] text-[#111827] hover:bg-[#e5e7eb]'
              }`}
            >
              <img
                src="./assets/5d61a.svg"
                alt=""
                className={`w-[14px] h-[14px] ${highContrast ? 'invert' : ''}`}
              />
              <span>{copied ? 'Copiado' : 'Copiar texto'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
