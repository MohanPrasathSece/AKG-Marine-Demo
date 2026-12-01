import type { ReactElement } from "react";

import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";

import { COMPANY_INFO } from "@/data/company";

import { RevealBlock } from "./MotionPrimitives";

interface InquiryCtaBannerProps {
  readonly heading?: string;
  readonly description?: string;
  readonly defaultSubject?: string;
}

// Reusable conversion band inviting inquiries via Contact form or WhatsApp.
export function InquiryCtaBanner(props: InquiryCtaBannerProps): ReactElement {
  const {
    heading = "Looking for Reliable Marine Spare Parts?",
    description = "Tell us what you need. Our team will help you source the right marine equipment and machinery.",
    defaultSubject = "Marine Equipment Inquiry",
  } = props;
  return (
    <section className="border-t border-slate-200 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <RevealBlock className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-ocean/25 bg-ice p-8 shadow-sm sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-ocean uppercase">
              Direct Engineering Desk
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              search={{ subject: defaultSubject }}
              className="group inline-flex items-center gap-2.5 rounded-lg bg-ocean px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-xs transition-colors hover:bg-navy"
            >
              <span>Send an Inquiry</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-lg border border-navy/25 bg-white px-6 py-3.5 text-sm font-semibold tracking-wide text-navy transition-colors hover:border-ocean hover:bg-white hover:text-ocean"
            >
              <MessageCircle className="h-4 w-4 text-ocean" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
