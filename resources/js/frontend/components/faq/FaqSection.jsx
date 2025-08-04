import React, { useRef, useState, useEffect } from "react";
import { MinusIcon } from "../../../common/icons/MinusIcon";
import { PlusIcon } from "../../../common/icons/PlusIcon"; // Use fallback if not available
import BadgeWhite from "../../../common/badges/BadgeWhite";

export const FaqSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const contentRefs = useRef([]);

    const faqs = [
        {
            question: "What services does Kadders offer?",
            answer: "We offer end-to-end digital solutions including UI/UX design, web and mobile development, branding, and Figma-to-code services (HTML, WordPress, Shopify, etc.)."
        },
        {
            question: "Kadders provides web development solutions.",
            answer: "Yes, we specialize in creating responsive and high-performance websites using the latest technologies."
        },
        {
            question: "They offer digital marketing services.",
            answer: "Absolutely, we provide comprehensive digital marketing strategies to enhance your online presence and drive traffic."
        },
        {
            question: "Kadders specializes in UX/UI design.",
            answer: "Yes, our design team focuses on creating user-centered designs that enhance user experience and engagement."
        },
        {
            question: "They provide cloud computing services.",
            answer: "We offer cloud solutions that ensure scalability, security, and performance for your applications."
        },
        {
            question: "Kadders offers mobile app development.",
            answer: "Yes, we develop mobile applications for both iOS and Android platforms, ensuring a seamless user experience."
        },
        {
            question: "They have expertise in e-commerce solutions.",
            answer: "We build robust e-commerce platforms that are secure, scalable, and user-friendly."
        },
        {
            question: "Kadders provides IT consultancy services.",
            answer: "Our consultancy services help businesses strategize and implement effective IT solutions tailored to their needs."
        }
    ];

    const toggleAccordion = (index) => {
        setActiveIndex(index === activeIndex ? null : index);
    };

    // Sync the maxHeight when activeIndex changes to enable transition
    useEffect(() => {
        if (activeIndex !== null && contentRefs.current[activeIndex]) {
            const el = contentRefs.current[activeIndex];
            if (el) {
                el.style.maxHeight = `${el.scrollHeight}px`;
            }
        }
        // collapse others
        contentRefs.current.forEach((el, idx) => {
            if (idx !== activeIndex && el) {
                el.style.maxHeight = "0px";
            }
        });
    }, [activeIndex]);

    return (
        <div className="self-stretch py-40 px-10 bg-white inline-flex justify-start items-start gap-6">
            {/* Left Column */}
            <div className="w-1/4 inline-flex flex-col justify-start items-start gap-4">
                <BadgeWhite badgeTitle="FAQ's" />
                <div className="self-stretch justify-start text-neutral-950 text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">
                    Common Inquiries
                </div>
                <div className="self-stretch justify-start text-neutral-500 text-xl font-normal font-['Mona_Sans'] leading-7">
                    Curious about our digital services? Check out our FAQ page or reach out to us for tailored support and details.
                </div>
            </div>

            {/* Accordion Right Column */}
            <div className="flex-1 flex flex-col gap-6">
                {faqs.map((faq, index) => {
                    const isOpen = index === activeIndex;

                    return (
                        <div
                            key={index}
                            className="w-full p-6 bg-neutral-50 rounded-2xl outline outline-1 outline-offset-[-1px] outline-neutral-300 flex justify-between items-center gap-4"
                        >
                            <div className="flex-1 flex flex-col">
                                <button
                                    onClick={() => toggleAccordion(index)}
                                    className="text-left w-full text-neutral-950 text-xl font-medium leading-relaxed focus:outline-none"
                                >
                                    {faq.question}
                                </button>

                                <div
                                    ref={(el) => (contentRefs.current[index] = el)}
                                    className="transition-all duration-300 ease-in-out overflow-hidden"
                                    style={{
                                        maxHeight: isOpen ? undefined : "0px",
                                    }}
                                >
                                    <div
                                        className={`text-neutral-500 text-base leading-normal tracking-tight ${isOpen ? "mt-4" : "mt-0"
                                            }`}
                                    >
                                        {faq.answer}
                                    </div>
                                </div>
                            </div>

                            <button onClick={() => toggleAccordion(index)} className="shrink-0">
                                {isOpen ? (
                                    <MinusIcon height={20} width={20} className="cursor-pointer" />
                                ) : (
                                    <PlusIcon height={20} width={20} className="cursor-pointer" />
                                )}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default FaqSection;
