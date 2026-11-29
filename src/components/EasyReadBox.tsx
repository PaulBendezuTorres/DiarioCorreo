import React, { useEffect, useState } from 'react';
import { FREE_DAILY_AI_LIMIT, useApp } from '../context/AppContext';
import type { ArticleItem } from '../data/newsData';
import {
  askCorreoAI,
  getEasyReadSummary,
  hasCachedSummary,
  type EasyReadSummary,
} from '../utils/aiSummary';

interface EasyReadBoxProps {
  article: ArticleItem;
}

export const EasyReadBox: React.FC<EasyReadBoxProps> = ({ article }) => {
  const {
    highContrast,
    easyReadMode,
    isSubscriber,
    aiQuotaRemaining,
    consumeAiQuota,
    openAuthModal,
  } = useApp();

  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<EasyReadSummary | null>(null);
  const [quotaBlocked, setQuotaBlocked] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [asking, setAsking] = useState(false);

  const loadSummary = async () => {
    const cached = hasCachedSummary(article.id);
    if (!cached && !consumeAiQuota(article.id)) {
      setQuotaBlocked(true);
      return;
    }
    setQuotaBlocked(false);
    setLoading(true);
    const [result] = await Promise.all([
      getEasyReadSummary(article),
      new Promise((resolve) => setTimeout(resolve, 750)),
    ]);
    setSummary(result);
    setLoading(false);
  };

  useEffect(() => {
    setSummary(null);
    setQuotaBlocked(false);
    setAnswer(null);
    setQuestion('');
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
    if (!summary && !quotaBlocked) {
      await loadSummary();
    }
  };

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    if (!isSubscriber) {
      setAnswer(
        'La conversación directa con Correo IA es un beneficio para Suscriptores Correo (planes desde S/ 9.90/mes o S/ 99.00/año).'
      );
      return;
    }
    setAsking(true);
    const reply = await askCorreoAI(article, question);
    setAnswer(reply);
    setAsking(false);
  };

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={isOpen}
          className={`min-h-[44px] px-[14px] py-2 rounded-[6px] border flex items-center gap-2 text-[0.875rem] font-semibold cursor-pointer transition-colors ${isOpen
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
            className={`w-[16px] h-[16px] ${isOpen
                ? highContrast
                  ? 'brightness-0'
                  : 'invert'
                : highContrast
                  ? 'invert'
                  : ''
              }`}
          />
          <span>{isOpen ? 'Ocultar Correo IA' : 'Resumir con Correo IA'}</span>
        </button>

        <span className={`text-[0.75rem] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
          {isSubscriber
            ? 'Correo IA ilimitado (Suscriptor)'
            : `${aiQuotaRemaining}/${FREE_DAILY_AI_LIMIT} resúmenes gratis hoy`}
        </span>
      </div>

      {isOpen && (
        <div
          role="region"
          aria-live="polite"
          aria-label="Resumen en lectura fácil generado por Correo IA"
          className={`rounded-[10px] p-4 sm:p-5 border flex flex-col gap-3 ${highContrast
              ? 'bg-[#121212] border-[#ffd700] text-white'
              : 'bg-[#edf2f8] border-[#dce0e6] text-[#111827]'
            }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`text-[0.75rem] font-extrabold uppercase tracking-wider ${highContrast ? 'text-[#ffd700]' : 'text-[#1a365d]'
                }`}
            >
              Correo IA — Lectura Fácil (3 puntos clave)
            </span>
            {summary && (
              <span className={`text-[0.6875rem] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
                {summary.source === 'gemini'
                  ? 'Generado con Correo IA (Gemini)'
                  : summary.source === 'cache'
                    ? 'Desde caché local (S/ 0)'
                    : 'Correo IA local'}
              </span>
            )}
          </div>

          {quotaBlocked ? (
            <div className="flex flex-col gap-3">
              <p className="text-[0.9375rem] leading-[1.5]">
                Alcanzaste el límite diario de <strong>{FREE_DAILY_AI_LIMIT} resúmenes gratuitos</strong> con Correo IA para controlar el consumo de API. Suscríbete desde <strong>S/ 9.90/mes</strong> o <strong>S/ 99.00/año</strong> para resúmenes ilimitados y preguntas en vivo.
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => openAuthModal('plans')}
                  className={`min-h-[44px] px-4 rounded-[6px] text-[0.875rem] font-semibold cursor-pointer border ${highContrast
                      ? 'bg-[#ffd700] border-[#ffd700] text-[#000000]'
                      : 'bg-[#d32f2f] border-[#d32f2f] text-white hover:bg-[#b71c1c]'
                    }`}
                >
                  Iniciar sesión o suscribirme
                </button>
              </div>
            </div>
          ) : loading ? (
            <div className="flex flex-col gap-3 py-1" aria-label="Correo IA está pensando">
              <div className="flex items-center gap-2.5 text-[0.875rem] font-medium">
                <span
                  aria-hidden="true"
                  className={`inline-block animate-pulse ${highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'}`}
                >
                  ✦
                </span>
                <span>Correo IA está pensando</span>
                <span className="inline-flex items-center gap-1 ml-0.5" aria-hidden="true">
                  <span className={`w-1.5 h-1.5 rounded-full ai-dot ${highContrast ? 'bg-[#ffd700]' : 'bg-[#1a365d]'}`} />
                  <span className={`w-1.5 h-1.5 rounded-full ai-dot ai-dot-2 ${highContrast ? 'bg-[#ffd700]' : 'bg-[#1a365d]'}`} />
                  <span className={`w-1.5 h-1.5 rounded-full ai-dot ai-dot-3 ${highContrast ? 'bg-[#ffd700]' : 'bg-[#1a365d]'}`} />
                </span>
              </div>
              <div className="space-y-2 animate-pulse" aria-hidden="true">
                <div className={`h-3 rounded w-11/12 ${highContrast ? 'bg-[#2d2d2d]' : 'bg-[#dce0e6]'}`} />
                <div className={`h-3 rounded w-4/5 ${highContrast ? 'bg-[#2d2d2d]' : 'bg-[#dce0e6]'}`} />
                <div className={`h-3 rounded w-3/5 ${highContrast ? 'bg-[#2d2d2d]' : 'bg-[#dce0e6]'}`} />
              </div>
            </div>
          ) : (
            summary && (
              <>
                <ul className="list-disc pl-5 space-y-2 text-[0.9375rem] leading-[1.55]">
                  {summary.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>

                <div
                  className={`pt-2.5 mt-1 border-t text-[0.8125rem] ${highContrast ? 'border-[#374151] text-[#e5e7eb]' : 'border-[#dce0e6] text-[#374151]'
                    }`}
                >
                  <strong>Descripción de imagen (lectores de pantalla):</strong> {summary.imageAlt}
                </div>

                {/* Preguntar a Correo IA */}
                <form
                  onSubmit={handleAsk}
                  className={`pt-3 mt-1 border-t flex flex-col gap-2 ${highContrast ? 'border-[#374151]' : 'border-[#dce0e6]'
                    }`}
                >
                  <label className="text-[0.8125rem] font-semibold">
                    Preguntar a Correo IA sobre esta nota {!isSubscriber && '(Suscriptores)'}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <input
                      type="text"
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder="Ej. ¿Qué evaluará el Congreso?"
                      className={`flex-1 min-w-[200px] h-[44px] px-3 rounded-[6px] border text-[0.875rem] outline-none ${highContrast
                          ? 'bg-[#1e1e1e] border-[#bfc3ca] text-white placeholder:text-[#9ca3af]'
                          : 'bg-white border-[#dce0e6] text-[#111827]'
                        }`}
                    />
                    <button
                      type="submit"
                      disabled={asking}
                      className={`min-h-[44px] px-4 rounded-[6px] text-[0.875rem] font-semibold cursor-pointer border ${highContrast
                          ? 'bg-[#ffd700] border-[#ffd700] text-[#000000]'
                          : 'bg-[#1a365d] border-[#1a365d] text-white hover:bg-[#142a4a]'
                        }`}
                    >
                      {asking ? 'Consultando...' : 'Preguntar'}
                    </button>
                  </div>
                  {answer && (
                    <p
                      className={`text-[0.875rem] leading-[1.5] p-3 rounded-[6px] ${highContrast ? 'bg-[#1e1e1e] text-[#ffd700]' : 'bg-white text-[#111827]'
                        }`}
                    >
                      <strong>Correo IA:</strong> {answer}
                    </p>
                  )}
                </form>
              </>
            )
          )}
        </div>
      )}
    </div>
  );
};
