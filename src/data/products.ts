import type { BrandMediaAsset } from "./assets";

import { AKG_ASSETS } from "./assets";

export type ProductSlug =
  | "main-auxiliary-engines"
  | "engine-spares"
  | "oil-purifiers"
  | "fresh-water-generators"
  | "hydraulic-motors-pumps"
  | "marine-governors"
  | "turbochargers"
  | "hardware";

export interface ProductCategory {
  readonly slug: ProductSlug;
  readonly name: string;
  readonly shortName: string;
  readonly shortDescription: string;
  readonly overview: string;
  readonly primaryImage: BrandMediaAsset;
  readonly galleryImages: ReadonlyArray<BrandMediaAsset>;
  readonly verifiedBrands: ReadonlyArray<string>;
  readonly equipmentScope: ReadonlyArray<string>;
  readonly conditionNote: string;
  readonly legacySlugs: ReadonlyArray<string>;
}

export interface AdditionalEquipmentCategory {
  readonly title: string;
  readonly brandsOrNote: string;
}

export const PRODUCT_CATEGORIES: ReadonlyArray<ProductCategory> = [
  {
    slug: "main-auxiliary-engines",
    name: "Main Auxiliary Engines",
    shortName: "Main Auxiliary Engines",
    shortDescription:
      "Complete used and reconditioned marine main propulsion and auxiliary generator diesel engines sourced from ocean-going vessels.",
    overview:
      "AKG Marine supplies complete main and auxiliary marine diesel engines directly from ship recycling yards in Alang and our 10,000 sq. yard Mamsa warehouse. Units are inspected for structural integrity and prepared for global export.",
    primaryImage: AKG_ASSETS.mainAuxiliaryEngines,
    galleryImages: [
      AKG_ASSETS.mainAuxiliaryEngines,
      AKG_ASSETS.mainEngineAlt,
      AKG_ASSETS.auxiliaryEngineAlt,
      AKG_ASSETS.equipmentMosaicOne,
    ],
    verifiedBrands: [
      "Sulzer",
      "Akasaka",
      "B&W (MAN B&W)",
      "Deutz",
      "MAK",
      "MAN",
      "Pielstick",
      "Stork",
      "Bergen",
      "Blackstone",
      "Caterpillar",
      "Daihatsu",
      "Yanmar",
    ],
    equipmentScope: [
      "Complete marine main propulsion diesel engines",
      "Auxiliary diesel generator engines (DG sets)",
      "Engine blocks, bedplates, and complete running assemblies",
      "Available in reusable and reconditioned grades with inspection reports",
    ],
    conditionNote:
      "Available subject to current yard dismantling schedules and Mamsa warehouse stock. Contact our engineering team with your engine make, model, and serial requirements.",
    legacySlugs: ["main-engines", "auxiliary-engines", "main-and-auxiliary-engines"],
  },
  {
    slug: "engine-spares",
    name: "Main & Auxiliary Engine Spares",
    shortName: "Main & Auxiliary Engine Spares",
    shortDescription:
      "Precision crankshafts, cylinder heads, liners, pistons, connecting rods, and fuel injection assemblies for major marine engine makes.",
    overview:
      "We maintain an extensive inventory of genuine reusable and reconditioned spare parts for main and auxiliary marine engines, enabling ship owners and repair yards to source critical components quickly without extended OEM lead times.",
    primaryImage: AKG_ASSETS.engineSpares,
    galleryImages: [
      AKG_ASSETS.engineSpares,
      AKG_ASSETS.engineSparesAlt,
      AKG_ASSETS.mainAuxiliaryEngines,
    ],
    verifiedBrands: [
      "Sulzer",
      "Akasaka",
      "B&W (MAN B&W)",
      "Deutz",
      "MAK",
      "MAN",
      "Pielstick",
      "Stork",
      "Bergen",
      "Blackstone",
      "Caterpillar",
      "Daihatsu",
      "Yanmar",
    ],
    equipmentScope: [
      "Crankshafts and camshafts (eligible for MPI & hardness testing)",
      "Cylinder heads, cylinder liners, and piston assemblies",
      "Connecting rods, bearings, and valve train components",
      "Fuel injection pumps, nozzles, and compressor / DG set spares",
    ],
    conditionNote:
      "Critical rotating and load-bearing spares such as crankshafts can undergo Magnetic Particle Inspection (MPI), hardness testing, and third-party class survey prior to dispatch.",
    legacySlugs: [
      "main-auxiliary-engine-spares",
      "main-and-auxiliary-engine-spares",
      "engine-spare-parts",
    ],
  },
  {
    slug: "oil-purifiers",
    name: "Oil Purifiers",
    shortName: "Oil Purifiers",
    shortDescription:
      "Centrifugal marine fuel oil and lubricating oil separators, bowls, and purifier spares from Alfa Laval and Westfalia.",
    overview:
      "AKG Marine supplies high-speed centrifugal marine oil purifiers and genuine separator components engineered to remove water, sludge, and solid contaminants from heavy fuel oil (HFO), diesel oil, and lubricating oil systems.",
    primaryImage: AKG_ASSETS.oilPurifiers,
    galleryImages: [
      AKG_ASSETS.oilPurifiers,
      AKG_ASSETS.oilPurifierParts,
      AKG_ASSETS.greenPurifierHero,
    ],
    verifiedBrands: [
      "Alfa Laval",
      "Westfalia",
      "MAB Series",
      "MMB Series",
      "MAPX Series",
      "MOPX Series",
      "FOPX Series",
      "WHPX Series",
      "LOPX Series",
    ],
    equipmentScope: [
      "Complete centrifugal oil separator units",
      "Separator bowls, disc stacks, and vertical/horizontal shafts",
      "Gearboxes, friction clutches, and feed pump assemblies",
      "Oily water separators and decanters also available on request",
    ],
    conditionNote:
      "Units can be supplied as-inspected or cleaned, sandblasted, and repainted. Share your required series (e.g., MAPX, MOPX, FOPX, WHPX, LOPX, MAB, MMB) for availability.",
    legacySlugs: ["oil-separators", "purifiers"],
  },
  {
    slug: "fresh-water-generators",
    name: "Fresh Water Generators & Heat Exchangers",
    shortName: "Fresh Water Generators & Heat Exchangers",
    shortDescription:
      "Marine fresh water generators and plate heat exchangers (PHE) including titanium plate packs from Alfa Laval and GEA.",
    overview:
      "We supply marine fresh water generators and plate heat exchangers (PHE) recovered from commercial vessels, supporting onboard freshwater production as well as jacket water, lube oil, and central cooling circuits.",
    primaryImage: AKG_ASSETS.freshWaterGenerators,
    galleryImages: [AKG_ASSETS.freshWaterGenerators, AKG_ASSETS.equipmentMosaicTwo],
    verifiedBrands: ["Alfa Laval Marine Heat Exchanger", "GEA Marine Heat Exchanger"],
    equipmentScope: [
      "Plate Heat Exchangers (PHE) and individual heat transfer plate packs",
      "Marine fresh water generator units and evaporator/condenser assemblies",
      "Ejector pumps and shell-and-tube heat exchanger units",
      "Complete frames, tie bolts, and connection assemblies",
    ],
    conditionNote:
      "Plates and heat exchanger assemblies are visually inspected for pitting and deformation prior to dispatch. Specific model plates can be sourced on demand.",
    legacySlugs: [
      "fresh-water-generator-and-heat-exchangers",
      "heat-exchangers",
      "plate-heat-exchangers",
    ],
  },
  {
    slug: "hydraulic-motors-pumps",
    name: "Hydraulic Motors & Pumps",
    shortName: "Hydraulic Motors & Pumps",
    shortDescription:
      "Heavy-duty marine hydraulic motors, cargo pumps, and deck machinery hydraulic units for vessel operations.",
    overview:
      "AKG Marine stocks and sources marine hydraulic motors and pump assemblies built for high-pressure shipboard applications including deck cranes, winches, steering gear, windlasses, and engine-room transfer systems.",
    primaryImage: AKG_ASSETS.hydraulicMotorsPumps,
    galleryImages: [AKG_ASSETS.hydraulicMotorsPumps, AKG_ASSETS.equipmentMosaicTwo],
    verifiedBrands: ["Available across major European and Japanese marine hydraulic manufacturers"],
    equipmentScope: [
      "Marine hydraulic motors for winches, windlasses, and deck cranes",
      "Variable and fixed displacement hydraulic pumps",
      "Centrifugal, gear, and screw marine service pumps",
      "Hydraulic power pack components and valve blocks",
    ],
    conditionNote:
      "Supplied in new surplus, reusable, or reconditioned condition. Provide nameplate details, displacement, or flange dimensions for rapid matching.",
    legacySlugs: ["hydraulic-motor-pump", "hydraulic-pumps", "pumps"],
  },
  {
    slug: "marine-governors",
    name: "Marine Governors",
    shortName: "Governors",
    shortDescription:
      "Mechanical-hydraulic and electro-hydraulic marine engine speed governors including Woodward, Diesel Kiki, Europa, and OPH-30.",
    overview:
      "Accurate speed and load regulation is essential for safe main propulsion and synchronized auxiliary power generation. AKG Marine supplies new, used, and reconditioned marine engine governors from leading global manufacturers.",
    primaryImage: AKG_ASSETS.marineGovernors,
    galleryImages: [
      AKG_ASSETS.marineGovernors,
      AKG_ASSETS.governorParts,
      AKG_ASSETS.equipmentMosaicTwo,
    ],
    verifiedBrands: [
      "Woodward (UG8, PSG, PGA series)",
      "Diesel Kiki",
      "Europa",
      "Russian Marine Governor — OPH-30",
    ],
    equipmentScope: [
      "Mechanical-hydraulic and electro-hydraulic governors",
      "Main propulsion and auxiliary generator governor assemblies",
      "Actuators, drive housings, and internal governor spare parts",
      "Available in new, reusable, and reconditioned condition",
    ],
    conditionNote:
      "Share your governor part number, Woodward specification, or engine nameplate details for exact unit verification and quotation.",
    legacySlugs: ["governors", "governor"],
  },
  {
    slug: "turbochargers",
    name: "Turbochargers",
    shortName: "Turbochargers",
    shortDescription:
      "Complete marine main and auxiliary engine turbochargers, rotor shafts, casings, and nozzle rings for MAN, VTR, Mitsubishi & Napier.",
    overview:
      "AKG Marine supplies complete marine turbocharger assemblies and critical rotating or stationary components salvaged from running vessels, supporting optimal air-charge efficiency and diesel engine combustion.",
    primaryImage: AKG_ASSETS.turbochargers,
    galleryImages: [
      AKG_ASSETS.turbochargers,
      AKG_ASSETS.turbochargerParts,
      AKG_ASSETS.equipmentMosaicTwo,
    ],
    verifiedBrands: ["MAN", "VTR (ABB / BBC VTR)", "Mitsubishi", "Napier"],
    equipmentScope: [
      "Complete marine turbocharger assemblies",
      "Rotor shafts, compressor wheels, and turbine blades",
      "Gas casings, air inlet silencers, and bearing housings",
      "Nozzle rings, diffuser rings, and oil pumps",
    ],
    conditionNote:
      "Every turbocharger unit and rotor assembly undergoes careful dimensional and visual inspection. Rotor balancing or MPI checks can be arranged upon request.",
    legacySlugs: ["turbo-charger", "turbocharger"],
  },
  {
    slug: "hardware",
    name: "Hardware",
    shortName: "Hardware",
    shortDescription:
      "Marine cabin and deck utility hardware including marine door handles, knobs, cabinets, dock items, and vessel fittings.",
    overview:
      "Beyond heavy propulsion machinery, AKG Marine supplies practical marine hardware and dock equipment sourced from decommissioned ocean-going vessels—delivering durable corrosion-resistant utility fittings for shipyards and marine contractors.",
    primaryImage: AKG_ASSETS.marineHardware,
    galleryImages: [AKG_ASSETS.marineHardware, AKG_ASSETS.equipmentMosaicTwo],
    verifiedBrands: ["Marine-grade vessel fittings & dock equipment"],
    equipmentScope: [
      "Marine cabin door handles, latches, locks, and knobs",
      "Stainless and marine-grade towel racks, soap dishes, and wall cabinets",
      "Deck, accommodation, and dock utility hardware",
      "Bulk and customized hardware sourcing on request",
    ],
    conditionNote:
      "Ideal for ship repair yards, marine refit contractors, and commercial fleet maintenance stores. Contact us with item specifications or quantities.",
    legacySlugs: ["marine-hardware", "hardware-parts", "miscellaneous-marine-items"],
  },
];

