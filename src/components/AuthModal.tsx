import React, { useEffect, useRef, useState } from 'react';
import { FREE_DAILY_AI_LIMIT, useApp, type SubscriptionPlan } from '../context/AppContext';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    authModalMode,
    setIsAuthModalOpen,
    openAuthModal,
    user,
    isSubscriber,
    aiQuotaRemaining,
    highContrast,
    loginUser,
    logoutUser,
    upgradePlan,
  } = useApp();

  const [name, setName] = useState('Juan Pérez');
  const [email, setEmail] = useState('suscriptor@diariocorreo.pe');
  const [password, setPassword] = useState('Correo2026');
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan>('annual');

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isAuthModalOpen) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsAuthModalOpen(false);
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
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
  }, [isAuthModalOpen, setIsAuthModalOpen]);

  if (!isAuthModalOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginUser(name, email, 'annual');
  };

  const handleDemoSubscriber = () => {
    loginUser('Cuenta Prueba (Full)', 'demo@diariocorreo.pe', 'annual');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center pt-6 md:pt-12 px-4 pb-8 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={() => setIsAuthModalOpen(false)}
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${
          authModalMode === 'login' ? 'max-w-[480px]' : 'max-w-[820px]'
        } max-h-[90vh] overflow-y-auto rounded-[12px] shadow-2xl p-6 md:p-8 border ${
          highContrast
            ? 'bg-[#121212] border-[#ffd700] text-white'
            : 'bg-white border-[#dce0e6] text-[#111827]'
        }`}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span
              className={`text-[11px] font-extrabold uppercase tracking-wider ${
                highContrast ? 'text-[#ffd700]' : 'text-[#1a365d]'
              }`}
            >
              {authModalMode === 'login' ? 'ACCESO DE LECTORES' : 'PLANES DE SUSCRIPCIÓN'}
            </span>
            <h2 id="auth-modal-title" className="font-lora font-bold text-[26px] leading-tight mt-1">
              {authModalMode === 'login'
                ? user
                  ? `Hola, ${user.name}`
                  : 'Inicia sesión en Correo'
                : 'Elige tu plan en Diario Correo'}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => setIsAuthModalOpen(false)}
            className={`min-h-[44px] px-4 rounded-[6px] border text-[13px] font-semibold cursor-pointer flex items-center gap-2 shrink-0 ${
              highContrast
                ? 'bg-[#1e1e1e] border-[#ffd700] text-[#ffd700] hover:bg-[#2d2d2d]'
                : 'bg-white border-[#dce0e6] text-[#111827] hover:bg-[#f4f5f7]'
            }`}
          >
            <span>Cerrar</span>
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        {authModalMode === 'login' ? (
          /* CLEAN LOGIN MODAL (NO PLANS CLUTTER) */
          <div className="flex flex-col gap-5">
            {user && (
              <div
                className={`rounded-[8px] px-4 py-3 border flex items-center justify-between gap-3 text-[13px] ${
                  highContrast ? 'bg-[#1e1e1e] border-[#ffd700]' : 'bg-[#edf2f8] border-[#dce0e6]'
                }`}
              >
                <span>
                  Sesión activa: <strong>{user.email}</strong> (
                  {isSubscriber ? 'Todo habilitado' : 'Lector gratuito'})
                </span>
                <button
                  type="button"
                  onClick={logoutUser}
                  className={`font-semibold underline cursor-pointer bg-transparent border-0 p-0 ${
                    highContrast ? 'text-[#ffd700]' : 'text-[#d32f2f]'
                  }`}
                >
                  Salir
                </button>
              </div>
            )}

            {/* 1-Click Test Account with Everything Enabled */}
            <div
              className={`rounded-[10px] p-4 border flex flex-col gap-2.5 ${
                highContrast ? 'bg-[#1e1e1e] border-[#ffd700]' : 'bg-[#f4f5f7] border-[#dce0e6]'
              }`}
            >
              <p className="text-[13px] font-bold">Cuenta de prueba (Todo habilitado)</p>
              <p className={`text-[12px] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
                Usuario: <code>demo@diariocorreo.pe</code> · Clave: <code>Correo2026</code>
              </p>
              <button
                type="button"
                onClick={handleDemoSubscriber}
                className={`min-h-[44px] w-full rounded-[8px] text-[14px] font-semibold cursor-pointer border transition-colors ${
                  highContrast
                    ? 'bg-[#ffd700] border-[#ffd700] text-[#000000]'
                    : 'bg-[#111827] border-[#111827] text-white hover:bg-[#1f2937]'
                }`}
              >
                Entrar con cuenta de prueba (Correo IA ilimitado)
              </button>
            </div>

            <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5 text-[13px] font-medium">
                <span>Nombre</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`h-[44px] px-3 rounded-[6px] border outline-none ${
                    highContrast
                      ? 'bg-[#1e1e1e] border-[#bfc3ca] text-white'
                      : 'bg-white border-[#dce0e6] text-[#111827]'
                  }`}
                />
              </label>

              <label className="flex flex-col gap-1.5 text-[13px] font-medium">
                <span>Correo electrónico</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`h-[44px] px-3 rounded-[6px] border outline-none ${
                    highContrast
                      ? 'bg-[#1e1e1e] border-[#bfc3ca] text-white'
                      : 'bg-white border-[#dce0e6] text-[#111827]'
                  }`}
                />
              </label>

              <label className="flex flex-col gap-1.5 text-[13px] font-medium">
                <span>Contraseña</span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`h-[44px] px-3 rounded-[6px] border outline-none ${
                    highContrast
                      ? 'bg-[#1e1e1e] border-[#bfc3ca] text-white'
                      : 'bg-white border-[#dce0e6] text-[#111827]'
                  }`}
                />
              </label>

              <button
                type="submit"
                className={`min-h-[44px] w-full rounded-[8px] text-[14px] font-semibold cursor-pointer border transition-colors ${
                  highContrast
                    ? 'bg-[#1e1e1e] border-[#ffd700] text-[#ffd700]'
                    : 'bg-[#1a365d] border-[#1a365d] text-white hover:bg-[#142a4a]'
                }`}
              >
                Iniciar sesión
              </button>
            </form>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => openAuthModal('plans')}
                className={`text-[13px] font-semibold underline cursor-pointer bg-transparent border-0 p-0 ${
                  highContrast ? 'text-[#ffd700]' : 'text-[#1a365d]'
                }`}
              >
                ¿Aún no tienes cuenta? Ver planes de suscripción
              </button>
            </div>
          </div>
        ) : (
          /* SUBSCRIPTION PLANS VIEW */
          <div className="flex flex-col gap-5">
            <div
              className={`rounded-[8px] px-4 py-3 flex flex-wrap items-center justify-between gap-3 border ${
                highContrast ? 'bg-[#1e1e1e] border-[#bfc3ca]' : 'bg-[#edf2f8] border-[#dce0e6]'
              }`}
            >
              <div className="text-[13px]">
                {isSubscriber ? (
                  <span>
                    Plan activo: <strong>Suscriptor ({user?.plan === 'annual' ? 'Anual' : 'Mensual'})</strong> — Correo IA ilimitado.
                  </span>
                ) : (
                  <span>
                    Plan actual: <strong>Gratuito</strong> — Te quedan{' '}
                    <strong>
                      {aiQuotaRemaining} de {FREE_DAILY_AI_LIMIT}
                    </strong>{' '}
                    consultas con Correo IA hoy.
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className={`text-[13px] font-semibold underline cursor-pointer bg-transparent border-0 p-0 ${
                  highContrast ? 'text-[#ffd700]' : 'text-[#1a365d]'
                }`}
              >
                Ir a Iniciar sesión
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(
                [
                  {
                    id: 'free' as const,
                    title: 'Lector Gratuito',
                    price: 'S/ 0',
                    period: 'siempre',
                    badge: 'Accesibilidad libre',
                    features: [
                      'WCAG 2.1, Alto Contraste y Voz',
                      `${FREE_DAILY_AI_LIMIT} consultas Correo IA al día`,
                      'Acceso rápido a notas ya resumidas',
                    ],
                  },
                  {
                    id: 'monthly' as const,
                    title: 'Suscriptor Mensual',
                    price: 'S/ 9.90',
                    period: 'al mes',
                    badge: 'Flexible',
                    features: [
                      'Resúmenes Correo IA ilimitados',
                      'Preguntas en vivo a Correo IA',
                      'Lectura limpia sin anuncios',
                    ],
                  },
                  {
                    id: 'annual' as const,
                    title: 'Suscriptor Anual',
                    price: 'S/ 99.00',
                    period: 'al año',
                    badge: 'Ahorra 2 meses',
                    features: [
                      'Todo el acceso ilimitado de Correo IA',
                      'Equivale a S/ 8.25 al mes',
                      'Acceso prioritario a podcasts',
                    ],
                  },
                ] as const
              ).map((plan) => {
                const isSelected = selectedPlan === plan.id;
                return (
                  <div
                    key={plan.id}
                    className={`rounded-[10px] p-4 border flex flex-col justify-between gap-4 transition-colors ${
                      isSelected
                        ? highContrast
                          ? 'bg-[#1e1e1e] border-[#ffd700] ring-2 ring-[#ffd700]'
                          : 'bg-white border-[#111827] ring-2 ring-[#111827]/20'
                        : highContrast
                        ? 'bg-[#1e1e1e] border-[#374151]'
                        : 'bg-[#f9fafb] border-[#dce0e6]'
                    }`}
                  >
                    <div className="flex flex-col gap-2">
                      <span
                        className={`text-[11px] font-extrabold uppercase ${
                          highContrast ? 'text-[#ffd700]' : 'text-[#1a365d]'
                        }`}
                      >
                        {plan.badge}
                      </span>
                      <h3 className="font-lora font-bold text-[19px]">{plan.title}</h3>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-[24px] font-black">{plan.price}</span>
                        <span className={`text-[12px] ${highContrast ? 'text-[#d1d5db]' : 'text-[#596273]'}`}>
                          {plan.period}
                        </span>
                      </div>
                      <ul className={`text-[12px] space-y-1.5 mt-1 ${highContrast ? 'text-[#e5e7eb]' : 'text-[#374151]'}`}>
                        {plan.features.map((f) => (
                          <li key={f}>• {f}</li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPlan(plan.id);
                        upgradePlan(plan.id);
                      }}
                      className={`min-h-[44px] w-full rounded-[8px] text-[13px] font-semibold cursor-pointer border transition-colors ${
                        isSelected
                          ? highContrast
                            ? 'bg-[#ffd700] border-[#ffd700] text-[#000000]'
                            : 'bg-[#111827] border-[#111827] text-white'
                          : highContrast
                          ? 'bg-[#121212] border-[#bfc3ca] text-white hover:border-[#ffd700]'
                          : 'bg-white border-[#dce0e6] text-[#111827] hover:border-[#111827]'
                      }`}
                    >
                      Activar este plan
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
