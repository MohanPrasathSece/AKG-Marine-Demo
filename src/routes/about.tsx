import type { ReactElement } from "react";

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Building2, CheckCircle2, Eye, Warehouse } from "lucide-react";
import { useState } from "react";

import { InquiryCtaBanner } from "@/components/InquiryCtaBanner";
import {
  ImageRevealFrame,
  RevealBlock,
  StaggerCard,
  StaggerGrid,
} from "@/components/MotionPrimitives";
import { PageHero } from "@/components/PageHero";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AKG_ASSETS } from "@/data/assets";
import { ABOUT_CREDENTIALS, COMPANY_INFO } from "@/data/company";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About AKG Marine | Ship Spare Parts Exporter Since 2006" },
      {
        name: "description",
        content:
          "Learn about AKG Marine in Bhavnagar, Gujarat — operating two ship recycling yards in Alang, a 10,000 sq. yard warehouse at Mamsa, and D&B certified marine machinery export since 2006.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage(): ReactElement {
  const [certificateDialogOpen, setCertificateDialogOpen] = useState(false);

  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Established 2006 — Bhavnagar & Alang"
        title="About AKG Marine"
        subtitle="Genuine Used Ship Parts Supplier & Exporter of Marine Spares."
        imageUrl={AKG_ASSETS.cargoShipHero.url}
        imageAlt={AKG_ASSETS.cargoShipHero.alt}
      />

      {/* Company Introduction */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <RevealBlock className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.22em] text-ocean uppercase">
                Company Introduction
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Marine Equipment Sourcing &amp; Export Since 2006
              </h2>
              <p className="mt-6 text-base leading-relaxed text-slate-600">
                Founded in {COMPANY_INFO.foundedYear} and headquartered in Bhavnagar, Gujarat, AKG
                Marine specializes in the sourcing, inspection, reconditioning, and international
                export of genuine used ship machinery and marine spare parts.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Positioned adjacent to the Alang ship recycling yards—the world&apos;s foremost
                source of ocean-going vessel machinery—we supply ship owners, technical managers,
                dry-docks, and marine engineering firms across Asia, the Middle East, and Europe.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/products"
                  className="group inline-flex items-center gap-2 rounded-lg bg-ocean px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-navy"
                >
                  <span>Browse Equipment Catalog</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  search={{ subject: "Company & Sourcing Inquiry" }}
                  className="inline-flex items-center rounded-lg border border-navy/25 bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-ocean hover:bg-ice hover:text-ocean"
                >
                  <span>Contact Our Office</span>
                </Link>
              </div>
            </RevealBlock>

            <ImageRevealFrame className="lg:col-span-6" delay={0.1}>
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-ice">
                <img
                  src={AKG_ASSETS.equipmentMosaicOne.url}
                  alt={AKG_ASSETS.equipmentMosaicOne.alt}
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              </div>
            </ImageRevealFrame>
          </div>
        </div>
      </section>

      {/* Our Experience */}
      <section className="border-t border-slate-100 bg-ice py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <ImageRevealFrame className="order-2 lg:order-1 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <img
                  src={AKG_ASSETS.equipmentMosaicTwo.url}
                  alt={AKG_ASSETS.equipmentMosaicTwo.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              </div>
            </ImageRevealFrame>

            <RevealBlock className="order-1 lg:order-2 lg:col-span-6" delay={0.1}>
              <p className="text-xs font-semibold tracking-[0.22em] text-ocean uppercase">
                Infrastructure &amp; Capabilities
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Our Experience &amp; Yard Footprint
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                Our sourcing advantage comes from direct operational infrastructure rather than
                brokering alone, backed by an experienced technical workforce capable of identifying,
                dismantling, and verifying complex marine machinery.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ocean/10 text-ocean">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy">
                      {ABOUT_CREDENTIALS.yardsSummary}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">
                      Direct access to incoming ocean-going vessels for timely dismantling and
                      recovery of main engines, auxiliary generators, purifiers, and deck
                      machinery.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ocean/10 text-ocean">
                    <Warehouse className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy">
                      {ABOUT_CREDENTIALS.warehouseSummary}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">
                      Dedicated storage, cleaning, testing, and export packaging facility holding
                      ready-to-dispatch marine spare parts and major assemblies.
                    </p>
                  </div>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Our Mission & Quality Policy */}
      <section className="bg-navy py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <RevealBlock>
                <p className="text-xs font-semibold tracking-[0.22em] text-ocean uppercase">
                  Guiding Principles
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold text-white">Our Mission</h2>
                <p className="mt-4 text-sm leading-relaxed text-white/80">
                  Delivering dependable marine engineering components on schedule under our core
                  operating commitment: On Time, Every Time.
                </p>
              </RevealBlock>

              <StaggerGrid className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ABOUT_CREDENTIALS.missionPoints.map((point) => (
                  <StaggerCard key={point.title}>
                    <div className="h-full rounded-xl border border-white/15 bg-white/[0.06] p-6">
                      <h3 className="font-display text-lg font-bold text-ocean">{point.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-white/85">
                        {point.description}
                      </p>
                    </div>
                  </StaggerCard>
                ))}
              </StaggerGrid>
            </div>

            <div>
              <RevealBlock delay={0.08}>
                <p className="text-xs font-semibold tracking-[0.22em] text-ocean uppercase">
                  Quality Commitment
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold text-white">Quality Policy</h2>
                <p className="mt-4 text-base leading-relaxed text-white/80">
                  Every unit supplied by AKG Marine undergoes thorough technical evaluation so
                  marine superintendents receive accurate, serviceable hardware.
                </p>
              </RevealBlock>

              <StaggerGrid className="mt-8 space-y-4">
                {ABOUT_CREDENTIALS.qualityPolicyPoints.map((policy) => (
                  <StaggerCard key={policy.title}>
                    <div className="flex items-start gap-4 rounded-xl border border-white/15 bg-white/[0.06] p-6">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-ocean" />
                      <div>
                        <h3 className="font-display text-lg font-bold text-white">
                          {policy.title}
                        </h3>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-white/85">
                          {policy.description}
                        </p>
                      </div>
                    </div>
                  </StaggerCard>
                ))}
              </StaggerGrid>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications (D&B Certificate) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-ocean uppercase">
                <Award className="h-4 w-4 text-ocean" />
                <span>Verified Credentials</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                D&amp;B Certification &amp; Corporate Registration
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                {ABOUT_CREDENTIALS.dnbStatement}
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                International ship owners, fleet procurement teams, and maritime insurers can
                verify our registered commercial profile and trade track record in Bhavnagar,
                Gujarat.
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => {
                    setCertificateDialogOpen(true);
                  }}
                  className="inline-flex items-center gap-2.5 rounded-lg bg-ocean px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-navy"
                >
                  <Eye className="h-4 w-4" />
                  <span>View Certificate</span>
                </button>
              </div>
            </RevealBlock>

            <ImageRevealFrame className="lg:col-span-6" delay={0.1}>
              <button
                type="button"
                onClick={() => {
                  setCertificateDialogOpen(true);
                }}
                aria-label="Open full D&B Certification image"
                className="group block w-full overflow-hidden rounded-2xl border border-slate-200 bg-ice p-4 text-left transition-all hover:border-ocean/50 hover:shadow-md"
              >
                <div className="overflow-hidden rounded-xl bg-white">
                  <img
                    src={AKG_ASSETS.dnbCertification.url}
                    alt={AKG_ASSETS.dnbCertification.alt}
                    loading="lazy"
                    className="mx-auto max-h-[420px] w-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="mt-3 text-center text-xs font-semibold tracking-wider text-ocean uppercase">
                  Click to inspect full Dun &amp; Bradstreet (D&amp;B) Certificate
                </p>
              </button>
            </ImageRevealFrame>
          </div>
        </div>
      </section>

      <Dialog open={certificateDialogOpen} onOpenChange={setCertificateDialogOpen}>
        <DialogContent className="max-w-3xl rounded-2xl bg-white p-6">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold text-navy">
              Dun &amp; Bradstreet (D&amp;B) Certification — AKG Marine
            </DialogTitle>
            <DialogDescription className="text-slate-600">
              {ABOUT_CREDENTIALS.dnbStatement}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-ice p-3">
            <img
              src={AKG_ASSETS.dnbCertification.url}
              alt={AKG_ASSETS.dnbCertification.alt}
              className="mx-auto max-h-[72vh] w-auto object-contain"
            />
          </div>
        </DialogContent>
      </Dialog>

      <InquiryCtaBanner />
    </div>
  );
}
