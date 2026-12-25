export interface OfferingItem {
  index: string;
  title: string;
  description: string;
  deliverables: string;
  image: string;
  imageAlt: string;
}

export const STUDIO_CONTACT = {
  primaryName: 'Vasant Suthar',
  phoneDisplay: '+91 73831 98828',
  phoneHref: 'tel:+917383198828',
  secondaryName: 'Devam Mistry',
  secondaryPhoneDisplay: '+91 63530 07453',
  secondaryPhoneHref: 'tel:+916353007453',
  whatsappDisplay: '63530 07453',
  whatsappHref:
    'https://wa.me/916353007453?text=Hello%20Suthar%27s%20Interior%2C%20I%20would%20like%20to%20enquire%20about%20an%20interior%20project.',
  email: 'devammistry7856@gmail.com',
  emailHref:
    'mailto:devammistry7856@gmail.com?subject=Project%20Enquiry%20-%20Suthar%27s%20Interior',
} as const;

export interface StudioHubLocation {
  id: 'studio' | 'factory';
  badge: string;
  title: string;
  address: string;
  summary: string;
  mapsHref: string;
  mapX: number;
  mapY: number;
}

export const STUDIO_HUB_LOCATIONS: readonly StudioHubLocation[] = [
  {
    id: 'studio',
    badge: 'Office Studio',
    title: "Suthar's Interior Studio",
    address: 'Office Studio — Shaligram Prime, South Bopal, Ahmedabad 380058',
    summary:
      'Client consultation lounge, 2D–3D walkthrough desk, material library, and finish sample gallery.',
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Suthar's+Interior+Studio,+Shaligram+Prime,+South+Bopal,+Ahmedabad,+Gujarat+380058",
    mapX: 7.2,
    mapY: 61.5,
  },
  {
    id: 'factory',
    badge: 'Modular Factory',
    title: "Suthar's Modular Factory",
    address: 'X88G+WQH, Sanand – Nalsarovar Rd, Goraj, Gujarat 382110',
    summary:
      'CNC panel sizing, 150-ton cold-press lamination, automated edge-banding, and knock-down joinery unit.',
    mapsHref: 'https://maps.app.goo.gl/Hk83Bv1gJNBCFeAb7?g_st=aw',
    mapX: 7.2,
    mapY: 61.5,
  },
] as const;

export const GOOGLE_MAPS_DUAL_PIN_HREF =
  "https://www.google.com/maps/dir/Suthar's+Interior+Studio,+Shaligram+Prime,+South+Bopal,+Ahmedabad,+Gujarat+380058/X88G%2BWQH+Suthar's+Modular+Factory,+Sanand+-+Nalsarovar+Rd,+Goraj,+Gujarat+382110/";

