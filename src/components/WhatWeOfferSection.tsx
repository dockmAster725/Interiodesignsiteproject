import {useEffect, useRef, useState} from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import {OFFERINGS} from '../data/siteData';

interface WhatWeOfferSectionProps {
  onConsult: (service?: string) => void;
}

export function WhatWeOfferSection({onConsult}: WhatWeOfferSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const frameRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const elements = frameRefs.current.filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the visible item closest to viewport center
        let bestIdx: number | null = null;
        let bestRatio = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idxAttr = entry.target.getAttribute('data-offer-index');
          if (!idxAttr) continue;
          const idx = Number(idxAttr);
          if (entry.intersectionRatio >= bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestIdx = idx;
          }
        }
        if (bestIdx !== null) {
          setActiveIndex(bestIdx);
        }
      },
      {
        rootMargin: '-28% 0px -36% 0px',
        threshold: [0.15, 0.35, 0.6],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToOffering = (idx: number) => {
    setActiveIndex(idx);
    const target = frameRefs.current[idx];
    if (!target) return;
    target.scrollIntoView({behavior: 'smooth', block: 'center'});
  };

  return (
    <section
      id="offerings"
      className="relative z-20 w-full scroll-mt-14 bg-[radial-gradient(ellipse_at_top_right,rgba(196,122,74,0.22)_0%,#E6D6C2_48%,#DFCCB4_100%)] px-4 py-16 text-[#1B2B24] sm:scroll-mt-16 sm:px-8 sm:py-24 lg:px-14 lg:py-32"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 lg:flex-row lg:gap-16">
        {/* Left Sticky Column — Syncs live with vertical scroll-up image sequence */}
        <div className="w-full lg:sticky lg:top-24 lg:w-[40%]">
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#8E4B2A] uppercase">
            Services · Complete Execution
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(2.2rem,6vw,3.9rem)] leading-[1.02] font-medium tracking-[-0.035em] text-[#1B2B24] text-balance">
            What We{' '}
            <span className="font-serif text-[1.08em] font-normal italic text-[#8E4B2A]">
              Offer
            </span>
          </h2>
          <p className="mt-3.5 max-w-md text-sm leading-relaxed text-[#434F48] sm:text-[15px]">
            Seven core architectural trades under one studio—scroll through each space to explore
            how our ceiling, lighting, modular, and 3D teams work together.
          </p>

          {/* Desktop Forma-Style Interactive Scroll-Synced Index */}
          <div className="mt-8 hidden divide-y divide-[#1B2B24]/15 border-y border-[#1B2B24]/15 lg:block">
            {OFFERINGS.map((item, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div key={item.index} className="py-3.5 transition-colors">
                  <button
                    type="button"
                    onClick={() => scrollToOffering(idx)}
                    aria-current={isActive ? 'true' : undefined}
                    className="group flex w-full items-baseline justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E4B2A]"
                  >
                    <span className="flex items-baseline gap-3">
                      <span
                        className={`font-mono text-[11px] tabular-nums transition-colors ${
                          isActive ? 'font-semibold text-[#8E4B2A]' : 'text-[#6A5A4A]'
                        }`}
                      >
                        {item.index}
                      </span>
                      <span
                        className={`font-display text-lg tracking-[-0.025em] transition-colors ${
                          isActive
                            ? 'font-semibold text-[#1B2B24]'
                            : 'font-medium text-[#4F5850] group-hover:text-[#1B2B24]'
                        }`}
                      >
                        {item.title}
                      </span>
                    </span>
                    <span
                      className={`font-mono text-[10px] tracking-[0.1em] uppercase transition-opacity ${
                        isActive ? 'text-[#8E4B2A] opacity-100' : 'opacity-0'
                      }`}
                    >
                      Active
                    </span>
                  </button>

                  {isActive ? (
                    <div className="mt-2.5 pl-9 pr-2">
                      <p className="text-[13px] leading-relaxed text-[#434F48]">{item.description}</p>
                      <div className="mt-2.5 flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold tracking-tight text-[#2E2118]">
                          {item.deliverables}
                        </span>
                        <button
                          type="button"
                          onClick={() => onConsult(item.title)}
                          className="inline-flex items-center gap-1 border-b border-[#8E4B2A] pb-0.5 text-xs font-semibold text-[#8E4B2A] transition-opacity hover:opacity-75 whitespace-nowrap shrink-0"
                        >
                          <span>Inquire</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Mobile Quick Jump Strip */}
          <div className="mt-6 flex items-center gap-4 overflow-x-auto border-y border-[#1B2B24]/15 py-3 lg:hidden">
            {OFFERINGS.map((item, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => scrollToOffering(idx)}
                  className={`shrink-0 border-b-2 pb-1 text-xs font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'border-[#8E4B2A] text-[#1B2B24]'
                      : 'border-transparent text-[#5E5245]'
                  }`}
                >
                  <span className="mr-1 font-mono text-[10px] text-[#8E4B2A]">{item.index}</span>
                  {item.title.split('(')[0].trim()}
                </button>
              );
            })}
          </div>

          <div className="mt-6 lg:mt-8">
            <button
              type="button"
              onClick={() => onConsult('')}
              className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#8E4B2A] pb-0.5 text-sm font-semibold tracking-tight text-[#1B2B24] transition-opacity hover:opacity-75 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E4B2A]"
            >
              <span>Discuss Your Requirement</span>
              <ArrowUpRight className="h-4 w-4 text-[#8E4B2A]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right Vertical Scroll-Up Image Sequence — Forma Studio Editorial Cadence */}
        <div className="flex w-full flex-col gap-14 sm:gap-20 lg:w-[56%] lg:gap-24">
          {OFFERINGS.map((item, idx) => (
            <motion.article
              key={item.index}
              ref={(el) => {
                frameRefs.current[idx] = el;
              }}
              data-offer-index={idx}
              initial={{opacity: 0.25, y: 56, scale: 0.975}}
              whileInView={{opacity: 1, y: 0, scale: 1}}
              viewport={{once: true, amount: 0.14}}
              transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
              className="group flex flex-col"
            >
              {/* Tall Edge-to-Edge Portrait-Friendly Frame on Phone, Generous Architectural Plate on Desktop */}
              <div className="relative h-[430px] w-full overflow-hidden bg-[#D5C0A7] sm:h-[520px] lg:h-[560px]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="block h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Clean Typographic Plate Footer — Zero Cluttering Boxes */}
              <div className="mt-4 flex flex-col gap-2 border-b border-[#1B2B24]/20 pb-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-medium text-[#8E4B2A] tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="font-display text-2xl leading-tight font-medium tracking-[-0.03em] text-[#1B2B24] sm:text-3xl">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#2F3A33] lg:hidden">
                  {item.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="text-sm font-semibold tracking-tight text-[#1B2B24] sm:text-[15px]">
                    {item.deliverables}
                  </span>
                  <button
                    type="button"
                    onClick={() => onConsult(item.title)}
                    className="inline-flex min-h-[38px] items-center gap-1 border-b border-[#8E4B2A]/80 pb-0.5 text-xs font-semibold text-[#8E4B2A] transition-opacity hover:opacity-75 whitespace-nowrap shrink-0 lg:hidden"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
