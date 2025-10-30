import BadgeDark from "../../../../common/badges/BadgeDark";
import { CallIcon } from "../../../../common/icons/CallIcon";
import { PrimaryBigButton } from "../../../../common/PrimaryBigButton";
import { SecondaryButton } from "../../../../common/SecondaryButton";
import { useArrayTranslation } from "../../../../useArrayTranslation";
import { PricingCard } from "./PricingCard";

export const PricingSection = () => {
    const badgeTitle = useArrayTranslation("pricing_badge");
    const heading = useArrayTranslation("pricing_heading");
    const description = useArrayTranslation("pricing_desc");
    const journeyTitle = useArrayTranslation("start_journey_title");
    const journeyButtonTitle = useArrayTranslation(
        "start_journey_button_title"
    );
    const pricingModels = useArrayTranslation("pricing_model");
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    return (
        <div className="self-stretch p-5 lg:p-20 bg-slate-900 rounded-[32px] inline-flex flex-col justify-start items-start gap-10">
            <div className="self-stretch inline-flex flex-col lg:flex-row justify-start items-center gap-6">
                <div className="flex-1 lg:pr-28 inline-flex sm:flex-col justify-start items-start gap-6">
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <div className="self-stretch flex flex-col justify-start items-start gap-2">
                            <BadgeDark badgeTitle={badgeTitle} />
                            <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">
                                {heading}
                            </div>
                        </div>
                        <div className="self-stretch justify-start text-zinc-100 text-xl font-normal font-['Mona_Sans'] leading-7">
                            {description}
                        </div>
                    </div>
                </div>

                <SecondaryButton
                    title="Schedule a call"
                    href="#"
                    hasCallButton
                />
            </div>
            <div className="self-stretch flex flex-col lg:flex-row justify-start items-start gap-6">
                <div className="self-stretch flex flex-col lg:flex-row justify-start items-start gap-6">
                    {pricingModels.map((model, index) => (
                        <PricingCard
                            key={index}
                            title={model.title}
                            description={model.description}
                            features={model.features}
                            imgSrc={cdnUrl + model.imgSrc}
                            isRecommended={model.isRecommended}
                            href={model.href}
                        />
                    ))}
                </div>
            </div>
            <div className="self-stretch p-8 bg-sky-950 rounded-3xl outline outline-1 outline-offset-[-1px] outline-sky-900 inline-flex justify-between items-center flex-col gap-4 lg:flex-row lg:gap-2">
                <div className="justify-start text-white text-3xl font-medium font-['Mona_Sans'] leading-10">
                    {journeyTitle}
                </div>
                <PrimaryBigButton title="Start Your Journey" href="/pricing" />
            </div>
        </div>
    );
};
