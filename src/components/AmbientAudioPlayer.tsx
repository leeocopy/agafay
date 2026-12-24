'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { VolumeX } from 'lucide-react';

const STORAGE_KEY = 'agafay_music_pref'; // 'on' | 'off'
const TARGET_VOLUME = 0.32;

export default function AmbientAudioPlayer() {
  const pathname = usePathname() || '/';
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);

  const isHiddenRoute = pathname.startsWith('/admin') || pathname.startsWith('/suivi');

  useEffect(() => {
    setMounted(true);
  }, []);

  // Try immediate autoplay on page open, and fall back to the very first user gesture if browser blocks it
  useEffect(() => {
    if (!mounted || isHiddenRoute) return;
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY) : null;
    if (saved === 'off') return;

    let cancelled = false;
    const gestureEvents: Array<keyof WindowEventMap> = [
      'pointerdown',
      'touchstart',
      'click',
      'keydown',
      'scroll',
    ];

    const cleanupListeners = () => {
      gestureEvents.forEach((ev) => window.removeEventListener(ev, onGesture));
    };

    const attemptPlay = () => {
      const audio = audioRef.current;
      if (!audio || cancelled) return;
      if (!audio.paused) {
        setIsPlaying(true);
        cleanupListeners();
        return;
      }
      audio.volume = TARGET_VOLUME;
      audio
        .play()
        .then(() => {
          if (cancelled) return;
          setIsPlaying(true);
          cleanupListeners();
        })
        .catch(() => {
          // Browser blocked autoplay; keep listeners active for the first gesture
        });
    };

    const onGesture = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('[data-agafay-audio-btn]')) return;
      if (window.localStorage.getItem(STORAGE_KEY) === 'off') {
        cleanupListeners();
        return;
      }
      attemptPlay();
    };

    // 1. Try immediately on open
    attemptPlay();

    // 2. Retry on first scroll/tap/click/key if browser blocked immediate autoplay
    gestureEvents.forEach((ev) => window.addEventListener(ev, onGesture, { passive: true }));

    return () => {
      cancelled = true;
      cleanupListeners();
    };
  }, [mounted, isHiddenRoute]);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      window.localStorage.setItem(STORAGE_KEY, 'off');
      return;
    }

    audio.volume = TARGET_VOLUME;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        window.localStorage.setItem(STORAGE_KEY, 'on');
      })
      .catch(() => {
        setIsPlaying(false);
      });
  };

  if (!mounted || isHiddenRoute) return null;

  return (
    <>
      <audio
        ref={audioRef}
        src="/assets/audio/agafay-music.mp3"
        autoPlay
        loop
        preload="none"
        aria-hidden="true"
      />
      <style>{`
        .agf-audio-toggle {
          position: fixed;
          left: 20px;
          bottom: 20px;
          z-index: 950;
          width: 44px;
          height: 44px;
          border-radius: 9999px;
          border: 1px solid rgba(30, 27, 24, 0.22);
          background: rgba(247, 244, 238, 0.88);
          color: #1e1b18;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.14);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
          transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;
        }
        .agf-audio-toggle:hover {
          transform: translateY(-2px);
          background: #f7f4ee;
          border-color: rgba(30, 27, 24, 0.45);
        }
        .agf-audio-toggle.is-playing {
          background: rgba(92, 99, 80, 0.92);
          border-color: rgba(92, 99, 80, 1);
          color: #f7f4ee;
        }
        .agf-audio-bars {
          display: inline-flex;
          align-items: flex-end;
          gap: 2.5px;
          height: 14px;
        }
        .agf-audio-bars span {
          display: block;
          width: 2px;
          background: currentColor;
          border-radius: 2px;
          animation: agf-bar-bounce 1.05s ease-in-out infinite;
        }
        .agf-audio-bars span:nth-child(1) { height: 7px; animation-delay: 0s; }
        .agf-audio-bars span:nth-child(2) { height: 14px; animation-delay: 0.2s; }
        .agf-audio-bars span:nth-child(3) { height: 9px; animation-delay: 0.4s; }
        @keyframes agf-bar-bounce {
          0%, 100% { transform: scaleY(0.45); }
          50% { transform: scaleY(1); }
        }
        @media (max-width: 767px) {
          .agf-audio-toggle {
            left: 14px;
            bottom: 70px;
            width: 40px;
            height: 40px;
          }
        }
      `}</style>
      <button
        type="button"
        data-agafay-audio-btn="true"
        onClick={toggleAudio}
        aria-label={isPlaying ? 'Couper la musique' : 'Activer la musique'}
        title={isPlaying ? 'Couper la musique' : 'Activer la musique'}
        aria-pressed={isPlaying}
        className={`agf-audio-toggle${isPlaying ? ' is-playing' : ''}`}
      >
        {isPlaying ? (
          <span className="agf-audio-bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        ) : (
          <VolumeX size={17} strokeWidth={1.8} aria-hidden="true" />
        )}
      </button>
    </>
  );
}

