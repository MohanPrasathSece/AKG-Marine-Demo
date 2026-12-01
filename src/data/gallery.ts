import type { BrandMediaAsset } from "./assets";

import { AKG_ASSETS } from "./assets";

export type GalleryFilterCategory =
  | "All"
  | "Engines & Spares"
  | "Purifiers & Heat Exchangers"
  | "Turbochargers & Governors"
  | "Hydraulics & Hardware"
  | "Yard & Operations";

export interface GalleryPhoto {
  readonly id: string;
  readonly title: string;
  readonly category: Exclude<GalleryFilterCategory, "All">;
  readonly asset: BrandMediaAsset;
  readonly spanClass: "wide" | "tall" | "standard";
}

export const GALLERY_FILTER_CATEGORIES: ReadonlyArray<GalleryFilterCategory> = [
  "All",
  "Engines & Spares",
  "Purifiers & Heat Exchangers",
  "Turbochargers & Governors",
  "Hydraulics & Hardware",
  "Yard & Operations",
];

export const GALLERY_PHOTOS: ReadonlyArray<GalleryPhoto> = [
  {
    id: "main-auxiliary-engine-unit",
    title: "Main & Auxiliary Diesel Engine",
    category: "Engines & Spares",
    asset: AKG_ASSETS.mainAuxiliaryEngines,
    spanClass: "wide",
  },
  {
    id: "main-engine-yard-view",
    title: "Heavy-Duty Marine Main Engine",
    category: "Engines & Spares",
    asset: AKG_ASSETS.mainEngineAlt,
    spanClass: "standard",
  },
  {
    id: "auxiliary-dg-engine",
    title: "Auxiliary Diesel Generator Engine",
    category: "Engines & Spares",
    asset: AKG_ASSETS.auxiliaryEngineAlt,
    spanClass: "standard",
  },
  {
    id: "alang-engine-yard-mosaic",
    title: "Marine Diesel Engines — Alang Yard Inspection",
    category: "Yard & Operations",
    asset: AKG_ASSETS.cargoShipHero,
    spanClass: "standard",
  },
  {
    id: "engine-crankshaft-spares",
    title: "Main & Auxiliary Engine Crankshaft",
    category: "Engines & Spares",
    asset: AKG_ASSETS.engineSpares,
    spanClass: "standard",
  },
  {
    id: "engine-spares-assemblies",
    title: "Main & Auxiliary Engine Spare Assemblies",
    category: "Engines & Spares",
    asset: AKG_ASSETS.engineSparesAlt,
    spanClass: "standard",
  },
  {
    id: "centrifugal-oil-purifier",
    title: "Centrifugal Marine Oil Purifier",
    category: "Purifiers & Heat Exchangers",
    asset: AKG_ASSETS.oilPurifiers,
    spanClass: "standard",
  },
  {
    id: "oil-purifier-bowl-stack",
    title: "Oil Purifier Bowl & Disc Stack Assembly",
    category: "Purifiers & Heat Exchangers",
    asset: AKG_ASSETS.oilPurifierParts,
    spanClass: "standard",
  },
  {
    id: "phe-heat-exchanger-plates",
    title: "Fresh Water Generator & Plate Heat Exchanger",
    category: "Purifiers & Heat Exchangers",
    asset: AKG_ASSETS.freshWaterGenerators,
    spanClass: "wide",
  },
  {
    id: "marine-turbocharger-unit",
    title: "Marine Diesel Turbocharger Assembly",
    category: "Turbochargers & Governors",
    asset: AKG_ASSETS.turbochargers,
    spanClass: "standard",
  },
  {
    id: "turbocharger-rotor-blades",
    title: "Turbocharger Turbine Rotor & Shaft",
    category: "Turbochargers & Governors",
    asset: AKG_ASSETS.turbochargerParts,
    spanClass: "standard",
  },
  {
    id: "marine-speed-governor",
    title: "Marine Engine Speed Governor",
    category: "Turbochargers & Governors",
    asset: AKG_ASSETS.marineGovernors,
    spanClass: "tall",
  },
  {
    id: "governor-actuator-assembly",
    title: "Marine Hydraulic Speed Governor Assembly",
    category: "Turbochargers & Governors",
    asset: AKG_ASSETS.governorParts,
    spanClass: "standard",
  },
  {
    id: "hydraulic-motor-pump-assembly",
    title: "Hydraulic Motor & Pump Assembly",
    category: "Hydraulics & Hardware",
    asset: AKG_ASSETS.hydraulicMotorsPumps,
    spanClass: "standard",
  },
  {
    id: "marine-vessel-hardware",
    title: "Marine Hardware & Deck Fittings",
    category: "Hydraulics & Hardware",
    asset: AKG_ASSETS.marineHardware,
    spanClass: "standard",
  },
  {
    id: "mamsa-equipment-showcase",
    title: "Commercial Maritime Terminal & Export Operations",
    category: "Yard & Operations",
    asset: AKG_ASSETS.shipyardOperations,
    spanClass: "wide",
  },
];