export const OFFERINGS: readonly OfferingItem[] = [
  {
    index: '/01',
    title: 'POP & False Ceiling',
    description:
      'Precision gypsum planes, recessed light coves, and crisp shadow-gap trims engineered to frame room proportions cleanly.',
    deliverables: 'Gypsum ceilings · Cove recesses · Acoustic detailing',
    image: '/assets/opt/villa-marble-hearth.webp',
    imageAlt: 'Double-height fluted timber ceiling and warm recessed POP light coves',
  },
  {
    index: '/02',
    title: 'Electric Work',
    description:
      'Concealed conduit routing, load-balanced distribution, and warm architectural lighting scenes planned before finishes begin.',
    deliverables: 'Concealed wiring · Smart switching · Ambient fixtures',
    image: '/assets/opt/offer-timber-ceiling.webp',
    imageAlt: 'Layered glowing pendant fixtures paired with warm ambient wall illumination',
  },
  {
    index: '/03',
    title: 'Furniture',
    description:
      'Bespoke wardrobes, modular kitchens, vanities, and solid-wood statement pieces built to millimeter joinery tolerances.',
    deliverables: 'Custom wardrobes · Modular kitchens · Craft joinery',
    image: '/assets/opt/modular-showcase.webp',
    imageAlt: 'Modular fluted walnut shelving systems, staircase millwork, and dining cabinetry',
  },
  {
    index: '/04',
    title: 'Furnishing',
    description:
      'Tailored upholstery, custom sofas, motorized sheer drapery, and tactile textiles calibrated to natural daylight.',
    deliverables: 'Bespoke sofas · Tailored curtains · Curated textiles',
    image: '/assets/opt/villa-stone-stair.webp',
    imageAlt: 'Tailored oatmeal sectional upholstery paired with chevron timber flooring',
  },
  {
    index: '/05',
    title: 'Profile (Aluminium & Partition)',
    description:
      'Slimline anodised aluminium frames, fluted glass dividers, and acoustic office partitions that zone light without visual bulk.',
    deliverables: 'Aluminium profiles · Glass partitions · Sliding doors',
    image: '/assets/opt/offer-glass-partition.webp',
    imageAlt: 'Tall glazed timber and slim profile doorway opening onto courtyard daylight',
  },
  {
    index: '/06',
    title: 'Paint Work',
    description:
      'Smooth architectural wall finishes, luxury interior emulsions, textured feature coats, and weather-resistant exterior painting executed with crisp masking.',
    deliverables: 'Luxury emulsions · Texture finishes · Wall putty & priming',
    image: '/assets/opt/offer-mural-sofa.webp',
    imageAlt: 'Finished luxury painted living room feature wall behind low-profile seating',
  },
  {
    index: '/07',
    title: 'Designing (2D & 3D Render)',
    description:
      'Complete architectural floor plans, detailed working elevations, and photorealistic 3D walkthrough renders before site work starts.',
    deliverables: '2D working drawings · 3D visualization · Material boards',
    image: '/assets/opt/offer-architectural-3d.webp',
    imageAlt: 'Sculptural architectural 3D residence visualization calibrated to daylight',
  },
] as const;

export const OFFERING_TITLES = OFFERINGS.map((item) => item.title);

export const PROCESS_STEPS = [
  {
    index: '/01',
    title: 'Discover',
    description: 'We understand your vision, lifestyle, and spatial requirements.',
    photo: '/assets/forma/process-1.png',
    photoAlt: 'Architectural layout outline during initial spatial discovery',
    photoBoost: true,
    cardOrder: 'order-1 xl:order-1',
    photoOrder: 'order-2 xl:order-2',
  },
  {
    index: '/02',
    title: 'Concept',
    description: 'We define the layout, atmosphere, and overall design direction.',
    photo: '/assets/forma/process-2.png',
    photoAlt: 'Furnished floor plan concept with zoning and circulation flow',
    photoBoost: true,
    cardOrder: 'order-3 xl:order-3',
    photoOrder: 'order-4 xl:order-4',
  },
  {
    index: '/03',
    title: 'Development',
    description: 'We refine materials, lighting, furniture, and spatial details.',
    photo: '/assets/forma/process-3.png',
    photoAlt: '3D wireframe perspective refining interior volumes and joinery',
    photoBoost: false,
    cardOrder: 'order-5 xl:order-6',
    photoOrder: 'order-6 xl:order-5',
  },
  {
    index: '/04',
    title: 'Execution',
    description: 'We execute the design with consistency and attention to detail.',
    photo: '/assets/forma/process-4.png',
    photoAlt: 'Detailed isometric architectural interior render ready for execution',
    photoBoost: false,
    cardOrder: 'order-7 xl:order-8',
    photoOrder: 'order-8 xl:order-7',
  },
] as const;

export interface SabarmatiClientPin {
  id: string;
  orderNumber: string;
  clientName: string;
  residenceTitle: string;
  area: string;
  bank: 'west' | 'east';
  scope: string;
  areaSqFt: string;
  rating: string;
  quote: string;
  image: string;
  imageAlt: string;
  lat: number;
  lng: number;
  mapX: number;
  mapY: number;
}

interface UVPoint {
  u: number;
  v: number;
}

