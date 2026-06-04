'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { isYouTubeShortsUrl, toYouTubeEmbedUrl } from '@/lib/youtube';

type YouTubeVideoModalProps = {
  isOpen: boolean;
  onClose: () => void;
  youtubeUrl: string | null;
  title: string;
  subtitle?: string;
};

export default function YouTubeVideoModal({
  isOpen,
  onClose,
  youtubeUrl,
  title,
  subtitle,
}: YouTubeVideoModalProps) {
  const [mounted, setMounted] = useState(false);
  const embedUrl = youtubeUrl ? toYouTubeEmbedUrl(youtubeUrl, true) : null;
  const isShorts = youtubeUrl ? isYouTubeShortsUrl(youtubeUrl) : false;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!mounted || !isOpen || !embedUrl) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 pt-[max(1rem,env(safe-area-inset-top))] sm:p-6 sm:pt-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="youtube-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close video"
      />

      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition-transform active:scale-95 sm:right-5 sm:top-5 sm:h-11 sm:w-11"
        aria-label="Close video player"
      >
        <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div
        className={`relative z-10 flex w-full flex-col items-center animate-scale-up ${
          isShorts ? 'max-w-[min(100%,360px)]' : 'max-w-4xl'
        }`}
      >
        <div
          className={`relative w-full overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl sm:rounded-3xl ${
            isShorts
              ? 'aspect-[9/16] max-h-[min(calc(100vh-11rem),640px)]'
              : 'aspect-video'
          }`}
        >
          <iframe
            key={embedUrl}
            src={embedUrl}
            title={title}
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>

        <div className="mt-3 w-full max-w-lg text-center sm:mt-4">
          <p id="youtube-modal-title" className="text-sm font-bold text-white sm:text-base">
            {title}
          </p>
          {subtitle ? (
            <p className="mt-0.5 text-xs font-medium text-white/75 sm:text-sm">{subtitle}</p>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            className="mt-3 inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-normal text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:text-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
