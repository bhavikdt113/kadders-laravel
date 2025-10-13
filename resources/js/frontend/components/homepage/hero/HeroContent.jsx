"use client";
import { BadgeTransparent } from "../../../../common/badges/BadgeTransparent";
import { PrimaryBigButton } from "../../../../common/PrimaryBigButton";
import { useArrayTranslation } from "../../../../useArrayTranslation";

function HeroContent({ id, title, description }) {
    const badgeTitle = useArrayTranslation("hero_badge");
    const contactUsToday = useArrayTranslation("contact_us_today");

    return (
        <div className="self-stretch pl-1 lg:pl-14 xl:pl-14 2xl:pl-14 pr-[10px] lg:pr-[20rem] lg:pr-[30rem] xl:pr-[45rem] inline-flex flex-col justify-start items-start gap-10">
            <div className="self-stretch flex flex-col justify-start items-start gap-8">
                <div className="self-stretch flex flex-col justify-start items-start gap-2.5">
                    <BadgeTransparent badgeTitle={badgeTitle} />
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-2.5">
                    {id == 1 ? (
                        <h1 className="self-stretch justify-start text-white text-4xl xl:text-6xl 2xl:text-6xl font-medium font-['Mona_Sans'] leading-[40px] xl:leading-[76.80px]">
                            {title}
                        </h1>
                    ) : (
                        <div className="self-stretch justify-start text-white text-4xl xl:text-6xl 2xl:text-6xl font-medium font-['Mona_Sans'] leading-[40px] xl:leading-[76.80px]">
                            {title}
                        </div>
                    )}
                </div>
                <div className="self-stretch justify-start text-white text-xl font-normal font-['Mona_Sans'] leading-[30px] max-sm:text-md max-sm:leading-[22px]">
                    {description}
                </div>
            </div>

            <PrimaryBigButton href="#" title="Contact Us Today" />
        </div>
    );
}

export default HeroContent;
