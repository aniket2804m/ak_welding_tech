import type {
  AdditionalService,
  Certification,
  ClientItem,
  DifferentiatorItem,
  IndustryItem,
} from "@/types/content";

export const aboutSummary =
  "AK Welding Technologies Pvt. Ltd. is a trusted manufacturer and supplier of advanced Industrial Welding Machines, Welding Equipment, MIG Welding Machines, TIG Welding Machines, ARC Welding Machines, Welding Automation Solutions, and Industrial Welding Accessories, delivering high-performance, precision-engineered, and reliable welding solutions for diverse industrial applications.";
  
export const aboutFull = [
  "AK Welding Technologies Pvt. Ltd. is a trusted manufacturer and supplier of advanced Industrial Welding Machines, Welding Equipment, MIG Welding Machines, TIG Welding Machines, ARC Welding Machines, Welding Automation Solutions, and Industrial Welding Accessories.",
  "Built on decades of experience in welding technology, we focus on faster, on-time delivery and dependable after-sales support — with tailored solutions that scale from small installations to large industrial projects, all in compliance with international standards.",
];

export const visionStatement =
  "To become a globally recognized leader in welding technology and industrial welding solutions by delivering innovative, precision-engineered, and high-performance welding machines, setting new benchmarks in quality, reliability, technological advancement, and customer satisfaction while empowering industries worldwide.";
export const infrastructurePoints = [
  "Advanced Welding Machine Manufacturing & Industrial Welding Solutions",
  "Precision-Engineered Welding Equipment Built for Superior Performance & Reliability",
  "Quality-Assured Manufacturing with Strict Testing & International Standards",
  "Expert Technical Support, Reliable After-Sales Service & Customer Satisfaction",
];

export const whyChooseUs: DifferentiatorItem[] = [
  {
    title: "Precision Engineering",
    description: "Engineered for peak performance and built to withstand real operating conditions.",
    imageSrc: "/industries/power-plant.webp",
  },
  {
    title: "International Standards",
    description:
      "Designed and manufactured to international standards — safety, efficiency, and reliability across every product line.",
    imageSrc: "/industries/refinery.webp",
  },
  {
    title: "Expert Engineering & After-Sales Support",
    description: "Our engineering team stays engaged from consultation through dependable after-sales support.",
    imageSrc: "/industries/solar-power-plants.webp",
  },
  {
    title: "Eco-Friendly Manufacturing",
    description: "Sustainable manufacturing practices that never compromise on performance or durability.",
    imageSrc: "/industries/windmill-power-projects.webp",
  },
];

export const certifications: Certification[] = [
  { code: "ISO", label: "ISO 9001:2015", logoSrc: "/certifications/iso.webp" },
  { code: "BIS", label: "BIS Certification", logoSrc: "/certifications/bis.webp" },
  { code: "ERDA", label: "ERDA", logoSrc: "/certifications/erda.webp" },
  { code: "NABL", label: "NABL", logoSrc: "/certifications/nabl.webp" },
  { code: "UN", label: "United Nations Global Marketplace", logoSrc: "/certifications/un.webp" },
  { code: "BEE", label: "BEE (Energy is Life)", logoSrc: "/certifications/bee.webp" },
  { code: "CPRI", label: "CPRI Approved", logoSrc: "/certifications/cpri.webp" },
  { code: "MII", label: "Make in India" },
];

