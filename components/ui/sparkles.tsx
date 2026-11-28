"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface SparklesProps {
  id?: string;
  className?: string;
  background?: string;
  minSize?: number;
  maxSize?: number;
  speed?: number;
  particleColor?: string;
  particleDensity?: number;
}

export const SparklesCore: React.FC<SparklesProps> = ({
  className,
  background = "transparent",
  minSize = 0.4,
  maxSize = 1.2,
  speed = 1,
  particleColor = "#FF4500",
  particleDensity = 60,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 300);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 300);

    const count = Math.min(120, Math.max(15, Math.floor((width * height) / 2500) * (particleDensity / 50)));

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * (maxSize - minSize) + minSize,
      speedY: (Math.random() - 0.5) * speed * 0.8,
      speedX: (Math.random() - 0.5) * speed * 0.8,
      opacity: Math.random(),
      fadeSpeed: 0.01 + Math.random() * 0.02,
    }));

    let isVisible = true;
    let observer: IntersectionObserver | null = null;

    const render = () => {
      if (!isVisible) {
        animationFrameId = 0;
        return;
      }
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.opacity += p.fadeSpeed;
        if (p.opacity > 1 || p.opacity < 0.1) {
          p.fadeSpeed = -p.fadeSpeed;
        }

        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = particleColor;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(([entry]) => {
        const nextVisible = entry.isIntersecting;
        if (nextVisible && !isVisible) {
          isVisible = true;
          if (!animationFrameId) {
            animationFrameId = requestAnimationFrame(render);
          }
        } else {
          isVisible = nextVisible;
        }
      });
      observer.observe(canvas);
    }

    render();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || 300;
      height = canvas.height = canvas.parentElement?.clientHeight || 300;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      if (observer) observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [minSize, maxSize, speed, particleColor, particleDensity]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("pointer-events-none block h-full w-full", className)}
      style={{ background }}
    />
  );
};
