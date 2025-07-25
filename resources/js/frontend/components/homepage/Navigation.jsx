"use client";
import * as React from "react";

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

    return (
        <header className="flex relative justify-between items-center self-stretch px-6 py-5 rounded-3xl bg-neutral-50 max-sm:flex-wrap max-sm:px-5 max-sm:py-4 max-sm:rounded-2xl">
            <div className="flex relative flex-col gap-3.5 items-start">
                <img
                    src="https://api.builder.io/api/v1/image/assets/TEMP/8afd8ebfd9bf7e768e743533904c4fe6b486a9c9?width=378"
                    altText="download 1"
                    className="flex relative flex-col gap-3.5 items-start"
                    alt="download 1"
                />
            </div>

            <nav className="flex relative items-center max-sm:hidden" role="navigation" aria-label="Main navigation">
                <div className="flex relative gap-1 items-center px-6 py-2">
                    <span className="relative text-base font-semibold text-neutral-900">
                        Services
                    </span>
                    <button
                        className="p-1 rounded focus:outline-none focus:ring-2 focus:ring-sky-500"
                        aria-label="Expand services menu"
                        aria-expanded="false"
                        aria-haspopup="true"
                    >
                        <div
                            dangerouslySetInnerHTML={{
                                __html:
                                    "<svg width=\"21\" height=\"21\" viewBox=\"0 0 21 21\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" class=\"chevron-icon\" style=\"width: 20px; height: 20px; aspect-ratio: 1/1; position: relative\"> <path d=\"M5.60522 8L10.6052 13L15.6052 8\" stroke=\"#0C0D0D\" stroke-width=\"1.66667\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path> </svg>",
                            }}
                        />
                    </button>
                </div>

                <a href="#technologies" className="flex relative gap-1 items-center px-6 py-2 rounded focus:outline-none focus:ring-2 focus:ring-sky-500">
                    <span className="relative text-base font-semibold text-neutral-900">
                        Technologies
                    </span>
                </a>

                <a href="#blog" className="flex relative gap-1 items-center px-6 py-2 rounded focus:outline-none focus:ring-2 focus:ring-sky-500">
                    <span className="relative text-base font-semibold text-neutral-900">
                        Blog
                    </span>
                </a>

                <a href="#contact" className="flex relative gap-1 items-center px-6 py-2 rounded focus:outline-none focus:ring-2 focus:ring-sky-500">
                    <span className="relative text-base font-semibold text-neutral-900">
                        Contact Us
                    </span>
                </a>

                <a href="#about" className="flex relative gap-1 items-center px-6 py-2 rounded focus:outline-none focus:ring-2 focus:ring-sky-500">
                    <span className="relative text-base font-semibold text-neutral-900">
                        About Us
                    </span>
                </a>
            </nav>

            <button className="flex relative gap-2 justify-center items-center px-5 py-3 bg-sky-500 rounded-xl cursor-pointer max-sm:px-4 max-sm:py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:ring-offset-2 hover:bg-sky-600 transition-colors">
                <span className="relative text-base font-semibold leading-5 text-white max-sm:text-sm">
                    Get Quote
                </span>
            </button>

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
                        <a href="#services" className="px-4 py-3 text-base font-semibold text-neutral-900 rounded hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-sky-500">
                            Services
                        </a>
                        <a href="#technologies" className="px-4 py-3 text-base font-semibold text-neutral-900 rounded hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-sky-500">
                            Technologies
                        </a>
                        <a href="#blog" className="px-4 py-3 text-base font-semibold text-neutral-900 rounded hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-sky-500">
                            Blog
                        </a>
                        <a href="#contact" className="px-4 py-3 text-base font-semibold text-neutral-900 rounded hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-sky-500">
                            Contact Us
                        </a>
                        <a href="#about" className="px-4 py-3 text-base font-semibold text-neutral-900 rounded hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-sky-500">
                            About Us
                        </a>
                    </div>
                </nav>
            )}
        </header>
    );
}

export default Navigation;