const S_CURVE_CONTROL_POINTS: readonly UVPoint[] = [
  {u: 0.64, v: 0.76},
  {u: 0.28, v: 0.96},
  {u: -0.22, v: 1.0},
  {u: -0.68, v: 0.76},
  {u: -0.9, v: 0.38},
  {u: -0.62, v: 0.1},
  {u: -0.14, v: 0.02},
  {u: 0.18, v: -0.04},
  {u: 0.52, v: -0.2},
  {u: 0.66, v: -0.52},
  {u: 0.34, v: -0.8},
  {u: -0.1, v: -0.92},
  {u: -0.64, v: -0.88},
  {u: -1.04, v: -0.84},
];

// Normalized (x%, y%) points tracing a smooth calligraphic S crossing Sabarmati River twice on the black vector Ahmedabad map
const S_MAP_IMAGE_POINTS: readonly UVPoint[] = [
  {u: 63, v: 24},
  {u: 53, v: 17},
  {u: 40, v: 15},
  {u: 27, v: 21},
  {u: 20, v: 30},
  {u: 20, v: 39},
  {u: 28, v: 46},
  {u: 41, v: 50},
  {u: 54, v: 55},
  {u: 64, v: 63},
  {u: 65, v: 73},
  {u: 55, v: 82},
  {u: 40, v: 86},
  {u: 24, v: 83},
  {u: 14, v: 75},
];

function uvToAhmedabadLatLng(pt: UVPoint): {lat: number; lng: number} {
  return {
    lat: Number((23.048 + pt.v * 0.062).toFixed(5)),
    lng: Number((72.558 + pt.u * 0.088).toFixed(5)),
  };
}

function sampleCatmullRomCurve(
  pts: readonly UVPoint[],
  samplesPerSegment = 24,
): Array<UVPoint & {cumDist: number}> {
  const raw: UVPoint[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < samplesPerSegment; s++) {
      const t = s / samplesPerSegment;
      const t2 = t * t;
      const t3 = t2 * t;
      const u =
        0.5 *
        (2 * p1.u +
          (-p0.u + p2.u) * t +
          (2 * p0.u - 5 * p1.u + 4 * p2.u - p3.u) * t2 +
          (-p0.u + 3 * p1.u - 3 * p2.u + p3.u) * t3);
      const v =
        0.5 *
        (2 * p1.v +
          (-p0.v + p2.v) * t +
          (2 * p0.v - 5 * p1.v + 4 * p2.v - p3.v) * t2 +
          (-p0.v + 3 * p1.v - 3 * p2.v + p3.v) * t3);
      raw.push({u, v});
    }
  }
  raw.push(pts[pts.length - 1]);

  let dist = 0;
  return raw.map((pt, idx) => {
    if (idx > 0) {
      dist += Math.hypot(pt.u - raw[idx - 1].u, pt.v - raw[idx - 1].v);
    }
    return {...pt, cumDist: dist};
  });
}

const SAMPLED_S_DENSE = sampleCatmullRomCurve(S_CURVE_CONTROL_POINTS, 20);
const SAMPLED_MAP_IMAGE_DENSE = sampleCatmullRomCurve(S_MAP_IMAGE_POINTS, 20);

/** High-resolution coordinates tracing the smooth calligraphic S polyline across Ahmedabad */
export const SABARMATI_S_POLYLINE: ReadonlyArray<[number, number]> = SAMPLED_S_DENSE.map((pt) => {
  const {lat, lng} = uvToAhmedabadLatLng(pt);
  return [lat, lng] as [number, number];
});

