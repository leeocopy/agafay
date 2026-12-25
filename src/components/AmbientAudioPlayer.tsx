'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { VolumeX } from 'lucide-react';

const TARGET_VOLUME = 0.32;

const AUDIO_LABELS: Record<'fr' | 'en' | 'es' | 'de' | 'it', { on: string; off: string }> = {
  fr: { on: 'Couper la musique', off: 'Activer la musique' },
  en: { on: 'Mute music', off: 'Enable music' },
  es: { on: 'Silenciar música', off: 'Activar música' },
  de: { on: 'Musik stummschalten', off: 'Musik aktivieren' },
  it: { on: 'Disattiva musica', off: 'Attiva musica' },
};

export default function AmbientAudioPlayer() {
  const pathname = usePathname() || '/';
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);

  const isHiddenRoute = pathname.startsWith('/admin') || pathname.startsWith('/suivi');

  useEffect(() => {
    setMounted(true);
  }, []);

  // Only plays when the user explicitly clicks the music toggle button (no autoplay on unrelated clicks/menus)
  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    audio.volume = TARGET_VOLUME;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  };

  if (!mounted || isHiddenRoute) return null;

  const lang = pathname.startsWith('/en')
    ? 'en'
    : pathname.startsWith('/es')
      ? 'es'
      : pathname.startsWith('/de')
        ? 'de'
        : pathname.startsWith('/it')
          ? 'it'
          : 'fr';
  const labels = AUDIO_LABELS[lang];
  const ariaLabel = isPlaying ? labels.on : labels.off;

  return (
    <>
      <audio
        ref={audioRef}
        src="/assets/audio/agafay-music.mp3"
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
          background: rgba(247, 244, 238, 0.9);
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
        aria-label={ariaLabel}
        title={ariaLabel}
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
