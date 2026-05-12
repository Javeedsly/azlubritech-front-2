"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const easeSoft = [0.25, 0.46, 0.45, 0.94] as const;

/** Scroll ilə görünəndə hər bölmə üçün fərqli yumşaq effekt */
export type SectionRevealPreset =
  | "fadeUp"
  | "fade"
  | "rise"
  | "scaleIn"
  | "slideLeft";

const presetVariants: Record<
  SectionRevealPreset,
  { initial: Record<string, number>; whileInView: Record<string, number> }
> = {
  fadeUp: {
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
  },
  fade: {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
  },
  rise: {
    initial: { opacity: 0, y: 44 },
    whileInView: { opacity: 1, y: 0 },
  },
  scaleIn: {
    initial: { opacity: 0, y: 24, scale: 0.97 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
  },
  slideLeft: {
    initial: { opacity: 0, x: 40 },
    whileInView: { opacity: 1, x: 0 },
  },
};

type Props = {
  children: ReactNode;
  className?: string;
  /** `hero`: səhifə açılan kimi; `section`: scroll ilə görünəndə */
  variant?: "hero" | "section";
  /** Bölmə scroll ilə görünəndə animasiya üslubu (yalnız `section`) */
  preset?: SectionRevealPreset;
};

export default function SectionReveal({
  children,
  className = "",
  variant = "section",
  preset = "fadeUp",
}: Props) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  const transition = {
    duration: 0.95,
    ease: easeSoft,
  };

  if (variant === "hero") {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
      >
        {children}
      </motion.div>
    );
  }

  const v = presetVariants[preset];

  return (
    <motion.div
      className={className}
      initial={v.initial}
      whileInView={v.whileInView}
      viewport={{
        once: true,
        /** Bölmə viewport-a daxil olanda animasiya başlasın */
        amount: 0.28,
        margin: "0px 0px -12% 0px",
      }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
