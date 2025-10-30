import React, { useEffect, useRef, useState } from "react";
import { ServiceCard } from "./ServiceCard";
import { BrowserMockup } from "../../../../common/BrowserMockup";
import BadgeDark from "../../../../common/badges/BadgeDark";
import { useArrayTranslation } from "../../../../useArrayTranslation";

const ServicesSection = () => {
    const services = useArrayTranslation("services");
    const badgeTitle = useArrayTranslation("services_badge");
    const heading = useArrayTranslation("services_heading");

    const [currentIndex, setCurrentIndex] = useState(0);
    const cdnUrl = import.meta.env.VITE_CDN_URL;
    const cardsRef = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = Number(
                            entry.target.getAttribute("data-index")
                        );
                        setCurrentIndex(index);
                    }
                });
            },
            { threshold: 0.6 }
        );

        cardsRef.current.forEach((el) => el && observer.observe(el));
        return () => {
            cardsRef.current.forEach((el) => el && observer.unobserve(el));
        };
    }, []);

    return (
        <section className="w-full bg-slate-900 px-4 sm:px-6 lg:px-10 lg:px-20 py-16 lg:py-24 rounded-[32px]">
            <div className="max-w-9xl mx-auto">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 relative">
                    {/* LEFT SIDE */}
                    <div className="w-full lg:w-3/5 flex flex-col">
                        {/* Sticky Header */}
                        <div className="sticky top-0 z-20 bg-slate-900 pb-8 pt-2">
                            <BadgeDark badgeTitle={badgeTitle} />
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-white mt-2">
                                {heading}
                            </h2>
                        </div>

                        {/* Scrollable Cards */}
                        <div className="flex flex-col gap-24 sm:gap-28 mt-10">
                            {services.map((service, index) => (
                                <div
                                    key={index}
                                    ref={(el) => (cardsRef.current[index] = el)}
                                    data-index={index}
                                    className="scroll-mt-36"
                                >
                                    <ServiceCard
                                        title={service.title}
                                        description={service.description}
                                        href={service.href}
                                        hasLink={service.hasLink}
                                        image={cdnUrl + service.image}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="w-full lg:w-2/5 hidden lg:block relative">
                        <div className="sticky top-28 lg:top-32 h-[400px] lg:h-[500px] lg:h-[600px]">
                            <div className="relative w-full h-full">
                                {services.map((service, index) => (
                                    <div
                                        key={index}
                                        className={`absolute inset-0 transition-all duration-700 ease-in-out transform
                                            ${
                                                currentIndex === index
                                                    ? "opacity-100 translate-y-0 scale-100"
                                                    : "opacity-0 translate-y-6 scale-95 pointer-events-none"
                                            }`}
                                    >
                                        <BrowserMockup
                                            title={service.title}
                                            image={cdnUrl + service.image}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
