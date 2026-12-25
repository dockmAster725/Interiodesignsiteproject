import {useEffect, useMemo, useRef, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
  Star,
  X,
} from 'lucide-react';
import {
  FAQS,
  GOOGLE_MAPS_DUAL_PIN_HREF,
  OFFERING_TITLES,
  SABARMATI_S_PINS,
  STUDIO_CONTACT,
  STUDIO_HUB_LOCATIONS,
  type SabarmatiClientPin,
} from '../data/siteData';

interface TestimonialsAndMapSectionProps {
  onConsult: (service?: string) => void;
}

type BankFilter = 'all' | 'west' | 'east';

const FEATURED_CORRIDOR_IDS = [
  's21-sarkhej',
  's19-vasna',
  's14-maninagar',
  's11-shahibaug',
  'thaltej-sbr',
  'sola-science-city',
  'vaishnodevi-circle',
  'usmanpura-riverfront',
] as const;

function GoogleRedPinSvg({isActive}: {isActive: boolean}) {
  return (
    <svg
      viewBox="0 0 28 38"
      className={`block origin-bottom transition-transform duration-200 ${
        isActive
          ? 'h-9 w-7 drop-shadow-[0_6px_14px_rgba(234,67,53,0.75)] sm:h-10 sm:w-[30px]'
          : 'h-6 w-[18px] drop-shadow-[0_3px_6px_rgba(0,0,0,0.75)] group-hover/pin:scale-115 sm:h-7 sm:w-[21px]'
      }`}
      aria-hidden="true"
    >
      <path
        d="M14 1.2C6.95 1.2 1.2 6.84 1.2 13.78c0 8.4 10.52 20.19 12.06 21.88a1.01 1.01 0 0 0 1.48 0C16.28 33.97 26.8 22.18 26.8 13.78 26.8 6.84 21.05 1.2 14 1.2Z"
        fill={isActive ? '#EA4335' : '#D93829'}
        stroke={isActive ? '#FAF6EE' : '#4E0E09'}
        strokeWidth={isActive ? '1.8' : '1.15'}
      />
      <circle cx="14" cy="13.5" r="4.6" fill="#6E110A" />
      <circle cx="14" cy="13.5" r="2.1" fill="#FAF6EE" />
    </svg>
  );
}

function StudioHubPinSvg({isActive}: {isActive: boolean}) {
  return (
    <svg
      viewBox="0 0 28 38"
      className={`block origin-bottom transition-transform duration-200 ${
        isActive
          ? 'h-10 w-[30px] drop-shadow-[0_6px_18px_rgba(245,197,66,0.95)] sm:h-11 sm:w-8'
          : 'h-8 w-6 drop-shadow-[0_4px_12px_rgba(212,160,23,0.75)] group-hover/pin:scale-115 sm:h-9 sm:w-7'
      }`}
      aria-hidden="true"
    >
      <path
        d="M14 1.2C6.95 1.2 1.2 6.84 1.2 13.78c0 8.4 10.52 20.19 12.06 21.88a1.01 1.01 0 0 0 1.48 0C16.28 33.97 26.8 22.18 26.8 13.78 26.8 6.84 21.05 1.2 14 1.2Z"
        fill={isActive ? '#FFE07A' : '#E5B23E'}
        stroke={isActive ? '#FFF8E1' : '#3B2805'}
        strokeWidth={isActive ? '1.8' : '1.4'}
      />
      <rect x="10" y="9.8" width="8" height="8" rx="1" fill="#1E1403" />
      <rect x="12" y="11.8" width="4" height="4" fill="#FFE07A" />
    </svg>
  );
}

