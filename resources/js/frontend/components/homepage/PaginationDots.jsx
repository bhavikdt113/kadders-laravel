"use client";
import * as React from "react";

function PaginationDots({ currentSlide, totalSlides, onDotClick }) {
    const handleKeyDown = (event, index) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onDotClick(index);
        }
    };

    return (
        <div
            className="flex absolute gap-1.5 items-center bottom-[78px] left-[104px] max-md:left-20 max-md:bottom-[60px] max-sm:relative max-sm:bottom-0 max-sm:left-0 max-sm:justify-center max-sm:mt-10"
            role="tablist"
            aria-label="Slide navigation"
        >
            {Array.from({ length: totalSlides }, (_, index) => (
                <button
                    key={index}
                    className={`relative w-10 h-2 rounded-[99px] max-sm:h-1.5 max-sm:w-[30px] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 transition-all duration-300 ${currentSlide === index
                            ? 'bg-white scale-110'
                            : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                        }`}
                    onClick={() => onDotClick(index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    role="tab"
                    aria-selected={currentSlide === index}
                    aria-label={`Go to slide ${index + 1} of ${totalSlides}`}
                    tabIndex={currentSlide === index ? 0 : -1}
                />
            ))}
        </div>
    );
}

export default PaginationDots;
