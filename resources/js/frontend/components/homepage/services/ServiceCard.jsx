import React from 'react';
import { ArrowIcon } from './ArrowIcon';
import { BrowserMockup } from './BrowserMockup';

export const ServiceCard = ({ title, description }) => {
    return (
        <article className="flex relative gap-6 items-start self-stretch p-6 rounded-[32px] max-sm:p-4">
            <div className="flex relative flex-col gap-6 items-start self-stretch px-6 py-12 flex-[1_0_0]">
                <div className="flex relative flex-col gap-5 items-start self-stretch">
                    <h3 className="relative self-stretch text-3xl font-medium tracking-tighter leading-10 text-white">
                        {title}
                    </h3>
                    <div className="flex relative flex-col gap-4 items-start self-stretch">
                        <p className="relative self-stretch text-base tracking-normal leading-6 text-neutral-300">
                            {description}
                        </p>
                    </div>
                </div>
                <button
                    className="flex relative gap-2 justify-center items-center px-6 py-4 rounded-2xl border border-sky-500 border-solid bg-white bg-opacity-10 hover:bg-opacity-20 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all duration-200"
                    aria-label={`Learn more about ${title}`}
                >
                    <span className="relative text-lg font-semibold leading-5 text-sky-500">
                        Know more
                    </span>
                    <ArrowIcon />
                </button>
            </div>
            <div className="max-md:hidden">
                <BrowserMockup />
            </div>
        </article>
    );
};
