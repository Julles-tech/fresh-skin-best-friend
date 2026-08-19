export const siteConfig = {
  legalName: "Fresh Skin Best Friend",
  tagline: "Holistic Esthetics, Rooted in Nature",
  founder: "Jasmine",
  domain: "freshskinbestfriend.com",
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
    instagram: "https://instagram.com/freshskinbestfriend",
    facebook: "https://facebook.com/freshskinbestfriend",
  },
  // Points at the in-site prototype booking page for now. Swap to the real
  // Acuity Scheduling owner URL (via NEXT_PUBLIC_ACUITY_URL) when that's
  // ready — every "Book" CTA site-wide reads from this one value.
  bookingUrl: process.env.NEXT_PUBLIC_ACUITY_URL || "/book",
};

export const navLinks = [
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    menu: [
      { label: "Facial Treatments", href: "/services#facial-treatments", blurb: "Custom, enzyme, oxygen & more" },
      { label: "Hair Removal", href: "/services#hair-removal-services", blurb: "Full-body wax menu" },
      { label: "Organic Skin Peel", href: "/services#organic-skin-peel", blurb: "Green PEEL® treatments" },
      { label: "View Full Menu", href: "/services", blurb: "Every service, one page" },
    ],
  },
  { label: "Bridal", href: "/bridal" },
  { label: "Membership", href: "/membership" },
  { label: "Shop", href: "/shop" },
  { label: "Testimonials", href: "/testimonials" },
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
