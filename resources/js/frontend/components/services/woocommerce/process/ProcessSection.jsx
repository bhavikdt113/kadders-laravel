import { useEffect, useRef, useState } from "react";
import { MiddleLine } from "./MiddleLine";
import { useArrayTranslation } from "../../../../../useArrayTranslation";
import BadgeWhite from "../../../../../common/badges/BadgeWhite";
import { SecondaryButton } from "../../../../../common/SecondaryButton";

const CARD_SPEEDS = [0.3, 0.6, 0.9, 1.2, 1.5];
const STICKY_TOP = 32; // px

export const ProcessSection = () => {
    const processes = useArrayTranslation("woocommerce_processes");
    const badgeTitle = useArrayTranslation("woocommerce_processes_badge");
    const heading = useArrayTranslation("woocommerce_processes_heading");
    const description = useArrayTranslation("woocommerce_processes_desc");

    const sectionRef = useRef(null);
    const leftRef = useRef(null);
    const cardRefs = useRef([]);
    const lineRef = useRef(null);

    const [isSticky, setIsSticky] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [activeIconIndex, setActiveIconIndex] = useState(0);

    useEffect(() => {
        let ticking = false;
        const iconPositions = [30, 390, 690, 950, 1250];

        const handleScroll = () => {
            if (!sectionRef.current || !leftRef.current) return;
            if (ticking) return;
            ticking = true;

            requestAnimationFrame(() => {
                const sectionRect = sectionRef.current.getBoundingClientRect();
                const leftRect = leftRef.current.getBoundingClientRect();
                const vh = window.innerHeight;

                // progress (for non-sticky fill)
                const totalRange = vh + sectionRect.height;
                const offset = vh - sectionRect.top;
                let progress = offset / totalRange;
                progress = Math.min(Math.max(progress, 0), 1);
                setScrollProgress(progress);

                // determine stickiness
                const nowSticky = leftRect.top <= STICKY_TOP;
                setIsSticky(nowSticky);

                // update line fill
                if (lineRef.current) {
                    if (nowSticky) {
                        lineRef.current.style.height = "100%";
                    } else {
                        lineRef.current.style.height = `${progress * 100}%`;
                    }
                }

                // parallax cards
                cardRefs.current.forEach((card, idx) => {
                    if (!card) return;
                    const speed = CARD_SPEEDS[idx] || 1;
                    const translateY = (1 - progress) * 100 * (1 - 1 / (1 + speed));
                    card.style.transform = `translateY(${translateY}px)`;
                });

                // Determine active icon index by comparing blue line height to icon positions
                const sectionHeight = sectionRect.height;
                const currentFillHeight = progress * sectionHeight;

                let foundIndex = -1;
                for (let i = 0; i < iconPositions.length; i++) {
                    if (currentFillHeight >= iconPositions[i]) {
                        foundIndex = i;
                    } else {
                        break;
                    }
                }

                if (foundIndex === -1) foundIndex = 0;
                // **Here is the fix: set active icon index directly**
                setActiveIconIndex(foundIndex);

                ticking = false;
            });
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll(); // init on mount
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <div
            ref={sectionRef}
            className="w-full px-5 py-38 bg-white relative inline-flex justify-start items-start flex flex-col md:flex-row"
        >
            {/* Left Text Block */}
            <div
                ref={leftRef}
                className="flex-1 inline-flex flex-col justify-start items-start gap-4 w-full md:max-w-[50%] md:pl-10 md:pr-40 md:sticky top-32 self-start z-10"
            >
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                    <BadgeWhite badgeTitle={badgeTitle} />
                    <div className="self-stretch text-neutral-900 text-5xl font-medium leading-[57.60px]">{heading}</div>
                </div>
                <div className="self-stretch text-neutral-500 text-xl font-normal leading-7">{description}</div>
                <SecondaryButton title="Contact Us" href="#" />
            </div>

            <MiddleLine lineRef={lineRef} activeIconIndex={activeIconIndex} />

            {/* Right Cards */}
            <div className="flex-1 md:pl-10 md:pr-20 inline-flex flex-col justify-start items-end gap-14 relative">
                {processes.map((card, idx) => (
                    <div
                        key={idx}
                        ref={(el) => (cardRefs.current[idx] = el)}
                        className="self-stretch p-10 relative bg-neutral-50 rounded-2xl shadow outline outline-1 outline-offset-[-1px] outline-zinc-100 flex flex-col justify-end items-start gap-4 overflow-hidden"
                        style={{ transition: "transform 0.2s ease-out" }}
                    >
                        <div className="self-stretch text-neutral-900 text-xl font-medium leading-relaxed">
                            {card.title}
                        </div>
                        <div className="self-stretch text-neutral-500 text-base font-normal leading-normal tracking-tight">
                            {card.desc}
                        </div>
                        <div className={`absolute text-[155px] top-[-40px] right-[-30px] font-semibold leading-[186px] ${activeIconIndex >= (card.bigNum - 1) ? "text-sky-500 opacity-60" : "text-neutral-900 opacity-10"}`}>
                            {card.bigNum}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
