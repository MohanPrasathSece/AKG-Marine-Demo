import type { BrandMediaAsset } from "./assets";

import { AKG_ASSETS } from "./assets";

export interface BlogArticleSection {
  readonly heading: string;
  readonly paragraphs: ReadonlyArray<string>;
}

export interface BlogArticle {
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly publishedAt: string;
  readonly readTime: string;
  readonly excerpt: string;
  readonly featuredImage: BrandMediaAsset;
  readonly sections: ReadonlyArray<BlogArticleSection>;
}

export const BLOG_ARTICLES: ReadonlyArray<BlogArticle> = [
  {
    slug: "how-to-increase-lifespan-of-marine-auxiliary-engine",
    title: "How to Increase the Lifespan of Your Marine Auxiliary Engine",
    category: "Engine Maintenance",
    publishedAt: "July 31, 2025",
    readTime: "5 min read",
    excerpt:
      "Practical operational procedures, lubrication discipline, cooling water treatment, and scheduled spare parts inspection to maximize marine DG set reliability.",
    featuredImage: AKG_ASSETS.mainAuxiliaryEngines,
    sections: [
      {
        heading: "1. Maintain Clean Fuel and Lubricating Oil Conditioning",
        paragraphs: [
          "Auxiliary diesel generator sets operate continuously under fluctuating electrical loads during port stays, cargo operations, and maneuvering. Contaminated fuel or degraded lube oil accelerates cylinder liner wear, ring sticking, and bearing fatigue.",
          "Ensure centrifugal oil purifiers and fine filtration elements are operated at recommended temperatures and bowl cleaning intervals so water and abrasive catalytic fines are removed before reaching the engine fuel injection pumps.",
        ],
      },
      {
        heading: "2. Monitor Jacket Cooling Water & Heat Exchanger Performance",
        paragraphs: [
          "Overheating or thermal shock reduces cylinder head and exhaust valve life. Regularly inspect plate heat exchangers (PHE) for scale buildup, gasket compression, and marine fouling, and keep corrosion inhibitor levels within the engine manufacturer's operating range.",
        ],
      },
      {
        heading: "3. Inspect Governors, Turbochargers & Critical Rotating Spares",
        paragraphs: [
          "Unstable frequency or uneven cylinder exhaust temperatures often point to governor hunting, injector wear, or turbocharger fouling. Scheduled calibration of mechanical-hydraulic governors and timely inspection of turbocharger rotor clearances prevent secondary mechanical damage.",
          "When replacing crankshafts, cylinder heads, or liners during planned dry-docking or running maintenance, verify dimensional tolerances and request Magnetic Particle Inspection (MPI) and hardness testing on reconditioned spares.",
        ],
      },
    ],
  },
  {
    slug: "inspection-and-testing-of-reconditioned-ship-machinery",
    title: "Inspection & Testing Standards for Reconditioned Ship Machinery",
    category: "Quality Assurance",
    publishedAt: "June 14, 2025",
    readTime: "4 min read",
    excerpt:
      "How MPI, hardness testing, sandblasting, and third-party class survey coordination verify mechanical integrity on machinery sourced from Alang.",
    featuredImage: AKG_ASSETS.engineSpares,
    sections: [
      {
        heading: "Systematic Sourcing from Ship Recycling Yards",
        paragraphs: [
          "Alang is one of the world's largest hubs for ocean-going vessel recycling, giving marine engineers access to genuine OEM machinery that may otherwise carry long factory lead times or be out of production.",
          "Sourcing reliable equipment requires strict screening at the yard prior to dismantling, followed by controlled warehousing and verification.",
        ],
      },
      {
        heading: "Non-Destructive Testing & Surface Preparation",
        paragraphs: [
          "For high-stress components such as main and auxiliary engine crankshafts, connecting rods, and cylinder heads, Magnetic Particle Inspection (MPI) detects surface and near-surface micro-cracks, while hardness testing confirms metallurgical consistency.",
          "Sandblasting removes marine scale and carbon deposits for accurate visual assessment before protective industrial repainting and export crating.",
        ],
      },
      {
        heading: "Pre-Dispatch Documentation & Class Survey",
        paragraphs: [
          "Transparent photography, nameplate verification, dimensional measurements, and optional third-party classification society surveys give superintendents and chief engineers full confidence before shipment leaves India.",
        ],
      },
    ],
  },
  {
    slug: "centrifugal-oil-purifiers-and-plate-heat-exchangers-guide",
    title: "Operational Care for Marine Oil Purifiers & Plate Heat Exchangers",
    category: "Auxiliary Systems",
    publishedAt: "April 22, 2025",
    readTime: "4 min read",
    excerpt:
      "Key inspection checkpoints for Alfa Laval & Westfalia centrifugal separators and marine plate heat exchanger packs on commercial vessels.",
    featuredImage: AKG_ASSETS.oilPurifiers,
    sections: [
      {
        heading: "Centrifugal Purifier Bowl & Drive Maintenance",
        paragraphs: [
          "Centrifugal separators across MAB, MMB, MAPX, MOPX, FOPX, WHPX, and LOPX models operate at high rotational speeds. Maintaining balanced disc stacks, intact gravity discs, and properly lubricated vertical shaft bearings prevents excessive vibration.",
        ],
      },
      {
        heading: "Plate Heat Exchanger (PHE) & Fresh Water Generator Integrity",
        paragraphs: [
          "Plate heat exchangers transfer thermal energy efficiently in a compact footprint. Routine inspection of titanium or stainless heat transfer plates for corrosion, pinholes, and gasket seating ensures reliable central cooling and fresh water generation.",
        ],
      },
    ],
  },
  {
    slug: "marine-governors-and-turbochargers-sourcing-guide",
    title: "Specifying Marine Governors & Turbochargers for Fleet Maintenance",
    category: "Sourcing Guide",
    publishedAt: "February 10, 2025",
    readTime: "4 min read",
    excerpt:
      "Essential nameplate and technical details to prepare when requesting reconditioned governors or turbocharger assemblies for urgent vessel repair.",
    featuredImage: AKG_ASSETS.turbochargers,
    sections: [
      {
        heading: "Preparing Accurate Inquiry Specifications",
        paragraphs: [
          "To match an exact replacement governor (such as Woodward UG8, PSG, PGA, Diesel Kiki, Europa, or Russian OPH-30) or turbocharger (MAN, VTR, Mitsubishi, Napier), providing clear nameplate photographs, part numbers, and engine model details accelerates sourcing.",
        ],
      },
      {
        heading: "Reducing Vessel Off-Hire Downtime",
        paragraphs: [
          "Keeping verified reconditioned assemblies and spares available through experienced marine suppliers helps technical superintendents resolve urgent port-stay breakdowns across Singapore, UAE, Europe, and East Asia without waiting months for new castings.",
        ],
      },
    ],
  },
];

export function getBlogArticleBySlug(slug: string): BlogArticle | null {
  return BLOG_ARTICLES.find((article) => article.slug === slug) ?? null;
}

export function getRelatedBlogArticles(
  currentSlug: string,
  limit = 3,
): ReadonlyArray<BlogArticle> {
  return BLOG_ARTICLES.filter((article) => article.slug !== currentSlug).slice(0, limit);
}