// Exact (x%, y%) bottom-tip pin coordinates forming a smooth letter "S" across /assets/opt/ahmedabad-vector-map.webp
const ACCURATE_AHMEDABAD_MAP_COORDS: Record<string, {mapX: number; mapY: number}> = {
  's01-hansol': {mapX: 61.0, mapY: 25.0},
  's02-koteshwar': {mapX: 54.14, mapY: 19.13},
  's03-motera': {mapX: 46.19, mapY: 16.75},
  's04-chandkheda': {mapX: 37.52, mapY: 17.55},
  'vaishnodevi-circle': {mapX: 29.71, mapY: 20.87},
  's06-gota': {mapX: 23.45, mapY: 26.57},
  'sola-science-city': {mapX: 20.44, mapY: 34.7},
  'thaltej-sbr': {mapX: 24.02, mapY: 42.31},
  's09-memnagar': {mapX: 31.0, mapY: 47.0},
  'usmanpura-riverfront': {mapX: 38.89, mapY: 50.41},
  's11-shahibaug': {mapX: 47.11, mapY: 53.56},
  's12-asarwa': {mapX: 55.0, mapY: 57.0},
  's13-kankaria': {mapX: 61.78, mapY: 62.07},
  's14-maninagar': {mapX: 65.12, mapY: 69.94},
  's15-ghodasar': {mapX: 62.12, mapY: 77.93},
  's16-isanpur': {mapX: 55.76, mapY: 83.55},
  's17-vatva': {mapX: 47.82, mapY: 86.89},
  's18-behrampura': {mapX: 39.58, mapY: 88.01},
  's19-vasna': {mapX: 30.91, mapY: 86.49},
  's20-juhapura': {mapX: 23.39, mapY: 82.72},
  's21-sarkhej': {mapX: 17.0, mapY: 77.0},
};

function getEquidistantPinCoord(
  index: number,
  totalPins: number,
  pinId?: string,
): {lat: number; lng: number; mapX: number; mapY: number} {
  const totalDist = SAMPLED_S_DENSE[SAMPLED_S_DENSE.length - 1].cumDist;
  const target = (index / (totalPins - 1)) * totalDist;
  const found = SAMPLED_S_DENSE.find((p) => p.cumDist >= target) ?? SAMPLED_S_DENSE[0];
  const {lat, lng} = uvToAhmedabadLatLng(found);

  const exact = pinId ? ACCURATE_AHMEDABAD_MAP_COORDS[pinId] : undefined;
  if (exact) {
    return {lat, lng, mapX: exact.mapX, mapY: exact.mapY};
  }

  const imgTotal = SAMPLED_MAP_IMAGE_DENSE[SAMPLED_MAP_IMAGE_DENSE.length - 1].cumDist;
  const imgTarget = (index / (totalPins - 1)) * imgTotal;
  const imgFound =
    SAMPLED_MAP_IMAGE_DENSE.find((p) => p.cumDist >= imgTarget) ?? SAMPLED_MAP_IMAGE_DENSE[0];

  return {
    lat,
    lng,
    mapX: Number(imgFound.u.toFixed(2)),
    mapY: Number(imgFound.v.toFixed(2)),
  };
}

const RESIDENCE_MEDIA_BY_ID: Record<string, {image: string; imageAlt: string}> = {
  's21-sarkhej': {
    image: '/assets/opt/villa-marble-hearth.webp',
    imageAlt: 'Double-height marble hearth villa with sunset courtyard glass and bouclé seating in Sarkhej',
  },
  's19-vasna': {
    image: '/assets/opt/villa-fluted-hearth.webp',
    imageAlt: 'Fluted limestone niche hearth, velvet accent seating, and open oak kitchen in Vasna',
  },
  's14-maninagar': {
    image: '/assets/opt/villa-stone-stair.webp',
    imageAlt: 'Stacked stone fireplace, chevron wood floors, and floating oak stair residence in Maninagar',
  },
  's11-shahibaug': {
    image: '/assets/opt/modular-showcase.webp',
    imageAlt: 'Modular fluted walnut shelving residence with travertine staircase in Shahibaug',
  },
  'thaltej-sbr': {
    image: '/assets/opt/offer-timber-ceiling.webp',
    imageAlt: 'Double-height walnut staircase and sculpted pendant illumination in Thaltej',
  },
  'sola-science-city': {
    image: '/assets/opt/offer-mural-sofa.webp',
    imageAlt: 'Custom walnut coffee table, tailored linen sofa, and floral mural near Science City',
  },
  'vaishnodevi-circle': {
    image: '/assets/modular/slide-1-kitchen.webp',
    imageAlt: 'Calibrated modular oak kitchen and marble waterfall island beside Vaishnodevi Circle',
  },
  'usmanpura-riverfront': {
    image: '/assets/opt/offer-glass-partition.webp',
    imageAlt: 'Sunlit terracotta gallery corridor with bespoke timber bench joinery in Usmanpura',
  },
};

