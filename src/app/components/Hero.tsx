'use client';

import Image from 'next/image';
import iitLogo from '../assets/iit.webp';
import { CourseType } from '../types';
import HeroLeadForm from './HeroLeadForm';
import { CardStarsBackground } from '@/components/ui/card-stars';
import { useCursorGlow } from '../hooks/useCursorGlow';
import {
  HeroRevealHeading,
  HeroRevealLine,
} from './HeroRevealText';

interface HeroProps {
  activeCourse: CourseType;
  setActiveCourse: (course: CourseType) => void;
  openModal: (course: CourseType, purpose?: 'syllabus' | 'consultation' | 'quick') => void;
  cdecBatch?: string;
  cdecSeats?: string;
  XDSAAIBatch?: string;
  XDSAAISeats?: string;
}

export default function Hero({
  activeCourse,
  openModal,
  cdecBatch,
  cdecSeats,
  XDSAAIBatch,
  XDSAAISeats
}: HeroProps) {
  const { containerRef: heroRef, glowRef, glowVariant } = useCursorGlow(activeCourse);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative isolate w-full overflow-hidden py-0 flex flex-col justify-center bg-transparent"
    >

      <div
        ref={glowRef}
        aria-hidden
        className={`cursor-glow hero-cursor-glow hero-cursor-glow--${glowVariant} cursor-glow--${glowVariant}`}
      />

      <div className="section-container z-[2] pt-2 sm:pt-3 lg:pt-4 pb-2 lg:pb-4">

        {/* Layout Grid: Left Content Card, Right Form Card */}
        <div className="hero-two-col grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-5">

          {/* LEFT COLUMN: Headings, trust bullets & premium CTAs wrapped in matching card */}
          <div className={`hero-two-col__card order-2 lg:order-1 min-w-0 w-full flex h-full flex-col rounded-3xl border bg-white p-4 sm:p-5 lg:p-5 shadow-2xl transition-all duration-500 overflow-hidden relative ${activeCourse === 'cdec' ? 'border-coral/20 shadow-glow-coral' : 'border-purple/20 shadow-glow-purple'
            }`}>
            {/* Decorative gradient top bar — matches card top radius */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1.5 rounded-t-3xl bg-gradient-brand" />

            {/* Content wrapper */}
            <div className="flex flex-1 flex-col gap-3 sm:gap-3.5 lg:gap-4 min-w-0 w-full">
              {/* Headings & description — left-to-right mask reveal */}
              <div className="hero-heading-wrap min-w-0">
                {activeCourse === 'cdec' ? (
                  <HeroRevealHeading
                    key="cdec"
                    revealKey="cdec-heading"
                    className="hero-heading-two-line font-semibold tracking-normal text-text-dark"
                  >
                    <HeroRevealLine key={`${activeCourse}-h1`} lineKey={`${activeCourse}-h1`} delay={0}>
                      <span className="inline-block whitespace-nowrap">
                        Become a{' '}
                        <span className="text-gradient font-semibold whitespace-nowrap">Production&#8209;Ready</span>
                      </span>
                    </HeroRevealLine>
                    <HeroRevealLine key={`${activeCourse}-h2`} lineKey={`${activeCourse}-h2`} delay={0.12}>
                      <span className="inline-block whitespace-nowrap">Cloud DevOps Engineer.</span>
                    </HeroRevealLine>
                  </HeroRevealHeading>
                ) : (
                  <HeroRevealHeading
                    key="xdsaai"
                    revealKey="xdsaai-heading"
                    className="hero-heading-two-line hero-heading-two-line--dsa font-semibold tracking-normal text-text-dark"
                  >
                    <HeroRevealLine key={`${activeCourse}-h1`} lineKey={`${activeCourse}-h1`} delay={0}>
                      <span className="inline-block whitespace-nowrap">
                        Become an{' '}
                        <span className="text-gradient font-semibold whitespace-nowrap">Industry&#8209;Ready</span>
                      </span>
                    </HeroRevealLine>
                    <HeroRevealLine key={`${activeCourse}-h2`} lineKey={`${activeCourse}-h2`} delay={0.12}>
                      <span className="inline-block whitespace-nowrap">Data Scientist &amp; AI Expert.</span>
                    </HeroRevealLine>
                  </HeroRevealHeading>
                )}
              </div>

              {/* Premium Academic Collaboration Badge */}
              <div className="flex flex-row items-center gap-4 sm:gap-5 bg-transparent w-full min-w-0 transition-all duration-300">
                <div className="relative h-[72px] w-[72px] sm:h-20 sm:w-20 flex items-center justify-center bg-white rounded-2xl border border-slate-100 shadow-sm shrink-0 p-1.5">
                  <Image
                    src={iitLogo}
                    alt="IIT (BHU) Varanasi"
                    className="max-h-full max-w-full object-contain"
                    priority
                  />
                </div>
                <div className="flex flex-col justify-center min-w-0">
                  <span className={`text-[9px] sm:text-[10px] font-black uppercase tracking-normal leading-none mb-1.5 ${activeCourse === 'cdec' ? 'text-coral font-bold' : 'text-purple font-bold'
                    }`}>
                    Academic Partnership
                  </span>
                  <span className="text-sm sm:text-base lg:text-[17px] tracking-normal leading-snug">
                    In Collaboration with <span className={activeCourse === 'cdec' ? 'text-gradient-coral font-black' : 'text-gradient-purple font-black'}>IIT (BHU) Varanasi</span>
                  </span>
                </div>
              </div>

              {/* Trust and Key Value Bullets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 py-2.5 sm:py-3 border-t border-b border-slate-200/60">
                <div className="flex items-center gap-2.5">
                  <div className="h-6 w-6 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-text-dark">Live Interactive Mentorship</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="h-6 w-6 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-text-dark">20+ Production Capstone Projects</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="h-6 w-6 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-text-dark">Assured Placement Support</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="h-6 w-6 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-text-dark">Global Professional Certification</span>
                </div>
              </div>

              {/* Dynamic Next Batch Starting Date & Time Card */}
              <div className={`w-full min-w-0 rounded-2xl border bg-gradient-to-r p-3 sm:p-3.5 flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4 relative overflow-hidden group shadow-sm transition-all duration-300 ${activeCourse === 'cdec'
                ? 'border-coral/15 from-coral/5 to-pink-500/5'
                : 'border-purple/15 from-purple/5 to-indigo-500/5'
                }`}>
                {/* Pulsing decoration glow */}
                <div className={`absolute top-0 right-0 h-24 w-24 rounded-full blur-xl pointer-events-none ${activeCourse === 'cdec' ? 'bg-coral/5' : 'bg-purple/5'
                  }`} />

                <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 border shadow-sm ${activeCourse === 'cdec'
                  ? 'bg-coral/10 text-coral border-coral/15'
                  : 'bg-purple/10 text-purple border-purple/15'
                  }`}>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <span className={`block text-[9px] font-bold uppercase tracking-normal leading-none mb-1 ${activeCourse === 'cdec' ? 'text-coral' : 'text-purple'
                    }`}>
                    Live Interactive Cohort Schedule
                  </span>
                  <span className="block text-xs sm:text-sm font-extrabold text-text-dark tracking-normal leading-tight">
                    Next Batch Starts: <span className={activeCourse === 'cdec' ? 'text-gradient-coral font-bold' : 'text-gradient-purple font-bold'}>
                      {activeCourse === 'cdec' ? (cdecBatch || 'May 25, 2026') : (XDSAAIBatch || 'May 26, 2026')}
                    </span>
                  </span>
                </div>

                {/* Scarcity / Seats Remaining indicator */}
                <div className="flex w-full sm:w-auto flex-col items-start sm:items-end text-left sm:text-right justify-center gap-0.5 sm:pl-4 shrink-0 sm:border-l border-slate-200/80 pt-2 sm:pt-0 border-t sm:border-t-0">
                  <span className="text-[9px] font-extrabold uppercase text-text-muted tracking-normal leading-none">Seats Left</span>
                  <span className={`text-sm font-bold animate-pulse ${activeCourse === 'cdec' ? 'text-coral' : 'text-purple'
                    }`}>
                    {activeCourse === 'cdec' ? (cdecSeats || '04 / 20') : (XDSAAISeats || '06 / 20')}
                  </span>
                </div>
              </div>

              {/* High-Converting CTA Widget */}
              <div className="w-full flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <button
                  onClick={() => openModal(activeCourse, 'consultation')}
                  className={`flex-1 flex items-center justify-center gap-2 rounded-2xl bg-gradient-brand text-white font-bold text-xs sm:text-[13px] px-4 py-3 sm:py-3.5 shadow-lg transition-all cursor-pointer pointer-fine:hover:scale-[1.02] active:scale-[0.98] touch-manipulation ${activeCourse === 'cdec' ? 'shadow-coral/25 shadow-glow-coral' : 'shadow-purple/25 shadow-glow-purple'
                    }`}
                >
                  <svg className="h-4.5 w-4.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <span className="truncate">Get Free Career Consultation</span>
                  <svg className="h-4 w-4 shrink-0 hidden sm:block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                <button
                  onClick={() => openModal(activeCourse, 'syllabus')}
                  className="flex-1 flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 pointer-fine:hover:border-slate-800 bg-white pointer-fine:hover:bg-slate-50 text-text-dark font-semibold text-xs sm:text-[13px] px-4 py-3 sm:py-3.5 transition-all cursor-pointer active:scale-95 shadow-sm touch-manipulation"
                >
                  <svg className="h-4 w-4 text-text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span>Download Curriculum</span>
                </button>
              </div>
            </div>

            {/* Admissions Status and Fast Response Trust */}
            <div className="mt-auto flex items-center gap-2 text-[10px] font-extrabold text-text-muted border-t border-slate-100 pt-2.5 shrink-0">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
              <span>Admissions for <strong>May cohorts</strong> close this week. Callbacks in under 30 minutes during working hours.</span>
            </div>
          </div>

          {/* RIGHT CARD: Interactive Lead Form */}
          <div className="hero-two-col__card order-1 lg:order-2 min-w-0 w-full flex h-full flex-col items-stretch">
            <HeroLeadForm key={activeCourse} activeCourse={activeCourse} />
          </div>

        </div>

        {/* Dynamic Trust Stats Dashboard Grid */}
        <div className="mt-8 sm:mt-10 mb-2 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">

          {/* Card 1 */}
          <CardStarsBackground glowColor="coral">
            <div className="flex items-center gap-3.5 mb-3">
              <div className="h-10 w-10 rounded-2xl bg-coral/15 text-coral border border-coral/30 flex items-center justify-center shrink-0">
                <svg className="h-5.5 w-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">25 LPA</h3>
            </div>
            <span className="block text-xs font-bold text-slate-300 uppercase tracking-normal">Highest Placement Package</span>
            <span className="block text-[10.5px] text-slate-400/90 mt-1">Direct corporate references & interviews</span>
          </CardStarsBackground>

          {/* Card 2 */}
          <CardStarsBackground glowColor="purple">
            <div className="flex items-center gap-3.5 mb-3">
              <div className="h-10 w-10 rounded-2xl bg-purple/15 text-purple border border-purple/30 flex items-center justify-center shrink-0">
                <svg className="h-5.5 w-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">400+</h3>
            </div>
            <span className="block text-xs font-bold text-slate-300 uppercase tracking-normal">Hiring Partner Companies</span>
            <span className="block text-[10.5px] text-slate-400/90 mt-1">Exclusive technical placement pool</span>
          </CardStarsBackground>

          {/* Card 3 */}
          <CardStarsBackground glowColor="emerald">
            <div className="flex items-center gap-3.5 mb-3">
              <div className="h-10 w-10 rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
                <svg className="h-5.5 w-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">20+</h3>
            </div>
            <span className="block text-xs font-bold text-slate-300 uppercase tracking-normal">Capstone Architecture Labs</span>
            <span className="block text-[10.5px] text-slate-400/90 mt-1">Build live corporate portfolio sites</span>
          </CardStarsBackground>

          {/* Card 4 */}
          <CardStarsBackground glowColor="blue">
            <div className="flex items-center gap-3.5 mb-3">
              <div className="h-10 w-10 rounded-2xl bg-blue-500/15 text-blue-400 border border-blue-500/30 flex items-center justify-center shrink-0">
                <svg className="h-5.5 w-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">1:1</h3>
            </div>
            <span className="block text-xs font-bold text-slate-300 uppercase tracking-normal">Expert Mentorship & Mock Grids</span>
            <span className="block text-[10.5px] text-slate-400/90 mt-1">Clear technical barriers in real-time</span>
          </CardStarsBackground>

        </div>

      </div>

    </section>
  );
}
