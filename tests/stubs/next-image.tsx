/**
 * `next/image` resolves its loader from the build config, which the plain-node
 * test runner has no access to. The tests assert the data -> markup contract,
 * not image optimisation, so a plain <img> stands in. Mapped in
 * tsconfig.test.json only.
 */
/* eslint-disable @next/next/no-img-element, jsx-a11y/alt-text */
import type { ImgHTMLAttributes } from "react";

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  src?: string | { src?: string };
  fill?: boolean;
  priority?: boolean;
  quality?: number;
  placeholder?: string;
  blurDataURL?: string;
  unoptimized?: boolean;
  loader?: unknown;
  sizes?: string;
};

export default function Image({ fill, priority, quality, placeholder, blurDataURL, unoptimized, loader, src, ...rest }: Props) {
  const resolved = typeof src === "string" ? src : src?.src;
  return <img src={resolved} {...rest} />;
}