const RESIDENCE_SHOWCASE_IMAGES: ReadonlyArray<{image: string; imageAlt: string}> = [
  {
    image: '/assets/opt/villa-marble-hearth.webp',
    imageAlt: 'Double-height luxury marble hearth villa overlooking manicured lawn',
  },
  {
    image: '/assets/opt/villa-fluted-hearth.webp',
    imageAlt: 'Fluted stone fireplace lounge with curved seating and kitchen dining vista',
  },
  {
    image: '/assets/opt/villa-stone-stair.webp',
    imageAlt: 'Double-height stone residence with timber floating stair and chevron oak',
  },
  {
    image: '/assets/opt/modular-showcase.webp',
    imageAlt: 'Modular walnut shelving partition and sunlit dining stair interior',
  },
  {
    image: '/assets/opt/offer-timber-ceiling.webp',
    imageAlt: 'Double-height timber ceiling foyer and illuminated sculpture wall',
  },
  {
    image: '/assets/modular/slide-1-kitchen.webp',
    imageAlt: 'Bespoke modular oak kitchen with marble island and calibrated joinery',
  },
  {
    image: '/assets/opt/offer-mural-sofa.webp',
    imageAlt: 'Tailored low-profile sofa, floral mural print, and walnut coffee table',
  },
  {
    image: '/assets/opt/offer-glass-partition.webp',
    imageAlt: 'Sunlit terracotta gallery corridor with bespoke timber bench joinery',
  },
];

const PIN_METADATA: ReadonlyArray<
  Omit<SabarmatiClientPin, 'orderNumber' | 'lat' | 'lng' | 'mapX' | 'mapY' | 'image' | 'imageAlt'>
