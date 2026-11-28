import { MACRO_REGIONS, SECTIONS, type SectionName } from '../data/newsData';

export function normalizeVoiceText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export interface VoiceActionHandlers {
  setActiveRegion: (region: string) => void;
  setHighContrast: (value: boolean) => void;
  increaseFont: () => void;
  decreaseFont: () => void;
  startReadingCurrent: () => void;
  stopReading: () => void;
  navigateToPortada: () => void;
  navigateToSection: (section: SectionName) => void;
  navigateToSearch: (query: string) => void;
  openRegionModal: () => void;
}

export function executeVoiceCommand(
  rawTranscript: string,
  handlers: VoiceActionHandlers
): { matched: boolean; feedback: string } {
  const norm = normalizeVoiceText(rawTranscript);

  // 1. Check all 24 departments
  const allRegions = MACRO_REGIONS.flatMap((m) => m.regions);
  for (const region of allRegions) {
    const normRegion = normalizeVoiceText(region);
    if (
      norm === normRegion ||
      norm.includes(`abrir ${normRegion}`) ||
      norm.includes(`ir a ${normRegion}`) ||
      norm.includes(`edicion ${normRegion}`)
    ) {
      handlers.setActiveRegion(region);
      return { matched: true, feedback: `Edición ${region} abierta` };
    }
  }

  if (norm.includes('nacional') || norm.includes('volver a inicio') || norm.includes('ir a inicio') || norm === 'portada') {
    handlers.navigateToPortada();
    return { matched: true, feedback: 'Portada (Edición Nacional)' };
  }

  if (norm.includes('regiones') || norm.includes('ediciones')) {
    handlers.openRegionModal();
    return { matched: true, feedback: 'Selector de ediciones abierto' };
  }

  // 2. Contrast
  if (norm.includes('desactivar contraste') || norm.includes('quitar contraste') || norm.includes('modo normal')) {
    handlers.setHighContrast(false);
    return { matched: true, feedback: 'Contraste normal activado' };
  }
  if (norm.includes('contraste')) {
    handlers.setHighContrast(true);
    return { matched: true, feedback: 'Alto contraste activado' };
  }

  // 3. Font size
  if (norm.includes('subir texto') || norm.includes('aumentar texto') || norm.includes('letra grande')) {
    handlers.increaseFont();
    return { matched: true, feedback: 'Tamaño de texto aumentado' };
  }
  if (norm.includes('bajar texto') || norm.includes('disminuir texto') || norm.includes('letra pequena')) {
    handlers.decreaseFont();
    return { matched: true, feedback: 'Tamaño de texto reducido' };
  }

  // 4. Reading
  if (norm.includes('pausar') || norm.includes('detener') || norm.includes('silencio')) {
    handlers.stopReading();
    return { matched: true, feedback: 'Lectura detenida' };
  }
  if (norm.includes('escuchar') || norm.includes('leer noticia') || norm.includes('leer articulo')) {
    handlers.startReadingCurrent();
    return { matched: true, feedback: 'Leyendo noticia en voz alta' };
  }

  // 5. Sections
  for (const sec of SECTIONS) {
    const normSec = normalizeVoiceText(sec);
    if (norm.includes(normSec)) {
      handlers.navigateToSection(sec);
      return { matched: true, feedback: `Sección ${sec}` };
    }
  }

  // 6. Search
  if (norm.startsWith('buscar ')) {
    const query = rawTranscript.slice(7).trim();
    if (query) {
      handlers.navigateToSearch(query);
      return { matched: true, feedback: `Buscando "${query}"` };
    }
  }

  return {
    matched: false,
    feedback: `No reconocido: "${rawTranscript}". Prueba "Abrir Ica", "Activar contraste" o "Escuchar noticia".`,
  };
}
