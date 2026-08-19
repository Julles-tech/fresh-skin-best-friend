export type Service = {
  name: string;
  duration: string;
  price: string;
  description: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  note?: string;
  items: Service[];
};

export const facials: ServiceCategory = {
  id: "facials",
  title: "Facials",
  note: "Every facial starts with a skin read, not a script — your treatment is built for what your skin needs that day.",
  items: [
    {
      name: "New Client + Consultation",
      duration: "75 min",
      price: "$95",
      description:
        "A first-visit deep dive: skin history, a full custom facial, and a home-care plan you can actually stick to.",
    },
    {
      name: "60-Minute Custom Facial",
      duration: "60 min",
      price: "$95",
      description: "Cleanse, steam, extractions as needed, mask, and massage — tailored to your skin that day.",
    },
    {
      name: "90-Minute Custom Facial",
      duration: "90 min",
      price: "$135",
      description: "The full ritual — extended massage, layered masking, and unhurried extraction time.",
    },
    {
      name: "Double Exfoliation Facial",
      duration: "60 min",
      price: "$110",
      description: "Enzyme plus manual exfoliation for texture, tone, and next-level glow.",
    },
    {
      name: "Microdermabrasion Facial",
      duration: "60 min",
      price: "$120",
      description: "Mechanical resurfacing to soften fine lines, sun damage, and rough texture.",
    },
    {
      name: "Enzyme Facial",
      duration: "45 min",
      price: "$85",
      description: "A gentler, fruit-enzyme resurface — great for sensitive or first-timer skin.",
    },
    {
      name: "Oxygen Infusion Facial",
      duration: "60 min",
      price: "$135",
      description: "Pressurized oxygen pushes hydrating actives deep for an instant, event-ready glow.",
    },
    {
      name: "Children's Facial",
      duration: "30 min",
      price: "$45",
      description: "Ages 3–12. A gentle, giggle-friendly intro to skincare with kid-safe, non-toxic products.",
    },
    {
      name: "Beard Facial",
      duration: "45 min",
      price: "$75",
      description: "Deep clean under the beard line — exfoliation, extractions, and a beard-safe massage.",
    },
    {
      name: "Back Facial",
      duration: "45 min",
      price: "$95",
      description: "The facial your back has been asking for — clears congestion before tank-top season.",
    },
  ],
};

export const greenPeel: ServiceCategory = {
  id: "green-peel",
  title: "Green PEEL® Organic Peels",
  note: "A 100% natural, herbal peel line — no harsh acids, just plant-powered renewal with real downtime results.",
  items: [
    {
      name: "Fresh Up Peel",
      duration: "45 min",
      price: "$120",
      description: "The lightest touch — a brightening reset with little to no visible downtime.",
    },
    {
      name: "Energy Peel",
      duration: "60 min",
      price: "$150",
      description: "A deeper renewal for tired, congested, or unevenly toned skin.",
    },
    {
      name: "Classic Peel",
      duration: "75 min",
      price: "$175",
      description: "The original Green PEEL® protocol — for scarring, sun damage, and stubborn texture.",
    },
  ],
};

export const waxing: ServiceCategory = {
  id: "waxing",
  title: "Waxing",
  note: "Hard wax, gentle hands, and an esthetician who tells you the truth about how long to grow it out.",
  items: [
    { name: "Eyebrow", duration: "15 min", price: "$18", description: "Clean, natural shaping." },
    { name: "Lip", duration: "10 min", price: "$13", description: "Quick and precise." },
    { name: "Chin", duration: "10 min", price: "$15", description: "Targeted and gentle." },
    { name: "Sideburn", duration: "10 min", price: "$18", description: "Clean line, no irritation." },
    { name: "Underarm", duration: "15 min", price: "$25", description: "Smooth for weeks, not days." },
    { name: "Half Arm", duration: "15 min", price: "$28", description: "Elbow to wrist." },
    { name: "Full Arm", duration: "25 min", price: "$40", description: "Shoulder to wrist." },
    { name: "Half Leg", duration: "25 min", price: "$42", description: "Knee down." },
    { name: "Full Leg", duration: "40 min", price: "$65", description: "Hip to ankle." },
    { name: "Inner Thigh", duration: "20 min", price: "$38", description: "Chafe-season essential." },
    { name: "Brazilian", duration: "30 min", price: "$68", description: "Thorough, fast, and judgment-free." },
    { name: "Back", duration: "30 min", price: "$83", description: "Full back, done right." },
    { name: "Chest", duration: "25 min", price: "$55", description: "Even, clean coverage." },
    {
      name: "Ingrown Correction Treatment",
      duration: "20 min",
      price: "$35",
      description: "For chronic ingrowns and bumpy texture between waxes.",
    },
    { name: "Ear Candling", duration: "30 min", price: "$60", description: "A calming, old-world wax ritual for the ears." },
  ],
};

export const serviceCategories = [facials, greenPeel, waxing];
