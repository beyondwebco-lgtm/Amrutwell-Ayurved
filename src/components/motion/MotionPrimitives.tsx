"use client";

import type { ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  MotionConfig,
} from "motion/react";
import { useRef } from "react";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "left" }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-forest via-gold to-sage/80"
    />
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  immediate?: boolean;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  yOffset = 18,
  immediate = false,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: yOffset }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.65,
          delay,
          ease: EDITORIAL_EASE,
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.7,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ImageMaskReveal({
  children,
  className = "",
  delay = 0.08,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.985, clipPath: "inset(5% 0% 0% 0% round 16px)" }}
      whileInView={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 16px)" }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.85,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxFrame({
  children,
  className = "",
  range = 18,
}: {
  children: ReactNode;
  className?: string;
  range?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {prefersReduced ? (
        children
      ) : (
        <motion.div style={{ y }} className="h-full w-full will-change-transform">
          {children}
        </motion.div>
      )}
    </div>
  );
}

export function BotanicalFloat({
  className = "",
  duration = 9,
}: {
  className?: string;
  duration?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      animate={
        prefersReduced
          ? undefined
          : {
              y: [0, -10, 0],
              rotate: [0, 3, 0],
              opacity: [0.85, 1, 0.85],
            }
      }
      transition={
        prefersReduced
          ? undefined
          : {
              duration,
              repeat: Infinity,
              ease: "easeInOut",
            }
      }
    >
      <path
        d="M95 20C58 22 28 52 24 96C62 92 92 62 95 20Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <path
        d="M24 96C44 74 68 48 95 20"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.4"
      />
      <path
        d="M46 72C52 62 60 56 71 53M60 56C63 45 69 38 78 34M42 75C39 66 39 58 43 49"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.3"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

export function PageTransitionWrapper({ children }: { children: ReactNode }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}
