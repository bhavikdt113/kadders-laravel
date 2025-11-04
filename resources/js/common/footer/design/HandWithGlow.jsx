"use client";
import { GlowEffect } from "./GlowEffect";

export const HandWithGlow = () => {
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    return (
        <div>
            <div className="max-sm:hidden">
                <section
                    className="relative bottom-7 h-[708px] w-[708px] max-md:bottom-[-50px] max-md:h-[140px] max-md:inset-x-[200px] max-md:top-[120px] max-md:w-[150px] max-sm:-bottom-5 max-sm:top-20 max-sm:h-[95px] max-sm:left-[140px] max-sm:right-[100px] max-sm:w-[100px]"
                    aria-label="Hand with neon glow effect"
                >
                    <img
                        src={`${cdnUrl}/images/hand-with-glow.png`}
                        alt="Hand with neon glare effect"
                        className="absolute top-0 left-0 shrink-0 mix-blend-lighten aspect-[1/1] h-[708px] w-[708px] hand-image"
                        loading="lazy"
                        decoding="async"
                    />

                    <GlowEffect />
                </section>
            </div>

            <div className="md:hidden flex">
                <section aria-label="Hand with neon glow effect">
                    <img
                        src={`${cdnUrl}/images/hand-with-glow.png`}
                        alt="Hand with neon glare effect"
                        className="mix-blend-lighten"
                        loading="lazy"
                        decoding="async"
                    />
                </section>
            </div>
        </div>
    );
};
