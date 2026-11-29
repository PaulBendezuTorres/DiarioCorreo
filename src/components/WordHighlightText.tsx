import React from 'react';
import { useApp } from '../context/AppContext';

interface WordHighlightTextProps {
  text: string;
  targetId: string;
  wordOffset?: number;
  className?: string;
}

export const WordHighlightText: React.FC<WordHighlightTextProps> = ({
  text,
  targetId,
  wordOffset = 0,
  className = '',
}) => {
  const { isReading, readingTargetId, readingWordIndex, highContrast } = useApp();
  const isActive = isReading && readingTargetId === targetId;

  if (!isActive) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(' ');
  const localIdx = readingWordIndex - wordOffset;

  // Group words into sentence indices so only the active sentence & active word are highlighted
  let sentenceCounter = 0;
  const wordSentences = words.map((w) => {
    const current = sentenceCounter;
    if (/[.!?;:]$/.test(w)) {
      sentenceCounter += 1;
    }
    return current;
  });

  const activeSentence =
    localIdx >= 0 && localIdx < wordSentences.length ? wordSentences[localIdx] : -1;

  return (
    <span className={className}>
      {words.map((word, idx) => {
        const isCurrentWord = idx === localIdx;
        const isCurrentSentence = activeSentence !== -1 && wordSentences[idx] === activeSentence;

        let wordClass = '';
        if (isCurrentWord) {
          wordClass = highContrast
            ? 'bg-[#ffd700] text-[#000000] px-[4px] rounded-[3px] font-bold'
            : 'bg-[#d32f2f] text-white px-[4px] rounded-[3px]';
        } else if (isCurrentSentence) {
          wordClass = highContrast
            ? 'bg-[#ffd700]/20 text-white px-[2px] rounded-[2px] underline decoration-[#ffd700] underline-offset-4'
            : 'bg-[#d32f2f]/12 text-[#111827] px-[2px] rounded-[2px] underline decoration-[#d32f2f]/50 underline-offset-4';
        }

        return (
          <React.Fragment key={idx}>
            <span className={wordClass}>{word}</span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </span>
  );
};
