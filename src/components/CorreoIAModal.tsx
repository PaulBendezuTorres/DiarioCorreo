import React, { useEffect, useRef, useState } from 'react';
import { FREE_DAILY_AI_LIMIT, useApp } from '../context/AppContext';
import { askCorreoAI, getEasyReadSummary } from '../utils/aiSummary';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

export const CorreoIAModal: React.FC = () => {
  const {
    isCorreoIAOpen,
    setIsCorreoIAOpen,
    selectedArticle,
    highContrast,
    isSubscriber,
    aiQuotaRemaining,
    consumeAiQuota,
    openAuthModal,
  } = useApp();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: 'Hola, soy Correo IA. Pregúntame sobre la noticia actual o pídeme un resumen en lectura fácil.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isCorreoIAOpen) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCorreoIAOpen(false);
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [isCorreoIAOpen, setIsCorreoIAOpen]);

  if (!isCorreoIAOpen) return null;

  const sendQuestion = async (qText: string) => {
    const clean = qText.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: clean }]);
    setInput('');

    if (!consumeAiQuota(`chat_${selectedArticle.id}_${messages.length}`)) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `Alcanzaste el límite de ${FREE_DAILY_AI_LIMIT} consultas gratuitas hoy. Inicia sesión con la cuenta de prueba o suscríbete para usar Correo IA sin límite.`,
        },
      ]);
      return;
    }

    setLoading(true);
    if (clean.toLowerCase().includes('resume')) {
      const [summary] = await Promise.all([
        getEasyReadSummary(selectedArticle),
        new Promise((resolve) => setTimeout(resolve, 750)),
      ]);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `Resumen en lectura fácil:\n• ${summary.bullets.join('\n• ')}`,
        },
      ]);
    } else {
      const [reply] = await Promise.all([
        askCorreoAI(selectedArticle, clean),
        new Promise((resolve) => setTimeout(resolve, 750)),
      ]);
      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    }
    setLoading(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="correo-ia-title"
      onClick={() => setIsCorreoIAOpen(false)}
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className={`w-full sm:max-w-[560px] max-h-[88vh] rounded-t-[16px] sm:rounded-[14px] shadow-2xl border flex flex-col overflow-hidden ${
          highContrast
            ? 'bg-[#121212] border-[#ffd700] text-white'
            : 'bg-white border-[#dce0e6] text-[#111827]'
        }`}
      >
        {/* Header */}
        <div
          className={`px-5 py-4 border-b flex items-center justify-between gap-3 ${
            highContrast ? 'bg-[#1e1e1e] border-[#ffd700]' : 'bg-[#1a365d] border-[#1a365d] text-white'
          }`}
        >
          <div>
            <h2 id="correo-ia-title" className="font-lora font-bold text-[20px] flex items-center gap-2">
              <span aria-hidden="true">✦</span>
              <span>Pregúntale a Correo IA</span>
            </h2>
            <p className="text-[12px] text-white/80 mt-0.5">
              {isSubscriber
                ? 'Suscriptor Correo — Consultas ilimitadas'
                : `Modo gratuito — ${aiQuotaRemaining} de ${FREE_DAILY_AI_LIMIT} consultas hoy`}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => setIsCorreoIAOpen(false)}
            className="min-h-[40px] px-3 rounded-[6px] border border-white/30 text-white text-[13px] font-semibold cursor-pointer hover:bg-white/10"
          >
            Cerrar ✕
          </button>
        </div>

        {/* Context chip */}
        <div
          className={`px-5 py-2.5 text-[12px] border-b flex items-center justify-between gap-2 ${
            highContrast ? 'bg-[#1e1e1e] border-[#374151] text-[#ffd700]' : 'bg-[#edf2f8] border-[#dce0e6] text-[#1a365d]'
          }`}
        >
          <span className="truncate">
            Nota activa: <strong>{selectedArticle.title}</strong>
          </span>
          {!isSubscriber && (
            <button
              type="button"
              onClick={() => {
                setIsCorreoIAOpen(false);
                openAuthModal('login');
              }}
              className="underline font-semibold shrink-0 cursor-pointer bg-transparent border-0 p-0 text-inherit"
            >
              Cuenta prueba
            </button>
          )}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3 min-h-[240px]">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-[10px] text-[14px] leading-[1.5] whitespace-pre-line ${
                m.role === 'user'
                  ? highContrast
                    ? 'bg-[#ffd700] text-[#000000] ml-8 font-medium'
                    : 'bg-[#1a365d] text-white ml-8'
                  : highContrast
                  ? 'bg-[#1e1e1e] border border-[#bfc3ca] text-white mr-6'
                  : 'bg-[#f4f5f7] text-[#111827] mr-6'
              }`}
            >
              {m.text}
            </div>
          ))}
          {loading && (
            <div
              className={`p-3.5 rounded-[10px] mr-6 inline-flex items-center gap-2.5 text-[13px] font-medium ${
                highContrast
                  ? 'bg-[#1e1e1e] border border-[#bfc3ca] text-[#ffd700]'
                  : 'bg-[#f4f5f7] text-[#1a365d]'
              }`}
              aria-label="Correo IA está pensando"
            >
              <span aria-hidden="true" className="animate-pulse">
                ✦
              </span>
              <span>Correo IA está pensando</span>
              <span className="inline-flex items-center gap-1" aria-hidden="true">
                <span className={`w-1.5 h-1.5 rounded-full ai-dot ${highContrast ? 'bg-[#ffd700]' : 'bg-[#1a365d]'}`} />
                <span className={`w-1.5 h-1.5 rounded-full ai-dot ai-dot-2 ${highContrast ? 'bg-[#ffd700]' : 'bg-[#1a365d]'}`} />
                <span className={`w-1.5 h-1.5 rounded-full ai-dot ai-dot-3 ${highContrast ? 'bg-[#ffd700]' : 'bg-[#1a365d]'}`} />
              </span>
            </div>
          )}
        </div>

        {/* Quick prompts */}
        <div className="px-5 pb-2 flex flex-wrap gap-2">
          {[
            'Resume esta noticia en 3 puntos',
            '¿Qué evaluará el Congreso?',
            '¿Qué significa para el lector?',
          ].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => sendQuestion(chip)}
              className={`px-3 py-1.5 rounded-full border text-[12px] font-medium cursor-pointer transition-colors ${
                highContrast
                  ? 'bg-[#1e1e1e] border-[#bfc3ca] text-white hover:border-[#ffd700]'
                  : 'bg-white border-[#dce0e6] text-[#1a365d] hover:bg-[#edf2f8]'
              }`}
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(input);
          }}
          className={`p-4 border-t flex items-center gap-2 ${
            highContrast ? 'bg-[#1e1e1e] border-[#374151]' : 'bg-[#f9fafb] border-[#dce0e6]'
          }`}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe tu pregunta para Correo IA..."
            aria-label="Pregunta para Correo IA"
            className={`flex-1 h-[44px] px-3.5 rounded-[8px] border text-[14px] outline-none ${
              highContrast
                ? 'bg-[#121212] border-[#bfc3ca] text-white placeholder:text-[#9ca3af]'
                : 'bg-white border-[#dce0e6] text-[#111827]'
            }`}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className={`h-[44px] px-5 rounded-[8px] font-semibold text-[14px] cursor-pointer border disabled:opacity-50 ${
              highContrast
                ? 'bg-[#ffd700] border-[#ffd700] text-[#000000]'
                : 'bg-[#111827] border-[#111827] text-white hover:bg-[#1f2937]'
            }`}
          >
            Enviar
          </button>
        </form>
      </div>
    </div>
  );
};
