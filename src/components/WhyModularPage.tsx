import {useState} from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Layers,
  Maximize2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {COST_COMPARISON_ROWS, OFFERING_TITLES} from '../data/siteData';

interface WhyModularPageProps {
  onBackHome: () => void;
  onConsult: (service?: string) => void;
}

const SLIDE_THREE_PILLARS = [
  {
    code: '01',
    title: 'Calibrated Plywood',
    detail:
      'Industrial thickness-calibrated core boards eliminate wavy laminations and ensure every vertical gable meets hardware tolerances cleanly.',
  },
  {
    code: '02',
    title: 'CNC Cutting Precision',
    detail:
      'Computer-guided beam saws and CNC routers cut sheets strictly to digital BOM measurements with zero manual hand-saw drift.',
  },
  {
    code: '03',
    title: 'Industrial Cold Press',
    detail:
      'Up to 150 tons pressing capacity bonds laminates evenly across full surfaces—eliminating air bubbles, edge lift, and seasonal warping.',
    metric: '150 Tons Pressing Capacity',
  },
] as const;

const SLIDE_FOUR_STANDARDS = [
  {
    metric: '1 mm',
    title: 'Uniform Reveal Gaps',
    description:
      'Laser-accurate door and drawer spacing maintains crisp 1 mm shadow lines across kitchen islands and tall wardrobe banks.',
  },
  {
    metric: '0 Screws',
    title: 'Accurate Structural Joints',
    description:
      'Cam-and-dowel knock-down joinery locks panels internally under tension—no exposed nail heads or putty patches.',
  },
  {
    metric: 'Factory QC',
    title: 'Controlled Environment',
    description:
      'Adhesives cure inside dust-controlled humidity bays rather than open construction rooms filled with POP dust.',
  },
  {
    metric: 'Batch Match',
    title: 'Batch Uniformity',
    description:
      'Matched veneer grain and laminate sheets across an entire 4BHK project, inspected under balanced lighting before dispatch.',
  },
] as const;

const SUMMARY_PILLARS = [
  {
    index: '01',
    title: 'Precision & Finish',
    points: [
      'Machine-sealed rounded edges that protect hands and resist moisture swelling',
      'Calibrated sheets cut on CNC routers with consistent 1 mm shutter reveals',
      '150-ton cold-press lamination free from site bubbles and uneven glue ridges',
    ],
  },
  {
    index: '02',
    title: 'Quality & Speed',
    points: [
      'Controlled factory environment keeps wood joinery away from on-site dust',
      'Installation wraps up in days rather than weeks of noisy residence disruption',
      'Tested soft-close hinges and drawer channels pre-bored in factory jigs',
    ],
  },
  {
    index: '03',
    title: 'Maintenance & Planning',
    points: [
      'Itemized Bill of Materials gives transparent upfront budgeting and zero shock extras',
      'Single damaged shutter swaps cleanly without breaking adjacent cabinetry',
      'Knock-down hardware dismantles and re-installs intact if you relocate homes',
    ],
  },
] as const;

