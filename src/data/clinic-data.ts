export interface PhoneContact {
  display: string;
  href: string;
}

export interface ClinicInfo {
  name: string;
  tagline: string;
  locationShort: string;
  address: string;
  phones: readonly PhoneContact[];
  email: string;
  emailHref: string;
  mapsUrl: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export type ServiceCategory =
  | "All"
  | "Preventive & General"
  | "Restorative & Implants"
  | "Cosmetic & Orthodontic"
  | "Specialised Care";

export type ServiceIconName =
  | "ShieldMinus"
  | "Layers"
  | "Sparkles"
  | "Activity"
  | "Crown"
  | "Smile"
  | "Sun"
  | "ShieldPlus"
  | "ThermometerSnowflake"
  | "HeartPulse"
  | "ShieldCheck"
  | "Baby"
  | "Gem"
  | "Zap"
  | "Stethoscope";

export interface DentalService {
  id: string;
  number: string;
  title: string;
  description: string;
  category: Exclude<ServiceCategory, "All">;
  icon: ServiceIconName;
}

export type WhyChooseIconName =
  | "Stethoscope"
  | "HeartHandshake"
  | "Sparkles"
  | "Smile";

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: WhyChooseIconName;
}

export interface FeaturedTreatment {
  id: string;
  number: string;
  subtitle: string;
  title: string;
  description: string;
  highlights: readonly [string, string, string];
  image: string;
  imageAlt: string;
}

export const CLINIC_INFO: ClinicInfo = {
  name: "Aarokya Dental Care",
  tagline: "Dental Implant & Orthodontic Center",
  locationShort: "Nelliyaddy",
  address: "Petrol Shed Lane, Nelliyaddy",
  phones: [
    { display: "074 070 2241", href: "tel:+94740702241" },
    { display: "075 975 9827", href: "tel:+94759759827" },
  ],
  email: "purushothaman22@gmail.com",
  emailHref: "mailto:purushothaman22@gmail.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Aarokya%20Dental%20Care%2C%20Petrol%20Shed%20Lane%2C%20Nelliyaddy",
};

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "Contact", href: "#contact" },
];

export const FOOTER_QUICK_LINKS: readonly NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact Us", href: "#contact" },
];

export const SERVICE_CATEGORIES: readonly ServiceCategory[] = [
  "All",
  "Preventive & General",
  "Restorative & Implants",
  "Cosmetic & Orthodontic",
  "Specialised Care",
];

export const SERVICES: readonly DentalService[] = [
  {
    id: "tooth-extraction",
    number: "01",
    title: "Tooth Extraction",
    description:
      "Gentle, carefully managed removal of damaged or problematic teeth with a focus on patient comfort and smooth healing.",
    category: "Preventive & General",
    icon: "ShieldMinus",
  },
  {
    id: "tooth-coloured-filling",
    number: "02",
    title: "Tooth Coloured Filling",
    description:
      "Natural-looking composite restorations matched seamlessly to your enamel shade to repair decay and restore tooth strength.",
    category: "Preventive & General",
    icon: "Layers",
  },
  {
    id: "cleaning-and-polishing",
    number: "03",
    title: "Cleaning & Polishing",
    description:
      "Thorough scaling and gentle polishing to remove plaque, tartar, and surface stains for fresher breath and healthier gums.",
    category: "Preventive & General",
    icon: "Sparkles",
  },
  {
    id: "root-canal-treatment",
    number: "04",
    title: "Root Canal Treatment",
    description:
      "Precision endodontic care designed to relieve pain, eliminate deep infection, and preserve your natural tooth structure.",
    category: "Restorative & Implants",
    icon: "Activity",
  },
  {
    id: "crown-and-bridge",
    number: "05",
    title: "Crown & Bridge",
    description:
      "Custom-fitted prosthetic crowns and bridges crafted to reinforce weakened teeth and seamlessly replace missing spaces.",
    category: "Restorative & Implants",
    icon: "Crown",
  },
  {
    id: "teeth-alignment-clip-treatment",
    number: "06",
    title: "Teeth Alignment / Clip Treatment",
    description:
      "Structured orthodontic care to gradually align crooked or crowded teeth and support balanced bite harmony.",
    category: "Cosmetic & Orthodontic",
    icon: "Smile",
  },
  {
    id: "teeth-bleaching",
    number: "07",
    title: "Teeth Bleaching",
    description:
      "Professionally supervised whitening designed to safely lift discolouration and brighten your smile with natural radiance.",
    category: "Cosmetic & Orthodontic",
    icon: "Sun",
  },
  {
    id: "dental-implants",
    number: "08",
    title: "Dental Implants",
    description:
      "Stable, natural-feeling tooth replacements anchored to restore chewing function, facial support, and everyday confidence.",
    category: "Restorative & Implants",
    icon: "ShieldPlus",
  },
  {
    id: "tooth-sensitivity-treatment",
    number: "09",
    title: "Tooth Sensitivity Treatment",
    description:
      "Targeted desensitising care to identify enamel or root triggers and bring lasting relief from hot and cold discomfort.",
    category: "Preventive & General",
    icon: "ThermometerSnowflake",
  },
  {
    id: "gum-treatment",
    number: "10",
    title: "Gum Treatment",
    description:
      "Focused periodontal therapy to calm gum inflammation, address bleeding, and maintain a strong foundation for your teeth.",
    category: "Preventive & General",
    icon: "HeartPulse",
  },
  {
    id: "tooth-fracture-management",
    number: "11",
    title: "Tooth Fracture Management",
    description:
      "Prompt, protective restoration for chipped, cracked, or fractured teeth to rebuild appearance and prevent further damage.",
    category: "Restorative & Implants",
    icon: "ShieldCheck",
  },
  {
    id: "paediatric-dental-treatment",
    number: "12",
    title: "Paediatric Dental Treatment",
    description:
      "Kind, reassuring dental visits tailored for children to guide healthy tooth development and build positive lifelong habits.",
    category: "Specialised Care",
    icon: "Baby",
  },
  {
    id: "tooth-jewel",
    number: "13",
    title: "Tooth Jewel",
    description:
      "Non-invasive cosmetic application of a subtle tooth crystal, bonded safely without drilling or harming your natural enamel.",
    category: "Cosmetic & Orthodontic",
    icon: "Gem",
  },
  {
    id: "laser-treatment",
    number: "14",
    title: "Laser Treatment",
    description:
      "Modern dental laser procedures supporting precise soft-tissue care with reduced discomfort and gentle recovery.",
    category: "Specialised Care",
    icon: "Zap",
  },
  {
    id: "gum-surgeries",
    number: "15",
    title: "Gum Surgeries",
    description:
      "Specialised periodontal surgical procedures performed with care to restore gum architecture and support long-term oral health.",
    category: "Specialised Care",
    icon: "Stethoscope",
  },
];

