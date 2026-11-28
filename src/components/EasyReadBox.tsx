import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import type { ArticleItem } from '../data/newsData';
import { getEasyReadSummary, type EasyReadSummary } from '../utils/aiSummary';

interface EasyReadBoxProps {
  article: ArticleItem;
}

export const EasyReadBox: React.FC<EasyReadBoxProps> = ({ article }) => {
  const { highContrast, easyReadMode } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<EasyReadSummary | null>(null);

  const loadSummary = async () => {
    setLoading(true);
    const result = await getEasyReadSummary(article);
    setSummary(result);
    setLoading(false);
  };

  useEffect(() => {
    setSummary(null);
    if (easyReadMode) {
      setIsOpen(true);
      loadSummary();
    } else {
      setIsOpen(false);
    }
  }, [article.id, easyReadMode]);

  const handleToggle = async () => {
    if (isOpen) {
      setIsOpen(false);
      return;
    }
    setIsOpen(true);
    if (!summary) {
      await loadSummary();
    }
  };

  return (
    <div className="w-full flex flex-col gap-3">
      <div>
        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={isOpen}
          className={`min-h-[44px] px-[14px] py-2 rounded-[6px] border flex items-center gap-2 text-[0.875rem] font-semibold cursor-pointer transition-colors ${
            isOpen
              ? highContrast
                ? 'bg-[#ffd700] border-[#ffd700] text-[#000000]'
                : 'bg-[#1a365d] border-[#1a365d] text-white'
              : highContrast
              ? 'bg-[#121212] border-[#ffd700] text-[#ffd700] hover:bg-[#1e1e1e]'
              : 'bg-white border-[#dce0e6] text-[#1a365d] hover:bg-[#edf2f8]'
          }`}
        >
          <img
            src="/assets/aca10.svg"
            alt=""
            className={`w-[16px] h-[16px] ${
              isOpen
                ? highContrast
                  ? 'brightness-0'
                  : 'invert'
                : highContrast
                ? 'invert'
                : ''
            }`}
          />
          <span>{isOpen ? 'Ocultar lectura fácil' : 'Resumir en lectura fácil'}</span>
        </button>
      </div>

      {isOpen && (
        <div
          role="region"
          aria-live="polite"
          aria-label="Resumen en lectura fácil generado por IA"
          className={`rounded-[10px] p-4 sm:p-5 border flex flex-col gap-3 ${
            highContrast
              ? 'bg-[#121212] border-[#ffd700] text-white'
              : 'bg-[#edf2f8] border-[#dce0e6] text-[#111827]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`text-[0.75rem] font-extrabold uppercase tracking-wider ${
                highContrast ? 'text-[#ffd700]' : 'text-[#1a365d]'
              }`}
            >
              Lectura Fácil — 3 puntos clave
            </span>
            {summary && (
              <span className={`text-[0.6875rem] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
                {summary.source === 'gemini'
                  ? 'Generado con Gemini IA'
                  : summary.source === 'cache'
                  ? 'Desde caché local (S/ 0)'
                  : 'Resumen cognitivo local'}
              </span>
            )}
          </div>

          {loading ? (
            <p className="text-[0.875rem]">Generando resumen en lenguaje simple...</p>
          ) : (
            summary && (
              <>
                <ul className="list-disc pl-5 space-y-2 text-[0.9375rem] leading-[1.55]">
                  {summary.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>

                <div
                  className={`pt-2.5 mt-1 border-t text-[0.8125rem] ${
                    highContrast ? 'border-[#374151] text-[#e5e7eb]' : 'border-[#dce0e6] text-[#374151]'
                  }`}
                >
                  <strong>Descripción de imagen (lectores de pantalla):</strong> {summary.imageAlt}
                </div>
              </>
            )
          )}
        </div>
      )}
    </div>
  );
};
