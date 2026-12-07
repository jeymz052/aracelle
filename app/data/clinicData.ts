export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  headlineLead: string;
  headlineAccent: string;
  subcopy: string;
  badgeTitle: string;
  badgeSubtitle: string;
  badgeService: string;
}

export interface SignatureServiceCard {
  id: string;
  tabId: string;
  title: string;
  tagline: string;
  image: string;
  alt: string;
  bookingValue: string;
}

export interface TreatmentItem {
  name: string;
  detail: string;
  price: string;
}

export interface TreatmentColumn {
  title: string;
  items: TreatmentItem[];
}

export interface TreatmentCategory {
  id: string;
  label: string;
  shortDesc: string;
  cardTitle: string;
  cardDescription: string;
  ctaLabel: string;
  bookingValue: string;
  image: string;
  imageAlt: string;
  columns: TreatmentColumn[];
}

export interface PackagePlan {
  name: string;
  sessions: string;
  price: string;
  description: string;
  savings: string;
  bookingValue: string;
  featured?: boolean;
}

export interface BeforeAfterCase {
  caseNumber: string;
  title: string;
  treatment: string;
  sessions: string;
  beforeLabel: string;
  afterLabel: string;
  beforeNote: string;
  afterNote: string;
  summary: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  service: string;
  rating: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "signature-silk",
    image: "/images/hero_background_aracelle_signature_silk.jpeg",
    alt: "Aracelle signature silk portrait showcasing radiant skin",
    eyebrow: "Skin · Laser · Contouring · Wellness",
    headlineLead: "Elevate Your",
    headlineAccent: "Natural Beauty.",
    subcopy:
      "At Aracelle Aesthetic & Wellness Center, gentle clinical care meets warm hospitality. Personalized facials, Pico & Diode lasers, and non-invasive body contouring in Project 8, Quezon City.",
    badgeTitle: "Soft Opening: Exilis Ultra 360",
    badgeSubtitle: "3 Body Contouring Sessions for ₱2,499 (Save ₱501)",
    badgeService: "Exilis Ultra 360 (3 Sessions - ₱2,499)",
  },
  {
    id: "silk-duo",
    image: "/images/hero_background_signature_silk_duo.jpeg",
    alt: "Two glowing clients representing Aracelle personalized aesthetic care",
    eyebrow: "Korean Glass Skin · Pico & Carbon Laser",
    headlineLead: "Luminous Skin,",
    headlineAccent: "Quietly Refined.",
    subcopy:
      "Experience tailored skin rejuvenation, Hydra Glow facials, and precision Pico brightening designed for minimal downtime and effortless everyday radiance.",
    badgeTitle: "Carbon Laser Glow Package",
    badgeSubtitle: "5 Sessions + 5 Diamond Peel for ₱6,999 (Reg. ₱12,495)",
    badgeService: "Carbon Laser Glow (5 Sessions - ₱6,999)",
  },
  {
    id: "silk-girl-1",
    image: "/images/hero_background_signature_silk_girl_1.jpeg",
    alt: "Radiant glass-skin portrait after Aracelle laser brightening",
    eyebrow: "Pico Brightening · Diode Hair Removal",
    headlineLead: "Clearer Skin.",
    headlineAccent: "Brighter You.",
    subcopy:
      "Targeted pigmentation care, melasma laser therapy, and painless Diode hair removal performed by trained aesthetic specialists in a calm, hygienic suite.",
    badgeTitle: "Pico Underarm 4 + 1",
    badgeSubtitle: "5 Brightening Sessions for ₱3,196 (Soft Opening)",
    badgeService: "Laser & Hair Removal",
  },
  {
    id: "silk-girl-2",
    image: "/images/hero_background_signature_silk_girl_2.jpeg",
    alt: "Confident beauty portrait highlighting contoured jawline and glowing skin",
    eyebrow: "Exilis Ultra 360 · Exilift · Mesolipo",
    headlineLead: "Sculpted &",
    headlineAccent: "Naturally Lifted.",
    subcopy:
      "Firm skin, define your jawline, and contour stubborn areas with non-invasive Exilis & Exilift technology—zero surgery, zero downtime.",
    badgeTitle: "Exilift 3 + 1 Lift Special",
    badgeSubtitle: "4 Sculpting Sessions from ₱1,797 (Face, Chin, or Thighs)",
    badgeService: "Exilift 3+1 Package",
  },
  {
    id: "silk-girl-3",
    image: "/images/hero_background_signature_silk_girl_3.jpeg",
    alt: "Soft editorial portrait highlighting natural brows and lip blush artistry",
    eyebrow: "SPMU Artistry · PRP · Skin Renewal",
    headlineLead: "Effortless",
    headlineAccent: "Everyday Glow.",
    subcopy:
      "Wake up ready with 6D Microblading, Combi Brows, Lip Blush, and regenerative PRP & Korean Glass Skin programs crafted around your features.",
    badgeTitle: "Korean Glass Skin (5+2)",
    badgeSubtitle: "7 Sessions Complete Radiance Program for ₱9,995",
    badgeService: "PRP & Skin Renewal",
  },
];

