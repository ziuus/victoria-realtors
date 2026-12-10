export interface HeroSlide {
  src: string;
  alt: string;
  project: string;
  location: string;
}

export interface WhyPillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  highlight: string;
}

export interface JourneyStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
}

export interface Project {
  id: string;
  name: string;
  area: string;
  district: "Palakkad" | "Thrissur" | "Ottapalam" | "Trivandrum" | "Irinjalakuda";
  status: "Ongoing" | "Sold out";
  type: string;
  image: string;
  sqft?: string;
  price?: string;
  highlights: string[];
}

export interface Testimonial {
  name: string;
  project: string;
  rating: number;
  quote: string;
  tag?: string;
}

export interface BlogPost {
  id: string;
  date: string;
  readTime: string;
  location: string;
  title: string;
  excerpt: string;
  image: string;
  content: string[];
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/img/pranavam.jpg",
    alt: "Victoria Pranavam villa elevation",
    project: "Victoria Pranavam",
    location: "Kattayikonam, Trivandrum",
  },
  {
    src: "/img/madhavam.jpg",
    alt: "Victoria Madhavam gated villa",
    project: "Victoria Madhavam",
    location: "Edathara, Palakkad",
  },
  {
    src: "/img/samrruddhi.jpg",
    alt: "Victoria Samrruddhi villa",
    project: "Victoria Samrruddhi",
    location: "Ottapalam",
  },
  {
    src: "/img/himam.jpg",
    alt: "Victoria Himam villa",
    project: "Victoria Himam",
    location: "Mundur, Thrissur",
  },
  {
    src: "/img/sarovaram.jpg",
    alt: "Victoria Sarovaram gated community entrance",
    project: "Victoria Sarovaram",
    location: "Ambalapara, Ottapalam",
  },
];

export const STATS = [
  { value: 20, suffix: "+", label: "Years in real estate" },
  { value: 14, suffix: "+", label: "Ongoing projects" },
  { value: 8, suffix: "+", label: "Projects sold out" },
  { value: 1000, suffix: "+", label: "Happy families" },
];

