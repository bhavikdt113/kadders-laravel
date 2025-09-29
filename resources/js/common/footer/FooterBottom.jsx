import React from 'react';
import { useArrayTranslation } from '../../useArrayTranslation';

export const FooterBottom = () => {
    const currentYear = new Date().getFullYear();
    const allRights = useArrayTranslation("rights_reserved");

    return (
        <section className="flex flex-col lg:flex-row gap-6 lg:gap-2 relative justify-between items-center self-stretch px-6 py-4 border-t border-solid border-t-cyan-800 lg:pb-30">
            <p className="relative text-xs font-medium tracking-normal text-white">
                ©{currentYear} {allRights}
            </p>
            <div className="flex relative gap-6 items-start max-sm:w-full max-sm:flex-row max-sm:justify-between max-sm:gap-3 max-sm:items-center" role="navigation" aria-label="Legal links">
                <a
                    href="/privacy-policy"
                    className="relative text-xs font-medium tracking-normal text-white hover:text-sky-400 focus:text-sky-400 focus:outline-none focus:underline transition-colors"
                >
                    Privacy Policy
                </a>
                <a
                    href="/terms"
                    className="relative text-xs font-medium tracking-normal text-white hover:text-sky-400 focus:text-sky-400 focus:outline-none focus:underline transition-colors"
                >
                    Terms of Use
                </a>
            </div>
        </section>
    );
};
