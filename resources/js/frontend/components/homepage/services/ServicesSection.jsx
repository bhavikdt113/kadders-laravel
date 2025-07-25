import React from 'react';
import { ServiceBadge } from './ServiceBadge';
import { ServiceCard } from './ServiceCard';

const ServicesSection = () => {
    const services = [
        {
            title: "Custom Web Development Services",
            description: "We build fast, responsive websites using modern frameworks like React and Next.js — designed for performance, scalability, and real-world results."
        },
        {
            title: "SEO & Digital Marketing",
            description: "Boost your online presence with smart SEO, ad campaigns, and data-driven strategies that help your brand connect and convert."
        },
        {
            title: "User-Centered UI/UX",
            description: "From wireframes to pixel-perfect screens, we design intuitive user experiences that feel natural and drive engagement."
        }
    ];

    return (
        <section
            className="flex relative flex-col gap-16 items-start p-20 bg-slate-900 flex-[1_0_0] rounded-[32px] max-md:gap-10 max-md:px-5 max-md:py-10 max-sm:gap-8 max-sm:px-4 max-sm:py-6"
            aria-labelledby="services-heading"
        >
            <header className="flex relative flex-col gap-2 items-start self-stretch">
                <ServiceBadge>OUR SERVICES</ServiceBadge>
                <h2
                    id="services-heading"
                    className="relative self-stretch text-5xl font-medium tracking-tighter text-white leading-[57.6px]"
                >
                    Services we offer
                </h2>
            </header>

            <div className="flex relative flex-col gap-11 items-start self-stretch max-sm:gap-8">
                {services.map((service, index) => (
                    <ServiceCard
                        key={index}
                        title={service.title}
                        description={service.description}
                    />
                ))}
            </div>
        </section>
    );
};

export default ServicesSection;
