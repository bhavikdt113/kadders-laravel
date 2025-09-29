import React, { useEffect, useRef, useState, useCallback } from "react";
import { HamburgerIcon } from "./icons/HamburgerIcon";
import { KaddersLogoWhite } from "./logo/KaddersLogoWhite";
import { MobileMenu } from "./MobileMenu";
import { useArrayTranslation } from "../useArrayTranslation";

const StickyMobileNavigation = () => {
    const megaMenuData = useArrayTranslation("mega_menu");
    const topLevelMenu = useArrayTranslation("top_level_menu");
    const [isHeaderVisible, setIsHeaderVisible] = useState(true);
    const [mobileOpen, setMobileOpen] = React.useState(false);

    useEffect(() => {
        const header = document.querySelector("[id='menu-header']");
        if (!header) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.target === header) {
                        setIsHeaderVisible(entry.isIntersecting);
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (header) observer.observe(header);

        return () => {
            observer.disconnect();
        };
    }, []);

    React.useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        // Cleanup in case component unmounts while menu is open
        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileOpen]);

    const isHidden = isHeaderVisible;

    return (
        <div
            className={`z-50 fixed w-full lg:hidden flex justify-between items-center top-0 bg-[#fafafa] px-10 h-[4rem] shadow-xl left-1/2 -translate-x-1/2  transition-all duration-300 transform ${isHidden
                ? "opacity-0 pointer-events-none translate-y-4"
                : "opacity-100 pointer-events-auto translate-y-0"
                }`}
        >
            <div className="flex relative flex-col gap-3.5 items-start">
                <a href="/" aria-label="Kadders">
                    <KaddersLogoWhite height="30" width="150" viewBox="0 0 210 30" />
                </a>
            </div>

            <div className="block flex items-center sticky top-0 z-50 bg-neutral-50 px-2 py-1">
                <button
                    onClick={() => setMobileOpen((prev) => !prev)}
                    aria-label="Toggle mobile menu"
                >
                    <HamburgerIcon height={24} width={24} />
                </button>
            </div>

            {mobileOpen && (
                <MobileMenu
                    topLevelMenu={topLevelMenu}
                    megaMenu={megaMenuData}
                    onClose={() => setMobileOpen(false)}
                />
            )}
        </div>

    );
};

export default StickyMobileNavigation;
