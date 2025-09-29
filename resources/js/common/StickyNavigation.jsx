import React, { useEffect, useRef, useState, useCallback } from "react";
import { ArrowUpCenter } from "./icons/ArrowUpCenter";
import { SmallLogo } from "./logo/SmallLogo";
import { PrimaryButton } from "./PrimaryButton";
import { useArrayTranslation } from "../useArrayTranslation";

const StickyNavigation = () => {
    const [isHeaderVisible, setIsHeaderVisible] = useState(true);
    const [isFooterVisible, setIsFooterVisible] = useState(false);
    const menuItems = useArrayTranslation("top_level_menu");

    useEffect(() => {
        const header = document.querySelector("header");
        const footer = document.querySelector("footer");

        if (!header && !footer) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.target === header) {
                        setIsHeaderVisible(entry.isIntersecting);
                    }
                    if (entry.target === footer) {
                        setIsFooterVisible(entry.isIntersecting);
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (header) observer.observe(header);
        if (footer) observer.observe(footer);

        return () => {
            observer.disconnect();
        };
    }, []);

    const scrollToTop = useCallback(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);

    // Hide when header OR footer is visible
    const isHidden = isHeaderVisible || isFooterVisible;

    return (
        <div
            className={`z-50 fixed hidden lg:block bottom-6 left-1/2 -translate-x-1/2  transition-all duration-300 transform ${isHidden
                ? "opacity-0 pointer-events-none translate-y-4"
                : "opacity-100 pointer-events-auto translate-y-0"
                }`}
        >
            <div className="w-[52rem] p-5 bg-white rounded-[20px] shadow-[0px_0px_0px_7px_rgba(0,0,0,0.08)] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.25)] flex justify-start items-center gap-4 overflow-hidden">
                <a href="/">
                    <SmallLogo height={20} width={20} />
                </a>

                <div className="flex justify-start items-center gap-1">
                    {menuItems.map((menu, idx) => (
                        <a
                            key={idx}
                            href={menu.url}
                            onClick={
                                menu.hasChilds
                                    ? (e) => {
                                        e.preventDefault(); // prevent jump if you just want to run scrollToTop
                                        scrollToTop();
                                    }
                                    : undefined
                            }
                            className={
                                menu.hasChilds
                                    ? "px-4 py-2 text-neutral-900 text-base font-semibold font-['Mona_Sans'] scroll-top cursor-pointer"
                                    : "px-4 py-2 text-neutral-900 text-base font-semibold font-['Mona_Sans']"
                            }
                        >
                            {menu.title}
                        </a>
                    ))}
                </div>

                <PrimaryButton title="Get Quote" href="/contact-us" />

                <button
                    onClick={scrollToTop}
                    aria-label="Scroll to top"
                    className="p-2.5 bg-neutral-50 rounded-[40px] outline outline-1 outline-offset-[-1px] outline-zinc-100 flex items-center cursor-pointer hover:bg-zinc-200 transition-colors"
                >
                    <ArrowUpCenter height={20} width={20} />
                </button>
            </div>
        </div>
    );
};

export default StickyNavigation;
