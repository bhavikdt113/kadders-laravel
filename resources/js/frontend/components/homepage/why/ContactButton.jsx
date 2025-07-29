import React from 'react';

export const ContactButton = ({ children, onClick }) => {
    return (
        <button
            className="flex overflow-hidden gap-2 justify-center items-center self-stretch px-6 py-4 my-auto text-lg font-semibold leading-tight text-sky-500 rounded-2xl border border-sky-500 border-solid bg-white bg-opacity-10 max-md:px-5 hover:bg-sky-50 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 transition-colors"
            onClick={onClick}
            aria-label="Contact us today"
        >
            <span className="self-stretch my-auto text-sky-500">
                {children}
            </span>
        </button>
    );
};
