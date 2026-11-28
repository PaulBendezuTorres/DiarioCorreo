import React from 'react';
import { useApp } from '../context/AppContext';

interface WordHighlightTextProps {
  text: string;
  targetId: string;
  className?: string;
}

export const WordHighlightText: React.FC<WordHighlightTextProps> = ({
  text,
  targetId,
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
        const isHighlighted = idx <= readingWordIndex;
        return (
          <React.Fragment key={idx}>
            <span
              className={
                isHighlighted
                  ? highContrast
                    ? 'bg-[#ffd700] text-[#1e1e1e] px-[4px] rounded-[3px]'
                    : 'bg-[#d32f2f] text-white px-[4px] rounded-[3px]'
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
