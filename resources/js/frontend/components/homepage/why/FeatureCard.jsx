import React from 'react';

export const FeatureCard = ({ title, description, imageUrl, imageAlt }) => {
    return (
        <article className="flex overflow-hidden relative flex-col p-6 rounded-3xl aspect-[0.734] min-w-100 w-[400px] max-md:px-5">
            <img
                src={imageUrl}
                alt={imageAlt}
                className="object-cover absolute inset-0 size-full"
            />
            <div className="w-full h-60 left-0 top-[308px] absolute bg-gradient-to-b from-teal-950/0 to-teal-950 backdrop-blur-[0.60px]">
                <div className="pt-12 pb-5 px-6 h-60 flex flex-col justify-start items-start gap-4">
                    <div className="self-stretch justify-start text-white text-3xl font-medium font-['Mona_Sans'] leading-10">{title}</div>
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <div className="self-stretch justify-start text-zinc-100 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">{description}</div>
                    </div>
                </div>
            </div>
        </article>
    );
};
