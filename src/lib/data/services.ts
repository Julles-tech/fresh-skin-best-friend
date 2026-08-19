export type Service = {
  id: string;
  name: string;
  duration: string;
  price: number;
  description: string;
};

export type AddOn = {
  id: string;
  name: string;
  duration: string;
  price: number;
};

export type ServiceCategory = {
  id: string;
  title: string;
  note?: string;
  items: Service[];
};

// Shared add-on definitions — reused across categories (same add-on, same
// price, offered on different service types), rather than duplicated.
const addOnChin: AddOn = { id: "addon-chin", name: "Chin Wax", duration: "+15 min", price: 13.0 };
const addOnExtendedChin: AddOn = {
  id: "addon-chin-extended",
  name: "Extended Chin Wax",
  duration: "+35 min",
  price: 27.0,
};
const addOnLeg: AddOn = { id: "addon-leg", name: "Leg Wax", duration: "+40 min", price: 52.0 };
const addOnSideburn: AddOn = { id: "addon-sideburn", name: "Sideburn Wax", duration: "+15 min", price: 13.0 };
const addOnEarCandling: AddOn = { id: "addon-ear-candling", name: "Ear Candling", duration: "+30 min", price: 33.38 };
const addOnEyebrow: AddOn = { id: "addon-eyebrow", name: "Eyebrow Wax", duration: "+15 min", price: 13.0 };
const addOnLip: AddOn = { id: "addon-lip", name: "Lip Wax", duration: "+15 min", price: 13.0 };
const addOnUnderarm: AddOn = { id: "addon-underarm", name: "Underarm Wax", duration: "+30 min", price: 36.0 };
const addOnDoubleExfoliation: AddOn = {
  id: "addon-double-exfoliation",
  name: "Double Exfoliation",
  duration: "+25 min",
  price: 40.0,
};
const addOnCharcuterie: AddOn = {
  id: "addon-charcuterie",
  name: "Small Charcuterie Box",
  duration: "+7 min",
  price: 65.0,
};
const addOnTurmeric: AddOn = {
  id: "addon-turmeric",
  name: "Turmeric Brightening Treatment",
  duration: "+20 min",
  price: 17.0,
};
const addOnVajacial: AddOn = { id: "addon-vajacial", name: "Vajacial", duration: "+45 min", price: 55.0 };

export const bodyTreatment: ServiceCategory = {
  id: "body-treatment",
  title: "Body Treatment",
  note: "Prices include tax and processing fees.",
  items: [
    {
      id: "body-back-facial",
      name: "Back Facial Treatment",
      duration: "1 hour",
      price: 165.0,
      description: "The facial your back has been asking for — clears congestion before tank-top season.",
    },
  ],
};
// No add-ons are currently configured for Body Treatment — confirm on the
// live booking page whether that's intentional or just not yet listed.
export const bodyTreatmentAddOns: AddOn[] = [];

export const eyebrowServices: ServiceCategory = {
  id: "eyebrow-services",
  title: "Eyebrow Services",
  note: "Prices include tax and processing fees.",
  items: [
    {
      id: "brow-wax",
      name: "Brow Wax",
      duration: "30 min",
      price: 14.47,
      description: "Clean, natural shaping.",
    },
    {
      id: "brow-wax-sculpt",
      name: "Brow Wax & Sculpt",
      duration: "35 min",
      price: 30.05,
      description: "A full shape-and-sculpt brow reset.",
    },
  ],
};
export const eyebrowServicesAddOns: AddOn[] = [
  addOnChin,
  addOnExtendedChin,
  addOnLeg,
  addOnSideburn,
  addOnEarCandling,
  addOnEyebrow,
  addOnLip,
  addOnUnderarm,
];

export const facialTreatments: ServiceCategory = {
  id: "facial-treatments",
  title: "Facial Treatments",
  note: "Every facial starts with a skin read, not a script — your treatment is built for what your skin needs that day. Prices include tax and processing fees.",
  items: [
    {
      id: "facial-60-custom",
      name: "60 Minute Custom Facial",
      duration: "1 hour",
      price: 92.36,
      description: "Cleanse, steam, extractions as needed, mask, and massage — tailored to your skin that day.",
    },
    {
      id: "facial-double-exfoliation",
      name: "Double Exfoliation Facial",
      duration: "50 min",
      price: 111.28,
      description: "Enzyme plus manual exfoliation for texture, tone, and next-level glow.",
    },
    {
      id: "facial-90-custom",
      name: "90 Minute Custom Facial",
      duration: "1 hr 30 min",
      price: 167.92,
      description: "The full ritual — extended massage, layered masking, and unhurried extraction time.",
    },
    {
      id: "facial-new-client",
      name: "New Client Facial + Consultation",
      duration: "30 min",
      price: 44.51,
      description: "A first-visit skin consultation paired with a focused facial and a home-care plan.",
    },
    {
      id: "facial-beard",
      name: "Beard Facial",
      duration: "50 min",
      price: 122.41,
      description: "Deep clean under the beard line — exfoliation, extractions, and a beard-safe massage.",
    },
    {
      id: "facial-childrens",
      name: "Children's Facial (Ages 3–12)",
      duration: "50 min",
      price: 55.64,
      description: "A gentle, giggle-friendly intro to skincare with kid-safe, non-toxic products.",
    },
    {
      id: "facial-microdermabrasion",
      name: "Microdermabrasion Facial Treatment",
      duration: "1 hr 15 min",
      price: 150.23,
      description: "Mechanical resurfacing to soften fine lines, sun damage, and rough texture.",
    },
    {
      id: "facial-enzyme",
      name: "Enzyme Facial Treatment",
      duration: "1 hr 15 min",
      price: 119.07,
      description: "A gentler, fruit-enzyme resurface — great for sensitive or first-timer skin.",
    },
    {
      id: "facial-oxygen-infusion",
      name: "Oxygen Infusion Facial",
      duration: "50 min",
      // Client-supplied figure was ambiguous — the booking page listed $133.54
      // but showed $127.97 in its own price breakdown. Using the listed
      // price; confirm with Jasmine before publishing. See CLAUDE.md.
      price: 133.54,
      description: "Pressurized oxygen pushes hydrating actives deep for an instant, event-ready glow.",
    },
    {
      id: "facial-ingrown-correction",
      name: "Ingrown Correction Treatment",
      duration: "1 hr 30 min",
      price: 171.2,
      description: "A dedicated treatment for chronic ingrowns and bumpy texture — calming, corrective, thorough.",
    },
  ],
};
export const facialTreatmentsAddOns: AddOn[] = [
  addOnChin,
  addOnEarCandling,
  addOnEyebrow,
  addOnSideburn,
  addOnUnderarm,
  addOnDoubleExfoliation,
  addOnExtendedChin,
  addOnLip,
  addOnCharcuterie,
];

