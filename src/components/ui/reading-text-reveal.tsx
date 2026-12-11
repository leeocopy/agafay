'use client';

import React, { useRef, useEffect, useState } from 'react';

export interface ReadingTextRevealProps {
  segments: string[];
  className?: string;
}

export const ReadingTextReveal = ({ segments, className = '' }: ReadingTextRevealProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [revealedWordCount, setRevealedWordCount] = useState(0);

  const allWords = segments.flatMap((segment) => segment.split(/\s+/).filter(Boolean));
  const totalWords = allWords.length;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealedWordCount(totalWords);
      return;
    }

    let rafId: number | null = null;
    let targetProgress = 0;
    let currentProgress = 0;

    const smoothScroll = () => {
      const difference = targetProgress - currentProgress;
      currentProgress += difference * 0.12;

      if (Math.abs(targetProgress - currentProgress) > 0.001) {
        setRevealedWordCount(Math.round(currentProgress * totalWords));
        rafId = requestAnimationFrame(smoothScroll);
      } else {
        currentProgress = targetProgress;
        setRevealedWordCount(Math.round(targetProgress * totalWords));
        rafId = null;
      }
    };

    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const startY = windowHeight * 0.85;
      const endY = windowHeight * 0.35;
      const span = Math.max(1, startY - endY + rect.height);
      const progress = (startY - rect.top) / span;
      targetProgress = Math.max(0, Math.min(1, progress));

      if (!rafId) {
        rafId = requestAnimationFrame(smoothScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [totalWords]);

  let wordIndex = 0;

  return (
    <div ref={containerRef} className={className}>
      {segments.map((segment, segmentIndex) => {
        const segmentWords = segment.split(/\s+/).filter(Boolean);
        const segmentStartIndex = wordIndex;
        wordIndex += segmentWords.length;

        return (
          <p key={segmentIndex}>
            {segmentWords.map((word, i) => {
              const isRevealed = segmentStartIndex + i < revealedWordCount;
              return (
                <span
                  key={i}
                  style={{
                    transition: 'opacity 0.3s ease-out, color 0.3s ease-out',
                    opacity: isRevealed ? 1 : 0.28,
                    color: isRevealed ? 'inherit' : '#8b8f94',
                  }}
                >
                  {word}{' '}
                </span>
              );
            })}
          </p>
        );
      })}
    </div>
  );
};

export default ReadingTextReveal;
