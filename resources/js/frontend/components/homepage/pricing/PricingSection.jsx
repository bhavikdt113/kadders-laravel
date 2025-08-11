import BadgeDark from "../../../../common/badges/BadgeDark";
import { CallIcon } from "../../../../common/icons/CallIcon";
import { useArrayTranslation } from "../../../../useArrayTranslation";
import { PricingCard } from "./PricingCard";

export const PricingSection = () => {
    const badgeTitle = useArrayTranslation("pricing_badge");
    const heading = useArrayTranslation("pricing_heading");
    const description = useArrayTranslation("pricing_desc");
    const journeyTitle = useArrayTranslation("start_journey_title");
    const journeyButtonTitle = useArrayTranslation("start_journey_button_title");
    const pricingModels = useArrayTranslation("pricing_model");

    return (
        <div className="self-stretch p-5 md:p-20 bg-slate-900 rounded-[32px] inline-flex flex-col justify-start items-start gap-10">
            <div className="self-stretch inline-flex flex-col md:flex-row justify-start items-center gap-6">
                <div className="flex-1 md:pr-28 inline-flex sm:flex-col justify-start items-start gap-6">
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <div className="self-stretch flex flex-col justify-start items-start gap-2">
                            <BadgeDark badgeTitle={badgeTitle} />
                            <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">{heading}</div>
                        </div>
                        <div className="self-stretch justify-start text-zinc-100 text-xl font-normal font-['Mona_Sans'] leading-7">{description}</div>
                    </div>
                </div>
                <a href="#">
                    <div data-show-label="true" data-show-leading-icon="false" data-show-trailing-icon="true" data-size="btn_lg" data-state="Default" data-veriant="Secondary" className="size- px-8 py-5 bg-white/10 rounded-2xl outline outline-1 outline-offset-[-1px] outline-sky-500 flex justify-center items-center gap-2 overflow-hidden">
                        <div className="justify-start text-sky-500 text-lg font-semibold font-['Mona_Sans'] leading-snug">Schedule a call</div>
                        <CallIcon height={20} width={20} />
                    </div>
                </a>
            </div>
            <div className="self-stretch flex flex-col lg:flex-row justify-start items-start gap-6">
                <div className="self-stretch flex flex-col lg:flex-row justify-start items-start gap-6">
                    {pricingModels.map((model, index) => (
                        <PricingCard
                            key={index}
                            title={model.title}
                            description={model.description}
                            features={model.features}
                            imgSrc={model.imgSrc}
                            isRecommended={model.isRecommended}
                            href={model.href}
                        />
                    ))}
                </div>
            </div>
            <div className="self-stretch p-8 bg-sky-950 rounded-3xl outline outline-1 outline-offset-[-1px] outline-sky-900 inline-flex justify-between items-center">
                <div className="justify-start text-white text-3xl font-medium font-['Mona_Sans'] leading-10">{journeyTitle}</div>
                <a href="#">
                    <div data-show-label="true" data-show-leading-icon="false" data-show-trailing-icon="false" data-size="btn_lg" data-state="Default" data-veriant="Default" className="size- px-8 py-5 bg-sky-500 rounded-2xl shadow-[0px_0px_0px_6px_rgba(255,255,255,0.16)] shadow-[0px_2px_1px_0px_rgba(0,117,189,0.20)] flex justify-center items-center gap-2 overflow-hidden">
                        <div className="justify-start text-white text-lg font-semibold font-['Mona_Sans'] leading-snug">{journeyButtonTitle}</div>
                    </div>
                </a>
            </div>
        </div>
    )
};