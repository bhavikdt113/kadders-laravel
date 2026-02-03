import React from 'react';

export const FooterNavColumn = ({ title, links }) => {
    return (
        <nav className="flex relative flex-col gap-4 items-start p-6 md:flex-[1_0_0]" role="navigation" aria-label={title}>
            <h3 className="relative self-stretch text-xs font-medium tracking-wider leading-5 text-sky-500 uppercase">
                {title}
            </h3>
            <ul className="flex flex-col gap-4 items-start self-stretch">
                {links.map((link, index) => (
                    <li key={index}>
                        <a
                            href={link.href || '#'}
                            className="relative text-sm tracking-normal leading-6 text-white hover:text-sky-400 focus:text-sky-400 focus:outline-none focus:underline transition-colors"
                        >
                            {link.text}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
};
