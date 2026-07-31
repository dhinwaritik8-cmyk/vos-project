"use client";

import HeroContent from "./HeroContent";
import HeroSearch from "./HeroSearch";
import HeroStats from "./HeroStats";

import type {
  HeroData,
  HeroStat,
} from "./types";

interface HeroProps {
  hero?: HeroData;
  stats?: HeroStat[];
}

export default function Hero({
  hero,
  stats = [],
}: HeroProps) {
  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Background Image */}

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${
            hero?.backgroundImage?.startsWith("http")
              ? hero.backgroundImage
              : `${process.env.NEXT_PUBLIC_MEDIA_URL}${hero?.backgroundImage ?? ""}`
          })`,
        }}
      />


      {/* Dark Premium Overlay */}

      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />


      {/* Bottom Glow */}

      <div className="absolute bottom-0 left-0 h-72 w-full bg-gradient-to-t from-black/40 to-transparent" />


      {/* Content */}

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-20 pt-32">


        <HeroContent
          hero={hero}
        />


        {/* Search */}

        <div className="mt-16">
          <HeroSearch />
        </div>


        {/* Stats */}

        <div className="mt-14">
          <HeroStats
            stats={stats}
          />
        </div>


      </div>

    </section>
  );
}