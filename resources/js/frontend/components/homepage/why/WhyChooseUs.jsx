import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SectionHeader } from "./SectionHeader";
import { FeatureCard } from "./FeatureCard";
import { useArrayTranslation } from "../../../../useArrayTranslation";
import { ArrowLeft } from "../../../../common/icons/ArrowLeft";
import { ArrowRight } from "../../../../common/icons/ArrowRight";

gsap.registerPlugin(ScrollTrigger);

export const WhyChooseUs = () => {
    const featureData = useArrayTranslation("feature_card_data");
    const badgeTitle = useArrayTranslation("why_us_badge");
    const heading = useArrayTranslation("why_us_heading");
    const description = useArrayTranslation("why_us_desc");
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    const sectionRef = useRef(null);
    const cardsWrapperRef = useRef(null);
    const cardsRef = useRef(null);
    const triggerRef = useRef(null);

    const getCardIncrement = () => {
        if (!cardsRef.current) return 0;
        const firstCard = cardsRef.current.children[0];
        if (!firstCard) return 0;

        const cardWidth = firstCard.getBoundingClientRect().width;

        let gap = 0;
        if (cardsRef.current) {
            const style = window.getComputedStyle(cardsRef.current);
            const gapStr = style.gap || style.getPropertyValue("gap");
            if (gapStr) {
                const parsed = parseFloat(gapStr);
                if (!isNaN(parsed)) gap = parsed;
            }
        }

        return cardWidth + gap;
    };

    useEffect(() => {
        const section = sectionRef.current;
        const cards = cardsRef.current;
        const wrapper = cardsWrapperRef.current;

        if (!section || !cards || !wrapper) return;

        const updateAnimation = () => {
            const totalWidth = cards.scrollWidth;
            const containerWidth = wrapper.offsetWidth;
            const scrollAmount = totalWidth - containerWidth;

            ScrollTrigger.getAll().forEach((t) => t.kill());
            triggerRef.current = null;

            if (scrollAmount <= 0) return;

            const tl = gsap.to(cards, {
                x: -scrollAmount,
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top top",
                    end: `+=${scrollAmount}`,
                    scrub: true,
                    pin: true,
                    invalidateOnRefresh: true,
                    onRefresh(self) {
                        triggerRef.current = self;
                    },
                    onUpdate(self) {
                        triggerRef.current = self;
                    },
                },
            });

            // initial store (fallback if onRefresh hasn't fired yet)
            const st = tl.scrollTrigger || ScrollTrigger.getAll()[0];
            triggerRef.current = st;
        };

        updateAnimation();
        window.addEventListener("resize", updateAnimation);

        return () => {
            window.removeEventListener("resize", updateAnimation);
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
            triggerRef.current = null;
        };
    }, []);

    const adjustByCard = (direction) => {
        const st = triggerRef.current;
        if (!st) return;

        const totalWidth = cardsRef.current?.scrollWidth ?? 0;
        const containerWidth = cardsWrapperRef.current?.offsetWidth ?? 0;
        const scrollAmount = totalWidth - containerWidth;
        if (scrollAmount <= 0) return;

        const increment = getCardIncrement();
        if (increment <= 0) return;

        const deltaProgress = increment / scrollAmount;
        let newProgress =
            st.progress +
            (direction === "next" ? deltaProgress : -deltaProgress);
        newProgress = Math.min(Math.max(newProgress, 0), 1);

        // Use the trigger's start/end to compute exact scroll position
        const start = typeof st.start === "number" ? st.start : st.start || 0;
        const end = typeof st.end === "number" ? st.end : st.end || 0;
        const targetScrollY = start + newProgress * (end - start);

        window.scrollTo({
            top: targetScrollY,
            behavior: "smooth",
        });
    };

    const handleNext = () => adjustByCard("next");
    const handlePrev = () => adjustByCard("prev");

    return (
        <section
            ref={sectionRef}
            className="relative lg:pl-5 bg-white"
            aria-labelledby="why-choose-us-heading"
        >
            <div className="py-32 bg-white flex flex-col justify-start items-start max-lg:px-5 max-lg:py-24">
                <div className="flex flex-wrap justify-between items-center w-full max-lg:max-w-full">
                    <SectionHeader
                        badge={badgeTitle}
                        title={heading}
                        description={description}
                    />

                    <div className="flex inline-flex gap-5 pr-20 pt-10">
                        <button
                            aria-label="Click Prev"
                            onClick={handlePrev}
                            className="p-2.5 bg-[#00a6f4] rounded-[40px] outline outline-1 outline-offset-[-1px] outline-zinc-100 flex items-center cursor-pointer"
                        >
                            <ArrowLeft
                                height={30}
                                width={30}
                                viewbox="0 0 80 80"
                            />
                        </button>

                        <button
                            aria-label="Click Next"
                            onClick={handleNext}
                            className="p-2.5 bg-[#00a6f4] rounded-[40px] outline outline-1 outline-offset-[-1px] outline-zinc-100 flex items-center cursor-pointer"
                        >
                            <ArrowRight
                                height={30}
                                width={30}
                                viewbox="0 0 80 80"
                            />
                        </button>
                    </div>
                </div>

                <div
                    ref={cardsWrapperRef}
                    className="relative w-full mt-20 pb-20 overflow-hidden max-lg:mt-10 max-lg:max-w-full"
                >
                    <div
                        ref={cardsRef}
                        className="flex gap-8 will-change-transform"
                    >
                        {featureData.map((feature) => (
                            <FeatureCard
                                key={feature.id}
                                title={feature.title}
                                description={feature.description}
                                imageUrl={cdnUrl + feature.imageUrl}
                                imageAlt={feature.imageAlt}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
