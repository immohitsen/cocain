/**
 * `next/font/local` is a build-time loader; it has no runtime implementation,
 * so the plain-node test runner needs a stand-in. Mapped in tsconfig.test.json
 * only — the real loader is used for dev and build.
 */
export default function localFont(_opts: unknown) {
  return { className: "font-stub", style: { fontFamily: "stub" }, variable: "--font-stub" };
}
