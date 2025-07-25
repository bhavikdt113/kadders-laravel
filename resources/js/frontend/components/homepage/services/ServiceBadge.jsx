import React from 'react';

export const ServiceBadge = ({ children }) => {
    return (
        <div className="flex relative gap-2.5 justify-center items-center px-3.5 py-1.5 rounded-xl shadow-sm bg-white bg-opacity-10">
            <span className="relative text-sm font-semibold tracking-widest leading-5 text-center uppercase text-zinc-100">
                {children}
            </span>
        </div>
    );
};
