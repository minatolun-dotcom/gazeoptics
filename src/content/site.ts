/* ============================================================================
   GAZE OPTICS — SITE CONTENT
   ----------------------------------------------------------------------------
   This is the SINGLE place to edit all text, contact details, services,
   gallery items, and placeholders.

   👉 Anything marked [TODO] needs to be replaced with your real information.
   Real business details (phone, address, hours, Instagram) are already filled
   in from the store's details file.
============================================================================ */

/** Years in business — auto-computed from the founding year so it stays current. */
const experienceYears = new Date().getFullYear() - 2021

export const brand = {
  name: 'Gaze Optics',
  tagline: 'Precision eye care, beautifully framed.',
  // Founded in 2021 (New Lamka)
  establishedYear: 2021,
  experienceYears,
  stats: [
    { value: experienceYears, suffix: '+', decimals: 0, label: 'Years of experience' },
    // TODO: replace the frames / customers / rating stats with your real numbers
    { value: 1200, suffix: '+', decimals: 0, label: 'Frames in store' },
    { value: 15000, suffix: '+', decimals: 0, label: 'Happy customers' },
    { value: 4.9, suffix: '★', decimals: 1, label: 'Average rating' },
  ],
}

export const navLinks = [
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Lenses', id: 'lenses' },
  { label: 'Experience', id: 'experience' },
  { label: 'Why Us', id: 'why-us' },
  { label: 'Visit Us', id: 'location' },
  { label: 'Contact', id: 'contact' },
]

export const hero = {
  eyebrow: 'Eye Care & Eyewear Studio',
  offerBadge: 'Free eye test · with complete glasses made in-store',
  // "title" supports two lines: [regular, italic-serif accent]
  title: ['See clearly,', 'look extraordinary.'],
  subtitle:
    'Gaze Optics is your local optical boutique — comprehensive eye exams, precision lenses, and hand-picked premium frames, all under one roof.',
  // TODO: replace trust points with your real credentials
  trustPoints: ['Certified optometrists', '1000+ frames in store', 'Direct insurance billing'],
  ctaPrimary: { label: 'Visit Our Store', target: 'location' },
  ctaDirections: { label: 'Get Directions', target: 'directions' },
  ctaTertiary: { label: 'Contact Us', target: 'contact' },
  ctaBook: { label: 'Book an Eye Test', target: 'book' },
}

/**
 * Booking — every "Book" button opens WhatsApp with a pre-filled message,
 * so customers land on a ready-to-send enquiry (no backend needed).
 */
export const booking = {
  /** Pre-filled message for an eye-test booking request. */
  buildEyeTestMessage: (service = 'an eye test') =>
    `Hello Gaze Optics! I would like to book ${service}. Could you please share an available slot?`,
  /** Returns the WhatsApp deep link with a pre-filled message. */
  waLink: (message: string) => `${locationInfo.whatsappHref}?text=${encodeURIComponent(message)}`,
}

export const about = {
  eyebrow: 'Our Story',
  heading: 'An eye for detail, a heart for care',
  // TODO: rewrite the story in your own words if you prefer
  paragraphs: [
    'Gaze Optics began with a simple belief: that every pair of eyes deserves precision care — and every face deserves a frame that feels like it was made for them.',
    'Today, our studio in New Lamka brings together comprehensive eye care and a hand-picked collection of premium frames under one roof — with every examination carried out with the personal attention of our optician, Sharon.',
  ],
  quote: {
    text: 'We do not just sell glasses. We help you see — and be seen — at your very best.',
    author: 'Sharon · Optician, Gaze Optics',
  },
  vision: {
    title: 'Our Vision',
    text: 'To be the most trusted name in eye care and eyewear in our region — where every customer leaves seeing clearly and feeling confident.',
  },
  mission: {
    title: 'Our Mission',
    text: 'To combine clinical precision with genuine personal attention, making world-class eye care feel warm, approachable, and effortless.',
  },
  // TODO: adjust to your real strengths
  reasons: [
    'Experienced, attentive optician care',
    'Modern diagnostic equipment',
    'Honest, transparent pricing',
    'Frames chosen with you, not for you',
  ],
  // Replace with a real store/team photo when you have one (see ASSETS.md).
  photo: {
    src: 'img/gallery/exam-suite.jpg',
    alt: 'Trial lens set, occluder paddle and a framed eye chart on a cream desk',
    caption: 'Care in practice',
  },
}

