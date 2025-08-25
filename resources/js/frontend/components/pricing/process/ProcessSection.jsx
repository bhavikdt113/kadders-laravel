import { useEffect, useRef, useState } from "react";
import BadgeWhite from "../../../../common/badges/BadgeWhite";
import { useArrayTranslation } from "../../../../useArrayTranslation";

const CARD_SPEEDS = [0.3, 0.6, 0.9, 1.2, 1.5];
const STICKY_TOP = 32; // px

export const ProcessSection = () => {
    const processes = useArrayTranslation("shopify_processes");
    const badgeTitle = useArrayTranslation("shopify_processes_badge");
    const heading = useArrayTranslation("shopify_processes_heading");
    const description = useArrayTranslation("shopify_processes_desc");

    const sectionRef = useRef(null);
    const leftRef = useRef(null);
    const cardRefs = useRef([]);
    const lineRef = useRef(null);

    const [isSticky, setIsSticky] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [activeIconIndex, setActiveIconIndex] = useState(0);

    useEffect(() => {
        let ticking = false;
        const iconPositions = [30, 417, 784, 1151, 1350];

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
            className="w-full py-48 bg-white relative inline-flex justify-start items-start flex flex-col gap-18"
        >
            {/* Left Text Block */}
            <div
                ref={leftRef}
                className="flex-1 inline-flex flex-col justify-start items-start gap-4 w-full top-32 self-start z-10"
            >
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                    <BadgeWhite badgeTitle={badgeTitle} />
                    <div className="self-stretch text-neutral-900 text-5xl font-medium leading-[57.60px]">{heading}</div>
                </div>
                <div className="self-stretch text-neutral-500 text-xl font-normal leading-7">{description}</div>
            </div>

            <div className="self-stretch rounded-2xl inline-flex flex-col justify-start items-start">
                <div className="self-stretch inline-flex justify-start items-start">
                    <div className="flex-1 max-w-64 px-6 py-4 flex justify-start items-center gap-2.5">
                        <div className="justify-start text-neutral-500 text-sm font-medium font-['Mona_Sans'] leading-none">Factor</div>
                    </div>
                    <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                        <div className="justify-start text-neutral-500 text-sm font-medium font-['Mona_Sans'] leading-none">Fixed Price	</div>
                    </div>
                    <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                        <div className="justify-start text-neutral-500 text-sm font-medium font-['Mona_Sans'] leading-none">Time & Material</div>
                    </div>
                    <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                        <div className="justify-start text-neutral-500 text-sm font-medium font-['Mona_Sans'] leading-none">Dedicated Team</div>
                    </div>
                </div>
                <div className="self-stretch rounded-2xl shadow-[0px_-1px_2px_0px_rgba(0,0,0,0.08)] flex flex-col justify-start items-start overflow-hidden">
                    <div className="self-stretch bg-white border-b border-zinc-100 inline-flex justify-start items-center">
                        <div className="flex-1 max-w-64 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-900 text-base font-semibold font-['Mona_Sans'] leading-normal tracking-tight">Best For</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Small, well-defined projects</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Medium to large, evolving projects</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Long-term, complex projects</div>
                        </div>
                    </div>
                    <div className="self-stretch bg-white border-b border-zinc-100 inline-flex justify-start items-start">
                        <div className="flex-1 max-w-64 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-900 text-base font-semibold font-['Mona_Sans'] leading-normal tracking-tight">ProjectScope	</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Clear and fixed</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Flexible or changing</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">May evolve or scale over time</div>
                        </div>
                    </div>
                    <div className="self-stretch bg-white border-b border-zinc-100 inline-flex justify-start items-start">
                        <div className="flex-1 max-w-64 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-900 text-base font-semibold font-['Mona_Sans'] leading-normal tracking-tight">Budget</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Fixed, pre-defined</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Flexible, pay-as-you-go</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Monthly commitment</div>
                        </div>
                    </div>
                    <div className="self-stretch bg-white border-b border-zinc-100 inline-flex justify-start items-start">
                        <div className="flex-1 max-w-64 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-900 text-base font-semibold font-['Mona_Sans'] leading-normal tracking-tight">Timeline</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Set in advance</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Flexible timeline</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Long-term, ongoing</div>
                        </div>
                    </div>
                    <div className="self-stretch bg-white border-b border-zinc-100 inline-flex justify-start items-start">
                        <div className="flex-1 max-w-64 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-900 text-base font-semibold font-['Mona_Sans'] leading-normal tracking-tight">Client Involvement</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Minimal involvement needed</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Medium involvement</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">High involvement & full control</div>
                        </div>
                    </div>
                    <div className="self-stretch bg-white inline-flex justify-start items-start">
                        <div className="flex-1 max-w-64 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-900 text-base font-semibold font-['Mona_Sans'] leading-normal tracking-tight">Flexibility</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Low—changes increase cost</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">High—easy to add/remove features</div>
                        </div>
                        <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
                            <div className="flex-1 justify-start text-neutral-950 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Very high—full control over tasks</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
