import React from 'react';
import { SecondaryButton } from '../../../../common/SecondaryButton';

export const ServiceCard = ({ title, description, href, hasLink }) => {
    return (
        <div className="self-stretch p-6 rounded-[32px] inline-flex justify-start items-center gap-6">
            <div className="flex-1 self-stretch px-6 py-12 inline-flex flex-col justify-start items-start gap-6">
                <div className="self-stretch flex flex-col justify-start items-start gap-5">
                    <div className="self-stretch justify-start text-white text-3xl font-medium font-['Mona_Sans'] leading-10">{title}</div>
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <div className="self-stretch justify-start text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">{description}</div>
                    </div>
                </div>
                <SecondaryButton title="Know more" href={href} hasLink={hasLink} />
            </div>
        </div>
    );
};
