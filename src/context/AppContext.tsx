import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { ALL_ARTICLES, type ArticleItem, MAIN_HERO_ARTICLE, PODCAST_FEATURED, type PodcastEpisode, type SectionName } from '../data/newsData';
import { executeVoiceCommand } from '../utils/voiceCommands';

export type PageRoute = 'portada' | 'seccion' | 'articulo' | 'podcasts' | 'busqueda';
export type AdaptiveProfile = 'normal' | 'baja-vision' | 'lectura-facil' | 'manos-libres';
export type SubscriptionPlan = 'free' | 'monthly' | 'annual';

export interface UserAccount {
  name: string;
  email: string;
  plan: SubscriptionPlan;
}

export const FREE_DAILY_AI_LIMIT = 2;
const USER_STORAGE_KEY = 'correo_user_v1';
const QUOTA_STORAGE_KEY = 'correo_ai_quota_v1';

function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

interface AppContextType {
  route: PageRoute;
  activeSection: SectionName;
  activeRegion: string;
  selectedArticle: ArticleItem;
  selectedPodcast: PodcastEpisode;
  activeVideo: ArticleItem | null;
  searchQuery: string;
  isSearchDropdownOpen: boolean;
  isRegionModalOpen: boolean;
  highContrast: boolean;
  fontScale: number;
  isReading: boolean;
  isReadingPaused: boolean;
  readingTargetId: string | null;
  readingWordIndex: number;
  readingElapsedSec: number;
  readingTotalSec: number;
  isVoiceListening: boolean;
  voiceFeedback: string | null;
  easyReadMode: boolean;
  activeProfile: AdaptiveProfile;
  savedIds: string[];
  user: UserAccount | null;
  isSubscriber: boolean;
  isAuthModalOpen: boolean;
  authModalMode: 'login' | 'plans';
  isCorreoIAOpen: boolean;
  aiQuotaRemaining: number;
  setIsAuthModalOpen: (open: boolean) => void;
  openAuthModal: (mode: 'login' | 'plans') => void;
  setIsCorreoIAOpen: (open: boolean) => void;
  loginUser: (name: string, email: string, plan: SubscriptionPlan) => void;
  logoutUser: () => void;
  upgradePlan: (plan: SubscriptionPlan) => void;
  consumeAiQuota: (articleId: string) => boolean;
  navigateToPortada: () => void;
  navigateToSection: (section: SectionName) => void;
  navigateToArticle: (article: ArticleItem) => void;
  navigateToPodcasts: (episode?: PodcastEpisode) => void;
  navigateToSearch: (query: string) => void;
  setActiveRegion: (region: string) => void;
  setActiveVideo: (video: ArticleItem | null) => void;
  setSearchQuery: (q: string) => void;
  setIsSearchDropdownOpen: (open: boolean) => void;
  setIsRegionModalOpen: (open: boolean) => void;
  toggleHighContrast: () => void;
  increaseFont: () => void;
  decreaseFont: () => void;
  toggleReading: (targetId: string, textToRead: string) => void;
  stopReading: () => void;
  toggleVoiceListening: () => void;
  startVoiceListening: () => void;
  stopVoiceListening: () => void;
  setEasyReadMode: (val: boolean) => void;
  applyAdaptiveProfile: (profile: AdaptiveProfile) => void;
  toggleSaved: (id: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<PageRoute>('portada');
  const [activeSection, setActiveSection] = useState<SectionName>('Portada');
  const [activeRegion, setActiveRegionState] = useState<string>('Nacional');
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem>(MAIN_HERO_ARTICLE);
  const [selectedPodcast, setSelectedPodcast] = useState<PodcastEpisode>(PODCAST_FEATURED);
  const [activeVideo, setActiveVideo] = useState<ArticleItem | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState<boolean>(false);
  const [isRegionModalOpen, setIsRegionModalOpen] = useState<boolean>(false);
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [fontScale, setFontScale] = useState<number>(1);
  const [isReading, setIsReading] = useState<boolean>(false);
  const [isReadingPaused, setIsReadingPaused] = useState<boolean>(false);
  const [readingTargetId, setReadingTargetId] = useState<string | null>(null);
  const [readingWordIndex, setReadingWordIndex] = useState<number>(-1);
  const [readingElapsedSec, setReadingElapsedSec] = useState<number>(0);
  const readingTotalSec = 240; // 04:00
  const [isVoiceListening, setIsVoiceListening] = useState<boolean>(false);
  const [voiceFeedback, setVoiceFeedback] = useState<string | null>(null);
  const [easyReadMode, setEasyReadMode] = useState<boolean>(false);
  const [activeProfile, setActiveProfile] = useState<AdaptiveProfile>('normal');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [user, setUser] = useState<UserAccount | null>(() => {
    try {
      const raw = localStorage.getItem(USER_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as UserAccount) : null;
    } catch {
      return null;
    }
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'plans'>('login');
  const [isCorreoIAOpen, setIsCorreoIAOpen] = useState<boolean>(false);

  const openAuthModal = useCallback((mode: 'login' | 'plans') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  }, []);
  const [usedAiIdsToday, setUsedAiIdsToday] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(QUOTA_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as { date: string; usedIds: string[] };
      return parsed.date === getTodayKey() && Array.isArray(parsed.usedIds) ? parsed.usedIds : [];
    } catch {
      return [];
    }
  });

