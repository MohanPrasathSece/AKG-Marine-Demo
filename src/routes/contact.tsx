import type { ReactElement, SyntheticEvent } from "react";

import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { z } from "zod";

import { RevealBlock } from "@/components/MotionPrimitives";
import { PageHero } from "@/components/PageHero";
import { AKG_ASSETS } from "@/data/assets";
import { COMPANY_INFO } from "@/data/company";

const contactSearchSchema = z.object({
  subject: z.string().optional(),
  product: z.string().optional(),
});

const inquiryFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.email("Please enter a valid email address."),
  phone: z.string().trim().min(6, "Please enter a valid contact phone number."),
  subject: z.string().trim().min(2, "Please specify the subject or required part."),
  message: z.string().trim().min(10, "Please share part numbers, make/model, or quantity details."),
});

interface InquiryFieldErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export const Route = createFileRoute("/contact")({
  validateSearch: (search) => contactSearchSchema.parse(search),
  head: () => ({
    meta: [
      { title: "Contact AKG Marine | Marine Spare Parts Inquiry — Bhavnagar & Alang" },
      {
        name: "description",
        content:
          "Contact AKG Marine in Bhavnagar, Gujarat for main and auxiliary engines, oil purifiers, heat exchangers, governors, turbochargers, and marine spare parts inquiries.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage(): ReactElement {
  const search = Route.useSearch();
  const productFallback = search.product === undefined ? "" : `Inquiry: ${search.product}`;
  const initialSubject = search.subject ?? productFallback;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<InquiryFieldErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    readonly name: string;
    readonly subject: string;
    readonly mailtoHref: string;
    readonly whatsappHref: string;
  } | null>(null);

  useEffect(() => {
    if (search.subject !== undefined && search.subject !== "") {
      setSubject(search.subject);
    } else if (search.product !== undefined && search.product !== "") {
      setSubject(`Inquiry: ${search.product}`);
    }
  }, [search.product, search.subject]);

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const parsed = inquiryFormSchema.safeParse({
      name,
      email: email.trim(),
      phone,
      subject,
      message,
    });

    if (!parsed.success) {
      const nextErrors: InquiryFieldErrors = {};
      for (const issue of parsed.error.issues) {
        const fieldName = issue.path[0];
        if (fieldName === "name" && nextErrors.name === undefined) {
          nextErrors.name = issue.message;
        } else if (fieldName === "email" && nextErrors.email === undefined) {
          nextErrors.email = issue.message;
        } else if (fieldName === "phone" && nextErrors.phone === undefined) {
          nextErrors.phone = issue.message;
        } else if (fieldName === "subject" && nextErrors.subject === undefined) {
          nextErrors.subject = issue.message;
        } else if (fieldName === "message" && nextErrors.message === undefined) {
          nextErrors.message = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    const data = parsed.data;
    const bodyText = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nSubject: ${data.subject}\n\nRequirements:\n${data.message}`;
    const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(bodyText)}`;
    const whatsappHref = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(bodyText)}`;

    setSubmittedSummary({
      name: data.name,
      subject: data.subject,
      mailtoHref,
      whatsappHref,
    });
  };

  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Engineering & Export Desk"
        title="Let's Discuss Your Marine Equipment Requirements."
        subtitle="Looking for a particular marine spare part or machinery? Contact our team and share your requirements."
        imageUrl={AKG_ASSETS.cargoShipHero.url}
        imageAlt={AKG_ASSETS.cargoShipHero.alt}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Inquiry Form */}
            <RevealBlock className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
                <p className="text-xs font-semibold tracking-[0.2em] text-ocean uppercase">
                  Direct Inquiry Form
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                  Send Us Your Spare Parts Requirement
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Include vessel engine make, model, part number, or machinery condition requirements
                  so our Bhavnagar technical desk can respond accurately.
                </p>

                {submittedSummary === null ? (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold tracking-wider text-navy uppercase"
                        >
                          Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(event) => {
                            setName(event.target.value);
                          }}
                          placeholder="Chief Engineer / Superintendent Name"
                          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-navy placeholder:text-silver focus:border-ocean focus:outline-none"
                        />
                        {fieldErrors.name === undefined ? null : (
                          <p className="mt-1.5 text-xs text-red-600">{fieldErrors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold tracking-wider text-navy uppercase"
                        >
                          Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(event) => {
                            setEmail(event.target.value);
                          }}
                          placeholder="technical@shippingcompany.com"
                          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-navy placeholder:text-silver focus:border-ocean focus:outline-none"
                        />
                        {fieldErrors.email === undefined ? null : (
                          <p className="mt-1.5 text-xs text-red-600">{fieldErrors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold tracking-wider text-navy uppercase"
                        >
                          Phone *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(event) => {
                            setPhone(event.target.value);
                          }}
                          placeholder="+91 987 919 1005"
                          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-navy placeholder:text-silver focus:border-ocean focus:outline-none"
                        />
                        {fieldErrors.phone === undefined ? null : (
                          <p className="mt-1.5 text-xs text-red-600">{fieldErrors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-xs font-semibold tracking-wider text-navy uppercase"
                        >
                          Subject *
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          value={subject}
                          onChange={(event) => {
                            setSubject(event.target.value);
                          }}
                          placeholder="Parts on Demand / Engine Model"
                          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-navy placeholder:text-silver focus:border-ocean focus:outline-none"
                        />
                        {fieldErrors.subject === undefined ? null : (
                          <p className="mt-1.5 text-xs text-red-600">{fieldErrors.subject}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold tracking-wider text-navy uppercase"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={message}
                        onChange={(event) => {
                          setMessage(event.target.value);
                        }}
                        placeholder="Share equipment make, model, serial/part numbers, required inspection (MPI / Class Survey), and delivery port..."
                        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-navy placeholder:text-silver focus:border-ocean focus:outline-none"
                      />
                      {fieldErrors.message === undefined ? null : (
                        <p className="mt-1.5 text-xs text-red-600">{fieldErrors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 rounded-lg bg-ocean px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-xs transition-colors hover:bg-navy"
                    >
                      <span>Submit Inquiry</span>
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                ) : (
                  <div className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50/70 p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                      <div>
                        <h3 className="font-display text-lg font-bold text-navy">
                          Inquiry Prepared for {submittedSummary.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-700">
                          Your requirement regarding{" "}
                          <span className="font-semibold">{submittedSummary.subject}</span> is
                          validated. Transmit it directly to our engineering desk via your email
                          client or WhatsApp below:
                        </p>
                        <div className="mt-5 flex flex-wrap gap-3">
                          <a
                            href={submittedSummary.mailtoHref}
                            className="inline-flex items-center gap-2 rounded-lg bg-ocean px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-navy"
                          >
                            <Mail className="h-4 w-4" />
                            <span>Send via Email ({COMPANY_INFO.email})</span>
                          </a>
                          <a
                            href={submittedSummary.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-navy/25 bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-navy uppercase transition-colors hover:bg-ice"
                          >
                            <MessageCircle className="h-4 w-4 text-ocean" />
                            <span>Send via WhatsApp</span>
                          </a>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedSummary(null);
                            setName("");
                            setEmail("");
                            setPhone("");
                            setSubject("");
                            setMessage("");
                          }}
                          className="mt-5 text-xs font-semibold text-ocean underline underline-offset-4 hover:text-navy"
                        >
                          Submit another inquiry
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </RevealBlock>

            {/* Contact Details & Bhavnagar Map */}
            <RevealBlock className="space-y-6 lg:col-span-5" delay={0.1}>
              <div className="rounded-2xl border border-navy/15 bg-navy p-8 text-white shadow-xs">
                <p className="text-xs font-semibold tracking-[0.2em] text-ocean uppercase">
                  Head Office — Bhavnagar
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  AKG Marine Contact Details
                </h3>

                <div className="mt-7 space-y-6 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ocean" />
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-white/65 uppercase">
                        Office Address
                      </p>
                      <address className="mt-1.5 not-italic leading-relaxed text-white">
                        {COMPANY_INFO.addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-ocean" />
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-white/65 uppercase">
                        Direct Phone Lines
                      </p>
                      <div className="mt-1.5 flex flex-col gap-1.5">
                        {COMPANY_INFO.phones.map((phoneItem) => (
                          <a
                            key={phoneItem.href}
                            href={phoneItem.href}
                            className="text-base font-semibold text-white transition-colors hover:text-ocean"
                          >
                            {phoneItem.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-ocean" />
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-white/65 uppercase">
                        Email
                      </p>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="mt-1.5 inline-block text-base font-semibold text-white transition-colors hover:text-ocean"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/15 pt-6">
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2.5 rounded-lg bg-ocean px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-navy"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-ice">
                <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3">
                  <span className="text-xs font-semibold tracking-wider text-navy uppercase">
                    Bhavnagar Office Location
                  </span>
                  <a
                    href={COMPANY_INFO.mapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-ocean hover:underline"
                  >
                    Open in Google Maps
                  </a>
                </div>
                <iframe
                  title="AKG Marine Office Map — 312 Madhav Darshan, Waghawadi Road, Bhavnagar"
                  src={COMPANY_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0"
                />
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>
    </div>
  );
}