export const hairRemovalServices: ServiceCategory = {
  id: "hair-removal-services",
  title: "Hair Removal Services",
  note: "Hard wax, gentle hands, and an esthetician who tells you the truth about how long to grow it out. Prices include tax and processing fees.",
  items: [
    {
      id: "wax-brazilian",
      name: "Brazilian Wax",
      duration: "45 min",
      price: 83.46,
      description: "Thorough, fast, and judgment-free.",
    },
    { id: "wax-leg", name: "Leg Wax", duration: "40 min", price: 61.87, description: "Hip to ankle." },
    { id: "wax-arm", name: "Arm Wax", duration: "40 min", price: 47.85, description: "Shoulder to wrist." },
    {
      id: "wax-inner-thigh",
      name: "Inner Thigh Wax",
      duration: "30 min",
      price: 33.05,
      description: "Chafe-season essential.",
    },
    { id: "wax-back", name: "Back Wax", duration: "45 min", price: 66.77, description: "Full back, done right." },
    { id: "wax-lip", name: "Lip Wax", duration: "10 min", price: 14.47, description: "Quick and precise." },
    { id: "wax-chin", name: "Chin Wax", duration: "10 min", price: 14.47, description: "Targeted and gentle." },
    {
      id: "wax-sideburn",
      name: "Sideburn Wax",
      duration: "15 min",
      price: 16.69,
      description: "Clean line, no irritation.",
    },
    {
      id: "wax-underarm",
      name: "Underarm Wax",
      duration: "20 min",
      price: 40.06,
      description: "Smooth for weeks, not days.",
    },
    { id: "wax-chest", name: "Chest Wax", duration: "37 min", price: 46.74, description: "Even, clean coverage." },
    {
      id: "wax-chin-extended",
      name: "Extended Chin Wax",
      duration: "40 min",
      price: 40.0,
      description: "A longer session for more thorough, lasting coverage.",
    },
  ],
};
export const hairRemovalAddOns: AddOn[] = [
  addOnTurmeric,
  addOnEarCandling,
  addOnEyebrow,
  addOnLip,
  addOnVajacial,
  addOnChin,
  addOnExtendedChin,
  addOnLeg,
  addOnUnderarm,
];

export const holisticTreatments: ServiceCategory = {
  id: "holistic-treatments",
  title: "Holistic Treatments",
  note: "Prices include tax and processing fees.",
  items: [
    {
      id: "holistic-ear-candling",
      name: "Ear Candling",
      duration: "30 min",
      price: 33.38,
      description: "A calming, old-world wax-studio ritual for the ears.",
    },
  ],
};
export const holisticTreatmentsAddOns: AddOn[] = [
  addOnChin,
  addOnExtendedChin,
  addOnLip,
  addOnEarCandling,
  addOnEyebrow,
  addOnSideburn,
];

export const organicSkinPeel: ServiceCategory = {
  id: "organic-skin-peel",
  title: "Organic Skin Peel Treatments",
  note: "A 100% natural, herbal Green PEEL® line — no harsh acids, just plant-powered renewal with real downtime results. Prices include tax and processing fees.",
  items: [
    {
      id: "peel-fresh-up",
      name: "GREEN PEEL: Fresh Up Facial Treatment",
      duration: "1 hr 30 min",
      price: 155.79,
      description: "The lightest touch — a brightening reset with little to no visible downtime.",
    },
    {
      id: "peel-energy",
      name: "GREEN PEEL: Energy Facial Treatment",
      duration: "1 hr 30 min",
      price: 217.0,
      description: "A deeper renewal for tired, congested, or unevenly toned skin.",
    },
    {
      id: "peel-classic",
      name: "GREEN PEEL: Classic Facial Treatment",
      duration: "1 hr 30 min",
      price: 332.73,
      description: "The original Green PEEL® protocol — for scarring, sun damage, and stubborn texture.",
    },
  ],
};
export const organicSkinPeelAddOns: AddOn[] = [addOnEarCandling, addOnSideburn];

// Add-ons shared across all three Bridal Experience services.
export const bridalAddOns: AddOn[] = [addOnEarCandling, addOnSideburn];

export const serviceCategories = [
  bodyTreatment,
  eyebrowServices,
  facialTreatments,
  hairRemovalServices,
  holisticTreatments,
  organicSkinPeel,
];
