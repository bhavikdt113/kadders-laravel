"use client";
import * as React from "react";
import Navigation from "./Navigation";
import HeroContent from "./HeroContent";
import NavigationArrows from "./NavigationArrows";
import PaginationDots from "./PaginationDots";

function HeroSection() {
    const [currentSlide, setCurrentSlide] = React.useState(0);

    const slides = [
        {
            id: 1,
            backgroundImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
            title: "Empowering Digital Transformation for Modern Enterprises",
            description: "Kadders is your trusted IT partner delivering scalable software, cloud, and consulting solutions tailored for business growth.",
            color: "bg-sky-500",
            borderColor: "border-sky-500"
        },
        {
            id: 2,
            backgroundImage: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
            title: "Innovative Cloud Solutions for Challenges",
            description: "Transform your business with cutting-edge cloud infrastructure and AI-powered solutions designed for scalability and performance.",
            color: "bg-sky-500",
            borderColor: "border-sky-500"
        },
        {
            id: 3,
            backgroundImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
            title: "Expert Consulting Services for Digital Excellence",
            description: "Our team of experts provides strategic guidance and technical expertise to accelerate your digital transformation journey.",
            color: "bg-sky-500",
            borderColor: "border-sky-500"
        },
        {
            id: 4,
            backgroundImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
            title: "Scalable Software Development Solutions",
            description: "Custom software development that grows with your business, built with modern technologies and best practices.",
            color: "bg-sky-500",
            borderColor: "border-sky-500"
        }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    React.useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <link
                href="https://fonts.googleapis.com/css2?family=Mona+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
                rel="stylesheet"
            />

            <main
                className="smooth-fallback flex relative flex-col gap-32 items-start self-stretch px-6 pt-6 pb-20 h-[920px] rounded-[32px] max-md:gap-20 max-md:p-5 max-md:h-auto max-md:min-h-[800px] max-sm:gap-16 max-sm:p-4 max-sm:h-auto max-sm:rounded-3xl max-sm:min-h-[700px] bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
                style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url(${slides[currentSlide].backgroundImage})`
                }}
            >
                <Navigation />
                <HeroContent
                    title={slides[currentSlide].title}
                    description={slides[currentSlide].description}
                />
                <NavigationArrows
                    onNext={nextSlide}
                    onPrev={prevSlide}
                    currentSlide={currentSlide}
                    totalSlides={slides.length}
                />
                <PaginationDots
                    currentSlide={currentSlide}
                    totalSlides={slides.length}
                    onDotClick={goToSlide}
                    color={slides[currentSlide].color}
                    borderColor={slides[currentSlide].borderColor}
                />
            </main>
        </>
    );
}

export default HeroSection;
