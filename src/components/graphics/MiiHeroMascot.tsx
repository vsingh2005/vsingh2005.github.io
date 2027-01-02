"use client";

import React, { useCallback, useState } from "react";
import Image from "next/image";
import { Channel, CHANNELS, ChannelTv } from "@/components/graphics/ChannelTv";
import { TvBody, TvDial } from "@/components/graphics/TvBody";

export function MiiHeroMascot({ className = "" }: { className?: string }) {
  const [clicked, setClicked] = useState(false);
  const [channel, setChannel] = useState<Channel | null>(null);
  const [dial, setDial] = useState(0);

  const tune = useCallback((next: Channel | null) => {
    setChannel(next);
    if (next) setDial(CHANNELS.indexOf(next));
  }, []);

  return (
    <div className={`hero-tv select-none ${className}`}>
      <div className="hero-tv-scene">
        <div className="tv-set">
          <TvBody />
          <ChannelTv onChannel={tune} />
          <TvDial channel={dial} />
        </div>
        <button
          type="button"
          onClick={() => {
            setClicked(true);
            setTimeout(() => setClicked(false), 2000);
          }}
          className="hero-me isolate rounded-xl"
        >
          <span className="relative whitespace-nowrap px-4 py-1.5 rounded-xl bg-white dark:bg-surface-darkCard text-sm sm:text-base font-semibold text-brand-navy dark:text-white">
            {clicked ? "I can start in January" : channel?.says ?? "Hi, I'm Vansh"}
            <span className="absolute -bottom-1 right-[13cqw] w-3 h-3 rotate-45 bg-white dark:bg-surface-darkCard" />
          </span>
          <Image src="/images/mii-waving.png" alt="Cartoon of Vansh waving" width={640} height={640} priority />
        </button>
      </div>
    </div>
  );
}
