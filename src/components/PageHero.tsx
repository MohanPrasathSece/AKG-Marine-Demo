import type { ReactElement, ReactNode } from "react";

import { motion } from "framer-motion";

import { ParallaxBackdrop } from "./MotionPrimitives";

interface PageHeroProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly subtitle: string;
  readonly imageUrl: string;
  readonly imageAlt: string;
  readonly children?: ReactNode;
}

const INDUSTRIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Reusable photography-first Deep Navy & Ocean Blue hero header for subpages.
export function PageHero(props: PageHeroProps): ReactElement {
  const { eyebrow, title, subtitle, imageUrl, imageAlt, children } = props;
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28">
      <ParallaxBackdrop
        src={imageUrl}
        alt={imageAlt}
        className="h-full w-full object-cover object-center opacity-35"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#1D448B] via-[#1D448B]/90 to-[#2593D0]/65"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: INDUSTRIAL_EASE }}
          className="max-w-3xl"
        >
          {eyebrow === undefined || eyebrow === "" ? null : (
            <p className="mb-4 inline-flex items-center rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-xs">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            {subtitle}
          </p>
          {children === undefined ? null : <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
