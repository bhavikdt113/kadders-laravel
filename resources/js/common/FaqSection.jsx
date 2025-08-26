import React, { useRef, useState, useEffect } from "react";
import { MinusIcon } from "./icons/MinusIcon";
import { PlusIcon } from "./icons/PlusIcon";
import BadgeWhite from "./badges/BadgeWhite";
import { useArrayTranslation } from "../useArrayTranslation";

export const FaqSection = ({ faqPage }) => {
    const faqs = useArrayTranslation(`${faqPage}_faqs`);
    const badgeTitle = useArrayTranslation(`${faqPage}_faq_badge`);
    const heading = useArrayTranslation(`${faqPage}_faq_heading`);
    const description = useArrayTranslation(`${faqPage}_faq_desc`);

    const [activeIndex, setActiveIndex] = useState(0);
    const contentRefs = useRef([]);

    const toggleAccordion = (index) => {
        setActiveIndex(index === activeIndex ? null : index);
    };

    useEffect(() => {
        if (activeIndex !== null && contentRefs.current[activeIndex]) {
            const el = contentRefs.current[activeIndex];
            if (el) {
                el.style.maxHeight = `${el.scrollHeight}px`;
            }
        }
        contentRefs.current.forEach((el, idx) => {
            if (idx !== activeIndex && el) {
                el.style.maxHeight = "0px";
            }
        });
    }, [activeIndex]);

    return (
        <div className="self-stretch py-30 px-5 md:px-10 bg-white inline-flex justify-start items-start gap-6 max-sm:flex max-sm:flex-col">
            <div className="w-full md:w-[40rem] inline-flex flex-col justify-start items-start gap-4 pr-2 md:pr-30 md:sticky md:top-10 md:self-start md:h-fit">
                <BadgeWhite badgeTitle={badgeTitle} />
                <div className="self-stretch justify-start text-neutral-950 text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">{heading}</div>
                <div className="self-stretch justify-start text-neutral-500 text-xl font-normal font-['Mona_Sans'] leading-7">{description}</div>
            </div>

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
                                        className={`text-neutral-500 text-base leading-normal tracking-tight ${isOpen ? "mt-4" : "mt-0"}`}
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
