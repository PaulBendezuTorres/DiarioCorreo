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

  return (
    <span className={className}>
      {words.map((word, idx) => {
        const globalIdx = wordOffset + idx;
        const isHighlighted = globalIdx <= readingWordIndex;
        return (
          <React.Fragment key={idx}>
            <span
              className={
                isHighlighted
                  ? highContrast
                    ? 'bg-[#ffd700] text-[#000000] px-[4px] rounded-[3px] transition-colors'
                    : 'bg-[#d32f2f] text-white px-[4px] rounded-[3px] transition-colors'
                  : ''
              }
            >
              {word}
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </span>
  );
};