export const offer = {
  eyebrow: 'Special Offer',
  title: 'Complimentary eye test',
  text: 'A complete, professional eye test — free — when you have your complete glasses made at Gaze Optics.',
  finePrint: '* Complimentary for customers who make their complete glasses at Gaze Optics.',
  cta: 'Claim the offer',
}

export const services = [
  {
    icon: 'scan-eye',
    title: 'Eye Testing',
    description: 'Comprehensive eye exams with modern equipment. Free with your complete glasses.',
  },
  {
    icon: 'glasses',
    title: 'Prescription Glasses',
    description: 'Precision lenses fitted to frames you love.',
  },
  {
    icon: 'sun',
    title: 'Sunglasses',
    description: 'UV-protected, polarised styles for bright days.',
  },
  {
    icon: 'focus',
    title: 'Contact Lenses',
    description: 'Professional fitting, trial lenses and aftercare.',
  },
  {
    icon: 'frame',
    title: 'Frame Selection',
    description: 'A guided, unhurried fitting for your face and style.',
  },
  {
    icon: 'aperture',
    title: 'Lens Consultation',
    description: 'Honest advice on coatings, tints and progressive designs.',
  },
  {
    icon: 'wrench',
    title: 'Repairs & Adjustments',
    description: 'Quick fixes, adjustments and re-fits for any frame.',
  },
]

