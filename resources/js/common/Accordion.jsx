import { useState } from "react";

const Accordion = ({ className, items }) => {
    const [openIndex, setOpenIndex] = useState(0); // first accordion open by default

    const toggleAccordion = (index) => {
        setOpenIndex(index === openIndex ? null : index); // toggle open/close
    };

    return (
        <div className={className}>
            {items.map((item, index) => (
                <div
                    key={index}
                    className={`${item.isLast ? "" : "border-b border-sky-900" } py-4 cursor-pointer`}
                    onClick={() => toggleAccordion(index)}
                >
                    {/* Header */}
                    <div className="flex justify-between items-center">
                        <h2 className="text-white text-2xl font-medium font-['Mona_Sans'] leading-loose">
                            {item.title}
                        </h2>
                        <svg
                            className={`w-6 h-6 transform transition-transform duration-300 ${openIndex === index ? "rotate-180" : "rotate-0"
                                }`}
                            viewBox="0 0 32 32"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M24 20L16 12L8 20"
                                stroke="#0392EA"
                                strokeWidth="2.66667"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>

                    {/* Content */}
                    <div
                        className={`transition-all duration-300 overflow-hidden ${openIndex === index ? "max-h-96 mt-3" : "max-h-0"
                            }`}
                    >
                        <p className="text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight pr-10">
                            {item.content}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Accordion;
