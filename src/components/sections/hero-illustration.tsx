import Image from "next/image";

// Christmas version (Santa hat, mini tree), static only for now. To switch back after the
// holidays, restore the previous version of this file from git: it uses
// "/images/hero-desk-sketch-v2.webp" with the scroll-triggered typing loop
// "/images/hero-desk-sketch-loop-v7.webp".
const STATIC_SRC = "/images/hero-desk-sketch-xmas-e.webp";

export function HeroIllustration() {
  return (
    <Image
      src={STATIC_SRC}
      alt="Illustration of Roy Sheppard in a Santa hat working at his desk"
      width={800}
      height={600}
      sizes="(min-width: 1024px) 640px, (min-width: 640px) 420px, 288px"
      loading="eager"
      fetchPriority="high"
      className="h-auto w-full max-w-72 sm:max-w-105 lg:max-w-160"
    />
  );
}
