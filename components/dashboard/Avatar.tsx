"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Avatar with a letter fallback.
 *
 * Client-side because remote avatars fail often enough to matter — a Google
 * picture URL stops resolving when the account changes it, and a user-entered
 * portfolio photo can be any URL at all. onError swaps to the initials rather
 * than leaving a broken-image glyph in the UI.
 */
export function Avatar({
  src,
  name,
  size = 32,
  className = "",
}: {
  src?: string;
  name: string;
  size?: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  const initials =
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase() || "?";

  const show = src && !failed;

  return (
    <span
      title={name || undefined}
      style={{ width: size, height: size }}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-muted-foreground ring-1 ring-border ${className}`}
    >
      {show ? (
        <Image
          src={src}
          alt=""
          width={size}
          height={size}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
          unoptimized={!src.startsWith("/")}
        />
      ) : (
        <span
          className="font-ui font-semibold leading-none"
          style={{ fontSize: Math.max(10, Math.round(size * 0.36)) }}
        >
          {initials}
        </span>
      )}
    </span>
  );
}
