"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { SparklesCore } from "@/components/ui/sparkles";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { IconDotsVertical } from "@tabler/icons-react";

interface CompareProps {
  firstImage?: string;
  secondImage?: string;
  firstContent?: React.ReactNode;
  secondContent?: React.ReactNode;
  className?: string;
  firstImageClassName?: string;
  secondImageClassname?: string;
  initialSliderPercentage?: number;
  slideMode?: "hover" | "drag";
  showHandlebar?: boolean;
  autoplay?: boolean;
  autoplayDuration?: number;
  accentColor?: string;
}
export const Compare = ({
  firstImage = "",
  secondImage = "",
  firstContent,
  secondContent,
  className,
  firstImageClassName,
  secondImageClassname,
  initialSliderPercentage = 50,
  slideMode = "hover",
  showHandlebar = true,
  autoplay = false,
  autoplayDuration = 5000,
  accentColor = "#FF4500",
}: CompareProps) => {
  const [sliderXPercent, setSliderXPercent] = useState(initialSliderPercentage);
  const [isDragging, setIsDragging] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);
  const [isMouseOver, setIsMouseOver] = useState(false);
  const autoplayRef = useRef<number | null>(null);
  const autoplayDoneRef = useRef(false);

  const stopAutoplay = useCallback(() => {
    if (autoplayRef.current !== null) {
      cancelAnimationFrame(autoplayRef.current);
      autoplayRef.current = null;
    }
  }, []);

  const startAutoplay = useCallback(() => {
    if (!autoplay || autoplayDoneRef.current) return;

    const startTime = performance.now();
    const duration = autoplayDuration || 3200;

    // Start slightly from the left (20%)
    setSliderXPercent(20);

    const animate = (currentTime: number) => {
      if (autoplayDoneRef.current) return;

      const elapsed = currentTime - startTime;
      const t = Math.min(1, elapsed / duration);

      let position: number;
      if (t <= 0.55) {
        // Phase 1: Left (20%) to Right (80%)
        const p1 = t / 0.55;
        const ease1 = 0.5 - 0.5 * Math.cos(p1 * Math.PI);
        position = 20 + 60 * ease1;
      } else {
        // Phase 2: Right (80%) smoothly glides back to Mid (50%) and stops
        const p2 = (t - 0.55) / 0.45;
        const ease2 = 0.5 - 0.5 * Math.cos(p2 * Math.PI);
        position = 80 - 30 * ease2;
      }

      setSliderXPercent(position);

      if (t < 1) {
        autoplayRef.current = requestAnimationFrame(animate);
      } else {
        setSliderXPercent(initialSliderPercentage);
        autoplayDoneRef.current = true;
        autoplayRef.current = null;
      }
    };

    autoplayRef.current = requestAnimationFrame(animate);
  }, [autoplay, autoplayDuration, initialSliderPercentage]);

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, [startAutoplay, stopAutoplay]);

  function mouseEnterHandler() {
    setIsMouseOver(true);
    stopAutoplay();
    autoplayDoneRef.current = true;
  }

  function mouseLeaveHandler() {
    setIsMouseOver(false);
    if (slideMode === "hover") {
      setSliderXPercent(initialSliderPercentage);
    }
    if (slideMode === "drag") {
      setIsDragging(false);
    }
  }

  const handleStart = useCallback(
    (clientX: number) => {
      stopAutoplay();
      autoplayDoneRef.current = true;
      if (slideMode === "drag") {
        setIsDragging(true);
      }
    },
    [slideMode, stopAutoplay]
  );

  const handleEnd = useCallback(() => {
    if (slideMode === "drag") {
      setIsDragging(false);
    }
  }, [slideMode]);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!sliderRef.current) return;
      stopAutoplay();
      autoplayDoneRef.current = true;
      if (slideMode === "hover" || (slideMode === "drag" && isDragging)) {
        const rect = sliderRef.current.getBoundingClientRect();
        const x = clientX - rect.left;
        const percent = (x / rect.width) * 100;
        requestAnimationFrame(() => {
          setSliderXPercent(Math.max(0, Math.min(100, percent)));
        });
      }
    },
    [slideMode, isDragging, stopAutoplay]
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      stopAutoplay();
      autoplayDoneRef.current = true;
      handleStart(e.clientX);
    },
    [handleStart, stopAutoplay]
  );
  const handleMouseUp = useCallback(() => handleEnd(), [handleEnd]);
  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => handleMove(e.clientX),
    [handleMove]
  );

  const touchStartPos = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      touchStartPos.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
      stopAutoplay();
      autoplayDoneRef.current = true;
    },
    [stopAutoplay]
  );

  const handleTouchEnd = useCallback(() => {
    touchStartPos.current = null;
    handleEnd();
  }, [handleEnd]);

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!touchStartPos.current) return;
      const currentX = e.touches[0].clientX;
      const currentY = e.touches[0].clientY;
      const diffX = Math.abs(currentX - touchStartPos.current.x);
      const diffY = Math.abs(currentY - touchStartPos.current.y);

      // If user is predominantly scrolling vertically, don't hijack touch or update slider!
      if (diffY > diffX && diffY > 6) {
        return;
      }

      // If horizontal gesture:
      if (diffX > 6) {
        stopAutoplay();
        autoplayDoneRef.current = true;
        handleMove(currentX);
      }
    },
    [handleMove, stopAutoplay]
  );

  return (
    <div
      ref={sliderRef}
      className={cn("w-[400px] h-[400px] overflow-hidden", className)}
      style={{
        position: "relative",
        cursor: slideMode === "drag" ? "grab" : "col-resize",
        touchAction: "pan-y",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={mouseLeaveHandler}
      onMouseEnter={mouseEnterHandler}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchMove={handleTouchMove}
    >
      <AnimatePresence initial={false}>
        <motion.div
          className="h-full w-px absolute top-0 m-auto z-30 shadow-[0_0_12px_rgba(255,69,0,0.8)]"
          style={{
            left: `${sliderXPercent}%`,
            top: "0",
            zIndex: 40,
            background: `linear-gradient(to bottom, transparent 5%, ${accentColor} 45%, ${accentColor} 55%, transparent 95%)`,
          }}
          transition={{ duration: 0 }}
        >
          <div
            className="w-32 h-full [mask-image:radial-gradient(100px_at_left,white,transparent)] absolute top-1/2 -translate-y-1/2 left-0 z-20 opacity-60"
            style={{
              background: `linear-gradient(to right, ${accentColor}66, transparent)`,
            }}
          />
          <div
            className="w-10 h-1/2 [mask-image:radial-gradient(50px_at_left,white,transparent)] absolute top-1/2 -translate-y-1/2 left-0 z-10 opacity-90"
            style={{
              background: `linear-gradient(to right, ${accentColor}, transparent)`,
            }}
          />
          <div className="w-10 h-3/4 top-1/2 -translate-y-1/2 absolute -right-10 [mask-image:radial-gradient(100px_at_left,white,transparent)] pointer-events-none">
            <MemoizedSparklesCore
              background="transparent"
              minSize={0.4}
              maxSize={1.1}
              particleDensity={900}
              className="w-full h-full"
              particleColor={accentColor}
            />
          </div>
          {showHandlebar && (
            <div className="h-7 w-7 rounded-full top-1/2 -translate-y-1/2 bg-white z-30 -right-3.5 absolute flex items-center justify-center shadow-[0_2px_12px_rgba(0,0,0,0.6),0_0_20px_rgba(255,69,0,0.5)] border border-neutral-200">
              <IconDotsVertical className="h-3.5 w-3.5 text-neutral-800" />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      <div className="overflow-hidden w-full h-full relative z-20 pointer-events-none">
        <AnimatePresence initial={false}>
          {firstContent ? (
            <motion.div
              className={cn(
                "absolute inset-0 z-20 rounded-2xl shrink-0 w-full h-full select-none overflow-hidden",
                firstImageClassName
              )}
              style={{
                clipPath: `inset(0 ${100 - sliderXPercent}% 0 0)`,
              }}
              transition={{ duration: 0 }}
            >
              <div className="absolute inset-0 w-full h-full pointer-events-auto">
                {firstContent}
              </div>
            </motion.div>
          ) : firstImage ? (
            <motion.div
              className={cn(
                "absolute inset-0 z-20 rounded-2xl shrink-0 w-full h-full select-none overflow-hidden",
                firstImageClassName
              )}
              style={{
                clipPath: `inset(0 ${100 - sliderXPercent}% 0 0)`,
              }}
              transition={{ duration: 0 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="first image"
                src={firstImage}
                className={cn(
                  "absolute inset-0 z-20 rounded-2xl shrink-0 w-full h-full select-none",
                  firstImageClassName
                )}
                draggable={false}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <AnimatePresence initial={false}>
        {secondContent ? (
          <div
            className={cn(
              "absolute top-0 left-0 z-[19] rounded-2xl w-full h-full select-none overflow-hidden pointer-events-auto",
              secondImageClassname
            )}
          >
            {secondContent}
          </div>
        ) : secondImage ? (
          <motion.img
            className={cn(
              "absolute top-0 left-0 z-[19] rounded-2xl w-full h-full select-none",
              secondImageClassname
            )}
            alt="second image"
            src={secondImage}
            draggable={false}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
};

const MemoizedSparklesCore = React.memo(SparklesCore);
