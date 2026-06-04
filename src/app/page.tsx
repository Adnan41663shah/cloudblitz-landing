"use client"
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { CourseType, ModalPurpose } from './types';
import Header from './components/Header';
import whatsappIcon from './assets/whatsapp-color-svgrepo-com.svg';
import Hero from './components/Hero';
import PlacementMarquee from './components/PlacementMarquee';
import Highlights from './components/Highlights';
import IITAdvantages from './components/IITAdvantages';
import ExpertSessions from './components/ExpertSessions';
import Syllabus from './components/Syllabus';
import TechShowcase from './components/TechShowcase';
import FAQ from './components/FAQ';
import PlacementsAndReviews from './components/PlacementsAndReviews';
import Footer from './components/Footer';
import SocialProof from './components/SocialProof';
import LeadFormModal from './components/LeadFormModal';
import { SyllabusDownloadProvider } from './components/SyllabusDownloadToast';
import { DEFAULT_SITE_CONTENT } from './data/site-content';

function getCourseFromUrlParams(fallback: CourseType): CourseType {
  if (typeof window === 'undefined') return fallback;

  const params = new URLSearchParams(window.location.search);
  const courseParam = params.get('course') || params.get('ad') || params.get('utm_campaign');
  if (!courseParam) return fallback;

  const val = courseParam.toLowerCase();
  if (['devops', 'cdec', 'cloud', 'aws'].some((term) => val.includes(term))) {
    return 'cdec';
  }
  if (['datascience', 'X-DSAAI', 'data', 'ai', 'analytics'].some((term) => val.includes(term))) {
    return 'X-DSAAI';
  }
  return fallback;
}

