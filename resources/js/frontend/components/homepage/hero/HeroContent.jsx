"use client";
import { BadgeTransparent } from "../../../../common/badges/BadgeTransparent";
import { useArrayTranslation } from "../../../../useArrayTranslation";

function HeroContent({ title, description }) {
    const badgeTitle = useArrayTranslation("hero_badge");
    const contactUsToday = useArrayTranslation("contact_us_today");

    return (
        <div className="self-stretch pl-1 lg:pl-14 xl:pl-14 2xl:pl-14 pr-[10px] md:pr-[300px] lg:pr-[300px] xl:pr-[850px] inline-flex flex-col justify-start items-start gap-10">
            <div className="self-stretch flex flex-col justify-start items-start gap-8">
                <div className="self-stretch flex flex-col justify-start items-start gap-2.5">
                    <BadgeTransparent badgeTitle={badgeTitle} />
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-2.5">
                    <div className="self-stretch justify-start text-white text-4xl xl:text-6xl 2xl:text-6xl font-medium font-['Mona_Sans'] leading-[40px] xl:leading-[76.80px]">{title}</div>
                </div>
                <div className="self-stretch justify-start text-white text-xl font-normal font-['Mona_Sans'] leading-[30px] max-sm:text-md max-sm:leading-[22px]">{description}</div>
            </div>
            <a href="#">
                <div data-show-label="true" data-show-leading-icon="false" data-show-trailing-icon="false" data-size="btn_lg" data-state="Default" data-veriant="Default" className="px-8 py-5 bg-sky-500 rounded-2xl shadow-[0px_0px_0px_6px_rgba(255,255,255,0.16)] shadow-[0px_2px_1px_0px_rgba(0,117,189,0.20)] inline-flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-white text-lg font-semibold font-['Mona_Sans'] leading-snug">{contactUsToday}</div>
                </div>
            </a>
        </div>
    );
}

export default HeroContent;