export const QUICK_CATEGORIES = [
  { tabId: "facials", title: "Facials & Glow", icon: "sparkle" },
  { tabId: "lasers", title: "Pico & Melasma", icon: "laser" },
  { tabId: "lasers", title: "Diode Hair Removal", icon: "feather" },
  { tabId: "contour", title: "Body Contouring", icon: "contour" },
  { tabId: "spmu", title: "SPMU & Brows", icon: "brow" },
  { tabId: "renewal", title: "PRP & Glass Skin", icon: "drop" },
  { tabId: "renewal", title: "Warts Removal", icon: "shield" },
];

export const SIGNATURE_SERVICES: SignatureServiceCard[] = [
  {
    id: "sig-facials",
    tabId: "facials",
    title: "Facials & Glow",
    tagline: "Hydra Glow, Diamond Peel & Black Doll",
    image: "/images/hero_background_signature_silk_girl_1.jpeg",
    alt: "Facials and glass skin treatments at Aracelle",
    bookingValue: "Facials & Black Doll",
  },
  {
    id: "sig-lasers",
    tabId: "lasers",
    title: "Precision Lasers",
    tagline: "Pico Brightening, Carbon & Diode",
    image: "/images/hero_background_aracelle_signature_silk.jpeg",
    alt: "Precision laser skin brightening at Aracelle",
    bookingValue: "Laser & Hair Removal",
  },
  {
    id: "sig-contour",
    tabId: "contour",
    title: "Body Contouring",
    tagline: "Exilis Ultra 360, Exilift & Mesolipo",
    image: "/images/hero_background_signature_silk_girl_2.jpeg",
    alt: "Non-invasive body contouring at Aracelle",
    bookingValue: "Body Contouring",
  },
  {
    id: "sig-spmu",
    tabId: "spmu",
    title: "SPMU & Brows",
    tagline: "6D Microblading, Combi Brows & Lip Blush",
    image: "/images/hero_background_signature_silk_girl_3.jpeg",
    alt: "Semi-permanent makeup artistry at Aracelle",
    bookingValue: "SPMU & Brows",
  },
];

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  {
    id: "facials",
    label: "Facials & Black Doll",
    shortDesc: "Deep cleansing, exfoliation & brightening",
    cardTitle: "Facial & Black Doll Care",
    cardDescription:
      "Deep cleansing, gentle exfoliation, and brightening light therapy tailored to your complexion.",
    ctaLabel: "Book a Facial",
    bookingValue: "Facials & Black Doll",
    image: "/images/hero_background_signature_silk_girl_1.jpeg",
    imageAlt: "Radiant facial skin care at Aracelle",
    columns: [
      {
        title: "Signature Facials",
        items: [
          { name: "Basic Facial", detail: "Single session", price: "₱499" },
          {
            name: "Mermaid Facial",
            detail: "5+1: ₱3,495 · 10+2: ₱6,990",
            price: "₱699",
          },
          {
            name: "Diamond Peel",
            detail: "5+1: ₱3,995 · 10+2: ₱7,990",
            price: "₱799",
          },
          {
            name: "Signature Facial w/ PDT Light",
            detail: "5+1: ₱3,995 · 10+2: ₱7,990",
            price: "₱799",
          },
          {
            name: "Hydra Glow Facial",
            detail: "5+1: ₱6,495 · 10+2: ₱12,990",
            price: "₱1,299",
          },
          {
            name: "Acne Facial / Glycolic",
            detail: "5+1 from ₱6,000",
            price: "₱1,200",
          },
        ],
      },
      {
        title: "Black Doll Treatment",
        items: [
          {
            name: "Elbow",
            detail: "5+1: ₱2,495 · 10+2: ₱4,990",
            price: "₱499",
          },
          {
            name: "Knees",
            detail: "5+1: ₱2,995 · 10+2: ₱5,990",
            price: "₱599",
          },
          {
            name: "Underarms",
            detail: "5+1: ₱3,495 · 10+2: ₱6,990",
            price: "₱699",
          },
          {
            name: "Face",
            detail: "5+1: ₱4,495 · 10+2: ₱8,990",
            price: "₱899",
          },
          {
            name: "Groin / Bikini Line & Butt",
            detail: "5+1: ₱4,495 · 10+2: ₱8,990",
            price: "₱899",
          },
        ],
      },
    ],
  },
  {
    id: "lasers",
    label: "Laser & Hair Removal",
    shortDesc: "Pico, Carbon, Melasma & Diode",
    cardTitle: "Precision Laser Suite",
    cardDescription:
      "Targeted brightening for pigmentation, melasma, pore refinement, and smooth Diode hair removal.",
    ctaLabel: "Book Laser Session",
    bookingValue: "Laser & Hair Removal",
    image: "/images/hero_background_aracelle_signature_silk.jpeg",
    imageAlt: "Precision laser care at Aracelle",
    columns: [
      {
        title: "Skin Brightening Lasers",
        items: [
          {
            name: "Pico Brightening (Face)",
            detail: "Soft Opening · 4+1 Package: ₱3,996",
            price: "₱999",
          },
          {
            name: "Pico Underarm",
            detail: "Soft Opening · 4+1 Package: ₱3,196",
            price: "₱799",
          },
          {
            name: "Carbon Laser (Instant Glow)",
            detail: "5 Sessions + 5 Diamond Peel: ₱6,999",
            price: "₱2,499",
          },
          {
            name: "Melasma Laser Treatment",
            detail: "Reduces dark spots & stimulates collagen",
            price: "₱1,799",
          },
        ],
      },
      {
        title: "Diode Hair Removal",
        items: [
          {
            name: "Upper Lip",
            detail: "5+1: ₱1,995 · 10+2: ₱3,990",
            price: "₱399",
          },
          {
            name: "Underarms / Beard",
            detail: "5+1: ₱2,995 · 10+2: ₱5,990",
            price: "₱599",
          },
          {
            name: "Full Face",
            detail: "5+1: ₱3,995 · 10+2: ₱7,990",
            price: "₱799",
          },
          {
            name: "Half Legs / Arms",
            detail: "5+1 from ₱4,995",
            price: "₱999",
          },
          {
            name: "Full Legs / Brazilian",
            detail: "5+1: ₱7,495 · 10+2: ₱14,990",
            price: "₱1,499",
          },
        ],
      },
    ],
  },
  {
    id: "contour",
    label: "Body Contouring",
    shortDesc: "Exilis Ultra 360, Exilift & Mesolipo",
    cardTitle: "Lift, Tighten & Contour",
    cardDescription:
      "Non-invasive sculpting with Exilis Ultra 360, Exilift skin tightening, and Mesolipo with complimentary Exilis.",
    ctaLabel: "Book Contouring",
    bookingValue: "Body Contouring",
    image: "/images/hero_background_signature_silk_girl_2.jpeg",
    imageAlt: "Non-invasive body contouring at Aracelle",
    columns: [
      {
        title: "Exilis & Exilift",
        items: [
          {
            name: "Exilis Ultra 360 (3 Sessions)",
            detail: "15-min non-invasive sculpting · Save ₱501",
            price: "₱2,499",
          },
          {
            name: "Exilift Double Chin",
            detail: "3+1 Package (4 Sessions): ₱1,797",
            price: "₱599",
          },
          {
            name: "Exilift Face + Neck",
            detail: "3+1 Package (4 Sessions): ₱3,597",
            price: "₱1,199",
          },
          {
            name: "Exilift Thighs",
            detail: "3+1 Package (4 Sessions): ₱3,897",
            price: "₱1,299",
          },
        ],
      },
      {
        title: "Mesolipo w/ Free Exilis",
        items: [
          {
            name: "Aqualyx",
            detail: "5+1 Package (6 Sessions): ₱4,995",
            price: "₱999",
          },
          {
            name: "Lipovela",
            detail: "5+1 Package (6 Sessions): ₱5,699",
            price: "₱1,299",
          },
          {
            name: "Lemon Bottle",
            detail: "5+1 Package (6 Sessions): ₱8,999",
            price: "₱2,000",
          },
        ],
      },
    ],
  },
  {
    id: "spmu",
    label: "SPMU & Brows",
    shortDesc: "Microblading, Lip Blush & Removal",
    cardTitle: "SPMU Artistry",
    cardDescription:
      "Natural hair-stroke brows, misty ombre shading, lip tinting, and safe Pico brow tattoo removal.",
    ctaLabel: "Book SPMU Session",
    bookingValue: "SPMU & Brows",
    image: "/images/hero_background_signature_silk_girl_3.jpeg",
    imageAlt: "SPMU brow and lip artistry at Aracelle",
    columns: [
      {
        title: "Brows, Lips & Eyes",
        items: [
          {
            name: "6D Microblading",
            detail: "Ultra-realistic hair strokes",
            price: "₱1,999",
          },
          {
            name: "Ombre Powder Brows",
            detail: "Soft, misty makeup finish",
            price: "₱2,499",
          },
          {
            name: "Combi Brows",
            detail: "Microblading + powder shading",
            price: "₱2,999",
          },
          {
            name: "Lip Blush",
            detail: "Natural, long-lasting lip tint",
            price: "₱3,499",
          },
        ],
      },
      {
        title: "Glow & Brow Correction",
        items: [
          {
            name: "BB Glow Treatment",
            detail: "Radiant glass-skin finish",
            price: "₱1,999",
          },
          {
            name: "Derma Pen",
            detail: "Renew and refresh skin texture",
            price: "₱1,999",
          },
          {
            name: "Top / Lower Eyeliner",
            detail: "Effortless lash-line definition",
            price: "₱1,999",
          },
          {
            name: "Brow Tattoo Removal (Pico)",
            detail: "5+1 Package: ₱4,899",
            price: "₱999",
          },
        ],
      },
    ],
  },
  {
    id: "renewal",
    label: "PRP & Skin Renewal",
    shortDesc: "PRP, Glass Skin & Warts Removal",
    cardTitle: "Regenerative Skin Care",
    cardDescription:
      "Platelet-Rich Plasma collagen renewal, Korean Glass Skin programs, and gentle warts removal.",
    ctaLabel: "Book Renewal Session",
    bookingValue: "PRP & Skin Renewal",
    image: "/images/hero_background_signature_silk_duo.jpeg",
    imageAlt: "Regenerative PRP and Glass Skin care at Aracelle",
    columns: [
      {
        title: "PRP Treatment",
        items: [
          {
            name: "1 Session",
            detail: "Skin renewal to kickstart your glow",
            price: "₱2,500",
          },
          {
            name: "3 Sessions",
            detail: "Visible improvement in texture & tone",
            price: "₱4,999",
          },
          {
            name: "6+1 Sessions",
            detail: "Complete collagen rejuvenation",
            price: "₱8,999",
          },
        ],
      },
      {
        title: "Glass Skin & Warts Removal",
        items: [
          {
            name: "Korean Glass Skin (5+2)",
            detail: "7 sessions for radiant, smooth skin",
            price: "₱9,995",
          },
          {
            name: "Korean Glass Skin (10+3)",
            detail: "13 sessions full glow program",
            price: "₱19,999",
          },
          {
            name: "Unlimited Warts Removal",
            detail: "Face & Neck w/ Basic Facial (Reg. ₱10,000)",
            price: "₱1,999",
          },
        ],
      },
    ],
  },
];

