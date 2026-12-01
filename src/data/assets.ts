export interface BrandMediaAsset {
  readonly url: string;
  readonly alt: string;
}

interface AkgMediaCatalog {
  readonly logo: BrandMediaAsset;
  readonly cargoShipHero: BrandMediaAsset;
  readonly equipmentMosaicOne: BrandMediaAsset;
  readonly equipmentMosaicTwo: BrandMediaAsset;
  readonly mainAuxiliaryEngines: BrandMediaAsset;
  readonly mainEngineAlt: BrandMediaAsset;
  readonly auxiliaryEngineAlt: BrandMediaAsset;
  readonly engineSpares: BrandMediaAsset;
  readonly engineSparesAlt: BrandMediaAsset;
  readonly oilPurifiers: BrandMediaAsset;
  readonly oilPurifierParts: BrandMediaAsset;
  readonly freshWaterGenerators: BrandMediaAsset;
  readonly hydraulicMotorsPumps: BrandMediaAsset;
  readonly marineGovernors: BrandMediaAsset;
  readonly governorParts: BrandMediaAsset;
  readonly turbochargers: BrandMediaAsset;
  readonly turbochargerParts: BrandMediaAsset;
  readonly marineHardware: BrandMediaAsset;
  readonly navigationRadar: BrandMediaAsset;
  readonly greenPurifierHero: BrandMediaAsset;
  readonly dnbCertification: BrandMediaAsset;
}

export const AKG_ASSETS = {
  logo: {
    url: "/images/akg-marine-logo.png",
    alt: "AKG Marine — Genuine Ship Machinery & Spare Parts",
  },
  cargoShipHero: {
    url: "/images/cargo-ship-hero.jpg",
    alt: "Commercial cargo vessel operating at sea",
  },
  equipmentMosaicOne: {
    url: "/images/slider2.jpg",
    alt: "Marine diesel auxiliary engines inspected at AKG Marine yard in Alang",
  },
  equipmentMosaicTwo: {
    url: "/images/slider1.jpg",
    alt: "Marine ship machinery and spare parts inventory at AKG Marine",
  },
  mainAuxiliaryEngines: {
    url: "/images/main-auxiliary-engines.jpg",
    alt: "Reconditioned six-cylinder marine main and auxiliary diesel engine",
  },
  mainEngineAlt: {
    url: "/images/main-engine-alt.jpg",
    alt: "Heavy-duty marine main diesel engine unit inspected at Alang",
  },
  auxiliaryEngineAlt: {
    url: "/images/auxiliary-engine-alt.jpg",
    alt: "Marine auxiliary diesel generator engine assembly",
  },
  engineSpares: {
    url: "/images/engine-spares.jpg",
    alt: "Marine main and auxiliary engine crankshaft and precision engine spares",
  },
  engineSparesAlt: {
    url: "/images/engine-spares-alt.jpg",
    alt: "Reconditioned marine engine spare parts and internal assemblies",
  },
  oilPurifiers: {
    url: "/images/oil-purifiers.jpg",
    alt: "Centrifugal marine fuel and lubricating oil purifier separator",
  },
  oilPurifierParts: {
    url: "/images/oil-purifier-parts.jpg",
    alt: "Opened centrifugal marine oil purifier showing bowl and disc stack",
  },
  freshWaterGenerators: {
    url: "/images/fresh-water-generators.jpg",
    alt: "Marine plate heat exchanger and fresh water generator titanium plate stack",
  },
  hydraulicMotorsPumps: {
    url: "/images/hydraulic-motors-pumps.jpg",
    alt: "Marine hydraulic motor and pump assembly",
  },
  marineGovernors: {
    url: "/images/marine-governors.jpg",
    alt: "Marine engine speed governor unit",
  },
  governorParts: {
    url: "/images/governor-parts.jpg",
    alt: "Marine hydraulic engine governor and actuator assembly",
  },
  turbochargers: {
    url: "/images/turbochargers.jpg",
    alt: "Marine diesel engine turbocharger assembly with air filter silencer",
  },
  turbochargerParts: {
    url: "/images/turbocharger-parts.jpg",
    alt: "Marine turbocharger turbine rotor blades and shaft assembly",
  },
  marineHardware: {
    url: "/images/marine-hardware.jpg",
    alt: "Marine hardware fittings and vessel utility handles",
  },
  navigationRadar: {
    url: "/images/slider3.jpg",
    alt: "Furuno marine navigation radar display and scanner unit",
  },
  greenPurifierHero: {
    url: "/images/slider4.jpg",
    alt: "Reconditioned green centrifugal marine oil separator unit",
  },
  dnbCertification: {
    url: "/images/akg-dnb-certification.jpg",
    alt: "Dun & Bradstreet (D&B) and NSIC Registered Certificate for AKG Marine",
  },
} satisfies AkgMediaCatalog;
