import React from 'react';

export const FooterBottom = () => {
    return (
        <section className="flex relative justify-between items-center self-stretch px-6 py-4 border-t border-solid border-t-cyan-800 pb-30">
            <p className="relative text-xs font-medium tracking-normal text-white">
                ©2025 Kadders all rights reserved.
            </p>
            <nav className="flex relative gap-6 items-start max-sm:flex-col max-sm:gap-3 max-sm:items-start" role="navigation" aria-label="Legal links">
                <a
                    href="#"
                    className="relative text-xs font-medium tracking-normal text-white hover:text-sky-400 focus:text-sky-400 focus:outline-none focus:underline transition-colors"
                >
                    Privacy Policy
                </a>
                <a
                    href="#"
                    className="relative text-xs font-medium tracking-normal text-white hover:text-sky-400 focus:text-sky-400 focus:outline-none focus:underline transition-colors"
                >
                    Term of Use
                </a>
            </nav>
        </section>
    );
};