  const isSubscriber = user?.plan === 'monthly' || user?.plan === 'annual';
  const aiQuotaRemaining = isSubscriber
    ? 999
    : Math.max(0, FREE_DAILY_AI_LIMIT - usedAiIdsToday.length);

  const loginUser = useCallback((name: string, email: string, plan: SubscriptionPlan) => {
    const nextUser: UserAccount = { name: name.trim() || 'Lector Correo', email: email.trim(), plan };
    setUser(nextUser);
    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // ignore storage errors
    }
    setIsAuthModalOpen(false);
  }, []);

  const logoutUser = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(USER_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  const upgradePlan = useCallback(
    (plan: SubscriptionPlan) => {
      const nextUser: UserAccount = user
        ? { ...user, plan }
        : { name: 'Suscriptor Correo', email: 'suscriptor@diariocorreo.pe', plan };
      setUser(nextUser);
      try {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
      } catch {
        // ignore storage errors
      }
      setIsAuthModalOpen(false);
    },
    [user]
  );

  const consumeAiQuota = useCallback(
    (articleId: string): boolean => {
      if (isSubscriber) return true;
      if (usedAiIdsToday.includes(articleId)) return true;
      if (usedAiIdsToday.length >= FREE_DAILY_AI_LIMIT) return false;
      const updated = [...usedAiIdsToday, articleId];
      setUsedAiIdsToday(updated);
      try {
        localStorage.setItem(
          QUOTA_STORAGE_KEY,
          JSON.stringify({ date: getTodayKey(), usedIds: updated })
        );
      } catch {
        // ignore storage errors
      }
      return true;
    },
    [isSubscriber, usedAiIdsToday]
  );

  const readingTimerRef = useRef<number | null>(null);
  const clockTimerRef = useRef<number | null>(null);
  const wordIndexRef = useRef<number>(0);
  const wordsLengthRef = useRef<number>(0);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-contrast', highContrast ? 'high' : 'normal');
  }, [highContrast]);

  useEffect(() => {
    document.documentElement.style.setProperty('--font-scale', String(fontScale));
  }, [fontScale]);

  const clearReadingTimers = useCallback(() => {
    if (readingTimerRef.current !== null) {
      window.clearInterval(readingTimerRef.current);
      readingTimerRef.current = null;
    }
    if (clockTimerRef.current !== null) {
      window.clearInterval(clockTimerRef.current);
      clockTimerRef.current = null;
    }
  }, []);

  const stopReading = useCallback(() => {
    clearReadingTimers();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsReading(false);
    setIsReadingPaused(false);
    setReadingTargetId(null);
    setReadingWordIndex(-1);
    setReadingElapsedSec(0);
    wordIndexRef.current = 0;
  }, [clearReadingTimers]);

  const startTimers = useCallback(() => {
    clearReadingTimers();
    readingTimerRef.current = window.setInterval(() => {
      wordIndexRef.current += 1;
      if (wordIndexRef.current >= wordsLengthRef.current) {
        stopReading();
      } else {
        setReadingWordIndex(wordIndexRef.current);
      }
    }, 360);

    clockTimerRef.current = window.setInterval(() => {
      setReadingElapsedSec((prev) => Math.min(readingTotalSec, prev + 1));
    }, 1000);
  }, [clearReadingTimers, readingTotalSec, stopReading]);

  const toggleReading = useCallback(
    (targetId: string, textToRead: string) => {
      if (isReading && readingTargetId === targetId) {
        if (!isReadingPaused) {
          clearReadingTimers();
          if ('speechSynthesis' in window) {
            window.speechSynthesis.pause();
          }
          setIsReadingPaused(true);
        } else {
          if ('speechSynthesis' in window) {
            window.speechSynthesis.resume();
          }
          setIsReadingPaused(false);
          startTimers();
        }
        return;
      }

      stopReading();

      const cleanText = textToRead.trim();
      const words = cleanText.split(/\s+/);
      wordsLengthRef.current = words.length;
      wordIndexRef.current = 0;

      setIsReading(true);
      setIsReadingPaused(false);
      setReadingTargetId(targetId);
      setReadingWordIndex(0);
      setReadingElapsedSec(0);

      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.lang = 'es-PE';
        utterance.rate = 1.0;
        utterance.onboundary = (event) => {
          if (event.name === 'word') {
            const spokenPrefix = cleanText.slice(0, event.charIndex).trim();
            const spokenIdx = spokenPrefix ? spokenPrefix.split(/\s+/).length : 0;
            wordIndexRef.current = spokenIdx;
            setReadingWordIndex(spokenIdx);
          }
        };
        utterance.onend = () => {
          stopReading();
        };
        window.speechSynthesis.speak(utterance);
      }

      startTimers();
    },
    [isReading, isReadingPaused, readingTargetId, clearReadingTimers, startTimers, stopReading]
  );

  useEffect(() => {
    return () => {
      clearReadingTimers();
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [clearReadingTimers]);

  const navigateToPortada = useCallback(() => {
    setActiveRegionState('Nacional');
    setSearchQuery('');
    setIsSearchDropdownOpen(false);
    setIsRegionModalOpen(false);
    setRoute('portada');
    setActiveSection('Portada');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToSection = useCallback((section: SectionName) => {
    if (section === 'Portada') {
      setRoute('portada');
      setActiveSection('Portada');
    } else if (section === 'Podcasts') {
      setRoute('podcasts');
      setActiveSection('Podcasts');
    } else {
      setRoute('seccion');
      setActiveSection(section);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToArticle = useCallback((article: ArticleItem) => {
    setSelectedArticle(article);
    setRoute('articulo');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToPodcasts = useCallback((episode?: PodcastEpisode) => {
    if (episode) setSelectedPodcast(episode);
    setRoute('podcasts');
    setActiveSection('Podcasts');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setIsSearchDropdownOpen(false);
    setRoute('busqueda');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const setActiveRegion = useCallback((region: string) => {
    setActiveRegionState(region);
    setIsRegionModalOpen(false);
    setRoute('portada');
    setActiveSection('Portada');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleHighContrast = useCallback(() => {
    setHighContrast((prev) => !prev);
  }, []);

  const increaseFont = useCallback(() => {
    setFontScale((prev) => Math.min(2.0, Number((prev + 0.15).toFixed(2))));
  }, []);

  const decreaseFont = useCallback(() => {
    setFontScale((prev) => Math.max(0.85, Number((prev - 0.15).toFixed(2))));
  }, []);

  const toggleSaved = useCallback((id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }, []);

  const stopVoiceListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onstart = null;
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.abort();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    setIsVoiceListening(false);
    setVoiceFeedback(null);
  }, []);

  const startVoiceListening = useCallback(() => {
    const SpeechRecognitionAPI =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      setVoiceFeedback('Tu navegador no soporta reconocimiento de voz nativo (usa Chrome o Edge).');
      setTimeout(() => setVoiceFeedback(null), 4500);
      return;
    }

    stopVoiceListening();

    const recognition = new SpeechRecognitionAPI();
    recognition.lang = 'es-PE';
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsVoiceListening(true);
      setVoiceFeedback('Escuchando... di "Abrir Ica", "Activar contraste" o "Escuchar noticia"');
    };

    recognition.onresult = (event: any) => {
      const lastIdx = event.results.length - 1;
      const resultItem = event.results[lastIdx];
      const transcript = resultItem?.[0]?.transcript || '';

      if (!resultItem?.isFinal) {
        setVoiceFeedback(`Escuchando: "${transcript.trim()}"`);
        return;
      }

      const result = executeVoiceCommand(transcript, {
        setActiveRegion,
        setHighContrast,
        increaseFont,
        decreaseFont,
        startReadingCurrent: () => {
          toggleReading(
            'hero-headline',
            `${MAIN_HERO_ARTICLE.title} ${MAIN_HERO_ARTICLE.summary}`
          );
        },
        stopReading,
        navigateToPortada,
        navigateToSection,
        navigateToSearch,
        openRegionModal: () => setIsRegionModalOpen(true),
      });
      setVoiceFeedback(result.feedback);
      setTimeout(() => {
        setVoiceFeedback((prev) => (prev === result.feedback ? null : prev));
      }, 4000);
    };

    recognition.onerror = (event: any) => {
      if (event.error === 'no-speech') {
        setVoiceFeedback('No se detectó voz aún. Sigue hablando o pulsa Voz para detener.');
        return;
      }
      setIsVoiceListening(false);
      if (event.error === 'not-allowed') {
        setVoiceFeedback('Permiso de micrófono denegado. Habilítalo en el navegador.');
      } else {
        setVoiceFeedback('Error de micrófono. Verifica tu dispositivo e intenta de nuevo.');
      }
      setTimeout(() => setVoiceFeedback(null), 4000);
    };

    recognition.onend = () => {
      setIsVoiceListening(false);
      setVoiceFeedback((prev) => (prev && prev.startsWith('Escuchando') ? null : prev));
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [
    stopVoiceListening,
    setActiveRegion,
    increaseFont,
    decreaseFont,
    toggleReading,
    stopReading,
    navigateToPortada,
    navigateToSection,
    navigateToSearch,
  ]);

  const toggleVoiceListening = useCallback(() => {
    if (isVoiceListening) {
      stopVoiceListening();
    } else {
      startVoiceListening();
    }
  }, [isVoiceListening, startVoiceListening, stopVoiceListening]);

  const applyAdaptiveProfile = useCallback(
    (profile: AdaptiveProfile) => {
      setActiveProfile(profile);
      if (profile === 'normal') {
        setHighContrast(false);
        setFontScale(1);
        setEasyReadMode(false);
        stopReading();
        stopVoiceListening();
        return;
      }
      if (profile === 'baja-vision') {
        setHighContrast(true);
        setFontScale(1.5);
        setEasyReadMode(false);
        stopVoiceListening();
        return;
      }
      if (profile === 'lectura-facil') {
        setHighContrast(false);
        setFontScale(1.15);
        setEasyReadMode(true);
        stopVoiceListening();
        return;
      }
      if (profile === 'manos-libres') {
        setHighContrast(false);
        setFontScale(1);
        setEasyReadMode(false);
        stopReading();
        startVoiceListening();
      }
    },
    [startVoiceListening, stopReading, stopVoiceListening, toggleReading]
  );

  return (
    <AppContext.Provider
      value={{
        route,
        activeSection,
        activeRegion,
        selectedArticle,
        selectedPodcast,
        activeVideo,
        searchQuery,
        isSearchDropdownOpen,
        isRegionModalOpen,
        highContrast,
        fontScale,
        isReading,
        isReadingPaused,
        readingTargetId,
        readingWordIndex,
        readingElapsedSec,
        readingTotalSec,
        isVoiceListening,
        voiceFeedback,
        easyReadMode,
        activeProfile,
        savedIds,
        user,
        isSubscriber,
        isAuthModalOpen,
        authModalMode,
        isCorreoIAOpen,
        aiQuotaRemaining,
        setIsAuthModalOpen,
        openAuthModal,
        setIsCorreoIAOpen,
        loginUser,
        logoutUser,
        upgradePlan,
        consumeAiQuota,
        navigateToPortada,
        navigateToSection,
        navigateToArticle,
        navigateToPodcasts,
        navigateToSearch,
        setActiveRegion,
        setActiveVideo,
        setSearchQuery,
        setIsSearchDropdownOpen,
        setIsRegionModalOpen,
        toggleHighContrast,
        increaseFont,
        decreaseFont,
        toggleReading,
        stopReading,
        toggleVoiceListening,
        startVoiceListening,
        stopVoiceListening,
        setEasyReadMode,
        applyAdaptiveProfile,
        toggleSaved,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export { ALL_ARTICLES };
