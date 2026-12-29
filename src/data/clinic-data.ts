export type ServiceCategory =
  | "All"
  | "Preventive & General"
  | "Restorative & Implants"
  | "Cosmetic & Orthodontic"
  | "Specialised Care";

export type ServiceIconKey =
  | "scissors"
  | "shield-check"
  | "sparkles"
  | "activity"
  | "crown"
  | "sliders-horizontal"
  | "sun"
  | "layers"
  | "thermometer-snowflake"
  | "heart-pulse"
  | "wrench"
  | "baby"
  | "gem"
  | "zap"
  | "stethoscope";

export interface DentalService {
  id: string;
  name: string;
  shortDescription: string;
  category: Exclude<ServiceCategory, "All">;
  icon: ServiceIconKey;
}

export interface FeaturedTreatmentImage {
  src: string;
  alt: string;
}

export interface FeaturedTreatment {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
  gallery?: FeaturedTreatmentImage[];
  relatedService: string;
}

export interface WhyChooseFeature {
  id: string;
  title: string;
  description: string;
  icon: "grid" | "user-check" | "sparkles" | "users";
}

export const CLINIC_INFO = {
  name: "Aarokya Dental Care",
  tagline: "Dental Implant & Orthodontic Center",
  address: "Petrol Shed Lane, Nelliyaddy",
  phones: [
    { display: "074 070 2241", href: "tel:+94740702241" },
    { display: "075 975 9827", href: "tel:+94759759827" },
  ],
  email: "purushothaman22@gmail.com",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "Contact", href: "#contact" },
] as const;

export const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact Us", href: "#contact" },
] as const;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "All",
  "Preventive & General",
  "Restorative & Implants",
  "Cosmetic & Orthodontic",
  "Specialised Care",
];

/**
 * All 15 treatments from the Aarokya Dental Care clinic service board.
 */
export const DENTAL_SERVICES: DentalService[] = [
  {
    id: "tooth-extraction",
    name: "Tooth Extraction",
    shortDescription:
      "Careful removal of damaged or problematic teeth with attention to patient comfort.",
    category: "Preventive & General",
    icon: "scissors",
  },
  {
    id: "tooth-coloured-filling",
    name: "Tooth Coloured Filling",
    shortDescription:
      "Natural-looking composite restorations designed to blend seamlessly with your teeth.",
    category: "Restorative & Implants",
    icon: "shield-check",
  },
  {
    id: "cleaning-polishing",
    name: "Cleaning & Polishing",
    shortDescription:
      "Thorough scaling and polishing to remove plaque buildup and keep your smile fresh.",
    category: "Preventive & General",
    icon: "sparkles",
  },
  {
    id: "root-canal-treatment",
    name: "Root Canal Treatment",
    shortDescription:
      "Targeted treatment to address internal tooth infection and help preserve your natural tooth.",
    category: "Restorative & Implants",
    icon: "activity",
  },
  {
    id: "crown-bridge",
    name: "Crown & Bridge",
    shortDescription:
      "Custom dental restorations to strengthen worn teeth and replace missing teeth cleanly.",
    category: "Restorative & Implants",
    icon: "crown",
  },
  {
    id: "teeth-alignment-clip-treatment",
    name: "Teeth Alignment / Clip Treatment",
    shortDescription:
      "Orthodontic solutions to gradually guide teeth into a balanced, well-aligned smile.",
    category: "Cosmetic & Orthodontic",
    icon: "sliders-horizontal",
  },
  {
    id: "teeth-bleaching",
    name: "Teeth Bleaching",
    shortDescription:
      "In-clinic whitening treatments to brighten discoloured teeth and refresh your appearance.",
    category: "Cosmetic & Orthodontic",
    icon: "sun",
  },
  {
    id: "dental-implants",
    name: "Dental Implants",
    shortDescription:
      "Long-term tooth replacement options designed for natural appearance and everyday function.",
    category: "Restorative & Implants",
    icon: "layers",
  },
  {
    id: "tooth-sensitivity-treatment",
    name: "Tooth Sensitivity Treatment",
    shortDescription:
      "Focused care to identify the cause of sensitivity and ease discomfort from hot or cold foods.",
    category: "Preventive & General",
    icon: "thermometer-snowflake",
  },
  {
    id: "gum-treatment",
    name: "Gum Treatment",
    shortDescription:
      "Dedicated periodontal care aimed at maintaining healthy, firm, and comfortable gums.",
    category: "Preventive & General",
    icon: "heart-pulse",
  },
  {
    id: "tooth-fracture-management",
    name: "Tooth Fracture Management",
    shortDescription:
      "Prompt assessment and restorative care for chipped, cracked, or fractured teeth.",
    category: "Restorative & Implants",
    icon: "wrench",
  },
  {
    id: "paediatric-dental-treatment",
    name: "Paediatric Dental Treatment",
    shortDescription:
      "Gentle, reassuring dental visits tailored to children's developing teeth and oral habits.",
    category: "Specialised Care",
    icon: "baby",
  },
  {
    id: "tooth-jewel",
    name: "Tooth Jewel",
    shortDescription:
      "Subtle decorative tooth gems applied cleanly as a personal aesthetic accent for your smile.",
    category: "Cosmetic & Orthodontic",
    icon: "gem",
  },
  {
    id: "laser-treatment",
    name: "Laser Treatment",
    shortDescription:
      "Modern laser-assisted dental procedures supporting precise soft-tissue and clinical care.",
    category: "Specialised Care",
    icon: "zap",
  },
  {
    id: "gum-surgeries",
    name: "Gum Surgeries",
    shortDescription:
      "Specialised surgical gum care to address deeper periodontal concerns and restore gum health.",
    category: "Specialised Care",
    icon: "stethoscope",
  },
];