export default function Home({ initialCourse = 'cdec' }: { initialCourse?: CourseType }) {
  // Client-side SEO redirection from root `/` to specific canonical paths
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.pathname === '/') {
      const params = new URLSearchParams(window.location.search);
      const courseParam = params.get('course') || params.get('ad') || params.get('utm_campaign');
      let targetPath = '/cloud-devops';

      if (courseParam) {
        const val = courseParam.toLowerCase();
        if (['datascience', 'x-dsaai', 'data', 'ai', 'analytics'].some((term) => val.includes(term))) {
          targetPath = '/data-science';
        }
      }

      window.location.replace(`${targetPath}${window.location.search}`);
    }
  }, []);

  const [activeCourse, setActiveCourse] = useState<CourseType>(() =>
    getCourseFromUrlParams(initialCourse),
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalPreselectedCourse, setModalPreselectedCourse] = useState<CourseType>('cdec');
  const [modalPurpose, setModalPurpose] = useState<ModalPurpose>('consultation');
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);

  const content = DEFAULT_SITE_CONTENT;

  const openModalWithCourse = (course: CourseType, purpose: ModalPurpose = 'consultation') => {
    setModalPreselectedCourse(course);
    setModalPurpose(purpose);
    setHasOpenedOnce(true);
    setIsModalOpen(true);
  };

  // Initial 3-second auto-open timer upon arrival
  useEffect(() => {
    if (hasOpenedOnce) return;

    const mountTimer = setTimeout(() => {
      // Default auto-open uses consultation purpose
      openModalWithCourse(activeCourse, 'consultation');
    }, 3000);

    return () => clearTimeout(mountTimer);
  }, [hasOpenedOnce, activeCourse]);

  // 30-second recurring auto-open loop when modal is closed
  useEffect(() => {
    if (isModalOpen) return;

    const loopTimer = setTimeout(() => {
      openModalWithCourse(activeCourse, 'consultation');
    }, 60000);

    return () => clearTimeout(loopTimer);
  }, [isModalOpen, activeCourse]);

  return (
    <SyllabusDownloadProvider>
      <div className="flex min-h-screen flex-col w-full bg-bg-main text-text-medium transition-colors duration-300 font-sans antialiased">

        {/* 1. Header with promo banner & navigation links (direct child of page body for site-wide stickiness) */}
        <Header
          activeCourse={activeCourse}
          openModal={openModalWithCourse}
          promoText={content.promoText}
        />

        {/* Hero Background Wrapper with negative margin to slide behind the floating transparent header */}
        <div className="relative w-full border-b border-slate-100 bg-bg-main -mt-[52px] sm:-mt-[56px] lg:-mt-[58px] pt-[52px] sm:pt-[56px] lg:pt-[58px]">
          {/* Dynamic linear brand gradient, spanning across header and hero */}
          <div
            className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-coral/10 via-transparent to-purple/10"
            aria-hidden
          />
          {/* Ambient dot pattern overlay spanning header and hero */}
          <div
            className="pointer-events-none absolute inset-0 z-0 bg-dot-pattern opacity-70"
            aria-hidden
          />

          {/* 2. Interactive Hero Section */}
          <Hero
            activeCourse={activeCourse}
            setActiveCourse={setActiveCourse}
            openModal={openModalWithCourse}
            cdecBatch={content.heroCDECBatchDate}
            cdecSeats={content.heroCDECSeats}
            XDSAAIBatch={content.heroXDSAAIBatchDate}
            XDSAAISeats={content.heroXDSAAISeats}
          />
        </div>

        {/* Main page container */}
        <main className="flex-1 w-full relative z-10 flex flex-col items-center px-2 sm:px-0">

          {/* 4. Syllabus Expandable Accordions */}
          <Syllabus
            key={activeCourse}
            activeCourse={activeCourse}
            openModal={openModalWithCourse}
          />


          {/* Global value highlights with background banner */}
          <Highlights />

          {/* IIT academic partnership advantages */}
          <IITAdvantages />

          {/* 5. Interactive Technologies & Tools Showcase */}
          <TechShowcase
            activeCourse={activeCourse}
            openModal={openModalWithCourse}
          />

          {/* 3. Corporate trust / placement partner marquee */}
          <PlacementMarquee />


          {/* Alumni testimonials & video stories */}
          <PlacementsAndReviews />



          {/* Weekly expert sessions with industry leaders */}
          <ExpertSessions />

          {/* 6. Categorized FAQs */}
          <FAQ />


        </main>

        {/* 7. Compliant corporate Footer */}
        <Footer
          setActiveCourse={setActiveCourse}
          openModal={openModalWithCourse}
        />

        {/* 8. Floating Social Proof looping alert */}
        <SocialProof />

        {/* 9. Glassmorphic lead capture modal */}
        <LeadFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          preselectedCourse={modalPreselectedCourse}
          purpose={modalPurpose}
          promoText={content.promoText}
        />

        {/* Premium Floating Side Panel (Middle-Right) */}
        <div className="fixed right-3 md:right-5 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center">
          <div className="bg-white/80 backdrop-blur-xl border border-slate-200/50 p-1.5 md:p-2 rounded-full shadow-2xl flex flex-col gap-2.5 md:gap-3 py-3.5 md:py-4 transition-all duration-300 pointer-fine:hover:shadow-slate-400/15 hover-pause-group">

            {/* 1. WhatsApp Action */}
            <div className="animate-wave-1">
              <a
                href="https://wa.me/919834887259?text=Hi!%20I'm%20interested%20in%20learning%20more%20about%20CloudBlitz%20courses.%20Can%20you%20help%20me?"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-white pointer-fine:hover:bg-emerald-50/20 border border-emerald-500/20 shadow-md shadow-slate-200/50 pointer-fine:hover:scale-105 active:scale-95 transition-all cursor-pointer touch-manipulation"
                aria-label="Chat on WhatsApp"
              >
                <span className="absolute top-[-1px] right-[-1px] flex h-3 w-3 items-center justify-center z-10">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500" />
                </span>
                <Image
                  src={whatsappIcon}
                  alt="WhatsApp"
                  width={24}
                  height={24}
                  className="w-5 h-5 md:w-6 md:h-6 object-contain"
                />

                {/* Elegant Tooltip */}
                <span className="group-hover:opacity-100 group-hover:-translate-x-2 opacity-0 pointer-events-none absolute right-full mr-3.5 top-1/2 -translate-y-1/2 px-2.5 py-1 text-[11px] font-bold text-white bg-slate-900/90 backdrop-blur-md rounded-lg shadow-lg whitespace-nowrap transition-all duration-300 transform scale-95 origin-right group-hover:scale-100 z-50">
                  Chat on WhatsApp
                </span>
              </a>
            </div>

            {/* 2. Free Consultation Action */}
            <div className="animate-wave-2">
              <button
                onClick={() => openModalWithCourse(activeCourse, 'consultation')}
                className="group relative flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-gradient-to-br from-coral to-purple text-white shadow-md shadow-coral/15 pointer-fine:hover:scale-105 active:scale-95 transition-all cursor-pointer touch-manipulation"
                aria-label="Book Free Consultation"
              >
                <svg className="h-5 w-5 md:h-5.5 md:w-5.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>

                {/* Elegant Tooltip */}
                <span className="group-hover:opacity-100 group-hover:-translate-x-2 opacity-0 pointer-events-none absolute right-full mr-3.5 top-1/2 -translate-y-1/2 px-2.5 py-1 text-[11px] font-bold text-white bg-slate-900/90 backdrop-blur-md rounded-lg shadow-lg whitespace-nowrap transition-all duration-300 transform scale-95 origin-right group-hover:scale-100 z-50">
                  Book Free Consultation
                </span>
              </button>
            </div>

            {/* 3. Fast Stream Switcher Dashboard grid button */}
            <div className="animate-wave-3">
              <button
                onClick={() => {
                  const nextPath = activeCourse === 'cdec' ? '/data-science' : '/cloud-devops';
                  window.location.href = nextPath;
                }}
                className="group relative flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-white pointer-fine:hover:bg-slate-50 border border-slate-200/80 text-slate-700 pointer-fine:hover:text-slate-900 shadow-md shadow-slate-100 pointer-fine:hover:shadow-slate-200/40 pointer-fine:hover:scale-105 active:scale-95 transition-all cursor-pointer touch-manipulation"
                aria-label="Switch Curriculum Track"
              >
                <svg className="h-5 w-5 md:h-5.5 md:w-5.5 text-slate-600 group-hover:text-slate-800" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="4" height="4" rx="1" />
                  <rect x="10" y="3" width="4" height="4" rx="1" />
                  <rect x="17" y="3" width="4" height="4" rx="1" />
                  <rect x="3" y="10" width="4" height="4" rx="1" />
                  <rect x="10" y="10" width="4" height="4" rx="1" />
                  <rect x="17" y="10" width="4" height="4" rx="1" />
                  <rect x="3" y="17" width="4" height="4" rx="1" />
                  <rect x="10" y="17" width="4" height="4" rx="1" />
                  <rect x="17" y="17" width="4" height="4" rx="1" />
                </svg>

                {/* Elegant Tooltip */}
                <span className="group-hover:opacity-100 group-hover:-translate-x-2 opacity-0 pointer-events-none absolute right-full mr-3.5 top-1/2 -translate-y-1/2 px-2.5 py-1 text-[11px] font-bold text-white bg-slate-900/90 backdrop-blur-md rounded-lg shadow-lg whitespace-nowrap transition-all duration-300 transform scale-95 origin-right group-hover:scale-100 z-50">
                  Switch to {activeCourse === 'cdec' ? 'Data Science' : 'Cloud DevOps'}
                </span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </SyllabusDownloadProvider>
  );
}
