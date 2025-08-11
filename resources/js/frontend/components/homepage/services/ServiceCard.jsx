import React from 'react';
import { SecondaryButton } from '../../../../common/SecondaryButton';
import { BrowserMockup } from '../../../../common/BrowserMockup';

export const ServiceCard = ({ title, description, href, hasLink, image }) => {
    return (
        <div className="self-stretch md:p-6 rounded-[32px] inline-flex justify-start items-center gap-6 max-sm:flex-col">
            <div className="flex-1 self-stretch px-6 py-12 inline-flex flex-col justify-start items-start gap-6">
                <div className="self-stretch flex flex-col justify-start items-start gap-5">
                    <div className="self-stretch justify-start text-white text-3xl font-medium font-['Mona_Sans'] leading-10">{title}</div>
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <div className="self-stretch justify-start text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">{description}</div>
                    </div>
                </div>
                <SecondaryButton title="Know more" href={href} hasLink={hasLink} />
            </div>

            <div className="w-full md:w-2/5 md:block relative">
                <div className="top-28 md:top-32 [h-[50%]] md:h-[400px] md:h-[500px] lg:h-[600px] md:hidden">
                    <div className="relative w-full h-full">
                        <BrowserMockup
                            title={title}
                            image={image}
                        />
                    </div>
                </div>
            </div>
        </div >
    );
};
