import { SectionHeader } from './SectionHeader';
import { ContactButton } from './ContactButton';
import { FeatureCard } from './FeatureCard';

const featureData = [
    {
        id: 1,
        title: "Growth-Driven Approachd",
        description: "We don't just deliver projects — we build scalable systems that grow with your business.",
        imageUrl: "https://api.builder.io/api/v1/image/assets/TEMP/2c000b7b0eef95cf137a051fba981036dc8ad586?placeholderIfAbsent=true&apiKey=b29e2e4df52d492aa09df9be3d9f124d",
        imageAlt: "Growth-driven approach illustration"
    },
    {
        id: 2,
        title: "End-to-End Expertise",
        description: "From UX to deployment, we cover everything in-house to ensure consistency and quality.",
        imageUrl: "https://api.builder.io/api/v1/image/assets/TEMP/f3bd6bcb1f4542ec6baf6ba7880bda4ec0948bc6?placeholderIfAbsent=true&apiKey=b29e2e4df52d492aa09df9be3d9f124d",
        imageAlt: "End-to-end expertise illustration"
    },
    {
        id: 3,
        title: "Clean Code, Clean Design",
        description: "Our engineering and design teams work closely to create seamless digital experiences.",
        imageUrl: "https://api.builder.io/api/v1/image/assets/TEMP/627d9310c4031719f1136ee6c0311bc01c46d5bc?placeholderIfAbsent=true&apiKey=b29e2e4df52d492aa09df9be3d9f124d",
        imageAlt: "Clean code and design illustration"
    },
    {
        id: 4,
        title: "Agile & Adaptive",
        description: "We move fast, iterate smarter, and always stay aligned with your goals and feedback.",
        imageUrl: "https://api.builder.io/api/v1/image/assets/TEMP/a92f614d17f447f5d89963284a3d3467eecbba75?placeholderIfAbsent=true&apiKey=b29e2e4df52d492aa09df9be3d9f124d",
        imageAlt: "Agile and adaptive methodology illustration"
    },
    {
        id: 5,
        title: "Transparent Communication",
        description: "You're never in the dark. We keep you informed at every stage of the process.",
        imageUrl: "https://api.builder.io/api/v1/image/assets/TEMP/54f18baf998ad6d7b99d4535d195f64dd368cdcc?placeholderIfAbsent=true&apiKey=b29e2e4df52d492aa09df9be3d9f124d",
        imageAlt: "Transparent communication illustration"
    }
];

export const WhyChooseUs = () => {
    const handleContactClick = () => {
        // Handle contact button click
        console.log('Contact button clicked');
    };

    return (
        <section
            className="self-stretch px-20 py-52 bg-white max-md:px-5 max-md:py-24"
            aria-labelledby="why-choose-us-heading"
        >
            <div className="flex flex-wrap justify-between items-center w-full max-md:max-w-full">
                <SectionHeader
                    badge="why us?"
                    title="Why choose us"
                    description="Partner with a team that understands growth, technology, and design — and knows how to scale all three."
                />
                <ContactButton onClick={handleContactClick}>
                    Contact us today
                </ContactButton>
            </div>

            <div
                className="custom-scrollbar flex overflow-x-auto gap-8 mt-20 pb-20 w-full min-h-[545px] max-md:mt-10 max-md:max-w-full"
                role="region"
                aria-label="Feature cards"
            >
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
        </section>
    );
};

export default WhyChooseUs;
