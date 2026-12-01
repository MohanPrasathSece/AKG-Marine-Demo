import type { HTMLMotionProps, Transition } from "framer-motion";
import type { ReactElement, ReactNode } from "react";

import { motion, stagger, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const INDUSTRIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const DEFAULT_TRANSITION: Transition = {
  duration: 0.65,
  ease: INDUSTRIAL_EASE,
};

interface RevealBlockProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delay?: number;
}

// Scroll-triggered subtle fade-up reveal for sections and editorial blocks.
export function RevealBlock(props: RevealBlockProps): ReactElement {
  const { children, className, delay = 0 } = props;
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ ...DEFAULT_TRANSITION, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealFrameProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delay?: number;
}

// Smooth scale and opacity reveal tailored for large machinery photography.
export function ImageRevealFrame(props: ImageRevealFrameProps): ReactElement {
  const { children, className, delay = 0 } = props;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.75, ease: INDUSTRIAL_EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  readonly children: ReactNode;
  readonly className?: string;
}

// Container that staggers the entrance of product or equipment cards.
export function StaggerGrid(props: StaggerGridProps): ReactElement {
  const { children, className } = props;
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: stagger(0.065),
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerCardProps {
  readonly children: ReactNode;
  readonly className?: string;
}

// Child item within StaggerGrid.
export function StaggerCard(props: StaggerCardProps): ReactElement {
  const { children, className } = props;
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: DEFAULT_TRANSITION,
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxBackdropProps {
  readonly src: string;
  readonly alt: string;
  readonly className?: string;
}

// Subtle vertical scroll parallax wrapper for hero photography.
export function ParallaxBackdrop(props: ParallaxBackdropProps): ReactElement {
  const { src, alt, className } = props;
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const translateY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      <motion.img
        src={src}
        alt={alt}
        style={{ y: translateY, scale }}
        className={className ?? "h-full w-full object-cover object-center"}
      />
    </div>
  );
}

interface PageTransitionFrameProps extends HTMLMotionProps<"div"> {
  readonly children: ReactNode;
}

// Subtle route entry transition preserving immediate above-the-fold legibility.
export function PageTransitionFrame(props: PageTransitionFrameProps): ReactElement {
  const { children, className, ...rest } = props;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: INDUSTRIAL_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
