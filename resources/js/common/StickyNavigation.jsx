import React, { useEffect, useRef, useState, useCallback } from "react";
import { ArrowUpCenter } from "./icons/ArrowUpCenter";
import { SmallLogo } from "./logo/SmallLogo";
import { PrimaryButton } from "./PrimaryButton";

const StickyNavigation = () => {
    const [isHeaderVisible, setIsHeaderVisible] = useState(true);
    const [isFooterVisible, setIsFooterVisible] = useState(false);
    const menuItems = [
        {
            title: "Services",
            href: "#",
            hasChilds: true,
        },
        {
            title: "Technologies",
            href: "#",
            hasChilds: false,
        },
        {
            title: "Blog",
            href: "#",
            hasChilds: false,
        },
        {
            title: "Contact Us",
            href: "#",
            hasChilds: false,
        },
        {
            title: "About Us",
            href: "#",
            hasChilds: false,
        },
    ];

    useEffect(() => {
        const header = document.querySelector("header");
        const footer = document.querySelector("footer");

        if (!header && !footer) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.target === header) {
                        setIsHeaderVisible(entry.isIntersecting);
                        console.log("Header visible:", entry.isIntersecting);
                    }
                    if (entry.target === footer) {
                        setIsFooterVisible(entry.isIntersecting);
                        console.log("Footer visible:", entry.isIntersecting);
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
            className={`z-50 fixed bottom-6 left-1/2 -translate-x-1/2 transition-all duration-300 transform ${isHidden
                ? "opacity-0 pointer-events-none translate-y-4"
                : "opacity-100 pointer-events-auto translate-y-0"
                }`}
        >
            <div className="p-5 bg-white rounded-[20px] shadow-[0px_0px_0px_7px_rgba(0,0,0,0.08)] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.25)] flex justify-start items-center gap-4 overflow-hidden">
                <a href="#">
                    <SmallLogo height={20} width={20} />
                </a>

                <div className="flex justify-start items-center gap-1">
                    {menuItems.map((menu, idx) => (
                        <a
                            key={idx}
                            href={menu.href}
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
                                    ? "px-4 py-2 text-neutral-900 text-base font-semibold font-['Mona_Sans'] scroll-top"
                                    : "px-4 py-2 text-neutral-900 text-base font-semibold font-['Mona_Sans']"
                            }
                        >
                            {menu.title}
                        </a>
                    ))}
                </div>

                <PrimaryButton title="Get Quote" href="#" />

                <button
                    onClick={scrollToTop}
                    aria-label="Scroll to top"
                    className="p-2.5 bg-neutral-50 rounded-[40px] outline outline-1 outline-offset-[-1px] outline-zinc-100 flex items-center cursor-pointer"
                >
                    <ArrowUpCenter height={20} width={20} />
                </button>
            </div>
        </div>
    );
};

export default StickyNavigation;
