import type { ReactElement } from "react";

import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  ShieldCheck,
  Wrench,
} from "lucide-react";

import { InquiryCtaBanner } from "@/components/InquiryCtaBanner";
import {
  ImageRevealFrame,
  ParallaxBackdrop,
  RevealBlock,
  StaggerCard,
  StaggerGrid,
} from "@/components/MotionPrimitives";
import { AKG_ASSETS } from "@/data/assets";
import { GLOBAL_MARKETS, SERVICES_LIST, WHY_CHOOSE_US_ITEMS } from "@/data/company";
import { PRODUCT_CATEGORIES } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "AKG Marine | Reliable Marine Parts & Reconditioned Ship Machinery",
      },
      {
        name: "description",
        content:
          "AKG Marine supplies quality reconditioned ship machinery, main and auxiliary engines, oil purifiers, turbochargers, governors, and marine spare parts from Alang, India since 2006.",
      },
    ],
  }),
  component: HomePage,
});

const HERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface WorldMapNode {
  readonly label: string;
  readonly x: number;
  readonly y: number;
}

const ORIGIN_HUB: WorldMapNode = { label: "Alang / Bhavnagar", x: 562, y: 205 };

const DESTINATION_NODES: ReadonlyArray<WorldMapNode> = [
  { label: "UK", x: 355, y: 102 },
  { label: "Norway", x: 392, y: 84 },
  { label: "Germany", x: 394, y: 112 },
  { label: "France", x: 372, y: 126 },
  { label: "UAE", x: 505, y: 192 },
  { label: "Singapore", x: 642, y: 248 },
  { label: "Malaysia", x: 634, y: 234 },
  { label: "Indonesia", x: 668, y: 274 },
  { label: "Philippines", x: 694, y: 214 },
  { label: "Japan", x: 734, y: 152 },
];

function GlobalMaritimeNetworkVisual(): ReactElement {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-ocean/20 bg-ice p-6 text-navy shadow-xs sm:p-8">
      <div className="mb-4 flex items-center justify-between border-b border-ocean/15 pb-4">
        <div className="flex items-center gap-2.5">
          <Globe2 className="h-4 w-4 text-ocean" />
          <span className="text-xs font-semibold tracking-[0.18em] text-navy uppercase">
            Alang Export Corridor — Active Maritime Regions
          </span>
        </div>
        <span className="rounded-full bg-ocean/10 px-3 py-0.5 text-xs font-semibold text-ocean">
          Since 2006
        </span>
      </div>

      <svg
        viewBox="0 0 840 360"
        className="h-auto w-full rounded-xl bg-navy"
        role="img"
        aria-label="Global export routes from Alang, India to Europe, Middle East, and Asia-Pacific"
      >
        <defs>
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2593D0" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#2593D0" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Maritime latitude and longitude graticule */}
        <g stroke="#2593D0" strokeOpacity="0.24" strokeWidth="1">
          <line x1="0" y1="60" x2="840" y2="60" />
          <line x1="0" y1="120" x2="840" y2="120" />
          <line x1="0" y1="180" x2="840" y2="180" />
          <line x1="0" y1="240" x2="840" y2="240" />
          <line x1="0" y1="300" x2="840" y2="300" />
          <line x1="140" y1="0" x2="140" y2="360" />
          <line x1="280" y1="0" x2="280" y2="360" />
          <line x1="420" y1="0" x2="420" y2="360" />
          <line x1="560" y1="0" x2="560" y2="360" />
          <line x1="700" y1="0" x2="700" y2="360" />
        </g>

        {/* Stylized continental landmasses for shipping geography context */}
        <g fill="#2593D0" fillOpacity="0.3" stroke="#2593D0" strokeOpacity="0.55" strokeWidth="1">
          <path d="M330 68 L415 58 L448 88 L435 130 L385 142 L345 128 L335 96 Z" />
          <path d="M362 154 L445 152 L515 174 L526 208 L474 222 L444 298 L398 308 L368 232 Z" />
          <path d="M518 148 L605 112 L718 118 L754 156 L706 205 L635 232 L572 224 L548 188 Z" />
          <path d="M626 244 L678 248 L698 278 L636 284 Z" />
          <path d="M726 138 L748 144 L740 168 L720 162 Z" />
          <path d="M90 78 L212 72 L228 142 L182 184 L132 162 L92 118 Z" />
          <path d="M186 202 L248 224 L232 308 L192 318 L174 248 Z" />
        </g>

        {/* Shipping corridor arcs from Alang / Bhavnagar */}
        <g fill="none" stroke="#FFFFFF" strokeOpacity="0.72" strokeWidth="1.5" strokeDasharray="4 4">
          {DESTINATION_NODES.map((node) => {
            const midX = (ORIGIN_HUB.x + node.x) / 2;
            const midY = Math.min(ORIGIN_HUB.y, node.y) - 28;
            return (
              <path
                key={node.label}
                d={`M ${ORIGIN_HUB.x} ${ORIGIN_HUB.y} Q ${midX} ${midY} ${node.x} ${node.y}`}
              />
            );
          })}
        </g>

        {/* Destination port nodes */}
        {DESTINATION_NODES.map((node) => (
          <g key={node.label}>
            <circle cx={node.x} cy={node.y} r="4.5" fill="#FFFFFF" stroke="#2593D0" strokeWidth="2" />
            <text
              x={node.x}
              y={node.y - 9}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10"
              fontWeight="600"
            >
              {node.label}
            </text>
          </g>
        ))}

        {/* Origin Hub: Alang / Bhavnagar */}
        <circle cx={ORIGIN_HUB.x} cy={ORIGIN_HUB.y} r="24" fill="url(#hubGlow)" />
        <circle cx={ORIGIN_HUB.x} cy={ORIGIN_HUB.y} r="6.5" fill="#2593D0" stroke="#FFFFFF" strokeWidth="2.5" />
        <text
          x={ORIGIN_HUB.x}
          y={ORIGIN_HUB.y + 20}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="700"
        >
          Alang / Bhavnagar, India
        </text>
      </svg>
    </div>
  );
}

