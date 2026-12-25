import {useState} from 'react';
import {ArrowRight, SlidersHorizontal} from 'lucide-react';

interface ModularTeaserSectionProps {
  onOpenModularPage: () => void;
}

export function ModularTeaserSection({onOpenModularPage}: ModularTeaserSectionProps) {
  const [sliderPos, setSliderPos] = useState(54);
  const [focusEdge, setFocusEdge] = useState<'both' | 'modular' | 'traditional'>('both');

  return (
    <section
      aria-label="Modular furniture engineering preview"
      className="relative z-20 w-full border-t border-[#32241B] bg-[radial-gradient(ellipse_at_top_right,rgba(200,159,102,0.14)_0%,#17110D_55%,#120D0A_100%)] px-4 py-16 text-[#FAF6EE] sm:px-8 sm:py-24 lg:px-14 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] space-y-20 lg:space-y-28">
        {/* Slide 01: Open Editorial Monograph Split — Zero Card Boxes */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-between gap-10 lg:col-span-6">
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#E8CFA4] uppercase tabular-nums">
                Monograph 01 of 08
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.15rem,4.6vw,3.95rem)] leading-[1.02] font-medium tracking-[-0.035em] text-[#FAF6EE] text-balance">
                Why We Prefer{' '}
                <span className="font-serif text-[1.08em] font-normal italic text-[#E8CFA4]">
                  Modular
                </span>{' '}
                over Traditional Joinery
              </h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#D7CCBC] sm:text-[17px]">
                Precision, quality, efficiency, and modern proportion. Every home begins with
                calibrated sheets cut and pressed in our workshop before a single panel enters your
                living room.
              </p>
            </div>

            <div className="space-y-6 border-t border-white/12 pt-7">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-[#B9AA95] tabular-nums">
                <span>CNC Cut Precision</span>
                <span aria-hidden="true" className="text-[#E8CFA4]/60">
                  /
                </span>
                <span>150-Ton Cold Press</span>
                <span aria-hidden="true" className="text-[#E8CFA4]/60">
                  /
                </span>
                <span>1 mm Uniform Reveals</span>
              </div>

              <div>
                <button
                  type="button"
                  onClick={onOpenModularPage}
                  className="group inline-flex min-h-[44px] items-center gap-2.5 border-b border-[#E8CFA4] pb-1.5 text-[13px] font-medium tracking-tight text-[#FAF6EE] transition-colors hover:text-[#E8CFA4] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8CFA4] sm:gap-3 sm:text-sm"
                >
                  <span>Read Complete 8-Slide Engineering Guide</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#E8CFA4] transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Borderless Architectural Image — Full Portrait Fill on Phone */}
          <div className="overflow-hidden lg:col-span-6">
            <img
              src="/assets/modular/slide-1-kitchen.webp"
              alt="Sunlit modular oak kitchen island with calibrated edge-banded cabinetry"
              loading="lazy"
              decoding="async"
              className="block h-[390px] w-full object-cover object-center sm:h-[460px] lg:h-[540px]"
            />
          </div>
        </div>

        {/* Slide 02: Pure Typography & Borderless Interactive Edge Comparator — Zero Boxes */}
        <div className="border-t border-white/12 pt-16 lg:pt-20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] tracking-[0.14em] text-[#E8CFA4] uppercase tabular-nums">
                Edge Treatment · 02 of 08
              </p>
              <h3 className="mt-3 font-display text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.04] font-medium tracking-[-0.035em] text-[#FAF6EE] text-balance">
                Smooth and{' '}
                <span className="font-serif text-[1.08em] font-normal italic text-[#E8CFA4]">
                  Safe
                </span>{' '}
                Edges
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#CFC3B2] sm:text-base">
                Machine edge-banding seals every perimeter seamlessly—replacing the sharp,
                splintered, and moisture-prone cuts typical of site carpentry.
              </p>
            </div>

            {/* Minimal Unboxed Text Tabs */}
            <div
              role="group"
              aria-label="Edge comparison mode"
              className="flex flex-wrap items-center gap-6 border-b border-white/12 pb-2"
            >
              <button
                type="button"
                onClick={() => setFocusEdge('both')}
                className={`min-h-[36px] border-b-2 pb-1 text-xs font-medium tracking-tight transition-colors whitespace-nowrap shrink-0 ${
                  focusEdge === 'both'
                    ? 'border-[#E8CFA4] text-[#E8CFA4]'
                    : 'border-transparent text-[#9D9080] hover:text-[#FAF6EE]'
                }`}
              >
                Interactive Split
              </button>
              <button
                type="button"
                onClick={() => setFocusEdge('modular')}
                className={`min-h-[36px] border-b-2 pb-1 text-xs font-medium tracking-tight transition-colors whitespace-nowrap shrink-0 ${
                  focusEdge === 'modular'
                    ? 'border-[#E8CFA4] text-[#E8CFA4]'
                    : 'border-transparent text-[#9D9080] hover:text-[#FAF6EE]'
                }`}
              >
                Edge-Banded
              </button>
              <button
                type="button"
                onClick={() => setFocusEdge('traditional')}
                className={`min-h-[36px] border-b-2 pb-1 text-xs font-medium tracking-tight transition-colors whitespace-nowrap shrink-0 ${
                  focusEdge === 'traditional'
                    ? 'border-[#E8CFA4] text-[#E8CFA4]'
                    : 'border-transparent text-[#9D9080] hover:text-[#FAF6EE]'
                }`}
              >
                Carpenter Cut
              </button>
            </div>
          </div>

          {focusEdge === 'both' ? (
            <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
              {/* Borderless Interactive Drag Image + Clean Typographic Footer */}
              <div className="lg:col-span-7">
                <div className="relative h-[300px] w-full overflow-hidden bg-[#F7F3EC] select-none sm:h-[380px]">
                  <img
                    src="/assets/modular/slide-2-carpenter-cut.webp"
                    alt="Exposed manual carpenter cut showing raw unfinished ply seam"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{clipPath: `inset(0 ${100 - sliderPos}% 0 0)`}}
                  >
                    <img
                      src="/assets/modular/slide-2-edge-banded.webp"
                      alt="Machine-sealed edge-banded plywood with rounded corner radius"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  {/* Minimal Hairline Divider Handle */}
                  <div
                    className="pointer-events-none absolute inset-y-0 w-px bg-[#14100D]"
                    style={{left: `${sliderPos}%`}}
                  >
                    <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8CFA4] bg-[#14100D] text-[#E8CFA4] shadow-lg">
                      <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <input
                    type="range"
                    min={8}
                    max={92}
                    value={sliderPos}
                    onChange={(e) => setSliderPos(Number(e.target.value))}
                    aria-label="Compare Edge-Banded Plywood and Exposed Carpenter Cut"
                    className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                  />
                </div>

                {/* Unboxed Caption Below Slider */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[#B9AA95] tabular-nums">
                  <span>Left: Edge-Banded Plywood</span>
                  <span>Drag across joint · {sliderPos}%</span>
                  <span>Right: Exposed Carpenter Cut</span>
                </div>
              </div>

              {/* Pure Unboxed Editorial Text Column — No Card Boxes */}
              <div className="divide-y divide-white/12 border-y border-white/12 lg:col-span-5">
                <div className="py-7">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-display text-xl font-medium tracking-[-0.025em] text-[#FAF6EE]">
                      Edge-Banded Plywood
                    </h4>
                    <span className="font-mono text-[11px] text-[#E8CFA4] tabular-nums">01</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#D7CCBC]">
                    Machine-sealed edges with a smooth rounded corner radius, moisture-locked
                    perimeter, and uniform finish across every wardrobe and kitchen shutter.
                  </p>
                </div>

                <div className="py-7">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-display text-xl font-medium tracking-[-0.025em] text-[#D7CCBC]">
                      Exposed Carpenter Cut
                    </h4>
                    <span className="font-mono text-[11px] text-[#8E8170] tabular-nums">02</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A89A88]">
                    Manual site saw cuts leave sharp rough corners, uneven laminate overhangs, and
                    micro-gaps vulnerable to humidity swelling and daily chipping.
                  </p>
                </div>

                <div className="py-6">
                  <button
                    type="button"
                    onClick={onOpenModularPage}
                    className="group inline-flex w-full items-center justify-between gap-4 py-1 text-left transition-colors hover:text-[#E8CFA4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8CFA4]"
                  >
                    <span>
                      <span className="block font-mono text-[11px] tracking-[0.1em] text-[#E8CFA4] uppercase">
                        Continue to Page 02
                      </span>
                      <span className="mt-1 block font-display text-lg font-medium tracking-[-0.02em] text-[#FAF6EE] group-hover:text-[#E8CFA4]">
                        Inspect CNC Tolerance, 150-Ton Cold Press &amp; Cost Matrix
                      </span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#E8CFA4] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
              <div
                className={`transition-opacity duration-200 ${
                  focusEdge === 'modular' ? 'opacity-100' : 'opacity-45'
                }`}
              >
                <div className="mb-3 flex items-baseline justify-between border-b border-white/15 pb-2.5">
                  <span className="font-display text-lg font-medium text-[#FAF6EE]">
                    Edge-Banded Plywood
                  </span>
                  <span className="font-mono text-[11px] text-[#E8CFA4]">Factory Sealed</span>
                </div>
                <img
                  src="/assets/modular/slide-2-edge-banded.webp"
                  alt="Edge-Banded Plywood sample"
                  className="h-[250px] w-full bg-white object-cover sm:h-[300px]"
                />
                <p className="mt-3.5 text-sm leading-relaxed text-[#D7CCBC]">
                  Machine-sealed edge: rounded corner radius, moisture-locked perimeter, and uniform
                  finish across every panel.
                </p>
              </div>

              <div
                className={`transition-opacity duration-200 ${
                  focusEdge === 'traditional' ? 'opacity-100' : 'opacity-45'
                }`}
              >
                <div className="mb-3 flex items-baseline justify-between border-b border-white/15 pb-2.5">
                  <span className="font-display text-lg font-medium text-[#D7CCBC]">
                    Exposed Carpenter Cut
                  </span>
                  <span className="font-mono text-[11px] text-[#8E8170]">Manual Site Cut</span>
                </div>
                <img
                  src="/assets/modular/slide-2-carpenter-cut.webp"
                  alt="Exposed Carpenter Cut sample"
                  className="h-[250px] w-full bg-white object-cover sm:h-[300px]"
                />
                <p className="mt-3.5 text-sm leading-relaxed text-[#A89A88]">
                  Manual site cut: sharp rough edges and visible ply layer irregularities prone to
                  chipping over daily use.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