export const lensGuide = {
  eyebrow: 'The Lens Guide',
  heading: 'Choosing the right lens',
  intro:
    'Every lens starts with your prescription — then we tailor the coatings and technologies to your daily life. Tap a lens to see what it does and who it suits.',
  note: 'General guidance — your optician at Gaze Optics will recommend the right combination for your prescription and lifestyle.',
  types: [
    {
      id: 'hard-coat',
      name: 'Hard Coat',
      tagline: 'Scratch-resistant protection for everyday wear',
      description:
        'A tough outer layer that shields lenses from the scratches of daily life — keys in pockets, glasses cases, and the occasional drop.',
      bestFor: ['Kids & active lifestyles', 'Anyone who wants longer-lasting lenses', 'Standard base protection for any pair'],
      visual: 'hardcoat',
    },
    {
      id: 'blue-cut',
      name: 'Blue Cut',
      tagline: 'Filters harsh screen light, gentler on the eyes',
      description:
        'Blocks a portion of high-energy blue light from screens and LED lighting, helping reduce digital eye strain and fatigue during long hours of work or study.',
      bestFor: ['Office & screen workers', 'Students & online learners', 'Night-time phone or laptop users'],
      visual: 'bluecut',
    },
    {
      id: 'photochromic',
      name: 'Photochromic',
      tagline: 'One pair that adapts — clear indoors, dark in sunlight',
      description:
        'Lenses that darken automatically in UV light and turn clear again indoors. Perfect if you move between indoor and outdoor throughout the day.',
      bestFor: ['Commuters & travellers', 'People who juggle indoor & outdoor', 'Anyone who wants one pair for everything'],
      visual: 'photochromic',
    },
    {
      id: 'polarized',
      name: 'Polarized',
      tagline: 'Glare-free vision for bright, reflective settings',
      description:
        'Filters out harsh glare from water, roads, and snow — giving crisp, comfortable vision in bright conditions. A favourite for drivers and outdoor enthusiasts.',
      bestFor: ['Drivers', 'Outdoor sports, fishing & cycling', 'Beach, river & mountain holidays'],
      visual: 'polarized',
    },
    {
      id: 'anti-reflective',
      name: 'Anti-Reflective',
      tagline: 'Crystal-clear clarity without distracting reflections',
      description:
        'Eliminates reflections on the lens surface for sharper vision, better night driving, and a cleaner look in photos and video calls.',
      bestFor: ['Night drivers', 'Frequent video calls & photography', 'Computer users', 'Anyone bothered by reflections'],
      visual: 'ar',
    },
    {
      id: 'progressive',
      name: 'Progressive',
      tagline: 'Distance to reading in one seamless lens',
      description:
        'A no-line multifocal lens that moves smoothly from distance to near vision — so you never have to switch between two pairs of glasses.',
      bestFor: ['Adults 40+ with presbyopia', 'People who need both near & distance', 'Anyone who dislikes bifocal lines'],
      visual: 'progressive',
    },
    {
      id: 'high-index',
      name: 'High-Index',
      tagline: 'Thin & light lenses for strong prescriptions',
      description:
        'Advanced materials with a higher refractive index, so strong prescriptions can be made noticeably thinner, lighter, and more comfortable.',
      bestFor: ['Strong prescriptions', 'Slim, rimless & fashion frames', 'Anyone who wants lighter glasses'],
      visual: 'highindex',
    },
  ],
  scenarios: ['Screen work', 'Outdoors & sun', 'Driving & night', 'Thin & light', 'Reading & near', 'Durability'],
  matrix: {
    'Hard Coat': ['helpful', 'helpful', 'helpful', 'helpful', 'helpful', 'strong'],
    'Blue Cut': ['strong', 'helpful', 'helpful', 'helpful', 'helpful', 'helpful'],
    'Photochromic': ['helpful', 'strong', 'helpful', 'helpful', 'helpful', 'helpful'],
    'Polarized': ['helpful', 'strong', 'strong', 'helpful', 'none', 'helpful'],
    'Anti-Reflective': ['strong', 'helpful', 'strong', 'helpful', 'strong', 'helpful'],
    'Progressive': ['helpful', 'helpful', 'helpful', 'helpful', 'strong', 'helpful'],
    'High-Index': ['helpful', 'helpful', 'helpful', 'strong', 'helpful', 'helpful'],
  },
}

export const experience = {
  eyebrow: 'The Showroom',
  heading: 'Eyewear as an experience, not a transaction',
  text: 'Great eyewear cannot be judged on a screen. Step in, try the frames, feel the materials — and let us guide you.',
  pillars: [
    {
      title: 'Curated Collections',
      text: 'A tight edit of frames chosen for quality and character.',
    },
    {
      title: 'Premium Brands',
      text: 'Hand-picked names known for craft and timeless design.',
    },
    {
      title: 'Personalized Fitting',
      text: 'The frame is fitted to your face, not the other way around.',
    },
    {
      title: 'In-Store Consultation',
      text: 'Take your time. No pressure, ever.',
    },
  ],
  // TODO: replace with the brands you actually carry
  brands: ['Lindberg', 'Barton Perreira', 'Moscot', 'Persol', 'Ray-Ban', 'Oakley', 'Tom Ford', 'Matsuda'],
  quote: {
    text: 'A frame is not an accessory. It becomes part of your face.',
    author: 'Gaze Optics',
  },
}

export const whyUs = {
  eyebrow: 'Why Gaze Optics',
  heading: 'Trusted by the people around you',
  text: 'Choosing an optical store is choosing who will look after your eyes. Here is why families, students, and professionals in our community choose Gaze Optics.',
  items: [
    {
      n: '01',
      title: 'Professional Service',
      text: 'A dedicated optician and trained eyewear consultants who treat every prescription with clinical care.',
    },
    {
      n: '02',
      title: 'Quality Lenses',
      text: 'Genuine, precision-ground lenses from trusted manufacturers — with honest advice on what is worth paying for.',
    },
    {
      n: '03',
      title: 'Personalized Attention',
      text: 'Unhurried appointments, clear explanations, and a fitting experience designed around you.',
    },
    {
      n: '04',
      title: 'Local & Trusted',
      text: 'A neighbourhood store in the heart of New Lamka that stands behind its work — adjustments, repairs, and aftercare long after your visit.',
    },
  ],
  // TODO: replace with real trust markers
  badges: [
    'Optician-led eye exams',
    'Modern testing equipment',
    'Personalized fittings',
    'Free adjustments on in-store frames',
  ],
}

