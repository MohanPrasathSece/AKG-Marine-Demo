export interface NavigationEntry {
  readonly label: string;
  readonly to: "/" | "/about" | "/products" | "/gallery" | "/blog" | "/contact";
}

export interface WhyChooseUsItem {
  readonly title: string;
  readonly description: string;
}

export interface ServiceOffering {
  readonly title: string;
  readonly description: string;
}

export interface GlobalMarketRegion {
  readonly country: string;
  readonly region: string;
  readonly portContext: string;
}

export const NAVIGATION_ITEMS: ReadonlyArray<NavigationEntry> = [
  { label: "HOME", to: "/" },
  { label: "ABOUT", to: "/about" },
  { label: "PRODUCTS", to: "/products" },
  { label: "GALLERY", to: "/gallery" },
  { label: "BLOG", to: "/blog" },
  { label: "CONTACT", to: "/contact" },
];

export const COMPANY_INFO = {
  name: "AKG Marine",
  legalSummary:
    "Trusted supplier and exporter of reconditioned ship machinery and genuine marine spare parts sourced from Alang, India since 2006.",
  foundedYear: 2006,
  email: "info@akgmarine.com",
  phones: [
    { display: "+91 987 919 1005", href: "tel:+919879191005" },
    { display: "+91 848 881 1234", href: "tel:+918488811234" },
  ],
  fax: "+91 - 278 - 3001047",
  whatsappNumber: "919879191005",
  whatsappUrl:
    "https://wa.me/919879191005?text=Hello%20AKG%20Marine%2C%20I%20would%20like%20to%20inquire%20about%20marine%20spare%20parts.",
  addressLines: [
    "312 Madhav Darshan,",
    "Waghawadi Road,",
    "Bhavnagar - 364002,",
    "Gujarat, India.",
  ],
  fullAddress: "312 Madhav Darshan, Waghawadi Road, Bhavnagar - 364002, Gujarat, India",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Madhav%20Darshan%2C%20Waghawadi%20Road%2C%20Bhavnagar%20364002%2C%20Gujarat%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapsDirectUrl:
    "https://www.google.com/maps/search/?api=1&query=312+Madhav+Darshan+Waghawadi+Road+Bhavnagar+364002+Gujarat+India",
  trademarkDisclaimer:
    "All Trademarks, Product names or Brand names mentioned on this website are for Reference purpose only and are Registered property of their respective owners and/or original Equipment Manufacturers.",
  copyright: "Copyrights © 2016–2026. All Rights Reserved by AKG Marine.",
} as const;

export const WHY_CHOOSE_US_ITEMS: ReadonlyArray<WhyChooseUsItem> = [
  {
    title: "Quality Tested Machinery",
    description:
      "Every engine, purifier, governor, and major spare part undergoes visual inspection, dimensional checks, and testing prior to dispatch.",
  },
  {
    title: "New, Reusable & Reconditioned Equipment",
    description:
      "Flexible inventory options spanning unused surplus stock, inspected reusable assemblies, and fully reconditioned marine machinery.",
  },
  {
    title: "Competitive Pricing",
    description:
      "Direct sourcing from our Alang ship recycling yards eliminates intermediary markups and delivers substantial cost savings over OEM lead times.",
  },
  {
    title: "Fast Global Delivery",
    description:
      "Export-ready crating, documentation, and sea or air freight coordination to major international maritime hubs.",
  },
  {
    title: "Experienced Marine Professionals",
    description:
      "Over two decades of specialized maritime engineering knowledge supporting ship owners, technical managers, and repair yards since 2006.",
  },
  {
    title: "Reliable Communication",
    description:
      "Clear part identification, detailed condition photography, measurement reports, and responsive quotation turnaround.",
  },
];

export const GLOBAL_MARKETS: ReadonlyArray<GlobalMarketRegion> = [
  { country: "Singapore", region: "Southeast Asia", portContext: "Major bunkering & dry-docking hub" },
  { country: "Philippines", region: "Southeast Asia", portContext: "Ship repair & coastal fleet" },
  { country: "UAE", region: "Middle East", portContext: "Fujairah & Dubai maritime corridor" },
  { country: "Norway", region: "Northern Europe", portContext: "Offshore & commercial shipping" },
  { country: "Germany", region: "Europe", portContext: "North Sea & Hamburg ship management" },
  { country: "France", region: "Europe", portContext: "Atlantic & Mediterranean fleets" },
  { country: "Japan", region: "East Asia", portContext: "Shipbuilding & engine OEM ecosystem" },
  { country: "Malaysia", region: "Southeast Asia", portContext: "Strait of Malacca marine services" },
  { country: "Indonesia", region: "Southeast Asia", portContext: "Archipelagic vessel operations" },
  { country: "UK", region: "Europe", portContext: "Global shipowners & maritime managers" },
];

export const SERVICES_LIST: ReadonlyArray<ServiceOffering> = [
  {
    title: "Class Survey",
    description:
      "Coordination of third-party classification society surveys and inspection documentation upon client requirement.",
  },
  {
    title: "MPI & Hardness Testing",
    description:
      "Magnetic Particle Inspection (MPI) for crack detection and hardness verification on crankshafts, cylinder heads, and critical rotating components.",
  },
  {
    title: "Sandblasting",
    description:
      "Thorough abrasive surface cleaning to remove marine scale, carbon deposits, and corrosion prior to inspection or coating.",
  },
  {
    title: "Repainting",
    description:
      "Protective industrial marine-grade primer and finish coatings to safeguard reconditioned machinery during transit and service.",
  },
  {
    title: "Machinery Inspection",
    description:
      "Detailed dismantling, clearance verification, and pre-dispatch condition reporting with photographs for buyer review.",
  },
  {
    title: "Customized Spare Parts Sourcing",
    description:
      "Dedicated parts-on-demand procurement across Alang yards and our Mamsa warehouse for obsolete or urgent vessel requirements.",
  },
];

export const ABOUT_CREDENTIALS = {
  yardsSummary: "Two ship recycling yards in Alang",
  warehouseSummary: "10,000 sq. yard warehouse at Mamsa, Bhavnagar",
  dnbStatement: "AKG Marine is a Certified Company with D&B (Dun & Bradstreet) database and NSIC registered.",
  missionPoints: [
    {
      title: "Quality Service",
      description:
        "Delivering inspected, serviceable marine equipment backed by transparent condition documentation.",
    },
    {
      title: "Professionalism",
      description:
        "Ethical trade practices, accurate technical identification, and disciplined export logistics.",
    },
    {
      title: "Reliability",
      description:
        "Operating under our commitment to timely execution so vessels minimize off-hire downtime.",
    },
    {
      title: "Competitive Pricing",
      description:
        "Direct yard-to-vessel sourcing that helps ship owners and repairers control maintenance budgets.",
    },
  ],
  qualityPolicyPoints: [
    {
      title: "Customer Satisfaction",
      description:
        "Aligning every inspection, testing protocol, and shipment with the exact technical requirements of ship managers and chief engineers.",
    },
    {
      title: "Quality Marine Machinery",
      description:
        "Strict screening of salvaged equipment from ocean-going vessels before entry into our Mamsa warehouse stock.",
    },
    {
      title: "Reliable Service",
      description:
        "Prompt inquiry response, seaworthy export packaging, and dependable global dispatch coordination.",
    },
  ],
} as const;
