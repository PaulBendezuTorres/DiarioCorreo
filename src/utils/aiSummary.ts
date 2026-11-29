import type { ArticleItem } from '../data/newsData';

export interface EasyReadSummary {
  bullets: string[];
  imageAlt: string;
  source: 'gemini' | 'cache' | 'local';
}

const CACHE_PREFIX = 'correo_ai_summary_v1_';

function buildLocalFallback(article: ArticleItem): EasyReadSummary {
  const b1 = article.summary;
  const b2 =
    article.body.sections[0]?.paragraphs[0]?.split('. ')[0] + '.' ||
    article.body.lead.split('. ')[0] + '.';
  const b3 = article.body.closing.split('. ')[0] + '.';

  const imageAlt =
    article.imageCaption ||
    `Fotografía periodística de ${article.category.toLowerCase()}: ${article.title}.`;

  return {
    bullets: [b1, b2, b3],
    imageAlt,
    source: 'local',
  };
}

export function hasCachedSummary(articleId: string): boolean {
  try {
    return Boolean(localStorage.getItem(`${CACHE_PREFIX}${articleId}`));
  } catch {
    return false;
  }
}

export async function getEasyReadSummary(article: ArticleItem): Promise<EasyReadSummary> {
  const cacheKey = `${CACHE_PREFIX}${article.id}`;
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached) as EasyReadSummary;
      return { ...parsed, source: 'cache' };
    }
  } catch {
    // ignore storage errors
  }

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
  if (apiKey && apiKey.trim()) {
    try {
      const prompt = `Eres Correo IA, un editor experto en accesibilidad cognitiva (Lectura Fácil) de Diario Correo.
Resume la siguiente noticia en exactamente 3 viñetas cortas con lenguaje simple y claro en español, y genera una descripción breve de la imagen para lectores de pantalla.
Devuelve SOLO JSON válido con esta estructura: {"bullets":["...","...","..."],"imageAlt":"..."}.

Titular: ${article.title}
Resumen: ${article.summary}
Contenido: ${article.body.lead} ${article.body.sections.map((s) => s.paragraphs.join(' ')).join(' ')}`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
          apiKey.trim()
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' },
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) {
          const parsed = JSON.parse(rawText);
          if (Array.isArray(parsed.bullets) && parsed.bullets.length > 0) {
            const result: EasyReadSummary = {
              bullets: parsed.bullets.slice(0, 3),
              imageAlt: parsed.imageAlt || article.title,
              source: 'gemini',
            };
            try {
              localStorage.setItem(cacheKey, JSON.stringify(result));
            } catch {
              // ignore
            }
            return result;
          }
        }
      }
    } catch {
      // fall through to local summary
    }
  }

  const fallback = buildLocalFallback(article);
  try {
    localStorage.setItem(cacheKey, JSON.stringify(fallback));
  } catch {
    // ignore
  }
  return fallback;
}

export async function askCorreoAI(article: ArticleItem, question: string): Promise<string> {
  const cleanQ = question.trim();
  if (!cleanQ) return 'Escribe una pregunta sobre esta noticia.';

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
  if (apiKey && apiKey.trim()) {
    try {
      const prompt = `Eres Correo IA, el asistente periodístico accesible de Diario Correo. Responde de forma clara, breve (máximo 3 oraciones) y en español basándote únicamente en la siguiente noticia.

Titular: ${article.title}
Resumen: ${article.summary}
Cuerpo: ${article.body.lead} ${article.body.sections.map((s) => `${s.heading}: ${s.paragraphs.join(' ')}`).join(' ')} ${article.body.closing}

Pregunta del lector: ${cleanQ}`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
          apiKey.trim()
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (answer) return answer.trim();
      }
    } catch {
      // fall through to local matching
    }
  }

  // Local context-based answer fallback
  const qNorm = cleanQ.toLowerCase();
  const allSentences = [
    article.summary,
    article.body.lead,
    ...article.body.sections.flatMap((s) => s.paragraphs),
    article.body.closing,
  ]
    .join(' ')
    .split(/(?<=[.!?])\s+/);

  const keywords = qNorm.split(/\s+/).filter((w) => w.length > 3);
  const best = allSentences.find((sent) =>
    keywords.some((kw) => sent.toLowerCase().includes(kw))
  );

  return (
    best ||
    `Según esta nota de ${article.category}: ${article.summary}`
  );
}