export const SOFT_OPENING_PACKAGES: PackagePlan[] = [
  {
    name: "Exilis Ultra 360",
    sessions: "3 Sessions · 15 Mins Each",
    price: "₱2,499",
    description:
      "Non-invasive body contouring starter package for one specified area. Quick 15-minute sessions with zero downtime.",
    savings: "Save ₱501",
    bookingValue: "Exilis Ultra 360 (3 Sessions - ₱2,499)",
  },
  {
    name: "Carbon Laser Glow",
    sessions: "5 Sessions + 5 Diamond Peel",
    price: "₱6,999",
    description:
      "Includes signature T-zone cleansing, steam, vacuum, laser, White Glow or oil-control mask, and Glow Light Therapy.",
    savings: "Reg. ₱12,495",
    bookingValue: "Carbon Laser Glow (5 Sessions - ₱6,999)",
    featured: true,
  },
  {
    name: "Exilift 3 + 1 Lift",
    sessions: "4 Sessions (Face, Chin, or Thighs)",
    price: "₱1,797+",
    description:
      "Get 4 sessions for the price of 3. Firms skin, defines your jawline, and smooths texture with visible lift.",
    savings: "Save up to ₱1,299",
    bookingValue: "Exilift 3+1 Package",
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    caseNumber: "CASE 01",
    title: "Pico Underarm Brightening",
    treatment: "4+1 Pico Laser Package",
    sessions: "After 4 Gentle Sessions",
    beforeLabel: "PRE-TREATMENT",
    afterLabel: "AFTER 4 SESSIONS",
    beforeNote: "Uneven tone & post-shave hyperpigmentation",
    afterNote: "Visibly brighter, smoother underarm skin",
    summary:
      "Targeted picosecond pulses break down stubborn pigment without heat damage or downtime.",
  },
  {
    caseNumber: "CASE 02",
    title: "Combi Brows & Lip Blush",
    treatment: "SPMU Artistry",
    sessions: "Healed 6-Week Result",
    beforeLabel: "BEFORE",
    afterLabel: "HEALED RESULT",
    beforeNote: "Sparse brow tail & pale uneven lip border",
    afterNote: "Soft hair-strokes with natural rosy tint",
    summary:
      "Custom brow mapping and organic pigments tailored to complement warm Filipino skin tones.",
  },
  {
    caseNumber: "CASE 03",
    title: "Exilift Jawline & Contour",
    treatment: "Exilift 3+1 + Mesolipo",
    sessions: "After 1 Full Cycle",
    beforeLabel: "PRE-TREATMENT",
    afterLabel: "AFTER 4 SESSIONS",
    beforeNote: "Mild submental fullness & soft jawline",
    afterNote: "Defined contour & firmer skin elasticity",
    summary:
      "Non-invasive radiofrequency lifting paired with targeted fat-dissolving care.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "“Super clean clinic and accommodating staff. My Hydra Glow Facial left my skin feeling instantly refreshed without any redness.”",
    author: "Camille R.",
    service: "Facial",
    rating: "5.0 ★",
  },
  {
    quote:
      "“Booked the Pico Underarm 4+1 package during soft opening. Very gentle, quick sessions, and I already see a brighter tone.”",
    author: "Patricia M.",
    service: "Pico Laser",
    rating: "5.0 ★",
  },
  {
    quote:
      "“Loved my Combi Brows—looks so natural and effortless every morning. Easy to find along General Avenue in Project 8.”",
    author: "Andrea L.",
    service: "SPMU",
    rating: "5.0 ★",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do I book an appointment?",
    answer:
      "You can reserve a slot by texting, messaging on Viber, or WhatsApp at 0976-523-7371, or by submitting the inquiry form below. All visits are by appointment so we can dedicate full attention to your session.",
  },
  {
    question:
      "Do I need a consultation before a laser or contouring treatment?",
    answer:
      "Yes. Every new client receives a brief skin or body assessment before treatment to confirm suitability and customize settings for safe, optimal results.",
  },
  {
    question: "How do the 3+1, 4+1, and 5+1 packages work?",
    answer:
      "Packages apply to one selected treatment area and include complimentary bonus sessions (for example, 4 total sessions on 3+1 Exilift, or 6 total sessions on 5+1 Diode and Mesolipo).",
  },
  {
    question: "Where is Aracelle located?",
    answer:
      "We are located at Mezzanine 4-7 Apo Building, General Avenue, Project 8, Quezon City.",
  },
];
