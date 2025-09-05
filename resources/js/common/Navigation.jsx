"use client";
import * as React from "react";
import { KaddersLogoWhite } from "./logo/KaddersLogoWhite";
import { ChevronDown } from "./icons/ChevronDown";
import { useArrayTranslation } from "../useArrayTranslation";
import { HamburgerIcon } from "./icons/HamburgerIcon";
import { MobileMenu } from "./MobileMenu";

function Navigation() {
    const megaMenuData = useArrayTranslation("mega_menu");
    const topLevelMenu = useArrayTranslation("top_level_menu");

    const [openMega, setOpenMega] = React.useState(false);
    const [activeCategoryIndex, setActiveCategoryIndex] = React.useState(0);
    const [mobileOpen, setMobileOpen] = React.useState(false);

    const megaRef = React.useRef(null);
    const servicesButtonRef = React.useRef(null);

    // close when clicking outside
    React.useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                megaRef.current &&
                !megaRef.current.contains(e.target) &&
                !servicesButtonRef.current?.contains(e.target)
            ) {
                setOpenMega(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // keyboard navigation for categories
    const onCategoryKey = (e) => {
        if (!openMega) return;
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveCategoryIndex((i) =>
                i + 1 < megaMenuData.length ? i + 1 : 0
            );
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveCategoryIndex((i) =>
                i - 1 >= 0 ? i - 1 : megaMenuData.length - 1
            );
        } else if (e.key === "Escape") {
            setOpenMega(false);
        }
    };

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

    return (
        <div id="menu-header" className="flex relative justify-between items-center self-stretch px-6 py-5 rounded-3xl bg-neutral-50 max-sm:flex-wrap max-sm:px-5 max-sm:py-4 max-sm:rounded-2xl shadow-sm z-10">
            <div className="flex relative flex-col gap-3.5 items-start">
                <a href="/" aria-label="Kadders">
                    <KaddersLogoWhite height="30" width="150" viewBox="0 0 210 30" />
                </a>
            </div>

            <nav
                className="hidden lg:flex relative items-center ml-6 gap-1"
                role="navigation"
                aria-label="Main navigation"
                onKeyDown={onCategoryKey}
            >
                {topLevelMenu.map((item, idx) =>
                    item.hasMega ? (
                        <div key={idx} className="relative">
                            <button
                                ref={servicesButtonRef}
                                className="flex items-center gap-1 px-6 py-2 rounded hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                                aria-haspopup="true"
                                aria-expanded={openMega}
                                onMouseEnter={() => {
                                    setOpenMega(true);
                                    setActiveCategoryIndex(0);
                                }}
                                onFocus={() => {
                                    setOpenMega(true);
                                    setActiveCategoryIndex(0);
                                }}
                                onMouseLeave={() => {
                                    // delay close to allow entering mega panel
                                    setTimeout(() => {
                                        if (!megaRef.current?.matches(":hover")) setOpenMega(false);
                                    }, 100);
                                }}
                            >
                                <span className="text-base font-semibold text-neutral-900">
                                    {item.title}
                                </span>
                                <ChevronDown className="rotate-0" height="16" width="16" viewBox="0 0 16 17" />
                            </button>

                            {/* Mega panel */}
                            {openMega && (
                                <div
                                    ref={megaRef}
                                    onMouseEnter={() => setOpenMega(true)}
                                    onMouseLeave={() => setOpenMega(false)}
                                    className="absolute top-full mt-6 w-[60rem] h-[325px] bg-white rounded-2xl shadow-lg flex ring-1 ring-black/5 overflow-hidden z-50"
                                    role="region"
                                    aria-label="Services mega menu"
                                >
                                    {/* Left categories */}
                                    <div className="w-1/4 p-6 border-r border-gray-200">
                                        <ul className="space-y-2">
                                            {megaMenuData.map((cat, ci) => (
                                                <li key={cat.key}>
                                                    <button
                                                        className={`w-full text-left px-4 py-2 rounded-lg flex justify-between items-center font-semibold text-sm transition ${ci === activeCategoryIndex
                                                            ? "bg-sky-500 text-white"
                                                            : "text-neutral-800 hover:bg-neutral-200"
                                                            }`}
                                                        onMouseEnter={() => setActiveCategoryIndex(ci)}
                                                        onFocus={() => setActiveCategoryIndex(ci)}
                                                        aria-current={
                                                            ci === activeCategoryIndex ? "true" : undefined
                                                        }
                                                    >
                                                        {cat.title}
                                                        <span className="ml-2">
                                                            {/* optional icon */}
                                                            &rsaquo;
                                                        </span>
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Middle sub-items */}
                                    <div className="flex-1 p-6 grid grid-cols-1 gap-8">
                                        {megaMenuData[activeCategoryIndex].groups.map(
                                            (group, gi) => (
                                                <div key={gi}>
                                                    <h4 className="text-sm font-medium text-neutral-900 mb-2">
                                                        {group.heading}
                                                    </h4>
                                                    <ul className="space-y-1 text-sm">
                                                        {group.items.map((it, ii) => (
                                                            <li key={ii}>
                                                                <a
                                                                    href={it.url}
                                                                    className="block px-2 py-1 rounded hover:bg-neutral-100 transition"
                                                                >
                                                                    {it.title}
                                                                </a>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )
                                        )}
                                    </div>

                                    {/* Right promo card */}
                                    <div className="w-1/4 bg-gradient-to-br from-slate-800 to-sky-600 text-white p-6 flex flex-col justify-between radius-md m-2 rounded-2xl">
                                        <div className="self-stretch justify-start text-white text-2xl font-medium font-['Mona_Sans'] leading-loose">Speed up your software development journey.</div>
                                        <div data-show-label="true" data-show-leading-icon="false" data-show-trailing-icon="false" data-size="btn_md" data-state="Default" data-veriant="Default" className="size-30 px-6 py-4 bg-sky-500 rounded-2xl shadow-[0px_0px_0px_6px_rgba(255,255,255,0.16)] shadow-[0px_2px_1px_0px_rgba(0,117,189,0.20)] inline-flex justify-center items-center gap-2 overflow-hidden">
                                            <div className="justify-start text-white text-lg font-semibold font-['Mona_Sans'] leading-snug">Contact us today</div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <a
                            key={idx}
                            href={item.url}
                            className="flex relative gap-1 items-center px-6 py-2 rounded hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                        >
                            <span className="relative text-base font-semibold text-neutral-900">
                                {item.title}
                            </span>
                        </a>
                    )
                )}
            </nav>

            <a
                href="/contact-us"
                className="hidden lg:flex relative gap-2 justify-center items-center px-5 py-3 bg-sky-500 rounded-xl cursor-pointer max-sm:px-4 max-sm:py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:ring-offset-2 hover:bg-sky-600 transition-colors"
            >
                <span className="relative text-base font-semibold leading-5 text-white max-sm:text-sm">
                    Get Quote
                </span>
            </a>

            <div className="block lg:hidden flex items-center top-0 z-50 bg-neutral-50 px-2 py-1">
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
}

export default Navigation;
