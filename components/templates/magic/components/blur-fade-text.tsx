"use client";

import { AnimatePresence, motion, type Variants } from "motion/react";
import { cn } from "../lib/utils";

interface BlurFadeTextProps {
  text: string;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export default function BlurFadeText({ text, className, delay = 0, yOffset = 8 }: BlurFadeTextProps) {
  const variants: Variants = {
    hidden: { y: yOffset, opacity: 0, filter: "blur(8px)" },
    visible: { y: -yOffset, opacity: 1, filter: "blur(0px)" },
  };

  return (
    <div className="flex">
      <AnimatePresence>
        <motion.span
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={variants}
          transition={{ delay, ease: "easeOut" }}
          className={cn("inline-block", className)}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