> = [
  {
    id: 's01-hansol',
    clientName: 'Pratik & Rhea Joshi',
    residenceTitle: 'Sabarmati Horizon Penthouse',
    area: 'Hansol · East Bank',
    bank: 'east',
    scope: 'POP False Ceiling · Electric Work · Custom Furniture',
    areaSqFt: '3,800 sq. ft.',
    rating: '4.9',
    quote:
      'Every recessed light cove and modular wardrobe landed with exact millimeter alignment—finished three weeks ahead of our griha pravesh.',
  },
  {
    id: 's02-koteshwar',
    clientName: 'Brijesh & Kinjal Modi',
    residenceTitle: 'Koteshwar Riverfront Residence',
    area: 'Koteshwar · East Bank',
    bank: 'east',
    scope: 'Modular Kitchen · Acoustic Partitioning',
    areaSqFt: '2,950 sq. ft.',
    rating: '4.8',
    quote:
      'Zero dust indoors during handover—every panel came CNC-trimmed and edge-banded cleanly straight from the workshop.',
  },
  {
    id: 's03-motera',
    clientName: 'Nilesh & Tanvi Brahmbhatt',
    residenceTitle: 'Sabarmati North Promenade',
    area: 'Motera · West Bank',
    bank: 'west',
    scope: '2D–3D Design · Gypsum Ceiling · Custom Woodwork',
    areaSqFt: '3,100 sq. ft.',
    rating: '4.9',
    quote:
      'Our 3D ceiling and lighting layout matched our finished residence effortlessly right down to warm concealed cove Kelvin tones.',
  },
  {
    id: 's04-chandkheda',
    clientName: 'Yash & Drashti Bhatt',
    residenceTitle: 'Indira Setu Residency',
    area: 'Chandkheda · West Bank',
    bank: 'west',
    scope: 'Turnkey Furniture · Electric Scenes · Paint Work',
    areaSqFt: '3,600 sq. ft.',
    rating: '4.9',
    quote:
      'Itemized material sheets gave us complete cost clarity on day one—no mid-project budget surprises.',
  },
  {
    id: 'vaishnodevi-circle',
    clientName: 'Dhruv & Sneha Trivedi',
    residenceTitle: 'Tapovan Terrace Residence',
    area: 'Vaishnodevi Circle · West Bank',
    bank: 'west',
    scope: 'Modular Kitchen · Aluminium Profile Partitions',
    areaSqFt: '2,650 sq. ft.',
    rating: '4.8',
    quote:
      'Near Vaishnodevi Circle, slim fluted-glass partitions open our kitchen and dining into one sunlit volume without kitchen noise.',
  },
  {
    id: 's06-gota',
    clientName: 'Nihar & Pooja Panchal',
    residenceTitle: 'Zundal Crown Villa',
    area: 'Gota · West Bank',
    bank: 'west',
    scope: '2D–3D Designing · Full Turnkey Furniture & Furnishing',
    areaSqFt: '4,400 sq. ft.',
    rating: '5.0',
    quote:
      'What we approved in the 3D renders for our Gota villa is literally what stands in our living room today—down to linen drapes.',
  },
  {
    id: 'sola-science-city',
    clientName: 'Maitri & Kavan Parikh',
    residenceTitle: 'Science City Pavilion',
    area: 'Science City · West Bank',
    bank: 'west',
    scope: 'Soft Furnishing · Fluted Profiles · Wardrobes',
    areaSqFt: '4,250 sq. ft.',
    rating: '5.0',
    quote:
      'Smooth edge-banded shutters feel solid and safe around our kids, with seamless soft-close action throughout.',
  },
  {
    id: 'thaltej-sbr',
    clientName: 'Krunal & Juhi Choksi',
    residenceTitle: 'Sindhu Bhavan Duplex',
    area: 'Thaltej · West Bank',
    bank: 'west',
    scope: 'POP False Ceiling · Custom Sofas · Drapery',
    areaSqFt: '3,950 sq. ft.',
    rating: '4.9',
    quote:
      'Their upholstery and concealed lighting transformed how evening light settles across our Thaltej double-height living room.',
  },
  {
    id: 's09-memnagar',
    clientName: 'Sanket & Prachi Raval',
    residenceTitle: 'Gurukul Sandstone House',
    area: 'Memnagar · West Bank',
    bank: 'west',
    scope: 'Electric Work · Wardrobe Banks · Veneer Finish',
    areaSqFt: '2,800 sq. ft.',
    rating: '4.9',
    quote:
      'Every reveal gap sits at a razor-clean 1 mm, giving the hallway cabinetry a custom architectural calm.',
  },
  {
    id: 'usmanpura-riverfront',
    clientName: 'Vikram & Anjali Shah',
    residenceTitle: 'Sabarmati Promenade Suite',
    area: 'Usmanpura · West Bank',
    bank: 'west',
    scope: 'Furnishing · Custom Sofas · Paint Work',
    areaSqFt: '3,200 sq. ft.',
    rating: '4.9',
    quote:
      'Overlooking the Sabarmati River, our living room needed calm restraint. Their upholstery and edge-banded joinery still feel brand new two years on.',
  },
  {
    id: 's11-shahibaug',
    clientName: 'Harshvardhan & Nidhi Parekh',
    residenceTitle: 'Daffodils Heritage Bungalow',
    area: 'Shahibaug · East Bank',
    bank: 'east',
    scope: 'POP Ceilings · Concealed Wiring · Teak & Modular Joinery',
    areaSqFt: '6,200 sq. ft.',
    rating: '4.9',
    quote:
      'Crossing the river daily, Suthar’s team blended heritage proportions with silent modular cabinetry and clean dust-free site execution.',
  },
  {
    id: 's12-asarwa',
    clientName: 'Devang & Shruti Amin',
    residenceTitle: 'Asarwa Courtyard Atelier',
    area: 'Asarwa · East Bank',
    bank: 'east',
    scope: 'Aluminium Office Partition · Paint Work · Concealed Wiring',
    areaSqFt: '3,500 sq. ft.',
    rating: '4.9',
    quote:
      'Acoustic glass partitions and crisp lighting transformed our family studio with zero dust or rework.',
  },
  {
    id: 's13-kankaria',
    clientName: 'Firoz & Shabnam Mansuri',
    residenceTitle: 'Kankaria Lakefront Residence',
    area: 'Kankaria · East Bank',
    bank: 'east',
    scope: 'Bespoke Dining · Custom Paint Wall · False Ceiling',
    areaSqFt: '3,300 sq. ft.',
    rating: '4.8',
    quote:
      'Clean execution inside an occupied home—site assembly completed within days without messy saw dust.',
  },
  {
    id: 's14-maninagar',
    clientName: 'Maulik & Foram Kothari',
    residenceTitle: 'Maninagar Studio & Home',
    area: 'Maninagar · East Bank',
    bank: 'east',
    scope: 'Aluminium Office Partitions · Paint Work · Lighting',
    areaSqFt: '2,900 sq. ft.',
    rating: '4.8',
    quote:
      'From crisp wall finishes to acoustic profile partitions, they handled electrical, false ceiling, and furniture in one tight schedule.',
  },
  {
    id: 's15-ghodasar',
    clientName: 'Keyur & Heena Solanki',
    residenceTitle: 'Ghodasar Minimal Residence',
    area: 'Ghodasar · East Bank',
    bank: 'east',
    scope: 'Modular Wardrobes · Concealed Electricals · POP',
    areaSqFt: '2,450 sq. ft.',
    rating: '4.9',
    quote:
      'Precision CNC joinery saved weeks of waiting while giving us moisture-sealed kitchen shutters built to last.',
  },
  {
    id: 's16-isanpur',
    clientName: 'Aarav & Kruti Chokshi',
    residenceTitle: 'Isanpur Modern Bungalow',
    area: 'Isanpur · East Bank',
    bank: 'east',
    scope: 'Full Apartment Interiors · Kitchen & Furnishing',
    areaSqFt: '2,750 sq. ft.',
    rating: '4.8',
    quote:
      'Their crew coordinated false ceiling, electric load balancing, and custom sofa delivery without a single missed deadline.',
  },
  {
    id: 's17-vatva',
    clientName: 'Devanshi & Kunal Mehta',
    residenceTitle: 'Vatva Timber Suite',
    area: 'Vatva · East Bank',
    bank: 'east',
    scope: 'Turnkey Interior · Modular Storage · Drapery',
    areaSqFt: '3,450 sq. ft.',
    rating: '4.7',
    quote:
      'Their factory-finished wardrobes had zero site mess, smooth sealed edges, and soft-close hardware that feels effortless every morning.',
  },
  {
    id: 's18-behrampura',
    clientName: 'Rishi & Palak Thakkar',
    residenceTitle: 'Behrampura Riverview Home',
    area: 'Behrampura · East Bank',
    bank: 'east',
    scope: '2D–3D Render · Custom Furniture · POP Cove Lighting',
    areaSqFt: '3,150 sq. ft.',
    rating: '4.9',
    quote:
      'Every drawer and partition aligns effortlessly—modular knock-down craftsmanship beats local carpenter work on every count.',
  },
  {
    id: 's19-vasna',
    clientName: 'Siddharth & Meera Desai',
    residenceTitle: 'Vasna Palm Sanctuary',
    area: 'Vasna · West Bank',
    bank: 'west',
    scope: '2D–3D Render · Kitchen & Wardrobes · Electric & POP',
    areaSqFt: '4,100 sq. ft.',
    rating: '4.9',
    quote:
      'We wanted predictable budgets and zero carpenter delays. Suthar’s Interior delivered itemized clarity from day one.',
  },
  {
    id: 's20-juhapura',
    clientName: 'Tejas & Riddhi Vyas',
    residenceTitle: 'Juhapura Courtyard Loft',
    area: 'Juhapura · West Bank',
    bank: 'west',
    scope: 'Aluminium Profiles · Study Joinery · Curtain Automation',
    areaSqFt: '3,700 sq. ft.',
    rating: '4.9',
    quote:
      'Our aluminium sliding partitions let daylight travel effortlessly across the living space with calm acoustic quiet.',
  },
  {
    id: 's21-sarkhej',
    clientName: 'Rohan & Kavita Patel',
    residenceTitle: 'Sarkhej Skyline Villa',
    area: 'Sarkhej · West Bank',
    bank: 'west',
    scope: 'Full Residence · Custom Sofas, Curtains & Modular Joinery',
    areaSqFt: '7,500 sq. ft.',
    rating: '5.0',
    quote:
      'Walking into our finished villa feels deeply calm—every joint and surface aligns.',
  },
];

