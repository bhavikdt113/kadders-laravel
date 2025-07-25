"use client";
import * as React from "react";

function HeroContent({ title, description }) {
    return (
        <section className="flex relative flex-col gap-10 items-start self-stretch py-0 pl-20 max-md:py-0 max-md:pr-52 max-md:pl-10 max-sm:px-5 max-sm:py-0">
            <div className="self-stretch inline-flex flex-col justify-start items-start gap-10 w-1/2">
                <div className="self-stretch flex flex-col justify-start items-start gap-8">
                    <div className="self-stretch flex flex-col justify-start items-start gap-2.5">
                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] inline-flex justify-center items-center gap-2.5 overflow-hidden">
                            <div className="text-center justify-start text-neutral-50 text-sm font-semibold font-['Mona_Sans'] uppercase leading-tight tracking-widest">Build. Scale. Elevate</div>
                        </div>
                        <div className="self-stretch justify-start text-white text-6xl font-medium font-['Mona_Sans'] leading-[76.80px]">{title}</div>
                    </div>
                    <div className="self-stretch justify-start text-white text-xl font-normal font-['Mona_Sans'] leading-loose">{description}</div>
                </div>
                <div data-show-label="true" data-show-leading-icon="false" data-show-trailing-icon="false" data-size="btn_lg" data-state="Default" data-veriant="Default" className="size- px-8 py-5 bg-sky-500 rounded-2xl shadow-[0px_0px_0px_6px_rgba(255,255,255,0.16)] shadow-[0px_2px_1px_0px_rgba(0,117,189,0.20)] inline-flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-white text-lg font-semibold font-['Mona_Sans'] leading-snug">Contact us today</div>
                </div>
            </div>
        </section>
    );
}

export default HeroContent;