/**
 * FAQ — common visitor questions, shown in the FAQ section and mirrored in
 * index.html as FAQPage structured data (keep both in sync when editing).
 */
export const faq = {
  eyebrow: 'Good to Know',
  heading: 'Questions, answered',
  text: 'Everything you might want to know before your visit. Anything else — just message us on WhatsApp.',
  items: [
    {
      q: 'Do I need an appointment for an eye test?',
      a: 'Walk-ins are always welcome. For eye exams and contact lens fittings, message us on WhatsApp to book ahead so we can give you our full attention.',
    },
    {
      q: 'Is the free eye test really free?',
      a: 'Yes — your comprehensive eye test is complimentary when you have your complete glasses made at Gaze Optics.',
    },
    {
      q: 'Where are you, and when are you open?',
      a: 'We are opposite KFC, Elim Veng, New Lamka, Churachandpur — 795006. Open Monday to Saturday, 10:00 AM to 5:00 PM. Closed on Sundays.',
    },
    {
      q: 'Can you repair or adjust glasses bought elsewhere?',
      a: 'Yes. Small adjustments, nose-pad and screw fixes are done on the spot. Larger repairs depend on the parts needed.',
    },
    {
      q: 'Do you fit contact lenses?',
      a: 'Yes — professional fitting with trial lenses, a follow-up, and clear care guidance.',
    },
    // TODO: confirm the turnaround times below with your lab — they can vary by lens type and supplier.
    {
      q: 'How long does it take to make my glasses?',
      a: 'Most single-vision glasses are ready the same day or the next day. Progressive, photochromic and high-index lenses may take a few extra days — we will tell you the exact time when you order.',
    },
  ],
}

