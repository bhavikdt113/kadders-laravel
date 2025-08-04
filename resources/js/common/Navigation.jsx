"use client";
import * as React from "react";
import { KaddersLogoWhite } from "./logo/KaddersLogoWhite";
import { ChevronDown } from "./icons/ChevronDown";

const megaMenuData = [
    {
        title: "Development Services",
        key: "development",
        groups: [
            {
                heading: "Platform Development",
                items: [
                    { title: "Shopify Development", url: "#" },
                    { title: "WordPress Development", url: "#" },
                    { title: "WooCommerce Development", url: "#" },
                    { title: "Custom PHP Development", url: "#" },
                ],
            },
        ],
    },
    {
        title: "Design Services",
        key: "design",
        groups: [
            {
                heading: "UI/UX Design",
                items: [
                    { title: "Web & Mobile App Design", url: "#" },
                    { title: "Website/Landing Page Design", url: "#" },
                ],
            },
            {
                heading: "Figma Design",
                items: [
                    { title: "Figma to HTML Conversions Service", url: "#" },
                    { title: "Figma to WordPress Development", url: "#" },
                    { title: "Figma to Shopify", url: "#" },
                ],
            },
            {
                heading: "Branding & Store Design",
                items: [
                    { title: "Store Design", url: "#" },
                    { title: "Logo Design & Branding", url: "#" },
                ],
            },
        ],
    },
    {
        title: "Marketing Services",
        key: "marketing",
        groups: [
            {
                heading: "Growth Strategies",
                items: [
                    { title: "SEO Consulting", url: "#" },
                    { title: "Content Marketing", url: "#" },
                    { title: "Paid Ads Management", url: "#" },
                ],
            },
        ],
    },
];

const topLevelMenu = [
    {
        title: "Services",
        hasMega: true,
        megaKey: "services",
    },
    { title: "Technologies", url: "#technologies" },
    { title: "Blog", url: "#blog" },
    { title: "Contact Us", url: "#contact-us" },
    { title: "About Us", url: "#about-us" },
];

function Navigation() {
    const [openMega, setOpenMega] = React.useState(false);
    const [activeCategoryIndex, setActiveCategoryIndex] = React.useState(0);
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

    return (
        <header className="flex relative justify-between items-center self-stretch px-6 py-5 rounded-3xl bg-neutral-50 max-sm:flex-wrap max-sm:px-5 max-sm:py-4 max-sm:rounded-2xl">
            <div className="flex relative flex-col gap-3.5 items-start">
                <a href="/" aria-label="Kadders">
                    <KaddersLogoWhite height="30" width="190" />
                </a>
            </div>

            <nav
                className="flex relative items-center ml-6 max-sm:hidden"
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
                                <ChevronDown className="rotate-0" height="16" width="16" />
                            </button>

                            {/* Mega panel */}
                            {openMega && (
                                <div
                                    ref={megaRef}
                                    onMouseEnter={() => setOpenMega(true)}
                                    onMouseLeave={() => setOpenMega(false)}
                                    className="absolute top-full left-0 mt-6 w-[900px] bg-white rounded-2xl shadow-lg flex ring-1 ring-black/5 overflow-hidden z-50"
                                    role="region"
                                    aria-label="Services mega menu"
                                >
                                    {/* Left categories */}
                                    <div className="w-1/4 bg-neutral-100 p-6">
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
                                    <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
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
                                    <div className="w-1/4 bg-gradient-to-br from-slate-800 to-sky-600 text-white p-6 flex flex-col justify-between">
                                        <div>
                                            <h3 className="text-lg font-semibold mb-2">
                                                Speed up your software development journey.
                                            </h3>
                                            <p className="text-sm mb-4">
                                                Partner with us for scalable, high-quality builds and
                                                design-forward experiences.
                                            </p>
                                        </div>
                                        <div>
                                            <a
                                                href="#contact-us"
                                                className="inline-block w-full text-center px-4 py-3 bg-blue-400 rounded-lg font-semibold hover:bg-blue-500 transition"
                                            >
                                                Contact us today
                                            </a>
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
                href="#get-quote"
                className="flex relative gap-2 justify-center items-center px-5 py-3 bg-sky-500 rounded-xl cursor-pointer max-sm:px-4 max-sm:py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:ring-offset-2 hover:bg-sky-600 transition-colors"
            >
                <span className="relative text-base font-semibold leading-5 text-white max-sm:text-sm">
                    Get Quote
                </span>
            </a>

            <div className="block sm:hidden">
                {/* mobile simplified toggle/menu could go here */}
            </div>
        </header>
    );
}

export default Navigation;
