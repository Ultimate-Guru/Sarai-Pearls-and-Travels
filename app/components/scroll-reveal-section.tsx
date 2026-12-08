"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ComponentProps } from "react";

type ScrollRevealSectionProps = ComponentProps<typeof motion.section>;

export default function ScrollRevealSection({
  children,
  ...props
}: ScrollRevealSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      {...props}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 50 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}
