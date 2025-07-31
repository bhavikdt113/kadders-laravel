import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { SectionHeader } from './SectionHeader';
import { ContactButton } from './ContactButton';
import { FeatureCard } from './FeatureCard';

gsap.registerPlugin(ScrollTrigger);

const featureData = [
    {
        id: 1,
        title: 'Growth-Driven Approach',
        description: 'We build scalable systems that grow with your business.',
        imageUrl:
            'https://api.builder.io/api/v1/image/assets/TEMP/2c000b7b0eef95cf137a051fba981036dc8ad586?placeholderIfAbsent=true&apiKey=b29e2e4df52d492aa09df9be3d9f124d',
        imageAlt: 'Growth-driven approach illustration',
    },
    {
        id: 2,
        title: 'End-to-End Expertise',
        description: 'From UX to deployment, we cover everything in-house.',
        imageUrl:
            'https://api.builder.io/api/v1/image/assets/TEMP/f3bd6bcb1f4542ec6baf6ba7880bda4ec0948bc6?placeholderIfAbsent=true&apiKey=b29e2e4df52d492aa09df9be3d9f124d',
        imageAlt: 'End-to-end expertise illustration',
    },
    {
        id: 3,
        title: 'Clean Code, Clean Design',
        description: 'Engineering and design teams create seamless experiences.',
        imageUrl:
            'https://api.builder.io/api/v1/image/assets/TEMP/627d9310c4031719f1136ee6c0311bc01c46d5bc?placeholderIfAbsent=true&apiKey=b29e2e4df52d492aa09df9be3d9f124d',
        imageAlt: 'Clean code and design illustration',
    },
    {
        id: 4,
        title: 'Agile & Adaptive',
        description: 'We move fast, iterate smarter, and stay aligned with your goals.',
        imageUrl:
            'https://api.builder.io/api/v1/image/assets/TEMP/a92f614d17f447f5d89963284a3d3467eecbba75?placeholderIfAbsent=true&apiKey=b29e2e4df52d492aa09df9be3d9f124d',
        imageAlt: 'Agile and adaptive methodology illustration',
    },
    {
        id: 5,
        title: 'Transparent Communication',
        description: 'We keep you informed at every stage of the process.',
        imageUrl:
            'https://api.builder.io/api/v1/image/assets/TEMP/54f18baf998ad6d7b99d4535d195f64dd368cdcc?placeholderIfAbsent=true&apiKey=b29e2e4df52d492aa09df9be3d9f124d',
        imageAlt: 'Transparent communication illustration',
    },
];

export const WhyChooseUs = () => {
    const sectionRef = useRef(null);
    const cardsWrapperRef = useRef(null);
    const cardsRef = useRef(null);

    const handleContactClick = () => {
        console.log('Contact us clicked');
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

            ScrollTrigger.getAll().forEach(trigger => trigger.kill());

            if (scrollAmount <= 0) return;

            gsap.to(cards, {
                x: -scrollAmount,
                ease: 'none',
                scrollTrigger: {
                    trigger: section,
                    start: 'top top',
                    end: `+=${scrollAmount}`,
                    scrub: true,
                    pin: true,
                    invalidateOnRefresh: true,
                },
            });
        };

        updateAnimation();
        window.addEventListener('resize', updateAnimation);

        return () => {
            window.removeEventListener('resize', updateAnimation);
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    return (
        <section ref={sectionRef} className="relative pl-20 bg-white" aria-labelledby="why-choose-us-heading">
            <div className="py-32 bg-white flex flex-col justify-start items-start max-md:px-5 max-md:py-24">
                <div className="flex flex-wrap justify-between items-center w-full max-md:max-w-full">
                    <SectionHeader
                        badge="why us?"
                        title="Why choose us"
                        description="Partner with a team that understands growth, technology, and design — and knows how to scale all three."
                    />
                    <ContactButton onClick={handleContactClick}>Contact us today</ContactButton>
                </div>

                <div
                    ref={cardsWrapperRef}
                    className="relative w-full mt-20 pb-20 overflow-hidden max-md:mt-10 max-md:max-w-full"
                >
                    <div ref={cardsRef} className="flex gap-8 will-change-transform">
                        {featureData.map((feature) => (
                            <FeatureCard
                                key={feature.id}
                                title={feature.title}
                                description={feature.description}
                                imageUrl={feature.imageUrl}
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
