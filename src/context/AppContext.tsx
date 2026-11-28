import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { ALL_ARTICLES, type ArticleItem, MAIN_HERO_ARTICLE, PODCAST_FEATURED, type PodcastEpisode, type SectionName } from '../data/newsData';

export type PageRoute = 'portada' | 'seccion' | 'articulo' | 'podcasts' | 'busqueda';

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
  savedIds: string[];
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
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const readingTimerRef = useRef<number | null>(null);
  const clockTimerRef = useRef<number | null>(null);
  const wordIndexRef = useRef<number>(0);
  const wordsLengthRef = useRef<number>(0);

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
        savedIds,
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
