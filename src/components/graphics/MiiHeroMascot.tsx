"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Channel, ChannelTv } from "@/components/graphics/ChannelTv";

export function MiiHeroMascot({ className = "" }: { className?: string }) {
  const [clicked, setClicked] = useState(false);
  const [channel, setChannel] = useState<Channel | null>(null);

  return (
    <div className={`hero-tv select-none ${className}`}>
      <div className="hero-tv-scene">
        <div className="tv-set">
          <div className="tv-case">
            <ChannelTv onChannel={setChannel} />
          </div>
          <div className="tv-chin" aria-hidden="true"><span /><i /><i /><i /></div>
        </div>
        <div className="tv-stand" aria-hidden="true" />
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
