import type { ReactElement } from "react";

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";

import { InquiryCtaBanner } from "@/components/InquiryCtaBanner";
import { RevealBlock, StaggerCard, StaggerGrid } from "@/components/MotionPrimitives";
import { PageHero } from "@/components/PageHero";
import { AKG_ASSETS } from "@/data/assets";
import { ADDITIONAL_EQUIPMENT_ON_REQUEST, PRODUCT_CATEGORIES } from "@/data/products";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Marine Equipment & Ship Spare Parts | Products — AKG Marine" },
      {
        name: "description",
        content:
          "Explore AKG Marine's complete range of main and auxiliary engines, engine spares, oil purifiers, fresh water generators, heat exchangers, hydraulic pumps, governors, turbochargers, and marine hardware.",
      },
    ],
  }),
  component: ProductsIndexPage,
});

function ProductsIndexPage(): ReactElement {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Equipment Catalog"
        title="Our Products"
        subtitle="Explore our extensive range of marine machinery and ship spare parts."
        imageUrl={AKG_ASSETS.equipmentMosaicTwo.url}
        imageAlt={AKG_ASSETS.equipmentMosaicTwo.alt}
      />

      {/* Core 8 Equipment Categories Grid */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <RevealBlock className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-ocean uppercase">
              Primary Machinery &amp; Spare Parts
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Core Marine Equipment Categories
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Select a category below to view equipment photographs, verified manufacturer coverage,
              and direct inquiry options.
            </p>
          </RevealBlock>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_CATEGORIES.map((product) => (
              <StaggerCard key={product.slug}>
                <Link
                  to="/products/$slug"
                  params={{ slug: product.slug }}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:border-ocean/60 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-ice p-4">
                    <img
                      src={product.primaryImage.url}
                      alt={product.primaryImage.alt}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between border-t border-slate-100 p-6">
                    <div>
                      <h3 className="font-display text-xl font-bold text-navy transition-colors group-hover:text-ocean">
                        {product.shortName}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                        {product.shortDescription}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold tracking-wider text-ocean uppercase">
                      <span>View Details</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Additional Equipment Available on Request */}
      <section className="border-t border-slate-100 bg-ice py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <RevealBlock className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-ocean uppercase">
                Parts on Demand
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Additional Ship Equipment Available on Request
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Beyond our eight core stock lines, our Alang sourcing desk locates specialized
                auxiliary machinery, navigational instruments, and safety detectors upon vessel
                specification.
              </p>
            </div>
            <Link
              to="/contact"
              search={{ subject: "Parts on Demand" }}
              className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-ocean px-6 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase shadow-xs transition-colors hover:bg-navy"
            >
              <span>Request Custom Sourcing</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </RevealBlock>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ADDITIONAL_EQUIPMENT_ON_REQUEST.map((item) => (
              <StaggerCard key={item.title}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-ocean" />
                      <h3 className="font-display text-lg font-bold text-navy">{item.title}</h3>
                    </div>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                      {item.brandsOrNote}
                    </p>
                  </div>
                  <div className="mt-5 pt-3">
                    <Link
                      to="/contact"
                      search={{ subject: `Inquiry: ${item.title}` }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold tracking-wider text-ocean uppercase transition-colors hover:text-navy"
                    >
                      <span>Inquire Availability</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <InquiryCtaBanner />
    </div>
  );
}
