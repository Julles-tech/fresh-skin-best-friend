export const siteConfig = {
  legalName: "Herban Skin Bar",
  tagline: "Your Fresh Skin Best Friend",
  founder: "Jasmine",
  founderFull: "Jasmine Herban",
  domain: "herbanskinbar.com",
  description:
    "Holistic, non-toxic facials, waxing, and organic peels in Flowood, MS — from a licensed esthetician and beekeeper who makes her own raw-honey skincare.",
  phone: "(601) 503-6494",
  phoneHref: "tel:+16015036494",
  email: "herbanskinbar@gmail.com",
  address: {
    line1: "1084 Flynt Drive, Suite 428",
    city: "Flowood",
    state: "MS",
    zip: "39232",
  },
  hours: [
    { day: "Monday", time: "Closed" },
    { day: "Tuesday", time: "10:00 AM – 7:00 PM" },
    { day: "Wednesday", time: "10:00 AM – 7:00 PM" },
    { day: "Thursday", time: "10:00 AM – 7:00 PM" },
    { day: "Friday", time: "10:00 AM – 7:00 PM" },
    { day: "Saturday", time: "10:00 AM – 5:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  social: {
    instagram: "https://instagram.com/herbanskinbar",
    facebook: "https://facebook.com/herbanskinbar",
  },
  // TODO: replace with the real Acuity Scheduling owner URL. Set NEXT_PUBLIC_ACUITY_URL
  // in .env.local — falls back to a mailto so the "Book" CTA is never dead in the meantime.
  bookingUrl:
    process.env.NEXT_PUBLIC_ACUITY_URL || "mailto:herbanskinbar@gmail.com?subject=Booking%20Request",
};

export const navLinks = [
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    menu: [
      { label: "Facials", href: "/services#facials", blurb: "Custom, enzyme, oxygen & more" },
      { label: "Green PEEL®", href: "/services#green-peel", blurb: "Organic peel line" },
      { label: "Waxing", href: "/services#waxing", blurb: "Full-body wax menu" },
      { label: "View Full Menu", href: "/services", blurb: "Every service, one page" },
    ],
  },
  { label: "Bridal", href: "/bridal" },
  { label: "Membership", href: "/membership" },
  { label: "Shop", href: "/shop" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Bridal Experience", href: "/bridal" },
  { label: "Membership", href: "/membership" },
  { label: "Shop", href: "/shop" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;
