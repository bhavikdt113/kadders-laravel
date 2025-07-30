import React, { useEffect, useRef, useState } from 'react';
import { ServiceCard } from './ServiceCard';
import { BrowserMockup } from '../../../../common/BrowserMockup';
import BadgeDark from '../../../../common/badges/BadgeDark';

const ServicesSection = () => {
    const services = [
        {
            title: "Custom Web Development Services",
            description: "We build fast, responsive websites using modern frameworks like React and Next.js — designed for performance, scalability, and real-world results.",
            image: "/assets/images/service-web.png",
        },
        {
            title: "SEO & Digital Marketing",
            description: "Boost your online presence with smart SEO, ad campaigns, and data-driven strategies that help your brand connect and convert.",
            image: "/assets/images/seo.png",
        },
        {
            title: "User-Centered UI/UX",
            description: "From wireframes to pixel-perfect screens, we design intuitive user experiences that feel natural and drive engagement.",
            image: "/assets/images/uiux.png",
        },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const cardsRef = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = Number(entry.target.getAttribute('data-index'));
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
        <section className="w-full bg-slate-900 px-4 sm:px-6 md:px-10 lg:px-20 py-16 md:py-24 rounded-[32px]">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row gap-12 md:gap-20 relative">
                    {/* LEFT SIDE */}
                    <div className="w-full md:w-3/5 flex flex-col">
                        {/* Sticky Header */}
                        <div className="sticky top-0 z-20 bg-slate-900 pb-8 pt-2">
                            <BadgeDark badgeTitle="Our Services" />
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-white mt-2">
                                Services we offer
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
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT SIDE */}
                    {/* <div className="w-full md:w-2/5 hidden md:block relative">
                        <div className="sticky top-28 md:top-32 h-[400px] md:h-[500px] lg:h-[600px]">
                            <div className="relative w-full h-full">
                                {services.map((service, index) => (
                                    <div
                                        key={index}
                                        className={`absolute inset-0 transition-all duration-700 ease-in-out transform
                                            ${currentIndex === index
                                                ? 'opacity-100 translate-y-0 scale-100'
                                                : 'opacity-0 translate-y-6 scale-95 pointer-events-none'
                                            }`}
                                    >
                                        <BrowserMockup
                                            title={service.title}
                                            image={service.image}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div> */}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
