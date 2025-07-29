"use client";
import { GlowEffect } from "./GlowEffect";

export const HandWithGlow = () => {
    return (
        <section
            className="relative -bottom-24 h-[708px] right-[295px] w-[708px] max-md:bottom-[-50px] max-md:h-[140px] max-md:inset-x-[200px] max-md:top-[120px] max-md:w-[150px] max-sm:-bottom-5 max-sm:top-20 max-sm:h-[95px] max-sm:left-[140px] max-sm:right-[100px] max-sm:w-[100px]"
            aria-label="Hand with neon glow effect"
        >
            <GlowEffect />
            <img
                src="/assets/images/hand-with-glow.png"
                alt="Hand with neon glare effect"
                className="absolute top-0 left-0 shrink-0 bg-blend-lighten aspect-[1/1] h-[708px] w-[708px]"
                loading="lazy"
                decoding="async"
            />
        </section>
    );
};