export const WHY_CHOOSE_ITEMS: readonly WhyChooseItem[] = [
  {
    title: "Comprehensive Dental Care",
    description:
      "From routine cleanings and fillings to dental implants, orthodontics, and specialised gum care—all thoughtfully coordinated in one place.",
    icon: "Stethoscope",
  },
  {
    title: "Personalised Attention",
    description:
      "Every appointment begins with clear conversation and attentive listening so your treatment plan reflects your individual comfort and goals.",
    icon: "HeartHandshake",
  },
  {
    title: "Modern Treatment Options",
    description:
      "Contemporary restorative, cosmetic, and laser-assisted approaches designed for precision, aesthetics, and a calmer chairside experience.",
    icon: "Sparkles",
  },
  {
    title: "Care for Every Smile",
    description:
      "Welcoming, patient-centred dentistry tailored for children, adults, and seniors looking to protect and brighten their smiles.",
    icon: "Smile",
  },
];

export const FEATURED_TREATMENTS: readonly FeaturedTreatment[] = [
  {
    id: "featured-dental-implants",
    number: "01",
    subtitle: "Restorative Excellence",
    title: "Dental Implants",
    description:
      "Missing teeth can affect both confidence and everyday comfort. Dental implants offer a stable, lifelike replacement designed to look, feel, and function in harmony with your natural smile while supporting surrounding structures.",
    highlights: [
      "Natural-looking restoration tailored to your smile",
      "Designed for reliable chewing comfort and stability",
      "Supports balanced spacing and adjacent tooth alignment",
    ],
    image: "/images/treatment-implants.jpg",
    imageAlt: "Dental implant model and restorative dentistry showcase at Aarokya Dental Care",
  },
  {
    id: "featured-orthodontic-treatment",
    number: "02",
    subtitle: "Alignment & Harmony",
    title: "Orthodontic Treatment",
    description:
      "Well-aligned teeth enhance both appearance and long-term oral hygiene. Our orthodontic clip and alignment treatments gently guide teeth into balanced positions for teens and adults seeking a more confident bite.",
    highlights: [
      "Step-by-step alignment planning for lasting balance",
      "Addresses crowding, spacing, and bite irregularities",
      "Ongoing monitoring and guidance throughout care",
    ],
    image: "/images/treatment-orthodontics.jpg",
    imageAlt: "Orthodontic teeth alignment and smile care at Aarokya Dental Care",
  },
  {
    id: "featured-root-canal-treatment",
    number: "03",
    subtitle: "Tooth Preservation",
    title: "Root Canal Treatment",
    description:
      "When deep decay or injury reaches the inner pulp of a tooth, timely root canal therapy helps calm discomfort and save your natural tooth. Treatment is carried out with precision and gentle attention at every step.",
    highlights: [
      "Focused on relieving toothache and clearing infection",
      "Preserves your natural tooth rather than extraction",
      "Calm, carefully paced chairside care for peace of mind",
    ],
    image: "/images/treatment-root-canal.jpg",
    imageAlt: "Precision restorative and root canal dental care at Aarokya Dental Care",
  },
  {
    id: "featured-teeth-whitening",
    number: "04",
    subtitle: "Radiant Aesthetics",
    title: "Teeth Whitening",
    description:
      "Everyday coffee, tea, and natural ageing can gradually dull tooth brightness. Professional teeth bleaching refreshes your enamel safely under clinical supervision, revealing a cleaner, more luminous smile.",
    highlights: [
      "Professionally supervised brightening tailored to enamel",
      "Reduces everyday surface stains and discolouration",
      "Refreshes smile vibrancy with natural-looking results",
    ],
    image: "/images/treatment-whitening.jpg",
    imageAlt: "Bright, confident smile achieved through professional teeth whitening",
  },
];