export const locationInfo = {
  eyebrow: 'Visit Us',
  heading: 'Come see us in person',
  text: 'Walk-ins are welcome. Message us on WhatsApp to book ahead for eye exams and fittings.',
  // Real address — edit here if it ever changes.
  address: {
    line1: 'Opposite KFC, Elim Veng',
    line2: 'New Lamka, Churachandpur, Manipur — 795006',
  },
  map: {
    shortLink: 'https://maps.app.goo.gl/rYPn38XVWmwEEHqj9',
    // Verified via your short link — "GAZE Optics (new location)"
    placeName: 'GAZE Optics (new location)',
    lat: 24.3326984,
    lng: 93.6943591,
    embedUrl:
      'https://www.google.com/maps?q=GAZE+Optics+(new+location)&ll=24.3326984,93.6943591&z=16&output=embed',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=24.3326984,93.6943591',
  },
  // Real hours — Monday to Saturday 10:00–17:00, Sunday closed.
  // The site shows a live "Open now / Closed" badge computed from these.
  hours: [
    { days: 'Monday — Saturday', time: '10:00 AM — 5:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  /** Machine-readable schedule: [openDay (0=Sun … 6=Sat), openHour, closeHour]. */
  schedule: [
    { day: 1, open: 10, close: 17 },
    { day: 2, open: 10, close: 17 },
    { day: 3, open: 10, close: 17 },
    { day: 4, open: 10, close: 17 },
    { day: 5, open: 10, close: 17 },
    { day: 6, open: 10, close: 17 },
  ],
  /** Timezone of the store (Asia/Kolkata = IST). */
  timeZone: 'Asia/Kolkata',
  phoneDisplay: '+91 93780 72478',
  phoneHref: 'tel:+919378072478',
  whatsappDisplay: '+91 93780 72478',
  whatsappHref: 'https://wa.me/919378072478',
  email: '', // TODO: add an email address if you have one (not currently shown on the site)
  instagram: 'https://www.instagram.com/gaze.optics',
  instagramHandle: '@gaze.optics',
  // TODO: replace with your real Google write-review link.
  // Find your Place ID at https://developers.google.com/maps/documentation/places/web-service/place-id
  // then use: https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID
  // Until then this points at your Google Maps listing (customers can tap "Review").
  reviewUrl: 'https://maps.app.goo.gl/rYPn38XVWmwEEHqj9',
}

// Photos in public/img/gallery are placeholder imagery made for this design —
// replace them with your own store photos when you have them (see ASSETS.md).
// Drop your photo at public/img/gallery/<name>.jpg and set src to 'img/gallery/<name>.jpg'
// (relative path, no leading slash — required for GitHub Pages sub-path deployments).
export const gallery = [
  { title: 'The Showroom', tag: 'Interior', src: 'img/gallery/showroom.jpg', alt: 'Sunlit showroom with a wall of eyeglass frames, an oak bench and a green plant', tone: 'sand' },
  { title: 'The Frame Wall', tag: 'Eyewear', src: 'img/gallery/frame-wall.jpg', alt: 'Four neat rows of eyeglass frames on a cream wall above a wooden console and round mirror', tone: 'ink' },
  { title: 'Examination Room', tag: 'Eye Care', src: 'img/gallery/exam-suite.jpg', alt: 'Wooden trial lens set, occluder paddle and a framed eye chart on a warm desk', tone: 'brass' },
  { title: 'Lens & Craft', tag: 'Precision', src: 'img/gallery/lens-craft.jpg', alt: 'Round tortoiseshell glasses on cream paper, sunlight refracting through the lens', tone: 'olive' },
  { title: 'The Fitting Lounge', tag: 'Experience', src: 'img/gallery/fitting-lounge.jpg', alt: 'Arched mirror, oak stool and a side table with folded glasses in the fitting lounge', tone: 'bronze' },
  { title: 'Collections in Detail', tag: 'Sunglasses', src: 'img/gallery/collections.jpg', alt: 'Three tortoiseshell sunglasses resting on a travertine plinth in warm sunlight', tone: 'porcelain' },
]

export const contactSection = {
  eyebrow: 'Get In Touch',
  heading: 'We would love to see you',
  text: 'Questions about eye exams, lenses, or frames? Send us a message and we will get back to you — or simply walk in. The quickest way to reach us is WhatsApp.',
  // The form below opens WhatsApp with a pre-filled message (no backend).
  note: 'This form opens WhatsApp with your message pre-filled — no account needed.',
}

export const footer = {
  tagline: 'Your neighbourhood optical boutique for clear vision and beautiful frames.',
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/gaze.optics' },
  ],
  copyright: `© ${new Date().getFullYear()} Gaze Optics. All rights reserved.`,
  madeWith: 'Crafted with care in Churachandpur, Manipur.',
}

/**
 * Opening — "Open in Daylight" hero: the pill photo window and its copy.
 * Photos use relative paths (no leading slash) so they work on GitHub Pages.
 */
export const opening = {
  copy: 'A neighbourhood optical showroom in New Lamka. Comprehensive eye tests, precision lenses and hand-picked frames — chosen in person, fitted to you.',
  hint: 'Find your lens',
  slides: [
    'img/gallery/showroom.jpg',
    'img/gallery/hand-frames.jpg',
    'img/gallery/lens-craft.jpg',
    'img/gallery/frame-wall.jpg',
    'img/gallery/collections.jpg',
  ],
}

/** Chip icon names used by the lens slider. */
export type LensChipIcon =
  | 'screen' | 'book' | 'eye' | 'lamp' | 'moon' | 'sun' | 'route'
  | 'clock' | 'spark' | 'road' | 'wave' | 'shield' | 'layers'
  | 'user' | 'line' | 'comfort'

/**
 * Lens slider — the colour-flood lens explorer. Names and full descriptions
 * live in lensGuide.types above; each entry here adds the slider's colour,
 * short tagline and floating fact chips. Order matches the tab order.
 */
export const lensSlides: {
  id: string
  color: string
  tint: string
  filt: string
  tagline: string
  chips: [LensChipIcon, string][]
}[] = [
  {
    id: 'blue-cut',
    color: '#4f63a0',
    tint: 'rgba(64,96,214,.46)',
    filt: 'saturate(.82) hue-rotate(-6deg) brightness(.94)',
    tagline: 'Softens harsh screen light — for long days at the desk.',
    chips: [
      ['screen', 'Blocks screen glare'],
      ['book', 'For work & study'],
      ['eye', 'Gentler on the eyes'],
      ['lamp', 'Clear indoors'],
      ['moon', 'For night screens'],
    ],
  },
  {
    id: 'photochromic',
    color: '#9a6527',
    tint: 'rgba(120,78,20,.34)',
    filt: 'sepia(.34) saturate(1.06) brightness(.97)',
    tagline: 'Clear indoors, dark in sunlight — one pair that keeps up.',
    chips: [
      ['sun', 'Darkens in sunlight'],
      ['lamp', 'Clear indoors'],
      ['route', 'For commuters'],
      ['clock', 'One pair, all day'],
      ['spark', 'Reacts to UV'],
    ],
  },
  {
    id: 'polarized',
    color: '#3b7663',
    tint: 'rgba(18,88,68,.4)',
    filt: 'saturate(.68) contrast(1.08) brightness(.97)',
    tagline: 'Cuts glare from roads, water and bright sky.',
    chips: [
      ['road', 'Glare-free driving'],
      ['wave', 'For fishing & rides'],
      ['eye', 'Truer colours'],
      ['shield', 'UV protected'],
      ['sun', 'For outdoor days'],
    ],
  },
  {
    id: 'progressive',
    color: '#a35a4c',
    tint: 'rgba(160,80,60,.26)',
    filt: 'saturate(.86) sepia(.05)',
    tagline: 'Distance to reading in one seamless lens — no line.',
    chips: [
      ['eye', 'Near & far in one'],
      ['line', 'No bifocal line'],
      ['user', 'For 40 and over'],
      ['layers', 'Smooth focus change'],
      ['comfort', 'All-day comfort'],
    ],
  },
  {
    id: 'hard-coat',
    color: '#5c6654',
    tint: 'rgba(30,44,26,.38)',
    filt: 'saturate(.7) contrast(1.05) brightness(.93)',
    tagline: 'Everyday armour — a tough coat that shrugs off scratches.',
    chips: [
      ['shield', 'Scratch resistant'],
      ['spark', 'For active days'],
      ['user', 'Kids & teens'],
      ['clock', 'Everyday wear'],
      ['layers', 'Base protection'],
    ],
  },
  {
    id: 'anti-reflective',
    color: '#5a4e78',
    tint: 'rgba(64,44,110,.36)',
    filt: 'saturate(.78) hue-rotate(16deg) brightness(.95)',
    tagline: 'Crystal-clear clarity — no reflections in the way.',
    chips: [
      ['eye', 'Crystal-clear vision'],
      ['moon', 'Better night driving'],
      ['screen', 'Clean on calls'],
      ['spark', 'No reflections'],
      ['lamp', 'Sharper detail'],
    ],
  },
  {
    id: 'high-index',
    color: '#3a5566',
    tint: 'rgba(20,58,80,.4)',
    filt: 'saturate(.72) contrast(1.06) brightness(.95)',
    tagline: 'Thin and light — made for strong prescriptions.',
    chips: [
      ['layers', 'Thin & light'],
      ['eye', 'Strong prescriptions'],
      ['line', 'Slim frame ready'],
      ['comfort', 'More comfortable'],
      ['spark', 'Less edge thickness'],
    ],
  },
]