export function TestimonialsAndMapSection({onConsult}: TestimonialsAndMapSectionProps) {
  const [selectedPinId, setSelectedPinId] = useState<string>('s21-sarkhej');
  const [activeReviewIdx, setActiveReviewIdx] = useState<number>(0);
  const [deckBatch, setDeckBatch] = useState<0 | 1>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const [bankFilter, setBankFilter] = useState<BankFilter>('all');
  const [selectedHubId, setSelectedHubId] = useState<'studio' | 'factory' | null>(null);
  const [mapExpanded, setMapExpanded] = useState(false);
  const [modalZoom, setModalZoom] = useState<number>(1);

  const mapSectionRef = useRef<HTMLDivElement | null>(null);

  const activeHub = useMemo(
    () => STUDIO_HUB_LOCATIONS.find((hub) => hub.id === selectedHubId) ?? null,
    [selectedHubId],
  );

  const featuredReviews = useMemo(
    () =>
      FEATURED_CORRIDOR_IDS.map((id) => SABARMATI_S_PINS.find((pin) => pin.id === id)).filter(
        (pin): pin is SabarmatiClientPin => Boolean(pin),
      ),
    [],
  );

  const spotlightReview = featuredReviews[activeReviewIdx] ?? featuredReviews[0];
  const visibleDeck = useMemo(
    () => (deckBatch === 0 ? featuredReviews.slice(0, 4) : featuredReviews.slice(4, 8)),
    [deckBatch, featuredReviews],
  );

  const activeFaq = openFaqIdx !== null ? FAQS[openFaqIdx] : FAQS[0];

  const activePin = useMemo(
    () => SABARMATI_S_PINS.find((pin) => pin.id === selectedPinId) ?? SABARMATI_S_PINS[0],
    [selectedPinId],
  );

  const activeIndex = SABARMATI_S_PINS.findIndex((p) => p.id === activePin.id);

  const westCount = useMemo(
    () => SABARMATI_S_PINS.filter((p) => p.bank === 'west').length,
    [],
  );
  const eastCount = useMemo(
    () => SABARMATI_S_PINS.filter((p) => p.bank === 'east').length,
    [],
  );

  useEffect(() => {
    setDeckBatch(activeReviewIdx < 4 ? 0 : 1);
  }, [activeReviewIdx]);

  useEffect(() => {
    if (!mapExpanded) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMapExpanded(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mapExpanded]);

  const cycleReview = (dir: -1 | 1) => {
    setActiveReviewIdx((prev) => (prev + dir + featuredReviews.length) % featuredReviews.length);
  };

  const stepPin = (dir: -1 | 1) => {
    setSelectedHubId(null);
    const nextIdx = (activeIndex + dir + SABARMATI_S_PINS.length) % SABARMATI_S_PINS.length;
    setSelectedPinId(SABARMATI_S_PINS[nextIdx].id);
  };

  const selectPin = (pin: SabarmatiClientPin) => {
    setSelectedHubId(null);
    setSelectedPinId(pin.id);
    if (bankFilter !== 'all' && pin.bank !== bankFilter) {
      setBankFilter('all');
    }
  };

  return (
    <>
      {/* SECTION 5: Golden Beige Widescreen Architectural Residence Exhibition */}
      <section
        id="testimonials"
        className="relative z-20 w-full scroll-mt-16 border-t border-[#C5A76E] bg-[radial-gradient(ellipse_at_top_center,rgba(246,216,154,0.55)_0%,#ECD7A6_48%,#DCBE82_100%)] px-4 py-16 text-[#1D150C] sm:px-8 sm:py-24 lg:px-14 lg:py-32"
      >
        <div className="mx-auto max-w-[1440px]">
          {/* Balanced Horizontal Top Title Bar */}
          <div className="flex flex-col justify-between gap-6 border-b border-[#1D150C]/15 pb-7 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#7D4F18] uppercase">
                Client Residences · Golden Corridor
              </p>
              <h2 className="mt-2.5 font-display text-[clamp(2.1rem,4.5vw,3.9rem)] leading-[1.02] font-medium tracking-[-0.035em] text-[#1D150C] text-balance">
                Homes Across{' '}
                <span className="font-serif text-[1.1em] font-normal italic text-[#7D4F18]">
                  Shela, Bopal, Shilaj
                </span>{' '}
                &amp; Thaltej
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-start sm:gap-6">
              <div className="flex items-center gap-2 font-mono text-xs text-[#3C2B17] tabular-nums">
                <Star className="h-3.5 w-3.5 fill-[#7D4F18] text-[#7D4F18]" aria-hidden="true" />
                <span>4.9 Verified Google Rating · {SABARMATI_S_PINS.length} Residences</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => cycleReview(-1)}
                  aria-label="Previous featured home"
                  className="flex h-10 w-10 items-center justify-center border border-[#1D150C]/20 text-[#1D150C] transition-colors hover:border-[#7D4F18] hover:bg-[#1D150C] hover:text-[#FAF6EE]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => cycleReview(1)}
                  aria-label="Next featured home"
                  className="flex h-10 w-10 items-center justify-center border border-[#1D150C]/20 text-[#1D150C] transition-colors hover:border-[#7D4F18] hover:bg-[#1D150C] hover:text-[#FAF6EE]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Full-Bleed Architectural Cinema Panorama Showcase */}
          <div className="mt-8 sm:mt-10">
            <div className="relative h-[470px] w-full overflow-hidden bg-[#C2A269] sm:h-[520px] lg:h-[580px]">
              <img
                key={spotlightReview.id}
                src={spotlightReview.image}
                alt={spotlightReview.imageAlt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="block h-full w-full object-cover object-center transition-transform duration-700"
              />

              {/* Subtle Lower Gradient Keeping Most of the Villa Interior Clear */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-[#160F08]/92 via-[#160F08]/45 to-transparent sm:h-[42%]"
              />

              <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-3 p-4 sm:gap-5 sm:p-7 lg:flex-row lg:items-end lg:gap-10 lg:p-9">
                <div className="max-w-xl">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#E8CFA4] uppercase tabular-nums sm:text-[11px]">
                    {spotlightReview.orderNumber} · {spotlightReview.area} ·{' '}
                    {spotlightReview.areaSqFt}
                  </p>
                  <blockquote className="mt-1.5 font-serif text-[clamp(1.05rem,1.9vw,1.65rem)] leading-[1.25] font-normal italic text-[#FAF6EE] text-balance">
                    &ldquo;{spotlightReview.quote}&rdquo;
                  </blockquote>
                  <p className="mt-2 text-[11px] font-medium text-[#E5D7C2] sm:text-xs">
                    {spotlightReview.clientName} — {spotlightReview.residenceTitle}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-1.5 shrink-0 lg:items-end">
                  <p className="font-mono text-[10px] text-[#D7C3A5] sm:text-[11px]">
                    {spotlightReview.scope}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      selectPin(spotlightReview);
                      mapSectionRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
                    }}
                    className="inline-flex min-h-[36px] items-center gap-2 border-b border-[#E8CFA4] pb-0.5 text-xs font-semibold tracking-tight text-[#FAF6EE] transition-colors hover:text-[#E8CFA4] whitespace-nowrap"
                  >
                    <span>Locate Pin on Ahmedabad Map</span>
                    <ArrowUpRight className="h-4 w-4 text-[#E8CFA4]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Horizontal Architectural Exhibition Switcher + 4-Home Photographic Gallery Strip */}
            <div className="mt-8 flex flex-col justify-between gap-3 border-b border-[#1D150C]/15 pb-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setDeckBatch(0);
                    setActiveReviewIdx(0);
                  }}
                  className={`border-b-2 pb-1 text-left text-xs font-semibold tracking-tight transition-colors sm:whitespace-nowrap sm:text-sm ${
                    deckBatch === 0
                      ? 'border-[#7D4F18] text-[#1D150C]'
                      : 'border-transparent text-[#5E472D] hover:text-[#1D150C]'
                  }`}
                >
                  Shela · South Bopal · Bopal · Shilaj
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDeckBatch(1);
                    setActiveReviewIdx(4);
                  }}
                  className={`border-b-2 pb-1 text-left text-xs font-semibold tracking-tight transition-colors sm:whitespace-nowrap sm:text-sm ${
                    deckBatch === 1
                      ? 'border-[#7D4F18] text-[#1D150C]'
                      : 'border-transparent text-[#5E472D] hover:text-[#1D150C]'
                  }`}
                >
                  Thaltej · Science City · Vaishnodevi · Riverfront
                </button>
              </div>
              <span className="font-mono text-[11px] text-[#5E472D] tabular-nums">
                Showing {deckBatch === 0 ? '01–04' : '05–08'} of 08 Featured Homes
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {visibleDeck.map((review) => {
                const realIdx = featuredReviews.findIndex((item) => item.id === review.id);
                const isActive = realIdx === activeReviewIdx;
                return (
                  <button
                    key={review.id}
                    type="button"
                    onClick={() => setActiveReviewIdx(realIdx)}
                    className="group flex flex-col text-left transition-opacity"
                  >
                    <div
                      className={`relative aspect-[4/3] w-full overflow-hidden bg-[#C2A269] transition-all sm:aspect-[16/10] ${
                        isActive
                          ? 'ring-2 ring-[#7D4F18] ring-offset-2 ring-offset-[#E5CC98] sm:ring-offset-4'
                          : 'opacity-80 group-hover:opacity-100'
                      }`}
                    >
                      <img
                        src={review.image}
                        alt={review.imageAlt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="block h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="mt-3.5 flex items-baseline justify-between gap-2">
                      <span
                        className={`font-display text-lg font-medium tracking-[-0.02em] ${
                          isActive ? 'text-[#1D150C]' : 'text-[#43311E] group-hover:text-[#1D150C]'
                        }`}
                      >
                        {review.area.split('·')[0].trim()}
                      </span>
                      <span className="font-mono text-[11px] text-[#7D4F18] tabular-nums">
                        {review.rating} ★
                      </span>
                    </div>

                    <p className="mt-0.5 text-xs font-medium text-[#4D3A24]">
                      {review.residenceTitle}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-[#6E5336] tabular-nums">
                      {review.clientName} · {review.areaSqFt}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Creative Editorial FAQs — Botanical Emerald Atelier with Visual Studio Preview & Synced Index */}
      <section
        id="faq"
        className="relative z-20 w-full scroll-mt-16 border-t border-[#243E33] bg-[radial-gradient(ellipse_at_top_right,rgba(62,130,98,0.28)_0%,#13241D_48%,#0D1813_100%)] px-4 py-16 text-[#F7F1E6] sm:px-8 sm:py-24 lg:px-14 lg:py-32"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Architectural Context Column with Visual Photography & Active Studio Insight */}
          <div className="space-y-8 lg:sticky lg:top-24 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#9AC2B0] uppercase">
                Studio Guide · FAQ
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.25rem,4.4vw,3.8rem)] leading-[1.02] font-medium tracking-[-0.035em] text-[#F7F1E6] text-balance">
                Your Questions,{' '}
                <span className="font-serif text-[1.1em] font-normal italic text-[#E8CFA4]">
                  Answered
                </span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#BED2C9] sm:text-[15px]">
                Everything homeowners and architects ask before breaking ground across Western
                Ahmedabad—from 2D working drawings to final modular installation.
              </p>
            </div>

            {/* Interactive Unboxed Topic Jump Strip */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-white/12 py-3.5">
              {FAQS.map((item, idx) => {
                const active = openFaqIdx === idx;
                return (
                  <button
                    key={item.tag}
                    type="button"
                    onClick={() => setOpenFaqIdx(idx)}
                    className={`border-b pb-0.5 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-[#E8CFA4] text-[#E8CFA4]'
                        : 'border-transparent text-[#8EB0A0] hover:text-[#FAF6EE]'
                    }`}
                  >
                    {item.tag}
                  </button>
                );
              })}
            </div>

            {/* Architectural Atelier Vignette + Live Synced Key Metric */}
            <div>
              <div className="relative h-[270px] w-full overflow-hidden sm:h-[260px]">
                <img
                  src="/assets/opt/offer-timber-ceiling.webp"
                  alt="Warm architectural timber stairs, floating console joinery, and suspended light sculpture"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="block h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1813]/92 via-[#0D1813]/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-[#E8CFA4] uppercase">
                    Studio Highlight · {activeFaq.tag}
                  </p>
                  <p className="mt-1 font-display text-base font-medium text-[#FAF6EE] sm:text-lg">
                    {activeFaq.highlight}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={STUDIO_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 border-b border-[#E8CFA4] pb-1 text-sm font-medium text-[#FAF6EE] transition-colors hover:text-[#E8CFA4] whitespace-nowrap"
                >
                  <span>Ask directly on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 text-[#E8CFA4]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onConsult(OFFERING_TITLES[6])}
                  className="inline-flex min-h-[42px] items-center gap-1.5 font-mono text-xs text-[#9AC2B0] transition-colors hover:text-[#E8CFA4] whitespace-nowrap"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Sculptural Index Accordion (Zero Card Boxes) */}
          <div className="divide-y divide-white/12 border-y border-white/12 lg:col-span-7">
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              const numLabel = String(idx + 1).padStart(2, '0');
              return (
                <div key={item.question} className="py-7">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="group flex w-full items-start justify-between gap-6 text-left"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-serif text-2xl leading-none italic tabular-nums transition-colors sm:text-3xl ${
                          isOpen
                            ? 'text-[#E8CFA4]'
                            : 'text-[#87A899]/65 group-hover:text-[#E8CFA4]'
                        }`}
                      >
                        {numLabel}
                      </span>
                      <div>
                        <span className="block font-mono text-[10px] tracking-[0.14em] text-[#9AC2B0] uppercase">
                          {item.tag}
                        </span>
                        <span
                          className={`mt-1 block font-display text-lg leading-snug font-medium tracking-[-0.02em] transition-colors sm:text-xl ${
                            isOpen
                              ? 'text-[#FAF6EE]'
                              : 'text-[#E1EBE6] group-hover:text-[#E8CFA4]'
                          }`}
                        >
                          {item.question}
                        </span>
                      </div>
                    </div>

                    <span className="mt-2 flex h-7 w-7 shrink-0 items-center justify-center text-[#E8CFA4]">
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isOpen ? (
                    <div className="mt-4 pl-10 sm:pl-14">
                      <p className="max-w-2xl text-sm leading-relaxed text-[#CBE0D6] sm:text-[15px]">
                        {item.answer}
                      </p>
                      <p className="mt-3 font-mono text-[11px] text-[#E8CFA4]">
                        {item.highlight}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: Black Vector Ahmedabad Sabarmati Map + Studio/Factory Dual-Pin Google Maps Integration */}
      <section
        id="sabarmati-map"
        ref={mapSectionRef}
        className="relative z-20 w-full scroll-mt-16 border-t border-white/10 bg-[radial-gradient(ellipse_at_top_center,rgba(232,207,164,0.08)_0%,#070606_48%,#000000_100%)] px-4 py-16 text-[#FAF6EE] sm:px-8 sm:py-24 lg:px-14 lg:py-32"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#E8CFA4] uppercase">
                Ahmedabad · Studio, Factory &amp; Sabarmati Crossing
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.15rem,4.4vw,3.7rem)] leading-[1.03] font-medium tracking-[-0.035em] text-[#FAF6EE] text-balance">
                21 Red Pins Tracing{' '}
                <span className="font-serif text-[1.12em] font-normal italic text-[#EA4335]">
                  &ldquo;S&rdquo;
                </span>{' '}
                Across Sabarmati
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#CEC5B9] sm:text-[15px]">
                Client homes across both banks of the Sabarmati alongside our{' '}
                <span className="text-[#E8CFA4]">Shaligram Prime Studio</span> in South Bopal and{' '}
                <span className="text-[#E8CFA4]">Goraj Modular Factory</span>. Click any pin or tap{' '}
                <span className="text-[#FAF6EE]">Open in Google Maps</span> to view both our Studio
                and Factory pinned together.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-white/12 pb-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedHubId(null);
                  setBankFilter('all');
                }}
                className={`min-h-[38px] border-b-2 pb-1 text-xs font-medium tracking-tight transition-colors whitespace-nowrap shrink-0 ${
                  bankFilter === 'all' && !selectedHubId
                    ? 'border-[#E8CFA4] text-[#E8CFA4]'
                    : 'border-transparent text-[#A89F94] hover:text-[#FAF6EE]'
                }`}
              >
                All Client Pins ({SABARMATI_S_PINS.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedHubId(null);
                  setBankFilter('west');
                  if (activePin.bank !== 'west') {
                    const firstWest = SABARMATI_S_PINS.find((p) => p.bank === 'west');
                    if (firstWest) setSelectedPinId(firstWest.id);
                  }
                }}
                className={`min-h-[38px] border-b-2 pb-1 text-xs font-medium tracking-tight transition-colors whitespace-nowrap shrink-0 ${
                  bankFilter === 'west' && !selectedHubId
                    ? 'border-[#E8CFA4] text-[#E8CFA4]'
                    : 'border-transparent text-[#A89F94] hover:text-[#FAF6EE]'
                }`}
              >
                West Bank · Bopal &amp; Shela ({westCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedHubId(null);
                  setBankFilter('east');
                  if (activePin.bank !== 'east') {
                    const firstEast = SABARMATI_S_PINS.find((p) => p.bank === 'east');
                    if (firstEast) setSelectedPinId(firstEast.id);
                  }
                }}
                className={`min-h-[38px] border-b-2 pb-1 text-xs font-medium tracking-tight transition-colors whitespace-nowrap shrink-0 ${
                  bankFilter === 'east' && !selectedHubId
                    ? 'border-[#E8CFA4] text-[#E8CFA4]'
                    : 'border-transparent text-[#A89F94] hover:text-[#FAF6EE]'
                }`}
              >
                East Bank · Riverfront East ({eastCount})
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-14">
            {/* Uploaded Black Vector Ahmedabad Map with Clean Red S-Pins + Studio & Factory Pins */}
            <div className="flex justify-center lg:col-span-6">
              <div
                role="button"
                tabIndex={0}
                aria-label="Open enlarged Ahmedabad Sabarmati map view"
                onClick={() => {
                  setModalZoom(1.15);
                  setMapExpanded(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setModalZoom(1.15);
                    setMapExpanded(true);
                  }
                }}
                className="group relative aspect-[529/544] w-full max-w-[540px] cursor-pointer overflow-hidden bg-black shadow-[0_24px_70px_rgba(0,0,0,0.85)] ring-1 ring-white/10"
              >
                <img
                  src="/assets/opt/ahmedabad-vector-map.webp"
                  alt="Ahmedabad city street network and Sabarmati River map"
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none block h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.015]"
                />

                {/* 21 Clean Google Red Client Pins Tracing Smooth "S" */}
                {SABARMATI_S_PINS.map((pin) => {
                  const isActive = !selectedHubId && pin.id === activePin.id;
                  const isDimmed = bankFilter !== 'all' && pin.bank !== bankFilter;
                  const shortArea = pin.area.split('·')[0].trim();

                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        selectPin(pin);
                      }}
                      style={{
                        left: `${pin.mapX}%`,
                        top: `${pin.mapY}%`,
                        zIndex: isActive ? 40 : isDimmed ? 10 : 25,
                      }}
                      aria-label={`${pin.orderNumber}: ${pin.residenceTitle} in ${pin.area}`}
                      className={`group/pin absolute -translate-x-1/2 -translate-y-full transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8CFA4] ${
                        isDimmed ? 'opacity-25 hover:opacity-75' : 'opacity-100'
                      }`}
                    >
                      {isActive ? (
                        <>
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-1 left-1/2 h-3.5 w-7 -translate-x-1/2 rounded-full border border-[#E8CFA4] bg-[#EA4335]/35 shadow-[0_0_16px_rgba(234,67,53,0.9)]"
                          />
                          <span className="suthar-pin-callout">
                            {pin.orderNumber} · {shortArea}
                          </span>
                        </>
                      ) : null}
                      <GoogleRedPinSvg isActive={isActive} />
                    </button>
                  );
                })}

                {/* Golden Office Studio Pin (South Bopal) — Factory pin intentionally omitted from map visual */}
                {STUDIO_HUB_LOCATIONS.filter((hub) => hub.id === 'studio').map((hub) => {
                  const isActive = selectedHubId === hub.id;
                  return (
                    <button
                      key={hub.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedHubId(hub.id);
                      }}
                      style={{
                        left: `${hub.mapX}%`,
                        top: `${hub.mapY}%`,
                        zIndex: isActive ? 45 : 35,
                      }}
                      aria-label={hub.address}
                      className="group/pin absolute -translate-x-1/2 -translate-y-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8CFA4]"
                    >
                      {isActive ? (
                        <span className="suthar-pin-callout">{hub.badge}</span>
                      ) : (
                        <span className="suthar-pin-micro">{hub.badge}</span>
                      )}
                      <StudioHubPinSvg isActive={isActive} />
                    </button>
                  );
                })}

                {/* Better View Corner Trigger */}
                <span className="pointer-events-none absolute right-3 bottom-3 z-30 inline-flex items-center gap-1.5 bg-black/88 px-3 py-1.5 font-mono text-[10px] tracking-[0.08em] text-[#E8CFA4] uppercase backdrop-blur-md">
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  <span>Better View</span>
                </span>
              </div>
            </div>

            {/* Right Architectural Inspector: Client Pins + Studio & Factory Addresses */}
            <div className="flex flex-col justify-between gap-7 lg:col-span-6">
              {/* Studio & Factory Quick Selectors */}
              <div className="grid grid-cols-1 gap-4 border-b border-white/12 pb-6 sm:grid-cols-2">
                {STUDIO_HUB_LOCATIONS.map((hub) => {
                  const isActiveHub = selectedHubId === hub.id;
                  const isStudio = hub.id === 'studio';
                  return (
                    <div
                      key={hub.id}
                      className={`flex flex-col justify-between border-l-2 pl-4 transition-colors ${
                        isActiveHub ? 'border-[#E8CFA4]' : 'border-white/15'
                      }`}
                    >
                      {isStudio ? (
                        <button
                          type="button"
                          onClick={() => setSelectedHubId(hub.id)}
                          className="text-left"
                        >
                          <p className="font-mono text-[10px] tracking-[0.12em] text-[#E8CFA4] uppercase">
                            {hub.badge}
                          </p>
                          <p className="mt-1 font-display text-base font-medium text-[#FAF6EE]">
                            {hub.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#B9B0A5]">{hub.address}</p>
                        </button>
                      ) : (
                        <a
                          href={hub.mapsHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-left transition-opacity hover:opacity-85"
                        >
                          <p className="font-mono text-[10px] tracking-[0.12em] text-[#E8CFA4] uppercase">
                            {hub.badge}
                          </p>
                          <p className="mt-1 font-display text-base font-medium text-[#FAF6EE]">
                            {hub.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#B9B0A5]">{hub.address}</p>
                        </a>
                      )}
                      <a
                        href={hub.mapsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] text-[#E8CFA4] transition-opacity hover:opacity-80"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  );
                })}
              </div>

              {activeHub ? (
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/12 pb-3">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#E8CFA4] uppercase">
                      Studio Infrastructure · {activeHub.badge}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedHubId(null)}
                      className="font-mono text-[11px] text-[#B9B0A5] hover:text-[#E8CFA4]"
                    >
                      Back to Client Pins
                    </button>
                  </div>
                  <h3 className="font-display text-3xl leading-[1.08] font-medium tracking-[-0.03em] text-[#FAF6EE]">
                    {activeHub.title}
                  </h3>
                  <p className="font-mono text-xs text-[#E8CFA4]">{activeHub.address}</p>
                  <p className="border-y border-white/12 py-5 text-base leading-relaxed text-[#EAE2D4]">
                    {activeHub.summary}
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between border-b border-white/12 pb-4">
                    <div className="font-mono text-[11px] tracking-[0.14em] text-[#E8CFA4] uppercase tabular-nums">
                      Pin {activePin.orderNumber} / S{SABARMATI_S_PINS.length} ·{' '}
                      {activePin.bank === 'west' ? 'West Bank' : 'East Bank'}
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => stepPin(-1)}
                        aria-label="Previous residence pin"
                        className="flex h-9 w-9 items-center justify-center text-[#CEC5B9] transition-colors hover:text-[#E8CFA4]"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepPin(1)}
                        aria-label="Next residence pin"
                        className="flex h-9 w-9 items-center justify-center text-[#CEC5B9] transition-colors hover:text-[#E8CFA4]"
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                    <div className="overflow-hidden sm:col-span-5">
                      <img
                        src={activePin.image}
                        alt={activePin.residenceTitle}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="block aspect-[4/3] w-full object-cover object-center sm:aspect-auto sm:h-[220px]"
                      />
                    </div>
                    <div className="sm:col-span-7">
                      <p className="font-mono text-xs text-[#E8CFA4]">{activePin.area}</p>
                      <h3 className="mt-2 font-display text-3xl leading-[1.06] font-medium tracking-[-0.03em] text-[#FAF6EE]">
                        {activePin.residenceTitle}
                      </h3>
                      <p className="mt-2.5 text-sm font-medium text-[#E8CFA4] tabular-nums">
                        {activePin.clientName} · {activePin.areaSqFt} · {activePin.rating} ★
                      </p>
                      <p className="mt-3 font-mono text-[11px] text-[#B2A99E]">{activePin.scope}</p>
                    </div>
                  </div>

                  <blockquote className="border-y border-white/12 py-6 font-serif text-[1.48rem] leading-[1.34] italic text-[#FAF6EE] sm:text-[1.68rem]">
                    &ldquo;{activePin.quote}&rdquo;
                  </blockquote>
                </>
              )}

              <div className="flex flex-wrap items-center gap-5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setModalZoom(1.15);
                    setMapExpanded(true);
                  }}
                  className="inline-flex min-h-[42px] items-center gap-1.5 border-b border-white/25 pb-0.5 text-xs font-medium text-[#FAF6EE] transition-colors hover:border-[#E8CFA4] hover:text-[#E8CFA4] whitespace-nowrap"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Expand Map View</span>
                </button>
                <a
                  href={GOOGLE_MAPS_DUAL_PIN_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 border-b border-[#E8CFA4] pb-0.5 text-xs font-semibold text-[#E8CFA4] transition-opacity hover:opacity-80 whitespace-nowrap"
                >
                  <span>Open in Google Maps (Studio &amp; Factory)</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onConsult(activeHub ? activeHub.title : activePin.area.split('·')[0].trim())}
                  className="inline-flex min-h-[42px] items-center gap-2 bg-[#E8CFA4] px-5 py-2 text-xs font-semibold text-[#0B0907] transition-colors hover:bg-[#FAF6EE] whitespace-nowrap"
                >
                  <span>
                    {activeHub ? `Book Visit (${activeHub.badge})` : `Enquire in ${activePin.area.split('·')[0].trim()}`}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Enlarged Full-Screen Ahmedabad Sabarmati Map Modal */}
      {mapExpanded ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged Ahmedabad Sabarmati map view"
          onClick={() => setMapExpanded(false)}
          className="fixed inset-0 z-50 flex flex-col bg-black/92 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full flex-col overflow-hidden bg-[#070606]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 bg-black px-4 py-3 sm:px-6">
              <div>
                <p className="font-mono text-[11px] tracking-[0.12em] text-[#E8CFA4] uppercase">
                  {activeHub
                    ? `${activeHub.badge} · ${activeHub.address}`
                    : `Ahmedabad & Sabarmati River · ${activePin.orderNumber} (${activePin.area})`}
                </p>
                <p className="mt-0.5 text-xs text-[#CEC5B9]">
                  Shaligram Prime Studio (South Bopal) &amp; Goraj Modular Factory pinned in Google
                  Maps.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setModalZoom((z) => Math.max(0.85, Number((z - 0.25).toFixed(2))))}
                  aria-label="Zoom out map"
                  className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#FAF6EE] hover:bg-white/10"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="min-w-[46px] text-center font-mono text-xs text-[#E8CFA4] tabular-nums">
                  {Math.round(modalZoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setModalZoom((z) => Math.min(2.4, Number((z + 0.25).toFixed(2))))}
                  aria-label="Zoom in map"
                  className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#FAF6EE] hover:bg-white/10"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setModalZoom(1)}
                  aria-label="Reset zoom"
                  className="inline-flex h-9 items-center gap-1 border border-white/15 px-2.5 text-xs text-[#FAF6EE] hover:bg-white/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
                <a
                  href={GOOGLE_MAPS_DUAL_PIN_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 bg-[#E8CFA4] px-3.5 text-xs font-semibold text-[#0B0907] hover:bg-[#FAF6EE]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setMapExpanded(false)}
                  aria-label="Close expanded map view"
                  className="flex h-9 w-9 items-center justify-center text-[#FAF6EE] hover:bg-white/10"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-black p-3 sm:p-6">
              <div
                style={{
                  transform: `scale(${modalZoom})`,
                  transformOrigin: 'center center',
                }}
                className="relative aspect-[529/544] w-full max-w-[680px] shrink-0 shadow-[0_24px_80px_rgba(0,0,0,0.9)] transition-transform duration-200 sm:h-[min(78vh,680px)] sm:w-auto"
              >
                <img
                  src="/assets/opt/ahmedabad-vector-map.webp"
                  alt="Enlarged Ahmedabad city and Sabarmati River map"
                  loading="eager"
                  decoding="async"
                  className="block h-full w-full object-cover object-center"
                />

                {SABARMATI_S_PINS.map((pin) => {
                  const isActive = !selectedHubId && pin.id === activePin.id;
                  const shortArea = pin.area.split('·')[0].trim();
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => selectPin(pin)}
                      style={{
                        left: `${pin.mapX}%`,
                        top: `${pin.mapY}%`,
                        zIndex: isActive ? 40 : 20,
                      }}
                      aria-label={`${pin.orderNumber}: ${pin.residenceTitle} in ${pin.area}`}
                      className="group/pin absolute -translate-x-1/2 -translate-y-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8CFA4]"
                    >
                      {isActive ? (
                        <span className="suthar-pin-callout">
                          {pin.orderNumber} · {shortArea}
                        </span>
                      ) : null}
                      <GoogleRedPinSvg isActive={isActive} />
                    </button>
                  );
                })}

                {STUDIO_HUB_LOCATIONS.filter((hub) => hub.id === 'studio').map((hub) => {
                  const isActive = selectedHubId === hub.id;
                  return (
                    <button
                      key={hub.id}
                      type="button"
                      onClick={() => setSelectedHubId(hub.id)}
                      style={{
                        left: `${hub.mapX}%`,
                        top: `${hub.mapY}%`,
                        zIndex: isActive ? 45 : 35,
                      }}
                      aria-label={hub.address}
                      className="group/pin absolute -translate-x-1/2 -translate-y-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8CFA4]"
                    >
                      {isActive ? (
                        <span className="suthar-pin-callout">{hub.badge}</span>
                      ) : (
                        <span className="suthar-pin-micro">{hub.badge}</span>
                      )}
                      <StudioHubPinSvg isActive={isActive} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
