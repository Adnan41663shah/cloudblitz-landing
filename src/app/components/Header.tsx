'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useCursorGlow } from '../hooks/useCursorGlow';
import { CourseType, ModalPurpose } from '../types';
import logoImg from '../assets/logo.webp';

interface HeaderProps {
  activeCourse: CourseType;
  openModal: (course: CourseType, purpose?: ModalPurpose) => void;
  promoText?: string;
}

export default function Header({
  activeCourse,
  openModal,
  promoText,
}: HeaderProps) {
  const { containerRef: headerGlowRef, glowRef, glowVariant } = useCursorGlow(activeCourse);

  const [promoDismissed, setPromoDismissed] = useState(false);
  const promoVisible = !promoDismissed;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {promoVisible && (
        <div className="w-full bg-gradient-to-r from-coral via-purple to-indigo-900 text-white py-1.5 sm:py-2 px-3 sm:px-4 pr-10 sm:pr-12 flex flex-col sm:flex-row items-center justify-between text-[11px] sm:text-xs font-semibold gap-2.5 sm:gap-3 relative shadow-inner overflow-hidden">
          <div className="absolute inset-0 bg-white/5 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.15)_50%,transparent_75%)] bg-[length:250px_250px] animate-shimmer pointer-events-none" />

          <div className="flex flex-nowrap items-center justify-center sm:justify-start gap-1.5 min-w-0 relative z-10 text-center sm:text-left w-full sm:w-auto">
            <div className="flex items-center gap-1 justify-center sm:justify-start min-w-0 shrink">
              <span className="flex h-1.5 w-1.5 rounded-full bg-yellow-400 animate-ping shrink-0" />
              <span className="tracking-tighter min-[370px]:tracking-tight font-extrabold text-[9px] min-[360px]:text-[9.5px] min-[380px]:text-[10px] sm:text-xs truncate">
                {promoText || '✨ May Special: Get 27% OFF + Free 1-on-1 Mock Interviews!'}
              </span>
            </div>
            <button
              onClick={() => openModal(activeCourse, 'offer')}
              className="bg-yellow-400 pointer-fine:hover:bg-yellow-300 text-slate-900 px-1.5 py-0.5 min-[370px]:px-2.5 min-[370px]:py-0.5 sm:px-3 sm:py-1 text-[8px] min-[360px]:text-[8.5px] min-[380px]:text-[9px] sm:text-[10px] font-black uppercase rounded shadow-md transition-all duration-200 active:scale-95 whitespace-nowrap pointer-fine:hover:shadow-yellow-400/25 cursor-pointer shrink-0 touch-manipulation"
            >
              Avail Offer
            </button>
          </div>

          <div className="flex items-center justify-center gap-3 sm:gap-4 relative z-10 w-full sm:w-auto">
            <div className="flex items-center gap-1 text-[10px] sm:text-[11px] font-bold bg-white/10 px-2 py-0.5 sm:py-1 rounded-lg border border-white/5">
              <span className="text-yellow-400 text-xs">★</span>
              <span>4.9/5 Trust Rating</span>
            </div>
          </div>

          <button
            onClick={() => setPromoDismissed(true)}
            className="absolute top-1/2 -translate-y-1/2 right-2.5 sm:right-4 text-white/60 hover:text-white transition-colors duration-200 p-1 rounded-md hover:bg-white/10 z-20"
            aria-label="Dismiss banner"
          >
            <svg className="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      <div
        className={`w-full z-50 transition-all duration-300 sticky top-0 pt-2 bg-transparent ${scrolled ? 'py-2.5' : 'py-0'}`}
      >
        <div className="section-container relative">
          <nav
            ref={headerGlowRef}
            className={`glass-nav glass-nav--glow relative isolate overflow-hidden rounded-3xl flex items-center justify-between px-4 sm:px-6 transition-all duration-300 h-11 sm:h-12 lg:h-[50px] shadow-md`}
          >
            <div
              ref={glowRef}
              aria-hidden
              className={`cursor-glow cursor-glow--compact cursor-glow--${glowVariant}`}
            />

            <div className="relative z-[2] flex w-full items-center justify-between">
              <a
                href="https://cloudblitz.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="relative group flex items-center cursor-pointer transition-all duration-300 hover:scale-[1.02] shrink-0"
              >
                <div className="absolute -inset-2 bg-gradient-to-r from-coral/10 to-purple/10 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-all duration-500" />
                <Image
                  src={logoImg}
                  alt="CLOUDBLITZ"
                  className="h-5.5 sm:h-6 lg:h-[26px] w-auto object-contain relative z-10"
                  priority
                />
              </a>

              <div className="hidden lg:flex items-center">
                <button
                  onClick={() => openModal(activeCourse, 'consultation')}
                  className="flex items-center justify-center rounded-full bg-gradient-brand text-white text-[11px] font-extrabold px-4.5 h-[32px] transition-all pointer-fine:hover:scale-105 active:scale-95 shadow-md shadow-coral/10 pointer-fine:hover:shadow-coral/20 cursor-pointer touch-manipulation"
                >
                  Get Free Call
                </button>
              </div>

              <div className="flex lg:hidden items-center">
                <button
                  onClick={() => openModal(activeCourse, 'consultation')}
                  className="flex items-center justify-center rounded-full bg-gradient-brand text-white text-[10px] font-extrabold px-3.5 h-[28px] transition-all active:scale-95 cursor-pointer touch-manipulation"
                >
                  Book Call
                </button>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