export const clients: ClientItem[] = [
  { name: "Reliance Jio", logoSrc: "/clients/reliance-jio.png" },
  { name: "Mahindra Rise", logoSrc: "/clients/mahindra-rise.png" },
  { name: "Nayara Energy", logoSrc: "/clients/nayara-energy.png" },
  { name: "Essar", logoSrc: "/clients/essar.png" },
  { name: "HP", logoSrc: "/clients/hp.png" },
  { name: "Bharat Petroleum", logoSrc: "/clients/bharat-petroleum.png" },
  { name: "Vodafone Idea", logoSrc: "/clients/vodafone-idea.png" },
  { name: "Vishal Mega Mart", logoSrc: "/clients/vishal-mega-mart.png" },
  { name: "LG", logoSrc: "/clients/lg.png" },
  { name: "Ford", logoSrc: "/clients/ford.png" },
  { name: "Royal Enfield", logoSrc: "/clients/royal-enfield.png" },
  { name: "PNB", logoSrc: "/clients/pnb.png" },
  { name: "HDFC Bank", logoSrc: "/clients/hdfc-bank.png" },
  { name: "Airtel", logoSrc: "/clients/airtel.png" },
  { name: "SBPCL", logoSrc: "/clients/sbpcl.png" },
  { name: "Anvil", logoSrc: "/clients/anvil.png" },
  { name: "Carbon Minus", logoSrc: "/clients/carbon-minus.png" },
  { name: "Hegatech", logoSrc: "/clients/hegatech.png" },
  { name: "HPSEBL", logoSrc: "/clients/hpsebl.png" },
  { name: "KPDCL", logoSrc: "/clients/kpdcl.png" },
  { name: "NBPDCL", logoSrc: "/clients/nbpdcl.png" },
  { name: "Premier Energies", logoSrc: "/clients/premier-energies.png" },
];

export const industries: IndustryItem[] = [
  {
    name: "Food Industry",
    description: "Reliable power for continuous processing and cold-chain operations.",
    imageSrc: "/industries/food-industry.webp",
  },
  {
    name: "Paper Industry",
    description: "Stable supply for high-load pulping and paper production lines.",
    imageSrc: "/industries/paper-industry.webp",
  },
  {
    name: "Plastic Industry",
    description: "Consistent voltage for extrusion and molding equipment.",
    imageSrc: "/industries/plastic-industry.webp",
  },
  {
    name: "Foundry",
    description: "Heavy-duty transformers built for furnace and casting loads.",
    imageSrc: "/industries/foundry.webp",
  },
  {
    name: "Solar Power Plants",
    description: "Inverter duty transformers matched to grid integration requirements.",
    imageSrc: "/industries/solar-power-plants.webp",
  },
  {
    name: "Power Plant",
    description: "Power transformers for generation and primary distribution circuits.",
    imageSrc: "/industries/power-plant.webp",
  },
  {
    name: "Water Treatment",
    description: "Dependable supply for pumping and treatment infrastructure.",
    imageSrc: "/industries/water-treatment.webp",
  },
  {
    name: "Refinery",
    description: "Robust equipment engineered for demanding industrial environments.",
    imageSrc: "/industries/refinery.webp",
  },
  {
    name: "Chemical Industry",
    description: "Durable transformers suited to continuous-process facilities.",
    imageSrc: "/industries/chemical-industry.webp",
  },
  {
    name: "Windmill Power Projects",
    description: "Transformers engineered for renewable generation applications.",
    imageSrc: "/industries/windmill-power-projects.webp",
  },
  {
    name: "Rice Industry",
    description: "Steady power for milling and processing operations.",
    imageSrc: "/industries/rice-industry.webp",
  },
  {
    name: "Textile Industry",
    description: "Consistent supply for spinning, weaving, and finishing lines.",
    imageSrc: "/industries/textile-industry.webp",
  },
  {
    name: "Cement Industry",
    description: "Heavy industrial-grade transformers for continuous plant operation.",
    imageSrc: "/industries/cement-industry.webp",
  },
  {
    name: "Pharma Industry",
    description: "Reliable, standards-compliant power for regulated manufacturing.",
    imageSrc: "/industries/pharma-industry.webp",
  },
  {
    name: "Hydro Projects",
    description: "Equipment suited to generation and distribution in hydro installations.",
    imageSrc: "/industries/hydro-projects.webp",
  },
];

export const additionalServices: AdditionalService[] = [
  {
    title: "Turnkey Projects",
    description:
      "End-to-end project execution — from design and manufacturing through installation.",
  },
  {
    title: "Commissioning & AMC",
    description:
      "Commissioning support and Annual Maintenance Contracts to keep equipment running reliably.",
  },
  {
    title: "Distribution & Power Transformer Repairs",
    description:
      "Best-in-class repair service backed by expert vision, low repair costs, and proper value for money — with warranty.",
  },
// ];   datta