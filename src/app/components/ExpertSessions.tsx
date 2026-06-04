import Image from 'next/image';
import { EXPERT_SESSIONS, type ExpertSession } from '../data/expert-sessions';

function parseExpertiseHighlights(expertise: string): string[] {
  return expertise.split('|').map((part) => part.trim()).filter(Boolean);
}

function ExpertSessionCard({ expert }: { expert: ExpertSession }) {
  const highlights = parseExpertiseHighlights(expert.expertise);

  return (
    <article className="flex min-h-[420px] w-[280px] shrink-0 flex-col overflow-hidden rounded-3xl border border-border-light/90 bg-white shadow-md ring-1 ring-slate-100/80 sm:min-h-[450px] sm:w-[300px] md:min-h-[480px] md:w-[320px]">
      <div className="relative h-[280px] w-full shrink-0 overflow-hidden bg-slate-100 sm:h-[300px] md:h-[320px]">
        <Image
          src={expert.image}
          alt={expert.name}
          fill
          className="object-cover object-[center_20%] transition-transform duration-500"
          sizes="(max-width: 640px) 280px, (max-width: 768px) 300px, 320px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/10 to-transparent" />
        <span className="absolute left-3 top-3 inline-flex items-center rounded-full border border-white/40 bg-white/95 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-normal text-coral shadow-sm backdrop-blur-sm sm:left-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-[10px]">
          Expert Session
        </span>
      </div>

      <div className="flex min-h-[140px] flex-1 flex-col border-t border-border-light/80 bg-gradient-to-b from-white via-white to-slate-50/90 px-4 py-4 sm:min-h-[150px] sm:px-5 sm:py-5">
        <div className="mb-3 h-1 w-10 rounded-full bg-gradient-to-r from-coral to-purple" aria-hidden />

        <h3 className="text-base font-bold leading-snug text-text-dark sm:text-[17px]">{expert.name}</h3>

        <ul className="mt-3 flex flex-1 flex-wrap content-start gap-1.5 sm:mt-3.5 sm:gap-2">
          {highlights.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-border-light/80 bg-slate-50 px-2 py-1 text-[10px] font-semibold leading-snug text-text-medium sm:px-2.5 sm:py-1.5 sm:text-[11px]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function ExpertSessionsMarquee() {
  return (
    <div className="relative w-full overflow-hidden">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-16 md:w-24"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-16 md:w-24"
        aria-hidden
      />

      <div className="animate-scroll-left-slow flex w-max items-stretch gap-5 py-2 sm:gap-6">
        {[0, 1].map((loop) => (
          <div
            key={loop}
            className={`flex items-stretch gap-5 sm:gap-6${loop === 1 ? ' pointer-events-none select-none' : ''}`}
            aria-hidden={loop === 1 ? true : undefined}
          >
            {EXPERT_SESSIONS.map((expert) => (
              <ExpertSessionCard key={`${loop}-${expert.id}`} expert={expert} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ExpertSessions() {
  return (
    <section
      id="expert-sessions"
      className="relative w-full overflow-hidden border-y border-border-light bg-white"
      aria-labelledby="expert-sessions-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-50" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_0%_0%,rgba(255,107,0,0.04),transparent_50%),radial-gradient(ellipse_60%_40%_at_100%_100%,rgba(143,47,226,0.05),transparent_45%)]"
        aria-hidden
      />

      <div className="section-container relative py-14 sm:py-20 md:py-24">
        <header className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <span className="inline-flex rounded-full bg-purple/10 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-normal text-purple">
            Expert Sessions
          </span>
          <h2
            id="expert-sessions-heading"
            className="mt-3 text-xl font-bold tracking-normal text-text-dark sm:text-2xl md:text-[1.65rem]"
          >
            Weekly sessions with top <span className="text-gradient">INDUSTRY TALENT</span>
          </h2>
        </header>

        <ExpertSessionsMarquee />
      </div>
    </section>
  );
}
