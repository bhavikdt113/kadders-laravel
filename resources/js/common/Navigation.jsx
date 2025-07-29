"use client";
import * as React from "react";
import { KaddersLogoWhite } from "./logo/KaddersLogoWhite";
import { ChevronDown } from "./icons/ChevronDown";

function Navigation() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const handleKeyDown = (event, action) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            action();
        }
    };

    const menuData = [
        {
            title: "Services",
            url: "#services",
            childs: [
                { title: "Software Development", url: "#software-development" },
            ]
        },
        {
            title: "Technologies",
            url: "#technologies",
        },
        {
            title: "Blog",
            url: "#blog",
        },
        {
            title: "Contact Us",
            url: "#contact-us",
        },
        {
            title: "About Us",
            url: "#about-us",
        },
    ];

    return (
        <header className="flex relative justify-between items-center self-stretch px-6 py-5 rounded-3xl bg-neutral-50 max-sm:flex-wrap max-sm:px-5 max-sm:py-4 max-sm:rounded-2xl">
            <div className="flex relative flex-col gap-3.5 items-start">
                <a href="/" aria-label="Kadders">
                    <KaddersLogoWhite height="30" width="190" />
                </a>
            </div>

            <nav className="flex relative items-center max-sm:hidden" role="navigation" aria-label="Main navigation">
                {menuData.map((menuItem, idx) =>
                    menuItem.childs && menuItem.childs.length > 0 ? (
                        <div key={idx} className="flex relative gap-1 items-center px-6 py-2">
                            <span className="relative text-base font-semibold text-neutral-900">
                                {menuItem.title}
                            </span>
                            <button
                                className="p-1 rounded focus:outline-none focus:ring-2 focus:ring-sky-500"
                                aria-label={`Expand ${menuItem.title} menu`}
                                aria-expanded="false"
                                aria-haspopup="true"
                            >
                                <ChevronDown className="" height="21" width="21" />
                            </button>
                        </div>
                    ) : (
                        <a key={idx} href={menuItem.url} className="flex relative gap-1 items-center px-6 py-2 rounded focus:outline-none focus:ring-2 focus:ring-sky-500">
                            <span className="relative text-base font-semibold text-neutral-900">
                                {menuItem.title}
                            </span>
                        </a>
                    )
                )}
            </nav>

            <a href="#get-quote" className="flex relative gap-2 justify-center items-center px-5 py-3 bg-sky-500 rounded-xl cursor-pointer max-sm:px-4 max-sm:py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:ring-offset-2 hover:bg-sky-600 transition-colors">
                <span className="relative text-base font-semibold leading-5 text-white max-sm:text-sm">
                    Get Quote
                </span>
            </a>

            <button
                className="hidden text-2xl cursor-pointer text-neutral-900 max-sm:block p-2 rounded focus:outline-none focus:ring-2 focus:ring-sky-500"
                onClick={toggleMobileMenu}
                onKeyDown={(e) => handleKeyDown(e, toggleMobileMenu)}
                aria-label="Toggle mobile menu"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
            >
                <i className="ti ti-menu-2" />
            </button>

            {isMobileMenuOpen && (
                <nav
                    id="mobile-menu"
                    className="absolute top-full left-0 right-0 mt-2 bg-neutral-50 rounded-2xl shadow-lg p-4 sm:hidden z-50"
                    role="navigation"
                    aria-label="Mobile navigation"
                >
                    <div className="flex flex-col gap-2">
                        {menuData.map((menuItem, idx) =>
                            <a href={menuItem.url} className="px-4 py-3 text-base font-semibold text-neutral-900 rounded hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-sky-500">
                                {menuItem.title}
                            </a>
                        )}
                    </div>
                </nav>
            )}
        </header>
    );
}

export default Navigation;