export const WHY_PILLARS: WhyPillar[] = [
  {
    id: "quality",
    index: "01",
    title: "Quality",
    summary: "High-end materials from global brands and stringent safety standards.",
    detail:
      "Every foundation, structural slab, waterproofing layer, and electrical conduit is inspected against multi-stage engineering checklists using certified materials built for Kerala's monsoon and sun.",
    image: "/img/quality.jpg",
    highlight: "ISO-grade material & structural checks",
  },
  {
    id: "service",
    index: "02",
    title: "Service",
    summary: "20+ years of experience and one of the most trusted names down South.",
    detail:
      "From your first site walkthrough to customising interior layouts and tracking construction milestones, one dedicated relationship manager stays accountable throughout.",
    image: "/img/service.jpg",
    highlight: "Dedicated single-point relationship team",
  },
  {
    id: "price",
    index: "03",
    title: "Price",
    summary: "Quality living spaces at affordable rates, with ownership made hassle-free.",
    detail:
      "Transparent milestone-linked pricing with zero hidden escalations—structured so families get gated-community architecture at honest value.",
    image: "/img/price.jpg",
    highlight: "Zero hidden cost, stage-linked billing",
  },
  {
    id: "gated",
    index: "04",
    title: "Gated communities",
    summary: "Safe, secure villa communities with landscaped greens and amenities.",
    detail:
      "24/7 manned entry, perimeter security, wide paved internal avenues, children's play parks, and serene neighbourhood planning across Palakkad, Thrissur, and Ottapalam.",
    image: "/img/sarovaram.jpg",
    highlight: "24/7 security & landscaped avenues",
  },
  {
    id: "loans",
    index: "05",
    title: "Loans & NRI support",
    summary: "Banking partners, EMI calculator, loan eligibility & dedicated NRI desk.",
    detail:
      "Pre-approved legal titles with leading nationalised and private banks plus end-to-end Power of Attorney and video-update support for NRI buyers across the Gulf, Europe, and US.",
    image: "/img/himam.jpg",
    highlight: "Pre-approved bank titles & NRI desk",
  },
  {
    id: "aftersales",
    index: "06",
    title: "After-sales care",
    summary: "On-time key handing over and dedicated post-sales service for every family.",
    detail:
      "Handover is the start of our relationship. Our post-handover maintenance and warranty team handles snags, society setup, and ongoing community upkeep promptly.",
    image: "/img/madhavam.jpg",
    highlight: "On-time keys & post-handover warranty",
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    step: "01",
    title: "Choose your community",
    subtitle: "Shortlist location & villa plan",
    description:
      "Browse gated villa communities across Palakkad, Ottapalam, and Thrissur. Compare plot sizes, 3 BHK / 4 BHK layouts, and neighbourhood connectivity.",
    deliverable: "Curated shortlist & floor plans",
  },
  {
    step: "02",
    title: "Visit the site",
    subtitle: "Walk the land & model villas",
    description:
      "Our team walks you through available plots, ongoing construction quality, internal roads, and community amenities—in person or via live NRI video tour.",
    deliverable: "Guided site & specification tour",
  },
  {
    step: "03",
    title: "Clear paperwork",
    subtitle: "Transparent pricing & bank loans",
    description:
      "Lock your plot with an itemised cost sheet, pre-approved bank loan processing, EMI planning, and dedicated NRI legal & registration assistance.",
    deliverable: "Title verification & loan sanction",
  },
  {
    step: "04",
    title: "Handover",
    subtitle: "Keys & lifelong after-sales care",
    description:
      "Receive your keys on schedule after joint quality sign-off, backed by Victoria's dedicated post-sales service team for every family.",
    deliverable: "On-time key handover & warranty",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "sowbarnika",
    name: "Victoria Sowbarnika",
    area: "Kannadi",
    district: "Palakkad",
    status: "Ongoing",
    type: "Gated villas",
    image: "/img/sowbarnika.jpg",
    sqft: "1,650 – 2,200 sq ft",
    price: "Enquire for pricing",
    highlights: ["24/7 Gated Security", "Wide Paved Roads", "NH-544 Connectivity"],
  },
  {
    id: "naadham",
    name: "Victoria Naadham",
    area: "Kannanur",
    district: "Palakkad",
    status: "Ongoing",
    type: "Gated villas",
    image: "/img/naadham.jpg",
    sqft: "1,500 – 2,100 sq ft",
    price: "Enquire for pricing",
    highlights: ["Landscaped Park", "Borewell & Municipal Water", "Vaastu Compliant"],
  },
  {
    id: "nayanam",
    name: "Victoria Nayanam",
    area: "Edathara",
    district: "Palakkad",
    status: "Ongoing",
    type: "Gated villas",
    image: "/img/nayanam.jpg",
    sqft: "1,600 – 2,250 sq ft",
    price: "Enquire for pricing",
    highlights: ["Quiet Residential Enclave", "Club Space", "Underground Cabling"],
  },
  {
    id: "madhavam",
    name: "Victoria Madhavam",
    area: "Edathara",
    district: "Palakkad",
    status: "Ongoing",
    type: "Gated villas",
    image: "/img/madhavam.jpg",
    sqft: "1,750 – 2,400 sq ft",
    price: "Enquire for pricing",
    highlights: ["Contemporary Elevation", "Children's Play Area", "Bank Loan Approved"],
  },
  {
    id: "sangeetham",
    name: "Victoria Sangeetham",
    area: "Pallatheri",
    district: "Palakkad",
    status: "Ongoing",
    type: "Gated villas",
    image: "/img/sangeetham.jpg",
    sqft: "1,550 – 2,050 sq ft",
    price: "Enquire for pricing",
    highlights: ["Close to Palakkad Town", "Compound Wall", "24hr Security"],
  },
  {
    id: "shisiram",
    name: "Victoria Shisiram",
    area: "Dhoni",
    district: "Palakkad",
    status: "Ongoing",
    type: "Gated villas",
    image: "/img/shisiram.jpeg",
    sqft: "1,800 – 2,500 sq ft",
    price: "Enquire for pricing",
    highlights: ["Hill-View Backdrop", "Lush Greenery", "Customisable Interiors"],
  },
  {
    id: "swasthika",
    name: "Victoria Swasthika",
    area: "Sreekrishnapuram",
    district: "Ottapalam",
    status: "Ongoing",
    type: "Gated villas",
    image: "/img/swasthika.jpeg",
    sqft: "1,600 – 2,150 sq ft",
    price: "Enquire for pricing",
    highlights: ["Heritage Neighbourhood", "Rainwater Harvesting", "Gated Entry"],
  },
  {
    id: "udayam",
    name: "Victoria Udayam",
    area: "Vaniyamkulam",
    district: "Ottapalam",
    status: "Ongoing",
    type: "Gated villas",
    image: "/img/udayam.jpg",
    sqft: "1,650 – 2,200 sq ft",
    price: "Enquire for pricing",
    highlights: ["Highway Access", "Family Park", "NRI Friendly Process"],
  },
  {
    id: "nivedhiyam",
    name: "Victoria Nivedhiyam",
    area: "Varode",
    district: "Ottapalam",
    status: "Ongoing",
    type: "Gated villas",
    image: "/img/nivedhiyam.jpg",
    sqft: "1,550 – 2,100 sq ft",
    price: "Enquire for pricing",
    highlights: ["Serene Plot Layout", "Solar Street Lights", "Quality Fixtures"],
  },
  {
    id: "sarovaram",
    name: "Victoria Sarovaram",
    area: "Ambalapara",
    district: "Ottapalam",
    status: "Ongoing",
    type: "Gated villas",
    image: "/img/sarovaram.jpg",
    sqft: "1,750 – 2,400 sq ft",
    price: "Enquire for pricing",
    highlights: ["Grand Entrance Arch", "Landscaped Greens", "Senior-Friendly Walkways"],
  },
  {
    id: "himam",
    name: "Victoria Himam",
    area: "Mundur",
    district: "Thrissur",
    status: "Ongoing",
    type: "Gated villas",
    image: "/img/himam.jpg",
    sqft: "2,000 – 4,000 sq ft",
    price: "₹96.5 Lakhs – ₹1.5 Cr",
    highlights: ["Premium 3 & 4 BHK Villas", "Thrissur Cultural Belt", "High Appreciation"],
  },
  {
    id: "dhivyam",
    name: "Victoria Dhivyam",
    area: "Avannur",
    district: "Thrissur",
    status: "Ongoing",
    type: "Gated villas",
    image: "/img/dhivyam.jpg",
    sqft: "1,850 – 2,600 sq ft",
    price: "Enquire for pricing",
    highlights: ["Gated Community", "Ample Natural Ventilation", "Pre-Approved Loans"],
  },
  {
    id: "pranavam",
    name: "Victoria Pranavam",
    area: "Kattayikonam",
    district: "Trivandrum",
    status: "Sold out",
    type: "Luxury villas",
    image: "/img/pranavam.jpg",
    sqft: "3,500 sq ft",
    price: "₹1 Cr onwards",
    highlights: ["Delivered Flagship", "3,500 sq ft Villas", "100% Occupied"],
  },
  {
    id: "swaram",
    name: "Victoria Swaram",
    area: "Thrissur",
    district: "Thrissur",
    status: "Sold out",
    type: "Gated villas",
    image: "/img/swaram.jpg",
    sqft: "Completed Community",
    price: "Sold out",
    highlights: ["Delivered On Time", "Active Residents Association"],
  },
  {
    id: "tanima",
    name: "Victoria Tanima",
    area: "Thrissur",
    district: "Thrissur",
    status: "Sold out",
    type: "Gated villas",
    image: "/img/tanima.jpg",
    sqft: "Completed Community",
    price: "Sold out",
    highlights: ["Delivered On Time", "Thriving Family Enclave"],
  },
  {
    id: "vandhanam",
    name: "Victoria Vandhanam",
    area: "Thrissur",
    district: "Thrissur",
    status: "Sold out",
    type: "Gated villas",
    image: "/img/vandhanam.jpg",
    sqft: "Completed Community",
    price: "Sold out",
    highlights: ["Delivered On Time", "Landscaped Common Areas"],
  },
  {
    id: "punyam",
    name: "Victoria Punyam",
    area: "Irinjalakuda",
    district: "Irinjalakuda",
    status: "Sold out",
    type: "Gated villas",
    image: "/img/punyam.jpg",
    sqft: "Completed Community",
    price: "Sold out",
    highlights: ["Delivered On Time", "Irinjalakuda Landmark"],
  },
  {
    id: "samrruddhi",
    name: "Victoria Samrruddhi",
    area: "Ottapalam",
    district: "Ottapalam",
    status: "Sold out",
    type: "Gated villas",
    image: "/img/samrruddhi.jpg",
    sqft: "Completed Community",
    price: "Sold out",
    highlights: ["Delivered On Time", "100% Handed Over"],
  },
  {
    id: "spandhanam",
    name: "Victoria Spandhanam",
    area: "Palakkad",
    district: "Palakkad",
    status: "Sold out",
    type: "Gated villas",
    image: "/img/spandhanam.jpeg",
    sqft: "Completed Community",
    price: "Sold out",
    highlights: ["Delivered On Time", "Palakkad Landmark"],
  },
  {
    id: "prarthana",
    name: "Victoria Prarthana",
    area: "Palakkad",
    district: "Palakkad",
    status: "Sold out",
    type: "Gated villas",
    image: "/img/prarthana.jpg",
    sqft: "Completed Community",
    price: "Sold out",
    highlights: ["Delivered On Time", "Happy Resident Community"],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Mr. Abhilash Das",
    project: "Victoria Tanima, Thrissur",
    rating: 5,
    quote:
      "From the first site visit to key handover, everything was transparent. The villa quality and finishing exceeded what we expected.",
  },
  {
    name: "Mr. Syamkumar S & Mrs. Tara B",
    project: "Victoria Ashirvaad, Ottapalam",
    rating: 5,
    quote:
      "A safe, well-planned gated community and a team that kept every promise on timeline. We are very happy with our home.",
  },
  {
    name: "Mr. Rahul & Mrs. Vidhya",
    project: "Victoria Ushas, Palakkad",
    rating: 5,
    quote:
      "Loan support and paperwork were handled smoothly, so we could focus on choosing our villa. Highly recommended.",
  },
  {
    name: "Mrs. Athira Raghunathan",
    project: "Victoria Tanima, Thrissur",
    rating: 5,
    quote:
      "Great location, beautiful landscaping and genuinely helpful after-sales care. It truly feels like a community.",
  },
  {
    name: "Mr. Anoop Menon",
    project: "Victoria Madhavam, Edathara",
    rating: 5,
    quote:
      "Fair pricing, quality materials and no hidden surprises. Victoria made buying our first home stress-free.",
  },
  {
    name: "Mr. Jibin & Mrs. Neethu",
    project: "Victoria Himam, Palakkad",
    rating: 4,
    quote:
      "The team walked us through every plot and amenity patiently. Construction quality is solid and the layout is well thought out.",
  },
  {
    name: "Mr. Faisal K",
    project: "Victoria Sarovaram, Thrissur",
    rating: 5,
    tag: "NRI Homeowner",
    quote:
      "Buying from abroad felt safe thanks to their NRI support and regular updates. Everything was on time.",
  },
];