export function WhyModularPage({onBackHome, onConsult}: WhyModularPageProps) {
  const [sliderPos, setSliderPos] = useState(52);

  return (
    <main className="min-h-screen w-full bg-[#110C09] pt-16 text-[#FAF6EE]">
      {/* SLIDE 01: Title Hero Banner — Smoked Espresso Umber */}
      <section className="border-b border-[#2E2319] bg-[radial-gradient(ellipse_at_top_right,rgba(182,126,74,0.24)_0%,#17110D_52%,#110C09_100%)] px-4 py-14 sm:px-8 sm:py-20 lg:px-14 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[40px] items-center gap-2 font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-[#E8CFA4] transition-opacity hover:opacity-75 whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home &amp; 3D Walkthrough</span>
          </button>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8CFA4]">
                Suthar&apos;s Interior Technical Dossier · Slides 01–08
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4.6vw,4.15rem)] leading-[0.98] font-medium tracking-[-0.04em] text-[#FAF6EE] text-balance">
                Why We Prefer Modular Furniture over Traditional Furniture
              </h1>
              <div className="mt-6 h-px w-20 bg-[#C29B6B]" aria-hidden="true" />
              <p className="mt-5 max-w-xl text-base font-normal leading-relaxed text-[#DDD2C2] sm:text-lg">
                Precision, Quality, Efficiency and Modern Design. Compare factory-engineered
                joinery against conventional site carpentry across edge safety, engineering
                tolerances, site cleanliness, lifecycle relocation, and cost control.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onConsult(OFFERING_TITLES[2])}
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#E8CFA4] px-6 py-3 text-sm font-medium tracking-[-0.01em] text-[#14100D] transition-colors hover:bg-[#FAF6EE] whitespace-nowrap shrink-0"
                >
                  <span>Book a Modular Consultation</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#edge-comparison"
                  className="inline-flex min-h-[44px] items-center border-b-2 border-[#C29B6B] text-sm font-medium tracking-[-0.01em] text-[#FAF6EE] transition-opacity hover:opacity-75 whitespace-nowrap"
                >
                  Jump to Slide Breakdown
                </a>
              </div>
            </div>

            <div className="overflow-hidden border border-[#2E261E] bg-[#1E1813] lg:col-span-6">
              <img
                src="/assets/modular/slide-1-kitchen.webp"
                alt="Minimalist luxury oak modular kitchen with waterfall stone island"
                className="block h-[300px] w-full object-cover object-center sm:h-[420px] lg:h-[490px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 02: Edge Treatment Comparison — Warm Travertine Sandstone */}
      <section
        id="edge-comparison"
        className="border-b border-[#C9B398] bg-[radial-gradient(ellipse_at_top_left,rgba(196,122,74,0.22)_0%,#E6D6C2_48%,#DFCCB4_100%)] px-4 py-16 text-[#1B2B24] sm:px-8 sm:py-24 lg:px-14"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E4B2A] tabular-nums">
              Slide 02 · Edge Treatment Comparison
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.35rem)] leading-[1.02] font-medium tracking-[-0.04em] text-[#1B2B24] text-balance">
              Smooth and Safe Edges
            </h2>
            <p className="mt-3 text-sm font-normal leading-relaxed text-[#434F48] sm:text-base">
              Edge Banding creates smooth, clean, finished edges instead of sharp, splintered,
              and exposed edges commonly found in carpenter-cut site furniture.
            </p>
          </div>

          {/* Interactive Split + Unboxed Dual Specification List */}
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-7">
              <div className="relative h-[280px] w-full overflow-hidden bg-[#FAF6EE] select-none sm:h-[370px]">
                <img
                  src="/assets/modular/slide-2-carpenter-cut.webp"
                  alt="Exposed carpenter cut showing raw unfinished ply seam"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{clipPath: `inset(0 ${100 - sliderPos}% 0 0)`}}
                >
                  <img
                    src="/assets/modular/slide-2-edge-banded.webp"
                    alt="Machine-sealed edge-banded plywood corner radius"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-y-0 w-px bg-[#171310]"
                  style={{left: `${sliderPos}%`}}
                >
                  <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8CFA4] bg-[#171310] text-[#E8CFA4] shadow-md">
                    <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
                <input
                  type="range"
                  min={8}
                  max={92}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Slide to compare machine edge-banded plywood and exposed carpenter cut"
                  className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#5C5248] tabular-nums">
                <span>Left: Edge-Banded Plywood</span>
                <span>Drag across joint · {sliderPos}%</span>
                <span>Right: Exposed Carpenter Cut</span>
              </div>
            </div>

            <div className="divide-y divide-[#171310]/15 border-y border-[#171310]/15 lg:col-span-5">
              <div className="flex items-start gap-5 py-7">
                <img
                  src="/assets/modular/slide-2-edge-banded.webp"
                  alt="Close-up of smooth edge-banded plywood"
                  className="h-20 w-24 shrink-0 bg-white object-cover"
                />
                <div>
                  <h3 className="font-display text-lg font-medium tracking-[-0.025em] text-[#171310]">
                    Edge-Banded Plywood
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5C5248]">
                    Machine-sealed edge: rounded corner radius, moisture-locked perimeter, and
                    uniform finish.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5 py-7">
                <img
                  src="/assets/modular/slide-2-carpenter-cut.webp"
                  alt="Close-up of exposed manual carpenter cut"
                  className="h-20 w-24 shrink-0 bg-white object-cover"
                />
                <div>
                  <h3 className="font-display text-lg font-medium tracking-[-0.025em] text-[#171310]">
                    Exposed Carpenter Cut
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5C5248]">
                    Manual site cut: sharp rough edges, visible ply layer irregularities, and glue
                    seam gaps.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 03: Advanced Engineering Standards — Roasted Clay & Copper */}
      <section className="border-b border-[#422A22] bg-[radial-gradient(ellipse_at_bottom_right,rgba(196,112,72,0.22)_0%,#241612_50%,#180E0B_100%)] px-4 py-16 sm:px-8 sm:py-24 lg:px-14">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="overflow-hidden border border-[#2E261E] bg-[#1D1712] lg:col-span-6">
            <img
              src="/assets/modular/slide-3-cnc.webp"
              alt="Precision industrial CNC routing machine cutting engineered wood panels"
              loading="lazy"
              className="block h-[290px] w-full object-cover object-center sm:h-[420px] lg:h-[470px]"
            />
          </div>

          <div className="space-y-7 lg:col-span-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8CFA4] tabular-nums">
                Slide 03 · Advanced Engineering Standards
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.04] font-medium tracking-[-0.04em] text-[#FAF6EE] text-balance">
                Precision in Material and Manufacturing
              </h2>
            </div>

            <div className="divide-y divide-[#2B231B] border-y border-[#2B231B]">
              {SLIDE_THREE_PILLARS.map((item) => (
                <div key={item.code} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#E8CFA4] tabular-nums">
                        /{item.code}
                      </span>
                      <h3 className="font-display text-lg font-medium tracking-[-0.025em] text-[#FAF6EE]">
                        {item.title}
                      </h3>
                    </div>
                    {'metric' in item ? (
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#E8CFA4] tabular-nums">
                        {item.metric}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#CFC3B2]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 04: Factory Execution Standards — Ochre Travertine */}
      <section className="border-b border-[#C9B398] bg-[radial-gradient(ellipse_at_bottom_left,rgba(182,122,70,0.22)_0%,#E2D0B9_52%,#D9C4AA_100%)] px-4 py-16 text-[#1B2B24] sm:px-8 sm:py-24 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E4B2A] tabular-nums">
                Slide 04 · Factory Execution Standards
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.04] font-medium tracking-[-0.04em] text-[#1B2B24] text-balance">
                Better Finishing and Consistent Quality
              </h2>
              <p className="mt-3 max-w-xl text-sm font-normal leading-relaxed text-[#434F48] sm:text-base">
                Clean architectural rhythm depends on microscopic repeatability—every door reveal,
                concealed joint, and lacquer cure behaves identically across every room.
              </p>

              <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
                {SLIDE_FOUR_STANDARDS.map((item) => (
                  <div
                    key={item.title}
                    className="border-t border-[#1B2B24]/18 pt-4"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#8E4B2A] tabular-nums">
                      {item.metric}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-medium tracking-[-0.025em] text-[#1B2B24]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#434F48] sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden lg:col-span-6">
              <img
                src="/assets/modular/slide-4-finishing.webp"
                alt="Consistent uniform reveal gaps and matte grey architectural cabinetry"
                loading="lazy"
                className="block h-[300px] w-full object-cover object-center sm:h-[440px] lg:h-[500px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 05 & SLIDE 06: Site Logistics & Lifecycle Adaptability — Deep Botanical Emerald */}
      <section className="border-b border-[#264236] bg-[radial-gradient(ellipse_at_top_left,rgba(54,112,86,0.34)_0%,#13221C_46%,#0D1814_100%)] px-4 py-16 text-[#FAF6EE] sm:px-8 sm:py-24 lg:px-14">
        <div className="mx-auto max-w-[1440px] space-y-20">
          {/* Slide 05 */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="overflow-hidden lg:col-span-6">
              <img
                src="/assets/modular/slide-5-install.webp"
                alt="Technician assembling pre-fabricated modular cabinetry cleanly in a finished room"
                loading="lazy"
                className="block h-[280px] w-full object-cover object-center sm:h-[400px]"
              />
            </div>

            <div className="space-y-7 lg:col-span-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8CFA4] tabular-nums">
                  Slide 05 · Site Logistics &amp; Cleanliness
                </p>
                <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.04] font-medium tracking-[-0.04em] text-[#FAF6EE] text-balance">
                  Faster Installation with Less Site Disturbance
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-8 border-t border-white/12 pt-6 sm:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 text-[#E8CFA4]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                    <h3 className="font-display text-base font-medium tracking-[-0.015em] text-[#FAF6EE]">
                      Factory Pre-Fabricated
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C2C2C2]">
                    All structural cutting, boring, and edge-banding happen inside our facility—your
                    home never turns into a noisy sawdust workshop.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-[#E8CFA4]">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <h3 className="font-display text-base font-medium tracking-[-0.015em] text-[#FAF6EE]">
                      Clean &amp; Quiet Handover
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C2C2C2]">
                    Zero raw adhesive curing fumes indoors and zero sawdust debris trapped behind
                    fresh electrical plates or marble skirting.
                  </p>
                </div>
              </div>

              <div className="border-y border-white/12 py-3.5 text-sm font-normal text-[#EAE2D4]">
                On-site room assembly finishes in <strong className="font-medium text-[#E8CFA4]">days</strong>{' '}
                instead of dragging through weeks of carpenter cutting and finishing delays.
              </div>
            </div>
          </div>

          {/* Slide 06 */}
          <div className="grid grid-cols-1 items-center gap-10 border-t border-[#262626] pt-16 lg:grid-cols-12 lg:gap-14">
            <div className="order-2 space-y-6 lg:order-1 lg:col-span-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8CFA4] tabular-nums">
                  Slide 06 · Lifecycle &amp; Adaptability
                </p>
                <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.04] font-medium tracking-[-0.04em] text-[#FAF6EE] text-balance">
                  Easy Maintenance and Relocation
                </h2>
              </div>

              <div className="divide-y divide-white/12 border-y border-white/12">
                <div className="py-5">
                  <div className="flex items-center gap-2 text-[#E8CFA4]">
                    <Wrench className="h-4 w-4" aria-hidden="true" />
                    <h3 className="font-display text-base font-medium tracking-[-0.015em] text-[#FAF6EE]">
                      Component Replacement
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#C2C2C2]">
                    Each hinge, channel, and shutter unbolts independently. If one door picks up an
                    accidental scratch years later, only that single panel is swapped.
                  </p>
                </div>

                <div className="py-5">
                  <div className="flex items-center gap-2 text-[#E8CFA4]">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    <h3 className="font-display text-base font-medium tracking-[-0.015em] text-[#FAF6EE]">
                      Dismantle &amp; Relocate
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#C2C2C2]">
                    Standardized knock-down fittings uncouple cleanly during renovation or when
                    moving homes—whereas nailed carpenter joinery splits apart permanently.
                  </p>
                </div>
              </div>
            </div>

            <div className="order-1 overflow-hidden lg:order-2 lg:col-span-6">
              <img
                src="/assets/modular/slide-6-hardware.webp"
                alt="Exploded architectural diagram of knock-down hardware, dowels, and soft-close drawer assemblies"
                loading="lazy"
                className="block h-[280px] w-full object-cover object-center sm:h-[400px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 07: Financial & Timeline Transparency + Comparison Table — Sandstone */}
      <section className="border-b border-[#C9B398] bg-[radial-gradient(ellipse_at_top_right,rgba(196,122,74,0.22)_0%,#E6D6C2_48%,#DFCCB4_100%)] px-4 py-16 text-[#1B2B24] sm:px-8 sm:py-24 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8E4B2A] tabular-nums">
                Slide 07 · Financial &amp; Timeline Transparency
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.04] font-medium tracking-[-0.04em] text-[#1B2B24] text-balance">
                Better Cost Planning and Project Management
              </h2>
              <p className="mt-3 text-sm font-normal leading-relaxed text-[#434F48] sm:text-base">
                Know every rupee, hardware SKU, and handover date before cutting begins.
              </p>

              <div className="mt-6 overflow-hidden border border-[#C9B398] bg-[#D8C4AC]">
                <img
                  src="/assets/modular/slide-7-factory.webp"
                  alt="Automated CNC furniture factory floor producing precision cabinet panels on schedule"
                  loading="lazy"
                  className="block h-[240px] w-full object-cover object-center sm:h-[300px]"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-x-auto border border-[#C4AE92] bg-[#EFE3D2]">
                <table className="w-full min-w-[540px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#C4AE92] bg-[#E3D1BA]">
                      <th className="px-5 py-4 font-mono text-[11px] font-normal tracking-[0.12em] text-[#434F48] uppercase">
                        Parameter
                      </th>
                      <th className="px-5 py-4 font-mono text-[11px] font-normal tracking-[0.12em] text-[#8E4B2A] uppercase">
                        Modular Approach
                      </th>
                      <th className="px-5 py-4 font-mono text-[11px] font-normal tracking-[0.12em] text-[#594E43] uppercase">
                        Traditional Approach
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D5C3AA]">
                    {COST_COMPARISON_ROWS.map((row) => (
                      <tr key={row.parameter} className="align-top">
                        <td className="px-5 py-5 font-display text-base font-medium tracking-[-0.02em] text-[#1B2B24]">
                          {row.parameter}
                        </td>
                        <td className="px-5 py-5 text-sm font-medium leading-relaxed text-[#1B2B24]">
                          <span className="inline-flex items-start gap-2">
                            <ShieldCheck
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#8E4B2A]"
                              aria-hidden="true"
                            />
                            <span>{row.modular}</span>
                          </span>
                        </td>
                        <td className="px-5 py-5 text-sm leading-relaxed text-[#434F48]">
                          {row.traditional}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 08: Executive Summary — Deep Midnight River Slate */}
      <section className="bg-[radial-gradient(ellipse_at_top_center,rgba(48,86,122,0.26)_0%,#10161E_52%,#0B0F15_100%)] px-4 py-16 text-[#FAF6EE] sm:px-8 sm:py-24 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-6 border-b border-[#2E261E] pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8CFA4] tabular-nums">
                Slide 08 · Summary
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.02] font-medium tracking-[-0.04em] text-[#FAF6EE]">
                Why Modular Furniture?
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#CFC3B2]">
              Engineered in Suthar&apos;s Interior workshops to combine generational timber discipline
              with modern European factory tolerances.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
            {SUMMARY_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="border-t border-white/15 pt-6"
              >
                <span className="font-mono text-xs tracking-[0.16em] text-[#E8CFA4] tabular-nums">
                  /{pillar.index}
                </span>
                <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.025em] text-[#FAF6EE]">
                  {pillar.title}
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {pillar.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#DDD2C2]"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#E8CFA4]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[#2E261E] pt-10">
            <div className="max-w-xl">
              <h3 className="font-display text-2xl font-medium tracking-[-0.03em] text-[#FAF6EE] sm:text-3xl">
                Planning a home in Bopal, Shela, Shilaj, Science City, Thaltej, or Vaishnodevi?
              </h3>
              <p className="mt-2 text-sm text-[#CFC3B2]">
                Inspect edge-banded samples and walk through full 2D–3D wardrobe &amp; kitchen
                drawings with Suthar&apos;s Interior across Western Ahmedabad before fabrication starts.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#43372B] px-1 py-2 text-sm font-medium text-[#FAF6EE] transition-colors hover:border-[#E8CFA4] hover:text-[#E8CFA4] whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </button>
              <button
                type="button"
                onClick={() => onConsult(OFFERING_TITLES[2])}
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#E8CFA4] px-6 py-2.5 text-sm font-medium text-[#14100D] transition-colors hover:bg-[#FAF6EE] whitespace-nowrap shrink-0"
              >
                <span>Schedule Site Visit</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
