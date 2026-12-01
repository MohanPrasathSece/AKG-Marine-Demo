import type { ReactElement } from "react";

import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";

import { InquiryCtaBanner } from "@/components/InquiryCtaBanner";
import { ImageRevealFrame, RevealBlock, StaggerCard, StaggerGrid } from "@/components/MotionPrimitives";
import { COMPANY_INFO, SERVICES_LIST } from "@/data/company";
import {
  getProductBySlug,
  getRelatedProducts,
  resolveCanonicalProductSlug,
} from "@/data/products";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/$slug")({
  beforeLoad: ({ params }) => {
    const canonical = resolveCanonicalProductSlug(params.slug);
    if (canonical === null) {
      throw notFound();
    }
    if (canonical !== params.slug) {
      throw redirect({
        to: "/products/$slug",
        params: { slug: canonical },
      });
    }
  },
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    if (product === null) {
      throw notFound();
    }
    return {
      product,
      relatedProducts: getRelatedProducts(product.slug, 4),
    };
  },
  head: ({ loaderData }) => {
    const productTitle =
      loaderData === undefined
        ? "Product | AKG Marine"
        : `${loaderData.product.name} | AKG Marine`;
    const productDescription =
      loaderData === undefined
        ? "Marine equipment and ship spare parts supplied by AKG Marine."
        : loaderData.product.shortDescription;
    return {
      meta: [
        { title: productTitle },
        { name: "description", content: productDescription },
      ],
    };
  },
  component: ProductDetailPage,
});

function ProductDetailPage(): ReactElement {
  const { product, relatedProducts } = Route.useLoaderData();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    setSelectedImageIndex(0);
  }, [product.slug]);

  const activeImage = product.galleryImages[selectedImageIndex] ?? product.primaryImage;

  return (
    <div className="bg-white">
      {/* Product Hero Banner */}
      <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20">
        <img
          src={product.primaryImage.url}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-15 blur-[2px]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1D448B] via-[#1D448B]/92 to-[#2593D0]/75"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/80">
            <Link to="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/50" />
            <Link to="/products" className="transition-colors hover:text-white">
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/50" />
            <span className="font-semibold text-white">{product.name}</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <p className="inline-flex rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold tracking-[0.18em] text-white uppercase">
              Marine Equipment Category
            </p>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
              {product.shortDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Main Product Content & Multi-Image Gallery */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Equipment Photography Gallery */}
            <div className="lg:col-span-6">
              <ImageRevealFrame>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-ice p-6">
                  <img
                    src={activeImage.url}
                    alt={activeImage.alt}
                    className="aspect-[4/3] w-full object-contain"
                  />
                </div>
              </ImageRevealFrame>

              {product.galleryImages.length > 1 ? (
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {product.galleryImages.map((img, idx) => (
                    <button
                      key={`${product.slug}-img-${idx}`}
                      type="button"
                      onClick={() => {
                        setSelectedImageIndex(idx);
                      }}
                      className={cn(
                        "overflow-hidden rounded-xl border bg-ice p-2 transition-all",
                        idx === selectedImageIndex
                          ? "border-ocean ring-2 ring-ocean/30"
                          : "border-slate-200 opacity-75 hover:opacity-100",
                      )}
                    >
                      <img
                        src={img.url}
                        alt={img.alt}
                        className="aspect-[4/3] w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            {/* Verified Equipment Information & Inquiry CTA */}
            <RevealBlock className="lg:col-span-6" delay={0.08}>
              <h2 className="font-display text-2xl font-bold text-navy">
                Equipment Overview &amp; Supply Scope
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">{product.overview}</p>

              <div className="mt-8 border-t border-slate-200 pt-7">
                <h3 className="font-display text-sm font-bold tracking-[0.14em] text-navy uppercase">
                  Available Equipment Scope
                </h3>
                <ul className="mt-4 space-y-3">
                  {product.equipmentScope.map((scopeItem) => (
                    <li
                      key={scopeItem}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ocean" />
                      <span>{scopeItem}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-slate-200 pt-7">
                <h3 className="font-display text-sm font-bold tracking-[0.14em] text-navy uppercase">
                  Manufacturers &amp; Series Reference
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {product.verifiedBrands.map((brand) => (
                    <span
                      key={brand}
                      className="rounded-lg border border-ocean/25 bg-ice px-3.5 py-1.5 text-xs font-semibold text-navy"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-ocean/20 bg-ice p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-ocean" />
                  <p className="text-sm leading-relaxed text-slate-700">{product.conditionNote}</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  search={{
                    subject: `Product Inquiry: ${product.name}`,
                    product: product.name,
                  }}
                  className="group inline-flex items-center gap-2.5 rounded-lg bg-ocean px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-xs transition-colors hover:bg-navy"
                >
                  <span>Request Quote for {product.shortName}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(`Hello AKG Marine, I would like to inquire about ${product.name}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-navy/25 bg-white px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:border-ocean hover:bg-ice hover:text-ocean"
                >
                  <MessageCircle className="h-4 w-4 text-ocean" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Inspection & Testing Services Band */}
      <section className="border-t border-slate-100 bg-ice py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <RevealBlock className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-ocean uppercase">
              Optional Pre-Dispatch Preparation
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              Inspection, Testing &amp; Surface Services
            </h2>
          </RevealBlock>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_LIST.map((service) => (
              <div
                key={service.title}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <h3 className="font-display text-base font-bold text-navy">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="border-t border-slate-100 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
              Related Marine Equipment
            </h2>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 rounded-lg border border-ocean/25 px-4 py-2 text-xs font-semibold tracking-wider text-ocean uppercase transition-colors hover:bg-ocean hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Products</span>
            </Link>
          </div>

          <StaggerGrid className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {relatedProducts.map((related) => (
              <StaggerCard key={related.slug}>
                <Link
                  to="/products/$slug"
                  params={{ slug: related.slug }}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:border-ocean/60 hover:shadow-md"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-ice p-3">
                    <img
                      src={related.primaryImage.url}
                      alt={related.primaryImage.alt}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between border-t border-slate-100 p-5">
                    <h3 className="font-display text-base font-bold text-navy group-hover:text-ocean sm:text-lg">
                      {related.shortName}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-ocean uppercase sm:text-sm">
                      View Details
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <InquiryCtaBanner defaultSubject={`Inquiry: ${product.name}`} />
    </div>
  );
}