function HomePage(): ReactElement {
  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[86vh] items-center overflow-hidden bg-navy text-white">
        <ParallaxBackdrop
          src={AKG_ASSETS.cargoShipHero.url}
          alt={AKG_ASSETS.cargoShipHero.alt}
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1D448B]/95 via-[#1D448B]/80 to-[#2593D0]/50"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1D448B]/65 via-transparent to-[#1D448B]/25"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24 lg:px-8">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: HERO_EASE }}
              className="inline-flex items-center rounded-full bg-ocean/25 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-xs"
            >
              MARINE EQUIPMENT &amp; SHIP SPARE PARTS
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: HERO_EASE }}
              className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4rem] lg:leading-[1.06]"
            >
              Reliable Marine Parts.
              <span className="block text-white/95">Global Supply.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: HERO_EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg"
            >
              Your trusted partner for quality reconditioned ship machinery, marine equipment and
              spare parts sourced from Alang, India.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: HERO_EASE }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/products"
                className="group inline-flex items-center gap-2.5 rounded-lg bg-ocean px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-md transition-all hover:bg-white hover:text-navy"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                search={{ subject: "Marine Parts Inquiry" }}
                className="inline-flex items-center gap-2 rounded-lg border border-white/50 bg-white/10 px-7 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white hover:text-navy"
              >
                <span>Request an Inquiry</span>
              </Link>
            </motion.div>
          </div>
        </div>

        <a
          href="#about-intro"
          aria-label="Scroll to company introduction"
          className="group absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium tracking-[0.2em] text-white/85 uppercase transition-colors hover:text-white"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4" />
          </motion.span>
        </a>
      </section>

      {/* 2. ABOUT INTRODUCTION (Clean White background) */}
      <section id="about-intro" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <ImageRevealFrame className="overflow-hidden rounded-2xl border border-slate-200 bg-ice shadow-xs">
                <img
                  src={AKG_ASSETS.equipmentMosaicOne.url}
                  alt={AKG_ASSETS.equipmentMosaicOne.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </ImageRevealFrame>
            </div>

            <RevealBlock className="lg:col-span-6" delay={0.1}>
              <p className="text-xs font-semibold tracking-[0.22em] text-ocean uppercase">
                ABOUT AKG MARINE
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:leading-[1.18]">
                Your Trusted Partner in Marine Machinery &amp; Spare Parts
              </h2>
              <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
                AKG Marine is a trusted supplier and exporter of reconditioned ship machinery and
                marine spare parts from Alang, India.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Since 2006, we have served ship owners, ship managers, ship repairers and marine
                industries across the globe—backed by two ship recycling yards in Alang and a
                10,000 sq. yard warehouse at Mamsa, Bhavnagar.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-y border-slate-200 py-6">
                <div>
                  <p className="font-display text-2xl font-bold text-navy sm:text-3xl">Since 2006</p>
                  <p className="mt-1 text-xs font-semibold tracking-wider text-slate-600 uppercase">
                    Global Marine Export
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-navy sm:text-3xl">
                    10,000 sq. yd
                  </p>
                  <p className="mt-1 text-xs font-semibold tracking-wider text-slate-600 uppercase">
                    Mamsa Warehouse &amp; 2 Yards
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2.5 rounded-lg bg-ocean px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-xs transition-colors hover:bg-navy"
                >
                  <span>Discover Our Company</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 3. PRODUCTS SHOWCASE (White & light ocean accent) */}
      <section className="border-t border-slate-100 bg-ice py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <RevealBlock className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-ocean uppercase">
                Verified Equipment Range
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Marine Equipment &amp; Spare Parts
              </h2>
            </div>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 rounded-lg border border-ocean/30 bg-white px-4 py-2 text-sm font-semibold text-ocean transition-colors hover:bg-ocean hover:text-white"
            >
              <span>View All Products</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </RevealBlock>

          <StaggerGrid className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {PRODUCT_CATEGORIES.map((category) => (
              <StaggerCard key={category.slug}>
                <Link
                  to="/products/$slug"
                  params={{ slug: category.slug }}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:border-ocean/60 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-white p-3 sm:p-4">
                    <img
                      src={category.primaryImage.url}
                      alt={category.primaryImage.alt}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-ocean/0 transition-colors duration-300 group-hover:bg-ocean/[0.04]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between border-t border-slate-100 p-4 sm:p-5">
                    <div>
                      <h3 className="font-display text-base font-bold text-navy transition-colors group-hover:text-ocean sm:text-lg">
                        {category.name}
                      </h3>
                      <p className="mt-2 hidden text-sm leading-relaxed text-slate-600 sm:line-clamp-2 sm:block">
                        {category.shortDescription}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-xs font-semibold tracking-wider text-ocean uppercase sm:text-sm">
                      <span>Explore</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </StaggerCard>
            ))}
          </StaggerGrid>

          <RevealBlock className="mt-12 text-center">
            <Link
              to="/products"
              className="group inline-flex items-center gap-2.5 rounded-lg bg-ocean px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-xs transition-colors hover:bg-navy"
            >
              <span>View All Products</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </RevealBlock>
        </div>
      </section>

      {/* 4. WHY CHOOSE US (Ocean Blue & White clean cards) */}
      <section className="bg-navy py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <RevealBlock className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-ocean uppercase">
              The AKG Marine Standard
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Why Choose AKG Marine
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Consistent mechanical quality, direct yard sourcing in Alang, and responsive global
              dispatch trusted by maritime engineers worldwide.
            </p>
          </RevealBlock>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US_ITEMS.map((item, idx) => (
              <StaggerCard key={item.title}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-white/15 bg-white/[0.06] p-7 transition-colors duration-300 hover:border-ocean hover:bg-white/[0.1]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-semibold tracking-[0.18em] text-ocean">
                        0{idx + 1}
                      </span>
                      <ShieldCheck className="h-5 w-5 text-ocean" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-white">{item.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/85">
                      {item.description}
                    </p>
                  </div>
                </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. GLOBAL REACH (White Background) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.22em] text-ocean uppercase">
                Worldwide Maritime Export
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Connecting Marine Industries Across the Globe.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                From our operational base near Alang and Bhavnagar, AKG Marine exports inspected
                machinery and urgent replacement spares to commercial fleets, dry-docks, and ship
                managers across Asia, the Middle East, and Europe.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-slate-200 pt-6">
                {GLOBAL_MARKETS.map((market) => (
                  <div key={market.country} className="flex items-center gap-2.5 text-sm">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-ocean" aria-hidden="true" />
                    <span className="font-semibold text-navy">{market.country}</span>
                  </div>
                ))}
              </div>
            </RevealBlock>

            <ImageRevealFrame className="lg:col-span-7" delay={0.1}>
              <GlobalMaritimeNetworkVisual />
            </ImageRevealFrame>
          </div>
        </div>
      </section>

      {/* 6. SERVICES (White Background) */}
      <section className="border-t border-slate-100 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.22em] text-ocean uppercase">
                Technical Services
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Inspection, Testing &amp; Sourcing
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Every critical component can be prepared, tested, and documented to match vessel
                superintendent standards prior to export.
              </p>
              <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-ice">
                <img
                  src={AKG_ASSETS.equipmentMosaicTwo.url}
                  alt={AKG_ASSETS.equipmentMosaicTwo.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              </div>
            </RevealBlock>

            <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
              {SERVICES_LIST.map((service) => (
                <StaggerCard key={service.title}>
                  <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-2xs transition-all duration-200 hover:border-ocean/50 hover:bg-ice/60">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ocean/10 text-ocean">
                        <Wrench className="h-4 w-4" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-navy">
                        {service.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                    <div className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-medium text-ocean">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Available on request</span>
                    </div>
                  </div>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 7. CTA BANNER */}
      <InquiryCtaBanner />
    </div>
  );
}
