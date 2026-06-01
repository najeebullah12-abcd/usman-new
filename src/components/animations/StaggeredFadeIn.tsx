import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface StaggeredFadeInProps {
  children: ReactNode;
  delay?: number;
  staggerDelay?: number;
  duration?: number;
  className?: string;
}

export function StaggeredFadeIn({
  children,
  delay = 0,
  staggerDelay = 0.1,
  duration = 0.6,
  className,
}: StaggeredFadeInProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px 0px -50px 0px" }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: (i: number) => ({
          opacity: 1,
          y: 0,
          transition: {
            duration,
            delay: delay + i * staggerDelay,
            ease: "easeOut",
          },
        }),
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}