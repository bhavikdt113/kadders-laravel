import { useEffect, useRef, useState } from "react";
import BadgeWhite from "../../../../common/badges/BadgeWhite";
import { CodeIcon } from "../../../../common/icons/CodeIcon";
import { PenIcon } from "../../../../common/icons/PenIcon";
import { SearchIcon } from "../../../../common/icons/SearchIcon";
import { RocketIcon } from "../../../../common/icons/RocketIcon";
import { LineChartUpIcon } from "../../../../common/icons/LineChartUpIcon";

const CARD_SPEEDS = [0.3, 0.6, 0.9, 1.2, 1.5];
const STICKY_TOP = 32; // px

export const ProcessSection = () => {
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
            className="w-full py-48 bg-white relative inline-flex justify-start items-start"
        >
            {/* Left Text Block */}
            <div
                ref={leftRef}
                className="flex-1 inline-flex flex-col justify-start items-start gap-4 max-w-[50%] pl-20 pr-40 sticky top-32 self-start z-10"
            >
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                    <BadgeWhite badgeTitle="Our Process" />
                    <div className="self-stretch text-neutral-900 text-5xl font-medium leading-[57.60px]">
                        Our streamline development process
                    </div>
                </div>
                <div className="self-stretch text-neutral-500 text-xl font-normal leading-7">
                    Tailored pricing models that support your journey from MVP to market
                    leader.
                </div>
            </div>

            {/* Middle Line + Icons */}
            <div className="self-stretch px-5 py-2.5 relative inline-flex flex-col justify-center items-start gap-2.5">
                <div className="w-full flex-1 origin-top-left outline outline-2 outline-offset-[-1px] outline-zinc-100 relative">
                    {/* Background line */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-1 top-0 bottom-0 rounded-full bg-zinc-200"></div>
                    {/* Animated / sticky fill */}
                    <div
                        ref={lineRef}
                        className="absolute left-1/2 -translate-x-1/2 w-1 bg-sky-500 origin-top rounded-full"
                        style={{
                            top: 0,
                            height: "0%",
                            transition: "height 0.1s linear",
                        }}
                    ></div>
                </div>

                {/* Icons */}
                <div
                    className={`w-10 h-10 p-2.5 left-0 top-[30px] absolute rounded-lg shadow inline-flex justify-center items-center overflow-hidden
                    ${activeIconIndex >= 0 ? "bg-sky-500" : "bg-white"}`}
                >
                    <SearchIcon
                        width={24}
                        height={24}
                        stroke={activeIconIndex >= 0 ? "white" : undefined}
                        fill={activeIconIndex >= 0 ? "white" : undefined}
                    />
                </div>

                <div
                    className={`w-10 h-10 p-2.5 left-[2px] top-[305px] absolute rounded-lg shadow inline-flex justify-center items-center overflow-hidden
                    ${activeIconIndex >= 1 ? "bg-sky-500" : "bg-white"}`}
                >
                    <PenIcon
                        width={24}
                        height={24}
                        stroke={activeIconIndex >= 1 ? "white" : "#0392EA"}
                    />
                </div>

                <div
                    className={`w-10 h-10 p-2.5 left-[2px] top-[580px] absolute rounded-lg shadow inline-flex justify-center items-center overflow-hidden
                    ${activeIconIndex >= 2 ? "bg-sky-500" : "bg-white"}`}
                >
                    <CodeIcon
                        width={24}
                        height={24}
                        stroke={activeIconIndex >= 2 ? "white" : "#0392EA"}
                    />
                </div>

                <div
                    className={`w-10 h-10 p-2.5 left-[2px] top-[850px] absolute rounded-lg shadow inline-flex justify-center items-center overflow-hidden
                    ${activeIconIndex >= 3 ? "bg-sky-500" : "bg-white"}`}
                >
                    <RocketIcon
                        width={24}
                        height={24}
                        stroke={activeIconIndex >= 3 ? "white" : "#0392EA"}
                        fill={activeIconIndex >= 3 ? "white" : "#0392EA"}
                    />
                </div>

                <div
                    className={`w-10 h-10 p-2.5 left-[2px] top-[1130px] absolute rounded-lg shadow inline-flex justify-center items-center overflow-hidden
                    ${activeIconIndex >= 4 ? "bg-sky-500" : "bg-white"}`}
                >
                    <LineChartUpIcon
                        width={24}
                        height={24}
                        stroke={activeIconIndex >= 4 ? "white" : "#0392EA"}
                        fill={activeIconIndex >= 4 ? "white" : "#0392EA"}
                    />
                </div>
            </div>

            {/* Right Cards */}
            <div className="flex-1 pl-10 pr-20 inline-flex flex-col justify-start items-end gap-14 relative">
                {[
                    {
                        title: "Discover & Define",
                        desc: "Successful products begin with well-defined objectives that guide the development process. By clearly outlining goals and expectations, we set the foundation for a product that truly meets user needs.",
                        bigNum: "1",
                    },
                    {
                        title: "Design & Prototype",
                        desc: "Transforming your innovative concepts into engaging and user-friendly designs is our passion. We believe that great design not only captivates users but also enhances their overall experience.",
                        bigNum: "2",
                    },
                    {
                        title: "Develop",
                        desc: "We develop robust and maintainable code by utilizing the latest frameworks and technologies available. Our team is dedicated to ensuring that the code we create is not only efficient but also easy to update and scale.",
                        bigNum: "3",
                    },
                    {
                        title: "Test & Deploy",
                        desc: "Our dependable launches are supported by thorough testing processes and ongoing assistance. We prioritize quality and reliability to ensure that your product performs flawlessly in the real world.",
                        bigNum: "4",
                    },
                    {
                        title: "Support & Scale",
                        desc: "Our primary focus lies in analytics, performance tuning, and strategic planning for future enhancements. We are dedicated to ensuring that our systems operate at optimal functionality, allowing for seamless user experiences and efficient operations.",
                        bigNum: "5",
                    },
                ].map((card, idx) => (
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
                        <div className="absolute opacity-10 text-neutral-900 text-[155px] top-[-40px] right-[-30px] font-semibold leading-[186px]">
                            {card.bigNum}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
