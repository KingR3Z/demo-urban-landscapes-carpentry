export const client = {
  // Business Details
  name: "Urban Landscapes & Carpentry",
  tagline: "Landscaping | Carpentry",
  description: "Professional landscaping & carpentry services in Bournemouth, Dorset.",
  category: "Landscaping & Carpentry",
  yearEstablished: "2018",

  // Contact
  phone: "07539 536668",
  email: "info@urbanlandscapescarpentry.co.uk",
  website: "",

  // Location
  address: "Bournemouth",
  city: "Bournemouth",
  county: "Dorset",
  postcode: "",
  basedIn: "Bournemouth, Dorset",

  // People
  founderName: "Nicholas",
  founderSurname: "Hopkins",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "18",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Carpentry", description: "Bespoke garden structures, pergolas, raised beds and timber features.", icon: "shovel" },
    { title: "Decking & Fencing", description: "Quality timber and composite decking, fencing and gates.", icon: "wall" },
    { title: "Garden Design", description: "Creative garden designs tailored to your space and lifestyle.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio & Fencing" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder (extract real reviews via Chrome MCP separately)
  reviews: [
    { name: "Gabrielle Farmer", rating: 5, text: "Excellent service, we have had Clay and Cam in to do our garden and kitchen and both were finished to an exceptional standard! You will never meet 2 more hard working and dedicated lads who will make sure everything is done to an extremely high standard. Can't recommend enough!", date: "March 2024" },
    { name: "Rob McKenzie-Watkins", rating: 5, text: "Cameron and Clay have both worked closely with me over the last 2 years and I cannot recommend them enough. From help project managing to taking full charge of all carpentry throughout the build.", date: "March 2024" },
    { name: "Esta Ward", rating: 5, text: "Fantastic! What a breath of fresh air to have met Cameron and Clay! So professional, kind and thoughtful. The laminate flooring they laid is absolutely flawless. Beautiful job and they left everything spotless.", date: "March 2025" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Urban Landscapes & Carpentry | Landscaping & Carpentry in Bournemouth",
    description: "Professional landscaping & carpentry in Bournemouth, Dorset. 5-star rated with 18 Google reviews. Call for a free quote.",
  },
};
