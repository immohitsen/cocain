"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import React, { useRef } from "react";
import { cn } from "../lib/utils";

const DEFAULT_MAGNIFICATION = 60;
const DEFAULT_DISTANCE = 140;

const dockVariants = cva("mx-auto w-max h-full p-2 flex items-end rounded-full border");

export interface DockProps extends VariantProps<typeof dockVariants> {
  className?: string;
  magnification?: number;
  distance?: number;
  children: React.ReactNode;
}

export interface DockIconProps {
  magnification?: number;
  distance?: number;
  mousex?: MotionValue<number>;
  className?: string;
  children?: React.ReactNode;
}

export function DockIcon({
  magnification = DEFAULT_MAGNIFICATION,
  distance = DEFAULT_DISTANCE,
  mousex,
  className,
  children,
}: DockIconProps) {
  const ref = useRef<HTMLDivElement>(null);
  const fallback = useMotionValue(Infinity);

  const distanceCalc = useTransform(mousex ?? fallback, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });
  const widthSync = useTransform(distanceCalc, [-distance, 0, distance], [40, magnification, 40]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      className={cn("flex aspect-square cursor-pointer items-center justify-center rounded-full", className)}
    >
      {children}
    </motion.div>
  );
}

export function Dock({
  className,
  children,
  magnification = DEFAULT_MAGNIFICATION,
  distance = DEFAULT_DISTANCE,
}: DockProps) {
  const mousex = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(e) => mousex.set(e.pageX)}
      onMouseLeave={() => mousex.set(Infinity)}
      className={cn(dockVariants({ className }))}
    >
      {React.Children.map(children, (child) =>
        // only DockIcons get the magnification props (Separators etc. are left untouched)
        React.isValidElement(child) && child.type === DockIcon
          ? React.cloneElement(child as React.ReactElement<DockIconProps>, { mousex, magnification, distance })
          : child,
      )}
    </motion.div>
  );
}