export const BLOGS: BlogPost[] = [
  {
    id: "nalukettu-ottapalam",
    date: "24 Jan 2025",
    readTime: "4 min read",
    location: "Ottapalam",
    title: "Nalukettu House for Sale in Ottapalam",
    excerpt:
      "Discover how traditional Kerala courtyard architecture blends seamlessly with modern gated-community security in Ottapalam.",
    image: "/img/blog-ottapalam.png",
    content: [
      "Ottapalam has long been celebrated as Kerala's cultural heartland—defined by Bharathapuzha riverbanks, heritage estates, and serene residential pockets. Today's homebuyers want the soul of a traditional Nalukettu without sacrificing gated security, paved access, and modern plumbing or electrical standards.",
      "In a thoughtfully adapted Nalukettu villa, the central nadumuttam (courtyard) acts as a natural thermal chimney—drawing warm air upward and inviting soft daylight deep into living rooms while keeping interiors noticeably cooler through Palakkad and Ottapalam summers.",
      "Across our Ottapalam communities—including Victoria Swasthika, Udayam, Nivedhiyam, and Sarovaram—families can choose timeless pitched roofs, laterite-inspired textures, and generous verandahs backed by clear land titles and bank loan approvals.",
    ],
  },
  {
    id: "nalukettu-thrissur",
    date: "24 Jan 2025",
    readTime: "5 min read",
    location: "Thrissur",
    title:
      "Nalukettu House for Sale in Thrissur: Embrace Kerala's Timeless Architecture",
    excerpt:
      "Why Thrissur families and NRI buyers are choosing heritage-inspired villas inside managed gated enclaves.",
    image: "/img/blog-thrissur.png",
    content: [
      "Thrissur blends deep cultural roots with rapid urban growth, top schools, and medical infrastructure. Yet standalone heritage plots often come with maintenance headaches and security concerns—especially for families living overseas.",
      "Modern Nalukettu-inspired villas inside Victoria's Thrissur communities give you the best of both worlds: signature wooden detailing, cross-ventilated living spaces, and sit-outs designed for monsoon evenings, paired with 24/7 gated entry and community upkeep.",
      "Before booking in Thrissur, always verify clear patta/title documentation, rainwater drainage gradients, and bank pre-approvals. Our Thrissur team assists with complete legal transparency and stage-wise construction walkthroughs.",
    ],
  },
  {
    id: "nalukettu-palakkad",
    date: "24 Jan 2025",
    readTime: "4 min read",
    location: "Palakkad",
    title:
      "Nalukettu House for Sale in Palakkad: Own a Slice of Kerala's Heritage",
    excerpt:
      "From Edathara to Dhoni, explore what makes Palakkad one of Kerala's highest-value destinations for gated villa living.",
    image: "/img/blog-palakkad.png",
    content: [
      "With strong highway connectivity to Coimbatore, Kochi, and Thrissur, Palakkad has emerged as a preferred destination for both end-use families and long-term villa investors. Land value remains accessible compared to tier-1 metros, while gated communities offer an elevated lifestyle.",
      "When evaluating a villa in Palakkad, pay close attention to groundwater reliability, cross-ventilation orientation, roof insulation, and proximity to schools and hospitals along the Kannadi, Edathara, and Dhoni corridors.",
      "With over 20 years of local presence and 1,000+ happy families, Victoria Realtors crafts Palakkad communities built for multi-generational living.",
    ],
  },
];

