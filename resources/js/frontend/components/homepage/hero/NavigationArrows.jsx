"use client";

import { ArrowLeft } from "../../../../common/icons/ArrowLeft";
import { ArrowRight } from "../../../../common/icons/ArrowRight";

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
        <ArrowLeft height={78} width={78} />
      </button>

      <button
        className="flex relative gap-8 items-center p-8 bg-sky-500 rounded-[0_0_24px_0] cursor-pointer aspect-[1/1] h-[140px] w-[140px] max-md:p-6 max-md:h-[120px] max-md:w-[120px] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 hover:bg-sky-600 transition-colors"
        onClick={onNext}
        onKeyDown={(e) => handleKeyDown(e, onNext)}
        aria-label={`Next slide (${currentSlide + 1} of ${totalSlides})`}
        role="button"
        tabIndex={0}
      >
        <ArrowRight height={78} width={78} />
      </button>
    </div>
  );
}

export default NavigationArrows;
