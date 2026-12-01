import type { ReactElement, SyntheticEvent } from "react";

import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

import { AKG_ASSETS } from "@/data/assets";
import { COMPANY_INFO, NAVIGATION_ITEMS } from "@/data/company";
import { PRODUCT_CATEGORIES } from "@/data/products";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

// Consistent Deep Navy Blue footer with Ocean Blue and Silver Grey accents across every AKG Marine page.
export function Footer(): ReactElement {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "error" | "subscribed">("idle");

  const handleNewsletterSubmit = (event: SyntheticEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setNewsletterStatus("error");
      return;
    }
    setNewsletterStatus("subscribed");
    setNewsletterEmail("");
  };

  return (
    <footer className="bg-navy text-white/85">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center rounded-xl bg-white px-4 py-2.5 shadow-xs">
              <img
                src={AKG_ASSETS.logo.url}
                alt={AKG_ASSETS.logo.alt}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/80">
              {COMPANY_INFO.legalSummary}
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ocean" />
                <address className="not-italic text-white/80">
                  {COMPANY_INFO.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ocean" />
                <div className="flex flex-col gap-1">
                  {COMPANY_INFO.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="text-white transition-colors hover:text-ocean"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-ocean" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-white transition-colors hover:text-ocean"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact AKG Marine on WhatsApp"
                className="inline-flex items-center rounded-lg border border-white/25 px-3.5 py-1.5 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:border-ocean hover:bg-ocean"
              >
                WhatsApp
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AKG Marine on LinkedIn"
                className="inline-flex items-center rounded-lg border border-white/25 px-3.5 py-1.5 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:border-ocean hover:bg-ocean"
              >
                LinkedIn
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AKG Marine on Facebook"
                className="inline-flex items-center rounded-lg border border-white/25 px-3.5 py-1.5 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:border-ocean hover:bg-ocean"
              >
                Facebook
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold tracking-[0.2em] text-white uppercase">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-white/80 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.2em] text-white uppercase">
              Equipment &amp; Spares
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((product) => (
                <li key={product.slug}>
                  <Link
                    to="/products/$slug"
                    params={{ slug: product.slug }}
                    className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-white"
                  >
                    <ArrowRight className="h-3 w-3 shrink-0 text-ocean" />
                    <span>{product.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.2em] text-white uppercase">
              Stock Alerts &amp; Newsletter
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-white/80">
              Receive updates on newly arrived ship machinery and reconditioned engine spares from
              our Alang &amp; Mamsa yards.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mt-4 space-y-2.5" noValidate>
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address for stock updates
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(event) => {
                    setNewsletterEmail(event.target.value);
                    if (newsletterStatus !== "idle") {
                      setNewsletterStatus("idle");
                    }
                  }}
                  placeholder="Enter your email"
                  className="min-w-0 flex-1 rounded-lg border border-white/25 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/60 focus:border-ocean focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to stock alerts"
                  className="inline-flex shrink-0 items-center justify-center rounded-lg bg-ocean px-4 py-2.5 text-white transition-colors hover:bg-white hover:text-navy"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              {newsletterStatus === "error" ? (
                <p className="text-xs text-amber-200">Please enter a valid email address.</p>
              ) : null}
              {newsletterStatus === "subscribed" ? (
                <p className="text-xs text-emerald-200">
                  Thank you. Your email has been registered for inventory updates.
                </p>
              ) : null}
            </form>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-8">
          <p className="text-xs leading-relaxed text-[#D0D5DD]">
            {COMPANY_INFO.trademarkDisclaimer}
          </p>
          <div className="mt-4 flex flex-col items-start justify-between gap-2 text-xs text-[#D0D5DD] sm:flex-row sm:items-center">
            <p>{COMPANY_INFO.copyright}</p>
            <p>Bhavnagar &amp; Alang, Gujarat, India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
