'use client';

import { useId } from 'react';
import Image from 'next/image';
import iitLogo from '../assets/iit.webp';
import certificateImage from '../assets/certificate.png';

const VERIFIED_RING_TEXT = 'VERIFIED • VERIFIED • VERIFIED • VERIFIED';
const CERTIFIED_RING_TEXT = 'CERTIFIED • CERTIFIED • CERTIFIED • CERTIFIED';

const CERTIFICATE_HIGHLIGHTS = [
  'Official IIT (BHU) Varanasi partnership credential',
  'Institute-aligned recognition on your profile',
  'Stronger credibility with recruiters & campuses',
  'Placement-ready certification pathway',
] as const;

type BenefitAccent = 'coral' | 'purple';

const PARTNERSHIP_BENEFITS: {
  title: string;
  description: string;
  accent: BenefitAccent;
  icon: React.ReactNode;
}[] = [
  {
    title: 'Academic credibility',
    description: 'IIT (BHU)–aligned curriculum with institute-grade rigor.',
    accent: 'coral',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824 2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    title: 'Expert masterclasses',
    description: 'Weekly sessions with IIT faculty and industry leaders.',
    accent: 'purple',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'Industry-ready syllabus',
    description: 'Co-designed modules bridging research depth and job skills.',
    accent: 'purple',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: 'Stronger career outcomes',
    description: 'Partnership prestige that stands out to recruiters globally.',
    accent: 'coral',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
];

const ICON_BOX_CLASS: Record<BenefitAccent, string> = {
  coral: 'bg-coral/10 text-coral border-coral/20',
  purple: 'bg-purple/10 text-purple border-purple/20',
};

function PartnershipBenefitCard({
  title,
  description,
  accent,
  icon,
}: (typeof PARTNERSHIP_BENEFITS)[number]) {
  return (
    <article className="flex h-full rounded-xl border border-border-light/90 bg-white/90 p-2.5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:rounded-2xl sm:p-3">
      <div className="flex w-full items-start gap-2">
        <div
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border sm:h-8 sm:w-8 ${ICON_BOX_CLASS[accent]}`}
        >
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-[11px] font-bold leading-snug text-text-dark sm:text-xs">{title}</h3>
          <p className="mt-0.5 text-[10px] leading-snug text-text-muted">{description}</p>
        </div>
      </div>
    </article>
  );
}

function CertificatePreview() {
  return (
    <div className="mt-3 w-full sm:mt-3.5">
      <div className="relative w-full overflow-hidden rounded-2xl border border-border-light/80 bg-white p-2.5 shadow-sm ring-1 ring-slate-100/80 sm:p-3">
        <div className="relative aspect-[16/10] w-full sm:aspect-[5/3]">
          <Image
            src={certificateImage}
            alt="IIT (BHU) Varanasi partnership certificate sample"
            fill
            className="object-contain p-1.5 sm:p-2"
            sizes="(max-width: 1024px) 100vw, 520px"
          />
        </div>
      </div>
    </div>
  );
}

function PartnershipOutcomes() {
  return (
    <div className="relative flex h-full min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border-light/90 bg-gradient-to-br from-white via-white to-slate-50/80 p-3 shadow-sm sm:rounded-[1.5rem] sm:p-4 lg:p-5">
      <CertifiedCirculatingBadge />
      <div className="relative z-10 flex h-full min-h-0 flex-1 flex-col justify-center pr-9 text-center sm:pr-10 sm:text-left lg:justify-between lg:py-0.5 lg:pr-12">
        <div className="shrink-0">
          <span className="inline-flex items-center justify-center gap-1.5 self-center rounded-full bg-purple/10 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-normal text-purple sm:self-start sm:text-[10px]">
            What you&apos;ll get
          </span>
          <h3 className="mt-1.5 text-sm font-bold leading-snug text-text-dark sm:mt-2 sm:text-[15px] lg:text-base">
            Partnership-backed <span className="text-gradient">credentials</span>
          </h3>
          <p className="mt-1 text-[10px] leading-snug text-text-muted sm:mt-1.5 sm:text-[11px] lg:text-xs">
            Graduate with institute-linked proof that elevates your portfolio and placements.
          </p>
        </div>
        <ul className="mt-2.5 space-y-1.5 text-left sm:mt-3 sm:space-y-2 lg:mt-4 lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:space-y-2.5">
          {CERTIFICATE_HIGHLIGHTS.map((item) => (
            <li key={item} className="flex items-start gap-2 sm:gap-2.5">
              <span
                className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 sm:h-[1.125rem] sm:w-[1.125rem]"
                aria-hidden
              >
                <svg className="h-2.5 w-2.5 sm:h-3 sm:w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="text-[10px] font-medium leading-snug text-text-medium sm:text-[11px] lg:text-xs lg:leading-relaxed">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CirculatingRingBadge({
  ringText,
  ringColorClass,
  centerClass,
  srLabel,
  sizeClass = 'h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16',
}: {
  ringText: string;
  ringColorClass: string;
  centerClass: string;
  srLabel: string;
  sizeClass?: string;
}) {
  const ringPathId = useId().replace(/:/g, '');

  return (
    <div
      className={`pointer-events-none absolute right-2.5 top-2.5 z-20 sm:right-3 sm:top-3 ${sizeClass}`}
      aria-hidden
    >
      <div className="relative h-full w-full">
        <div className="iit-verified-ring-spin absolute inset-0 origin-center will-change-transform">
          <svg className={`h-full w-full ${ringColorClass}`} viewBox="0 0 100 100" role="presentation">
            <defs>
              <path
                id={ringPathId}
                d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
              />
            </defs>
            <text fill="currentColor" fontSize="7.25" fontWeight="700" letterSpacing="0.14em">
              <textPath href={`#${ringPathId}`} startOffset="0%">
                {ringText}
              </textPath>
            </text>
          </svg>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={`flex h-[52%] w-[52%] items-center justify-center rounded-full shadow-md ring-[3px] ring-white sm:ring-4 ${centerClass}`}
          >
            <svg
              className="h-[42%] w-[42%] text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      </div>

      <span className="sr-only">{srLabel}</span>
    </div>
  );
}

function CertifiedCirculatingBadge() {
  return (
    <CirculatingRingBadge
      ringText={CERTIFIED_RING_TEXT}
      ringColorClass="text-emerald-600"
      centerClass="bg-gradient-to-br from-emerald-500 to-emerald-600"
      srLabel="Certified partnership credential"
      sizeClass="h-11 w-11 sm:h-12 sm:w-12 lg:h-14 lg:w-14"
    />
  );
}

function VerifiedCirculatingBadge() {
  return (
    <CirculatingRingBadge
      ringText={VERIFIED_RING_TEXT}
      ringColorClass="text-coral"
      centerClass="bg-gradient-to-br from-coral to-purple"
      srLabel="Verified official academic partner"
    />
  );
}

export default function IITAdvantages() {
  return (
    <section
      id="iit-advantages"
      className="relative w-full overflow-hidden border-y border-border-light bg-white"
      aria-labelledby="iit-advantages-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-50"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_0%_0%,rgba(255,107,0,0.04),transparent_50%),radial-gradient(ellipse_60%_40%_at_100%_100%,rgba(143,47,226,0.05),transparent_45%)]"
        aria-hidden
      />

      <div className="section-container relative py-10 sm:py-11 md:py-12">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* 1 — Partnership copy + benefit cards (mobile first) */}
          <div className="order-1 flex h-full flex-col lg:col-span-6 lg:row-span-2 xl:col-span-5">
            <div className="mx-auto flex h-full w-full max-w-xl flex-col text-left lg:mx-0 lg:max-w-none">
              <div className="inline-flex items-center gap-2 rounded-full border border-border-light/80 bg-gradient-to-r from-coral/[0.08] via-white to-purple/[0.1] px-3.5 py-1 shadow-sm sm:px-4 sm:py-1.5">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-coral" aria-hidden />
                <span className="text-[9px] font-bold uppercase tracking-normal text-text-medium sm:text-[10px]">
                  Strategic Partnership
                </span>
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-purple" aria-hidden />
              </div>

              <h2
                id="iit-advantages-heading"
                className="mt-3 text-xl font-bold tracking-normal text-text-dark sm:mt-3.5 sm:text-2xl lg:text-[1.75rem] lg:leading-tight"
              >
                Driving Innovation Together
              </h2>

              <p className="mt-2 text-sm leading-snug sm:text-[15px]">
                <span className="font-semibold text-text-muted">Knowledge Partner — </span>
                <span className="font-bold text-gradient">IIT (BHU) Varanasi</span>
              </p>

              <ul className="mt-3 grid grid-cols-2 gap-2 sm:mt-3.5 sm:gap-2.5">
                {PARTNERSHIP_BENEFITS.map((benefit) => (
                  <li key={benefit.title}>
                    <PartnershipBenefitCard {...benefit} />
                  </li>
                ))}
              </ul>

              <div className="hidden lg:block">
                <CertificatePreview />
              </div>
            </div>
          </div>

          {/* 2 — IIT logo (mobile second) */}
          <div className="order-2 lg:col-span-6 lg:col-start-7 lg:row-start-1 xl:col-span-7 xl:col-start-6">
            <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
              <div
                className="pointer-events-none absolute -inset-2 rounded-[1.5rem] bg-gradient-to-br from-coral/10 via-transparent to-purple/10 blur-sm sm:-inset-3"
                aria-hidden
              />
              <div className="relative overflow-hidden rounded-[1.25rem] border border-border-light/90 bg-white p-3 shadow-lg sm:rounded-[1.5rem] sm:p-4">
                <VerifiedCirculatingBadge />
                <div className="relative mx-auto flex aspect-[4/3] w-full max-h-[200px] items-center justify-center sm:max-h-[220px] lg:max-h-[260px]">
                  <Image
                    src={iitLogo}
                    alt="IIT (BHU) Varanasi official emblem"
                    className="h-full w-full object-contain p-1.5 sm:p-2.5"
                    sizes="(max-width: 1024px) 80vw, 420px"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3 — What you'll get (mobile third) */}
          <div className="order-3 flex min-h-0 lg:col-span-6 lg:col-start-7 lg:row-start-2 xl:col-span-7 xl:col-start-6">
            <PartnershipOutcomes />
          </div>

          {/* 4 — Certificate (mobile last; desktop stays under left column) */}
          <div className="order-4 lg:hidden">
            <CertificatePreview />
          </div>
        </div>
      </div>
    </section>
  );
}
