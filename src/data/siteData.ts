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
    address: "Suthar's Interior Studio, Shaligram Prime, South Bopal, Ahmedabad 380058",
    summary:
      'Client consultation lounge, 2D–3D walkthrough desk, material library, and finish sample gallery.',
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Suthar's+Interior+Studio,+Shaligram+Prime,+South+Bopal,+Ahmedabad,+Gujarat+380058",
    mapX: 10.5,
    mapY: 60.0,
  },
  {
    id: 'factory',
    badge: 'Modular Factory',
    title: "Suthar's Modular Factory",
    address: 'X88G+WQH, Sanand – Nalsarovar Rd, Goraj, Gujarat 382110',
    summary:
      'CNC panel sizing, 150-ton cold-press lamination, automated edge-banding, and knock-down joinery unit.',
    mapsHref: 'https://maps.app.goo.gl/Hk83Bv1gJNBCFeAb7?g_st=aw',
    mapX: 4.5,
    mapY: 80.0,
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

// Accurate real-world (x%, y%) pin coordinates calibrated directly to /assets/opt/ahmedabad-vector-map.webp
// (Sabarmati River runs N->S around x=52->48->44->41->39->33; SG Highway runs x=28->24->20->18->13; SP Ring Rd W edge x=7%)
const ACCURATE_AHMEDABAD_MAP_COORDS: Record<string, {mapX: number; mapY: number}> = {
  'motera-sabarmati-east': {mapX: 55.5, mapY: 20.5}, // Koteshwar (East Bank, North)
  'hansol-river-east': {mapX: 48.0, mapY: 19.5}, // Motera (North, near stadium & river bend)
  'sabarmati-kotarpur': {mapX: 39.0, mapY: 15.5}, // Chandkheda (NW of Motera)
  'vaishnodevi-circle': {mapX: 28.5, mapY: 12.0}, // Vaishnodevi Circle (SG Hwy & SP Ring Rd N)
  'gota-cross-west': {mapX: 24.0, mapY: 24.5}, // Gota (SG Hwy West)
  'sola-science-city': {mapX: 20.5, mapY: 36.0}, // Sola / Science City
  'shilaj-rancharda': {mapX: 10.5, mapY: 42.0}, // Shilaj (West of Science City)
  'thaltej-sbr': {mapX: 18.0, mapY: 47.5}, // Thaltej / Sindhu Bhavan Rd
  'memnagar-drivein': {mapX: 28.0, mapY: 47.0}, // Memnagar / Gurukul
  'usmanpura-riverfront': {mapX: 37.5, mapY: 46.5}, // Usmanpura (Riverfront West)
  'ashram-bridge-crossing': {mapX: 44.0, mapY: 41.0}, // Subhash Bridge Crossing
  'shahibaug-east': {mapX: 52.0, mapY: 37.5}, // Shahibaug (East Bank land)
  'khanpur-river-east': {mapX: 44.5, mapY: 50.0}, // Shahibaug South / Khanpur (East Bank)
  'kankaria-east': {mapX: 55.5, mapY: 63.5}, // Maninagar / Kankaria Lake shore
  'isanpur-east-curve': {mapX: 55.5, mapY: 73.5}, // Ghodasar (South East)
  'behram-bridge-crossing': {mapX: 42.0, mapY: 68.5}, // Riverfront South / Behrampura
  'paldi-riverfront': {mapX: 36.0, mapY: 56.5}, // Paldi (Riverfront West)
  'vasna-river-west': {mapX: 31.5, mapY: 64.0}, // Vasna (West Corridor)
  'bopal-western': {mapX: 7.5, mapY: 52.5}, // Bopal (Far West, outside SG Hwy)
  'bopal-south': {mapX: 6.5, mapY: 58.0}, // South Bopal (West, beside Studio)
  'shela-club-o7': {mapX: 5.5, mapY: 65.5}, // Shela / Club O7 Rd (SW outer ring)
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
  'shela-club-o7': {
    image: '/assets/opt/villa-marble-hearth.webp',
    imageAlt: 'Double-height marble hearth villa with sunset courtyard glass and bouclé seating in Shela',
  },
  'bopal-south': {
    image: '/assets/opt/villa-fluted-hearth.webp',
    imageAlt: 'Fluted limestone niche hearth, velvet accent seating, and open oak kitchen in South Bopal',
  },
  'bopal-western': {
    image: '/assets/opt/villa-stone-stair.webp',
    imageAlt: 'Stacked stone fireplace, chevron wood floors, and floating oak stair residence in Bopal',
  },
  'shilaj-rancharda': {
    image: '/assets/opt/modular-showcase.webp',
    imageAlt: 'Modular fluted walnut shelving residence with travertine staircase in Shilaj',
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
    id: 'motera-sabarmati-east',
    clientName: 'Pratik & Rhea Joshi',
    residenceTitle: 'Sabarmati Horizon Penthouse',
    area: 'Koteshwar · Sabarmati East Bank',
    bank: 'east',
    scope: 'POP False Ceiling · Electric Work · Custom Furniture',
    areaSqFt: '3,800 sq. ft.',
    rating: '4.9',
    quote:
      'Every recessed light cove and modular wardrobe landed with exact millimeter alignment—finished three weeks ahead of our griha pravesh.',
  },
  {
    id: 'hansol-river-east',
    clientName: 'Brijesh & Kinjal Modi',
    residenceTitle: 'Sabarmati North Promenade',
    area: 'Motera · Sabarmati Riverfront North',
    bank: 'west',
    scope: 'Modular Kitchen · Acoustic Partitioning',
    areaSqFt: '2,950 sq. ft.',
    rating: '4.8',
    quote:
      'Zero dust indoors during handover—every panel came CNC-trimmed and edge-banded cleanly straight from the workshop.',
  },
  {
    id: 'sabarmati-kotarpur',
    clientName: 'Nilesh & Tanvi Brahmbhatt',
    residenceTitle: 'Indira Setu Residency',
    area: 'Chandkheda · Riverfront Corridor',
    bank: 'west',
    scope: '2D–3D Design · Gypsum Ceiling · Custom Woodwork',
    areaSqFt: '3,100 sq. ft.',
    rating: '4.9',
    quote:
      'Our 3D ceiling and lighting layout matched our finished residence effortlessly right down to warm concealed cove Kelvin tones.',
  },
  {
    id: 'vaishnodevi-circle',
    clientName: 'Dhruv & Sneha Trivedi',
    residenceTitle: 'Tapovan Terrace Residence',
    area: 'Vaishnodevi Circle · SG Highway North',
    bank: 'west',
    scope: 'Modular Kitchen · Aluminium Profile Partitions',
    areaSqFt: '2,650 sq. ft.',
    rating: '4.8',
    quote:
      'Near Vaishnodevi Circle, slim fluted-glass partitions open our kitchen and dining into one sunlit volume without kitchen noise.',
  },
  {
    id: 'gota-cross-west',
    clientName: 'Yash & Drashti Bhatt',
    residenceTitle: 'Zundal Crown Villa',
    area: 'Gota · SG Highway West',
    bank: 'west',
    scope: 'Turnkey Furniture · Electric Scenes · Print Graphics',
    areaSqFt: '3,600 sq. ft.',
    rating: '4.9',
    quote:
      'Itemized material sheets gave us complete cost clarity on day one—no mid-project budget surprises.',
  },
  {
    id: 'sola-science-city',
    clientName: 'Maitri & Kavan Parikh',
    residenceTitle: 'Science City Pavilion',
    area: 'Sola · Science City Road, West',
    bank: 'west',
    scope: 'Soft Furnishing · Fluted Profiles · Wardrobes',
    areaSqFt: '4,250 sq. ft.',
    rating: '5.0',
    quote:
      'Smooth edge-banded shutters feel solid and safe around our kids, with seamless soft-close action throughout.',
  },
  {
    id: 'shilaj-rancharda',
    clientName: 'Nihar & Pooja Panchal',
    residenceTitle: 'Shilaj Courtyard Villa',
    area: 'Shilaj · Western Ahmedabad',
    bank: 'west',
    scope: '2D–3D Designing · Full Turnkey Furniture & Furnishing',
    areaSqFt: '5,400 sq. ft.',
    rating: '5.0',
    quote:
      'What we approved in the 3D renders for our Shilaj villa is literally what stands in our living room today—down to linen drapes.',
  },
  {
    id: 'thaltej-sbr',
    clientName: 'Krunal & Juhi Choksi',
    residenceTitle: 'Sindhu Bhavan Duplex',
    area: 'Thaltej · Sindhu Bhavan Road',
    bank: 'west',
    scope: 'POP False Ceiling · Custom Sofas · Drapery',
    areaSqFt: '3,950 sq. ft.',
    rating: '4.9',
    quote:
      'Their upholstery and concealed lighting transformed how evening light settles across our Thaltej double-height living room.',
  },
  {
    id: 'memnagar-drivein',
    clientName: 'Sanket & Prachi Raval',
    residenceTitle: 'Gurukul Sandstone House',
    area: 'Memnagar · West Ahmedabad',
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
    area: 'Usmanpura · Sabarmati Riverfront West',
    bank: 'west',
    scope: 'Furnishing · Custom Sofas · Acoustic Wall Print',
    areaSqFt: '3,200 sq. ft.',
    rating: '4.9',
    quote:
      'Overlooking the Sabarmati River, our living room needed calm restraint. Their upholstery and edge-banded joinery still feel brand new two years on.',
  },
  {
    id: 'ashram-bridge-crossing',
    clientName: 'Devang & Shruti Amin',
    residenceTitle: 'Subhash Bridge Ateliers',
    area: 'Sabarmati River Crossing · West-to-East',
    bank: 'west',
    scope: 'Aluminium Office Partition · Paint Work · Concealed Wiring',
    areaSqFt: '4,500 sq. ft.',
    rating: '4.9',
    quote:
      'Acoustic glass partitions and crisp lighting transformed our design office above the Sabarmati river promenade.',
  },
  {
    id: 'shahibaug-east',
    clientName: 'Harshvardhan & Nidhi Parekh',
    residenceTitle: 'Daffodils Heritage Bungalow',
    area: 'Shahibaug · Sabarmati Riverfront East',
    bank: 'east',
    scope: 'POP Ceilings · Concealed Wiring · Teak & Modular Joinery',
    areaSqFt: '6,200 sq. ft.',
    rating: '4.9',
    quote:
      'Crossing the river daily, Suthar’s team blended heritage proportions with silent modular cabinetry and clean dust-free site execution.',
  },
  {
    id: 'khanpur-river-east',
    clientName: 'Firoz & Shabnam Mansuri',
    residenceTitle: 'Sabarmati Eastern Courtyard',
    area: 'Shahibaug South · Sabarmati East Bank',
    bank: 'east',
    scope: 'Bespoke Dining · Custom Print Wall · False Ceiling',
    areaSqFt: '3,300 sq. ft.',
    rating: '4.8',
    quote:
      'Clean execution inside an occupied home—site assembly completed within days without messy saw dust.',
  },
  {
    id: 'kankaria-east',
    clientName: 'Maulik & Foram Kothari',
    residenceTitle: 'Kankaria Lakefront Studio & Home',
    area: 'Maninagar · Near Kankaria, East Bank',
    bank: 'east',
    scope: 'Aluminium Office Partitions · Paint Work · Lighting',
    areaSqFt: '2,900 sq. ft.',
    rating: '4.8',
    quote:
      'From crisp brand wall graphics to acoustic profile partitions, they handled electrical, false ceiling, and furniture in one tight schedule.',
  },
  {
    id: 'isanpur-east-curve',
    clientName: 'Keyur & Heena Solanki',
    residenceTitle: 'Ghodasar Minimal Residence',
    area: 'Ghodasar · Sabarmati East South',
    bank: 'east',
    scope: 'Modular Wardrobes · Concealed Electricals · POP',
    areaSqFt: '2,450 sq. ft.',
    rating: '4.9',
    quote:
      'Precision CNC joinery saved weeks of waiting while giving us moisture-sealed kitchen shutters built to last.',
  },
  {
    id: 'behram-bridge-crossing',
    clientName: 'Aarav & Kruti Chokshi',
    residenceTitle: 'Sabarmati South Pier Home',
    area: 'Riverfront South · East-to-West Crossing',
    bank: 'east',
    scope: 'Full Apartment Interiors · Kitchen & Furnishing',
    areaSqFt: '2,750 sq. ft.',
    rating: '4.8',
    quote:
      'Their crew coordinated false ceiling, electric load balancing, and custom sofa delivery without a single missed deadline.',
  },
  {
    id: 'paldi-riverfront',
    clientName: 'Devanshi & Kunal Mehta',
    residenceTitle: 'Riverview Ateliers',
    area: 'Paldi · Sabarmati Riverfront West',
    bank: 'west',
    scope: 'Turnkey Interior · Modular Storage · Drapery',
    areaSqFt: '3,450 sq. ft.',
    rating: '4.7',
    quote:
      'Their factory-finished wardrobes had zero site mess, smooth sealed edges, and soft-close hardware that feels effortless every morning.',
  },
  {
    id: 'vasna-river-west',
    clientName: 'Rishi & Palak Thakkar',
    residenceTitle: 'Vasna Palm Sanctuary',
    area: 'Vasna · Sabarmati West Corridor',
    bank: 'west',
    scope: '2D–3D Render · Custom Furniture · POP Cove Lighting',
    areaSqFt: '3,150 sq. ft.',
    rating: '4.9',
    quote:
      'Every drawer and partition aligns effortlessly—modular knock-down craftsmanship beats local carpenter work on every count.',
  },
  {
    id: 'bopal-western',
    clientName: 'Tejas & Riddhi Vyas',
    residenceTitle: 'Ambli–Bopal Timber Loft',
    area: 'Bopal · Western Ahmedabad',
    bank: 'west',
    scope: 'Aluminium Profiles · Study Joinery · Curtain Automation',
    areaSqFt: '3,700 sq. ft.',
    rating: '4.9',
    quote:
      'Across Bopal and Western Ahmedabad, our aluminium sliding partitions let daylight travel effortlessly with calm acoustic quiet.',
  },
  {
    id: 'bopal-south',
    clientName: 'Siddharth & Meera Desai',
    residenceTitle: 'Gala Sanctuary Residence',
    area: 'South Bopal · Ahmedabad West',
    bank: 'west',
    scope: '2D–3D Render · Kitchen & Wardrobes · Electric & POP',
    areaSqFt: '4,100 sq. ft.',
    rating: '4.9',
    quote:
      'Moving into South Bopal, we wanted predictable budgets and zero carpenter delays. Suthar’s Interior delivered itemized clarity from day one.',
  },
  {
    id: 'shela-club-o7',
    clientName: 'Rohan & Kavita Patel',
    residenceTitle: 'Skyline Lawn Villa',
    area: 'Shela · Near Club O7 Road',
    bank: 'west',
    scope: 'Full Residence · Custom Sofas, Curtains & Modular Joinery',
    areaSqFt: '7,500 sq. ft.',
    rating: '5.0',
    quote:
      'Walking into our finished Shela villa feels deeply calm—every joint and surface aligns.',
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
