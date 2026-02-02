import BadgeWhite from "../../../../common/badges/BadgeWhite";
import { useArrayTranslation } from "../../../../useArrayTranslation";

function PricingContentSection() {
    const badgeTitle = useArrayTranslation("why_pricing");

    return (
        <div className="flex flex-col flex-1 shrink justify-center self-stretch lg:pr-20 my-auto basis-0 w-full lg:min-w-60 lg:max-w-[80%]">
            <div className="flex flex-col w-full lg:max-w-[80%]">
                <div className="flex relative flex-col gap-2 items-start self-stretch pr-14 flex-[1_0_0] max-lg:pr-0">
                    <BadgeWhite badgeTitle={badgeTitle} />
                </div>
                <h1 className="mt-2 text-5xl font-medium tracking-tighter leading-[58px] text-neutral-900 max-lg:max-w-full max-lg:text-4xl max-lg:leading-[54px]">
                    Collaboration Models Explained
                </h1>
            </div>

            <div className="mt-6 text-2xl leading-8 text-neutral-500">
                <p>
                    An engagement model defines how a company and client collaborate on a project. It outlines responsibilities, communication, and progress tracking, helping software firms build relationships and ensure successful outcomes.
                </p>
                <br />
                <br />
                <p>
                    Whether it's a fixed-price contract, a flexible hourly setup, or a dedicated team, the right engagement model helps both sides feel confident and in control.
                </p>
            </div>
        </div>
    );
}

export default PricingContentSection;
