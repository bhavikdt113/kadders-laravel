"use client";
import * as React from "react";
import HeroContent from "./HeroContent";
import NavigationArrows from "./NavigationArrows";
import PaginationDots from "./PaginationDots";
import Navigation from "../../../../common/Navigation";
import { useArrayTranslation } from "../../../../useArrayTranslation";

function HeroSection() {
    const [currentSlide, setCurrentSlide] = React.useState(0);
    const slides = useArrayTranslation("slides");;

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    return (
        <div
            className="relative self-stretch w-full h-[90vh] px-6 pt-6 pb-20 bg-cover bg-center bg-no-repeat bg-gradient-to-br from-black/70 to-black/0 lg:rounded-[32px] flex flex-col justify-start items-start gap-20 overflow-hidden"
            style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.6)), url(${slides[currentSlide].backgroundImage})`

            }}
        >
            <Navigation />
            <HeroContent
                id={slides[currentSlide].id}
                title={slides[currentSlide].title}
                description={slides[currentSlide].description}
            />
        </div>
    );
}

export default HeroSection;