export const SABARMATI_S_PINS: readonly SabarmatiClientPin[] = PIN_METADATA.map((item, idx) => {
  const {lat, lng, mapX, mapY} = getEquidistantPinCoord(idx, PIN_METADATA.length, item.id);
  const media =
    RESIDENCE_MEDIA_BY_ID[item.id] ??
    RESIDENCE_SHOWCASE_IMAGES[idx % RESIDENCE_SHOWCASE_IMAGES.length];
  return {
    ...item,
    ...media,
    orderNumber: `S${String(idx + 1).padStart(2, '0')}`,
    lat,
    lng,
    mapX,
    mapY,
  };
});

export const COST_COMPARISON_ROWS = [
  {
    parameter: 'Cost Estimation',
    modular: 'Itemized hardware and sheet-cutting BOM agreed prior to production',
    traditional: 'Volatile running bills for labor, excess sheets, and unplanned hardware',
  },
  {
    parameter: 'Schedule Control',
    modular: 'Factory dispatch dates governed by standardized production line',
    traditional: 'Prone to carpenter delays, weather shifts, and on-site rework',
  },
  {
    parameter: 'Dimension Quality',
    modular: 'Uniform digital cut lists guarantee zero tolerance variation',
    traditional: 'Manual measuring variances accumulate across large cabinet runs',
  },
] as const;

