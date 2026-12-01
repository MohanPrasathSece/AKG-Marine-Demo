import type { ReactElement } from "react";

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, Clock } from "lucide-react";

import { InquiryCtaBanner } from "@/components/InquiryCtaBanner";
import { StaggerCard, StaggerGrid } from "@/components/MotionPrimitives";
import { PageHero } from "@/components/PageHero";
import { AKG_ASSETS } from "@/data/assets";
import { BLOG_ARTICLES } from "@/data/blog";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Insights & Updates | Marine Engineering Blog — AKG Marine" },
      {
        name: "description",
        content:
          "Technical maintenance articles, machinery inspection standards, and marine spare parts sourcing insights from AKG Marine.",
      },
    ],
  }),
  component: BlogIndexPage,
});

function BlogIndexPage(): ReactElement {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Maritime Engineering Journal"
        title="Insights & Updates"
        subtitle="Technical maintenance guides, inspection standards, and spare parts sourcing knowledge for ship owners, superintendents, and marine engineers."
        imageUrl={AKG_ASSETS.cargoShipHero.url}
        imageAlt={AKG_ASSETS.cargoShipHero.alt}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_ARTICLES.map((article) => (
              <StaggerCard key={article.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:border-ocean/50 hover:shadow-lg">
                  <Link
                    to="/blog/$slug"
                    params={{ slug: article.slug }}
                    className="block aspect-[16/10] overflow-hidden bg-ice p-4"
                  >
                    <img
                      src={article.featuredImage.url}
                      alt={article.featuredImage.alt}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between border-t border-slate-100 p-6">
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
                        <span className="rounded-full bg-ocean/10 px-3 py-0.5 font-semibold tracking-[0.08em] text-ocean uppercase">
                          {article.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-600">
                          <Clock className="h-3.5 w-3.5" />
                          {article.readTime}
                        </span>
                      </div>

                      <h2 className="mt-3 font-display text-xl font-bold leading-snug text-navy transition-colors group-hover:text-ocean">
                        <Link to="/blog/$slug" params={{ slug: article.slug }}>
                          {article.title}
                        </Link>
                      </h2>

                      <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
                        <Calendar className="h-4 w-4 text-ocean" />
                        {article.publishedAt}
                      </span>
                      <Link
                        to="/blog/$slug"
                        params={{ slug: article.slug }}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold tracking-wider text-ocean uppercase transition-colors hover:text-navy"
                      >
                        <span>Read More</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <InquiryCtaBanner />
    </div>
  );
}
