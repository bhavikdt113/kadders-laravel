"use client";
import * as React from "react";

function NavigationArrows({ onNext, onPrev, currentSlide, totalSlides }) {
  const handleKeyDown = (event, action) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      action();
    }
  };

  return (
    <div className="flex absolute right-0 bottom-0 items-center max-md:right-5 max-md:bottom-[120px] max-sm:hidden">
      <button
        className="flex relative gap-8 items-center p-8 rounded-[24px_0_0_0] cursor-pointer aspect-[1/1] backdrop-blur-[7.849999904632568px] bg-[#00000038]/40 backdrop-blur-sm bg-opacity-30 h-[140px] w-[140px] max-md:p-6 max-md:h-[120px] max-md:w-[120px] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 hover:bg-opacity-40 transition-all"
        onClick={onPrev}
        onKeyDown={(e) => handleKeyDown(e, onPrev)}
        aria-label={`Previous slide (${currentSlide + 1} of ${totalSlides})`}
        role="button"
        tabIndex={0}
      >
        <div
          dangerouslySetInnerHTML={{
            __html:
              "<svg width=\"78\" height=\"78\" viewBox=\"0 0 78 78\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" class=\"arrow-icon\" style=\"width: 76.364px; height: 76.364px; flex-shrink: 0; aspect-ratio: 76.36/76.36; position: relative\"> <path d=\"M61.2727 39H16.7273M16.7273 39L39 61.2727M16.7273 39L39 16.7273\" stroke=\"white\" stroke-width=\"4.51613\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path> </svg>",
          }}
        />
      </button>

      <button
        className="flex relative gap-8 items-center p-8 bg-sky-500 cursor-pointer aspect-[1/1] h-[140px] w-[140px] max-md:p-6 max-md:h-[120px] max-md:w-[120px] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 hover:bg-sky-600 transition-colors"
        onClick={onNext}
        onKeyDown={(e) => handleKeyDown(e, onNext)}
        aria-label={`Next slide (${currentSlide + 1} of ${totalSlides})`}
        role="button"
        tabIndex={0}
      >
        <div
          dangerouslySetInnerHTML={{
            __html:
              "<svg width=\"78\" height=\"78\" viewBox=\"0 0 78 78\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" class=\"arrow-icon\" style=\"width: 76.364px; height: 76.364px; flex-shrink: 0; aspect-ratio: 76.36/76.36; position: relative\"> <path d=\"M16.7273 39H61.2727M61.2727 39L39 16.7273M61.2727 39L39 61.2727\" stroke=\"white\" stroke-width=\"4.51613\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path> </svg>",
          }}
        />
      </button>
    </div>
  );
}

export default NavigationArrows;