export const FAQS = [
  {
    tag: 'Timelines',
    highlight: '6–12 Weeks Turnkey · Workshop Pre-Fabrication',
    question: 'How long does an interior or turnkey project take?',
    answer:
      'Most apartment and residence commissions finish within 6 to 12 weeks depending on scope. Because our modular furniture is CNC-cut and cold-pressed inside our workshop while POP and concealed electrical work proceed on site, final installation wraps up in days rather than dragging out for months.',
  },
  {
    tag: 'Disciplines',
    highlight: '7 Integrated Interior Trades Under One Roof',
    question: 'What interior and architectural services do you offer?',
    answer:
      'We handle complete interior design and execution under one studio: POP & false ceilings, concealed electric work, bespoke modular & solid-wood furniture, sofas and drapery furnishing, slimline aluminium glass partitions, architectural print graphics, and full 2D working drawings with photorealistic 3D renders.',
  },
  {
    tag: 'Coverage',
    highlight: 'Western Ahmedabad · Both Sabarmati Banks',
    question: 'Which areas of Ahmedabad and Gujarat do you serve?',
    answer:
      'Our core projects span Bopal, South Bopal, Shela, Shilaj, Science City, Thaltej, Vaishnodevi Circle, and both banks of the Sabarmati Riverfront, as well as select turnkey residences and commercial offices across Gujarat and India.',
  },
  {
    tag: 'Cost & 3D',
    highlight: 'Itemized Hardware SKUs & Transparent Sheet BOM',
    question: 'What is included in your 2D–3D design and budgeting process?',
    answer:
      'Every project begins with site measurements, spatial layout zoning, mood boards, photorealistic 3D renders, and an itemized Bill of Materials (BOM) specifying hardware SKUs, laminate codes, and calibrated plywood thickness before execution starts.',
  },
  {
    tag: 'Joinery',
    highlight: '1 mm Uniform Reveals · 150-Ton Cold Press',
    question: 'How do modular wardrobes and kitchens compare in durability?',
    answer:
      'Factory edge-banding seals every panel perimeter against moisture, calibrated CNC tolerances maintain crisp 1 mm door reveals, and knock-down fittings let you swap a single panel or relocate cabinets without damaging your home.',
  },
  {
    tag: 'Start Now',
    highlight: 'On-Site Floor Plan Audit · +91 73831 98828 · +91 63530 07453',
    question: 'How do we get started or schedule a site visit?',
    answer:
      'Reach Vasant Suthar on +91 73831 98828, WhatsApp or call Devam Mistry on +91 63530 07453, email devammistry7856@gmail.com, or tap Start Your Journey to arrange an on-site floor-plan review.',
  },
] as const;