export const BANK_PRESETS = [
  { name: "SBI Home Loan", rate: 8.4 },
  { name: "HDFC Bank", rate: 8.55 },
  { name: "Federal Bank", rate: 8.65 },
  { name: "Axis Bank", rate: 8.75 },
];

export const NRI_FAQS = [
  {
    q: "Can NRIs buy a gated community villa in Kerala?",
    a: "Yes. NRIs and OCIs can purchase residential villas in India under FEMA guidelines using NRE/NRO/FCNR accounts or pre-approved Indian home loans.",
  },
  {
    q: "Do I need to travel to Kerala for registration?",
    a: "No. You can execute a Special Power of Attorney (PoA) attested by the Indian Embassy/Consulate in your country of residence, and our legal desk coordinates the entire registration.",
  },
  {
    q: "How do I track construction progress from abroad?",
    a: "Every NRI buyer receives scheduled photo/video walkthroughs, milestone invoices, and direct WhatsApp updates from a dedicated relationship manager.",
  },
];

export const CONTACT_INFO = {
  phoneDisplay: "+91 91591 65893",
  phoneHref: "tel:+919159165893",
  whatsappNumber: "919159165893",
  email: "enquiry@victoriarealtors.in",
  address:
    "Victoria Realtors, Near Head Post Office, Mettupalayam Street, Palakkad - 678001",
  instagram: "https://www.instagram.com/victoriarealtors/",
  mapEmbed:
    "https://www.google.com/maps?q=Victoria+Realtors+Mettupalayam+Street+Palakkad&output=embed",
};
