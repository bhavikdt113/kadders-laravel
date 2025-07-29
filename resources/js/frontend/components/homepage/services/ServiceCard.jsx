import React from 'react';
import { ArrowUpRight } from '../../../../common/icons/ArrowUpRight';

export const ServiceCard = ({ title, description }) => {
    return (
        <div className="self-stretch p-6 rounded-[32px] inline-flex justify-start items-center gap-6">
            <div className="flex-1 self-stretch px-6 py-12 inline-flex flex-col justify-start items-start gap-6">
                <div className="self-stretch flex flex-col justify-start items-start gap-5">
                    <div className="self-stretch justify-start text-white text-3xl font-medium font-['Mona_Sans'] leading-10">Custom Web Development Services</div>
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <div className="self-stretch justify-start text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">We build fast, responsive websites using modern frameworks like React and Next.js — designed for performance, scalability, and real-world results.</div>
                    </div>
                </div>
                <div data-show-label="true" data-show-leading-icon="false" data-show-trailing-icon="true" data-size="btn_md" data-state="Default" data-veriant="Secondary" className="px-6 py-4 bg-white/10 rounded-2xl shadow-[0px_0px_0px_6px_rgba(255,255,255,0.16)] shadow-[0px_2px_1px_0px_rgba(0,117,189,0.20)] outline outline-1 outline-offset-[-1px] outline-sky-500 inline-flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-sky-500 text-lg font-semibold font-['Mona_Sans'] leading-snug">Know more</div>
                    <ArrowUpRight height={20} width={20} />
                </div>
            </div>
        </div>
    );
};