export const WHY_CHOOSE_FEATURES: WhyChooseFeature[] = [
  {
    id: "comprehensive-care",
    title: "Comprehensive Dental Care",
    description: "A range of dental treatments in one place.",
    icon: "grid",
  },
  {
    id: "personalised-attention",
    title: "Personalised Attention",
    description: "Care based on individual dental needs.",
    icon: "user-check",
  },
  {
    id: "modern-treatment",
    title: "Modern Treatment Options",
    description:
      "Access to different dental treatment approaches, including laser treatment.",
    icon: "sparkles",
  },
  {
    id: "care-every-smile",
    title: "Care for Every Smile",
    description: "Dental treatment options for adults and children.",
    icon: "users",
  },
];

export const FEATURED_TREATMENTS: FeaturedTreatment[] = [
  {
    id: "dental-implants",
    number: "01",
    title: "Dental Implants",
    subtitle: "Natural-Looking Tooth Replacement",
    description:
      "Missing teeth can affect both everyday chewing comfort and the confidence you feel when smiling. Dental implants offer a stable, thoughtfully planned replacement option designed to look and feel closely aligned with your natural teeth.",
    details: [
      "Individual consultation to evaluate oral health and suitability",
      "Designed to support single or multiple tooth replacements",
      "Careful shade and contour matching for a natural smile appearance",
    ],
    image: "/images/treatment-implants.jpg",
    imageAlt:
      "Dental implant consultation model and treatment planning at Aarokya Dental Care",
    gallery: [
      {
        src: "/images/treatment-implants.jpg",
        alt: "Dental implant consultation model and treatment planning at Aarokya Dental Care",
      },
      {
        src: "/images/implant 1.jpg",
        alt: "Dental implant clinical showcase view 1 at Aarokya Dental Care",
      },
      {
        src: "/images/implant 2.jpg",
        alt: "Dental implant clinical showcase view 2 at Aarokya Dental Care",
      },
      {
        src: "/images/implant 3.jpg",
        alt: "Dental implant clinical showcase view 3 at Aarokya Dental Care",
      },
      {
        src: "/images/implant 4.jpg",
        alt: "Dental implant clinical showcase view 4 at Aarokya Dental Care",
      },
      {
        src: "/images/implant 5.jpg",
        alt: "Dental implant clinical showcase view 5 at Aarokya Dental Care",
      },
    ],
    relatedService: "Dental Implants",
  },
  {
    id: "orthodontic-treatment",
    number: "02",
    title: "Orthodontic Treatment",
    subtitle: "Teeth Alignment & Clip Treatment",
    description:
      "Well-aligned teeth are easier to clean and contribute to a harmonious, confident smile. Our orthodontic and clip treatments are planned step by step to gently improve alignment for teenagers and adults alike.",
    details: [
      "Personalised alignment planning based on your bite and smile goals",
      "Suitable options for spacing, crowding, and alignment concerns",
      "Regular follow-up visits to guide steady, comfortable progress",
    ],
    image: "/images/treatment-orthodontics.jpg",
    imageAlt:
      "Confident smile showcasing well-aligned teeth through orthodontic treatment",
    gallery: [
      {
        src: "/images/treatment-orthodontics.jpg",
        alt: "Confident smile showcasing well-aligned teeth through orthodontic treatment",
      },
      {
        src: "/images/Orthodontic 1.jpg",
        alt: "Orthodontic treatment clinical showcase view 1 at Aarokya Dental Care",
      },
      {
        src: "/images/Orthodontic 2.jpg",
        alt: "Orthodontic treatment clinical showcase view 2 at Aarokya Dental Care",
      },
      {
        src: "/images/Orthodontic 3.jpg",
        alt: "Orthodontic treatment clinical showcase view 3 at Aarokya Dental Care",
      },
      {
        src: "/images/Orthodontic 4.jpg",
        alt: "Orthodontic treatment clinical showcase view 4 at Aarokya Dental Care",
      },
      {
        src: "/images/Orthodontic 5.jpg",
        alt: "Orthodontic treatment clinical showcase view 5 at Aarokya Dental Care",
      },
    ],
    relatedService: "Teeth Alignment / Clip Treatment",
  },
  {
    id: "root-canal-treatment",
    number: "03",
    title: "Root Canal Treatment",
    subtitle: "Preserving Your Natural Tooth",
    description:
      "When deep decay or injury reaches the inner pulp of a tooth, root canal treatment helps relieve discomfort while saving the natural tooth structure. We approach every visit calmly and explain each stage clearly.",
    details: [
      "Focused on addressing infection while retaining your natural tooth",
      "Careful cleaning, shaping, and sealing of the tooth canal",
      "Can be paired with a custom crown when additional strength is needed",
    ],
    image: "/images/treatment-root-canal.jpg",
    imageAlt:
      "Calm, attentive dentist examining a comfortable patient during dental care",
    gallery: [
      {
        src: "/images/treatment-root-canal.jpg",
        alt: "Calm, attentive dentist examining a comfortable patient during dental care",
      },
      {
        src: "/images/Root Canal 1.jpg",
        alt: "Root canal treatment clinical showcase view 1 at Aarokya Dental Care",
      },
      {
        src: "/images/Root Canal 2.jpg",
        alt: "Root canal treatment clinical showcase view 2 at Aarokya Dental Care",
      },
      {
        src: "/images/Root Canal 3.jpg",
        alt: "Root canal treatment clinical showcase view 3 at Aarokya Dental Care",
      },
      {
        src: "/images/Root Canal 4.jpg",
        alt: "Root canal treatment clinical showcase view 4 at Aarokya Dental Care",
      },
      {
        src: "/images/Root Canal 5.jpg",
        alt: "Root canal treatment clinical showcase view 5 at Aarokya Dental Care",
      },
    ],
    relatedService: "Root Canal Treatment",
  },
  {
    id: "teeth-whitening",
    number: "04",
    title: "Teeth Whitening",
    subtitle: "Brightening & Teeth Bleaching",
    description:
      "Everyday beverages and natural ageing can gradually dull tooth enamel. Professional teeth bleaching helps lift surface discolouration thoughtfully so your smile looks fresh, clean, and naturally radiant.",
    details: [
      "Clinical evaluation before whitening to check enamel and gum health",
      "Tailored approach to help achieve an even, natural-looking brightness",
      "Practical aftercare guidance to help maintain your brighter smile",
    ],
    image: "/images/whitening.jpg",
    imageAlt:
      "Luminous, natural bright smile representing professional teeth whitening care",
    gallery: [
      {
        src: "/images/treatment-whitening.jpg",
        alt: "Luminous, natural bright smile representing professional teeth whitening care",
      },
      {
        src: "/images/Teeth Whitening 1.jpg",
        alt: "Teeth whitening clinical showcase view 1 at Aarokya Dental Care",
      },
      {
        src: "/images/Teeth Whitening 2.jpg",
        alt: "Teeth whitening clinical showcase view 2 at Aarokya Dental Care",
      },
      {
        src: "/images/Teeth Whitening 3.jpg",
        alt: "Teeth whitening clinical showcase view 3 at Aarokya Dental Care",
      },
      {
        src: "/images/Teeth Whitening 4.jpg",
        alt: "Teeth whitening clinical showcase view 4 at Aarokya Dental Care",
      },
      {
        src: "/images/Teeth Whitening 5.jpg",
        alt: "Teeth whitening clinical showcase view 5 at Aarokya Dental Care",
      },
    ],
    relatedService: "Teeth Bleaching",
  },
  {
    id: "paediatric-dental-treatment",
    number: "05",
    title: "Paediatric Dental Treatment",
    subtitle: "Gentle Care for Growing Smiles",
    description:
      "Gentle, reassuring dental visits tailored to children's developing teeth and oral habits. We focus on making every appointment calm and positive so young patients feel comfortable while building healthy lifelong dental care routines.",
    details: [
      "Calm, child-friendly consultations designed to ease dental visits",
      "Preventive guidance for healthy tooth growth and daily brushing habits",
      "Gentle monitoring and care for milk teeth and emerging permanent teeth",
    ],
    image: "/images/paediatric 1.jpg",
    imageAlt:
      "Gentle paediatric dental care for children at Aarokya Dental Care",
    gallery: [
      {
        src: "/images/paediatric 1.jpg",
        alt: "Paediatric dental treatment clinical showcase view 1 at Aarokya Dental Care",
      },
      {
        src: "/images/paediatric 2.jpg",
        alt: "Paediatric dental treatment clinical showcase view 2 at Aarokya Dental Care",
      },
      {
        src: "/images/paediatric 3.jpg",
        alt: "Paediatric dental treatment clinical showcase view 3 at Aarokya Dental Care",
      },
      {
        src: "/images/paediatric 4.jpg",
        alt: "Paediatric dental treatment clinical showcase view 4 at Aarokya Dental Care",
      },
      {
        src: "/images/paediatric 5.jpg",
        alt: "Paediatric dental treatment clinical showcase view 5 at Aarokya Dental Care",
      },
    ],
    relatedService: "Paediatric Dental Treatment",
  },
];
