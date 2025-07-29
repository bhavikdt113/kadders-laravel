"use client";
import * as React from "react";
import HeroContent from "./HeroContent";
import NavigationArrows from "./NavigationArrows";
import PaginationDots from "./PaginationDots";
import Navigation from "../../../../common/Navigation";

function HeroSection() {
    const [currentSlide, setCurrentSlide] = React.useState(0);

    const slides = [
        {
            id: 1,
            backgroundImage: "/assets/images/hero1.jpg",
            title: "Empowering Digital Transformation for Modern Enterprises",
            description: "Kadders is your trusted IT partner delivering scalable software, cloud, and consulting solutions tailored for business growth.",
            color: "bg-sky-500",
            borderColor: "border-sky-500"
        },
        {
            id: 2,
            backgroundImage: "/assets/images/hero2.jpg",
            title: "Innovative Cloud Solutions for Challenges",
            description: "Transform your business with cutting-edge cloud infrastructure and AI-powered solutions designed for scalability and performance.",
            color: "bg-sky-500",
            borderColor: "border-sky-500"
        },
        {
            id: 3,
            backgroundImage: "/assets/images/hero3.jpg",
            title: "Expert Consulting Services for Digital Excellence",
            description: "Our team of experts provides strategic guidance and technical expertise to accelerate your digital transformation journey.",
            color: "bg-sky-500",
            borderColor: "border-sky-500"
        },
        {
            id: 4,
            backgroundImage: "/assets/images/hero4.jpg",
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
        }, 7000);

        return () => clearInterval(interval);
    }, []);

    return (
        <main
            className="relative flex flex-col items-start gap-24 md:gap-28 lg:gap-32 px-4 sm:px-6 md:px-10 lg:px-20 pt-6 pb-20 rounded-2xl md:rounded-[32px] min-h-[700px] sm:min-h-[800px] md:min-h-[920px] transition-all duration-1000 ease-in-out bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url(${slides[currentSlide].backgroundImage})`
            }}
        >
            <div className="w-full max-w-7xl mx-auto">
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
            </div>
        </main>
    );
}

export default HeroSection;
