"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { joinClassNames } from "@/lib/utils";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function AnimatedSection({
  children,
  className,
  delay = 0,
}: AnimatedSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={joinClassNames(className)}
      initial={false}
      transition={{
        delay,
        duration: 0.35,
        ease: "easeOut",
      }}
      viewport={{ amount: 0.2, once: true }}
      whileInView={shouldReduceMotion ? undefined : { y: [18, 0] }}
    >
      {children}
    </motion.div>
  );
}
