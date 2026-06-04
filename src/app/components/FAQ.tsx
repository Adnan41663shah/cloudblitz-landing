'use client';

import React, { useId, useState } from 'react';
import { DEFAULT_FAQ_ITEMS } from '../data/site-content';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="relative border-t border-border-light py-16 sm:py-20 md:py-24"
    >
      <div
        className="pointer-events-none absolute left-0 top-1/4 h-72 w-72 rounded-full bg-coral/5 blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple/5 blur-[100px]"
        aria-hidden
      />

      <div className="section-container relative">
        <header className="mx-auto mb-10 max-w-2xl space-y-3.5 text-center sm:mb-12">
          <span className="inline-flex text-[10px] font-extrabold uppercase tracking-normal text-coral bg-coral/10 px-3.5 py-1.5 rounded-full">
            Support & clarity
          </span>
          <h2 className="text-2xl font-bold tracking-normal text-text-dark sm:text-3xl md:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="text-sm leading-relaxed text-text-muted sm:text-base">
            Everything you need to know about our programs
          </p>
        </header>

        <div className="mx-auto w-full max-w-6xl space-y-3 sm:space-y-3.5">
          {DEFAULT_FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `${baseId}-panel-${item.id}`;
            const buttonId = `${baseId}-button-${item.id}`;

            return (
              <article
                key={item.id}
                className={`rounded-2xl border bg-bg-card/95 shadow-sm transition-[border-color,box-shadow] duration-300 sm:rounded-3xl ${
                  isOpen
                    ? 'border-coral/25 shadow-md ring-1 ring-coral/10'
                    : 'border-border-light hover:border-slate-300/90'
                }`}
              >
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-start justify-between gap-3 px-4 py-4 text-left sm:gap-4 sm:px-5 sm:py-5 md:px-6"
                >
                  <span className="min-w-0 flex-1 text-sm font-bold leading-snug text-text-dark sm:text-base">
                    {item.question}
                  </span>
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:h-9 sm:w-9 ${
                      isOpen
                        ? 'rotate-180 border-coral/30 bg-coral/10 text-coral'
                        : 'border-border-light bg-slate-50 text-text-muted'
                    }`}
                    aria-hidden
                  >
                    <svg
                      className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="border-t border-border-light/80 px-4 pb-4 pt-3 text-sm leading-relaxed text-text-medium sm:px-5 sm:pb-5 sm:pt-4 sm:text-[15px] md:px-6">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
