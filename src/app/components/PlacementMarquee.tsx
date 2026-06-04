import {
  placementPartnersRow1,
  placementPartnersRow2,
  type PlacementPartner,
} from '../data/placement-partners';
import PartnerBrandCard, { type InsightPlacement } from './PartnerBrandCard';
import StudentTrustStrip from './StudentTrustStrip';
import { CardStarsBackground } from '@/components/ui/card-stars';

type StatGlowColor = 'coral' | 'purple' | 'emerald' | 'blue';

const ICON_CLASS: Record<StatGlowColor, string> = {
  coral: 'bg-coral/15 text-coral border-coral/30',
  purple: 'bg-purple/15 text-purple border-purple/30',
  emerald: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  blue: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
};

const TRUST_STATS = [
  {
    value: '400+',
    label: 'Hiring partners',
    glowColor: 'purple' as const,
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.2}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
  },
  {
    value: '25 LPA',
    label: 'Highest package',
    glowColor: 'coral' as const,
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.2}
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    value: '8.2 LPA',
    label: 'Avg package',
    glowColor: 'blue' as const,
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.2}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
  },
  {
    value: 'Global',
    label: 'Placement network',
    glowColor: 'emerald' as const,
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.2}
          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
] as const;

function MarqueeTrack({
  partners,
  direction,
  insightPlacement,
}: {
  partners: PlacementPartner[];
  direction: 'left' | 'right';
  insightPlacement: InsightPlacement;
}) {
  const animationClass =
    direction === 'left' ? 'animate-scroll-left' : 'animate-scroll-right';

  return (
    <div
      className={`placement-marquee-row relative ${animationClass} pause-scroll-on-hover flex w-max items-stretch gap-3 py-2 sm:gap-4 md:gap-5`}
    >
      {[0, 1].map((loop) => (
        <div
          key={loop}
          className={`flex items-stretch gap-3 sm:gap-4 md:gap-5${loop === 1 ? ' pointer-events-none select-none' : ''}`}
          aria-hidden={loop === 1 ? true : undefined}
        >
          {partners.map((partner) => (
            <PartnerBrandCard
              key={`${loop}-${partner.name}`}
              partner={partner}
              insightPlacement={insightPlacement}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function PlacementMarquee() {
  return (
    <section
      id="placement-partners"
      className="relative w-full overflow-x-clip border-y border-slate-200/70 bg-[#f4f6f9] py-14 sm:py-20"
      aria-labelledby="placement-partners-heading"
    >
      <div
        className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-coral/10 blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-purple/10 blur-[100px]"
        aria-hidden
      />

      <div className="section-container">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center md:gap-5 lg:gap-12">
          <div className="flex flex-col items-start text-left md:col-span-7 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-coral/20 bg-gradient-to-r from-coral/10 via-white to-purple/10 px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-coral shadow-sm sm:px-4 sm:py-1.5 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Corporate placement network
            </span>

            <h2
              id="placement-partners-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-text-dark sm:mt-4 sm:text-3xl md:text-[1.65rem] md:leading-snug lg:mt-4 lg:text-[2.125rem] lg:leading-tight"
            >
              Our graduates work at{' '}
              <span className="text-gradient">high-growth organizations</span> globally
            </h2>

            <StudentTrustStrip />
          </div>

          <div className="flex w-full justify-center md:col-span-5 md:justify-end md:pr-6 lg:col-span-5 lg:items-center lg:pr-0 lg:pl-2">
            <ul
              className="grid w-full max-w-[22rem] grid-cols-2 gap-3 sm:max-w-[24rem] sm:gap-3.5 md:mx-0 md:max-w-[16.5rem] md:gap-3 lg:max-w-[19rem] lg:gap-3.5"
              aria-label="Placement highlights"
            >
              {TRUST_STATS.map((stat) => (
                <li key={stat.label} className="min-w-0">
                  <CardStarsBackground
                    glowColor={stat.glowColor}
                    className="min-h-[7.5rem] rounded-2xl p-3 shadow-lg hover:-translate-y-0.5 sm:min-h-[8.25rem] sm:p-4 lg:min-h-[7rem] lg:rounded-3xl lg:p-4"
                  >
                    <div className="mb-2 flex items-center gap-2 sm:mb-2.5 sm:gap-2.5">
                      <div
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-xl border sm:h-9 sm:w-9 sm:rounded-2xl ${ICON_CLASS[stat.glowColor]}`}
                      >
                        {stat.icon}
                      </div>
                      <h3 className="text-lg font-bold leading-none text-white sm:text-xl lg:text-2xl">
                        {stat.value}
                      </h3>
                    </div>
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-300 sm:text-[10px]">
                      {stat.label}
                    </span>
                    
                  </CardStarsBackground>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="marquee-fade-edges relative mt-6 w-full overflow-x-clip pb-2 sm:mt-8">
          <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
            <MarqueeTrack
              partners={placementPartnersRow1}
              direction="left"
              insightPlacement="top"
            />
            <MarqueeTrack
              partners={placementPartnersRow2}
              direction="right"
              insightPlacement="bottom"
            />
          </div>
        </div>

        <p className="mt-6 text-center text-xs font-medium text-text-muted sm:mt-8 sm:text-sm lg:text-left">
          Hover or tap a logo for alumni count, avg package & location •{' '}
          <span className="font-bold text-text-dark">400+ hiring partners</span> worldwide
        </p>
      </div>
    </section>
  );
}