export const ADDITIONAL_EQUIPMENT_ON_REQUEST: ReadonlyArray<AdditionalEquipmentCategory> = [
  {
    title: "Air Compressors & Spares",
    brandsOrNote: "Atlas Copco, Cegielski, Hamworthy, Hatlapa, Reavell & Others",
  },
  {
    title: "Oily Water Separators",
    brandsOrNote: "Wide range of oily water separators available on request.",
  },
  {
    title: "Decanters",
    brandsOrNote: "Wide range of marine decanters available on request.",
  },
  {
    title: "Oil Mist Detectors",
    brandsOrNote: "Graviner Marine Oil Mist Detector & Schaller Marine Oil Mist Detector",
  },
  {
    title: "Navigational Equipments",
    brandsOrNote:
      "Radars (X-band, S-band — Furuno, Raytheon, JRC, Kelvin Hughes) & Gyro Compasses (Sperry, Tokyo Keiki, YDK CMZ) available on request.",
  },
  {
    title: "Miscellaneous Marine Items",
    brandsOrNote: "Hydraulics, Navigations & Dock Items available on request.",
  },
];

const SLUG_ALIAS_ENTRIES: ReadonlyArray<readonly [string, ProductSlug]> = [
  ["main-auxiliary-engines", "main-auxiliary-engines"],
  ["main-engines", "main-auxiliary-engines"],
  ["auxiliary-engines", "main-auxiliary-engines"],
  ["main-and-auxiliary-engines", "main-auxiliary-engines"],
  ["engine-spares", "engine-spares"],
  ["main-auxiliary-engine-spares", "engine-spares"],
  ["main-and-auxiliary-engine-spares", "engine-spares"],
  ["engine-spare-parts", "engine-spares"],
  ["oil-purifiers", "oil-purifiers"],
  ["oil-separators", "oil-purifiers"],
  ["purifiers", "oil-purifiers"],
  ["fresh-water-generators", "fresh-water-generators"],
  ["fresh-water-generator-and-heat-exchangers", "fresh-water-generators"],
  ["heat-exchangers", "fresh-water-generators"],
  ["plate-heat-exchangers", "fresh-water-generators"],
  ["hydraulic-motors-pumps", "hydraulic-motors-pumps"],
  ["hydraulic-motor-pump", "hydraulic-motors-pumps"],
  ["hydraulic-pumps", "hydraulic-motors-pumps"],
  ["pumps", "hydraulic-motors-pumps"],
  ["marine-governors", "marine-governors"],
  ["governors", "marine-governors"],
  ["governor", "marine-governors"],
  ["turbochargers", "turbochargers"],
  ["turbo-charger", "turbochargers"],
  ["turbocharger", "turbochargers"],
  ["hardware", "hardware"],
  ["marine-hardware", "hardware"],
  ["hardware-parts", "hardware"],
  ["miscellaneous-marine-items", "hardware"],
];

const SLUG_ALIAS_LOOKUP = new Map<string, ProductSlug>(SLUG_ALIAS_ENTRIES);

export function resolveCanonicalProductSlug(rawSlug: string): ProductSlug | null {
  const normalized = rawSlug.trim().toLowerCase();
  return SLUG_ALIAS_LOOKUP.get(normalized) ?? null;
}

export function getProductBySlug(slug: string): ProductCategory | null {
  const canonical = resolveCanonicalProductSlug(slug);
  if (canonical === null) {
    return null;
  }
  return PRODUCT_CATEGORIES.find((product) => product.slug === canonical) ?? null;
}

export function getRelatedProducts(
  currentSlug: ProductSlug,
  limit = 4,
): ReadonlyArray<ProductCategory> {
  return PRODUCT_CATEGORIES.filter((product) => product.slug !== currentSlug).slice(0, limit);
}
