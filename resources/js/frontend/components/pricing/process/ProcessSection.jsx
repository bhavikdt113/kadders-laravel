import BadgeWhite from "../../../../common/badges/BadgeWhite";
import { useArrayTranslation } from "../../../../useArrayTranslation";
import PricingTable from "../why/PricingTable";

export const ProcessSection = () => {
    const badgeTitle = useArrayTranslation("pricing_processes_badge");
    const heading = useArrayTranslation("pricing_processes_heading");
    const description = useArrayTranslation("pricing_processes_desc");

    return (
        <div
            className="w-full py-25 px-5 lg:px-15 bg-white relative inline-flex justify-start items-start flex flex-col gap-18"
        >
            <div className="flex-1 inline-flex flex-col justify-start items-start gap-4 w-full top-32 self-start z-10">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                    <BadgeWhite badgeTitle={badgeTitle} />
                    <div className="self-stretch text-neutral-900 text-5xl font-medium leading-[57.60px]">{heading}</div>
                </div>
                <div className="self-stretch text-neutral-500 text-xl font-normal leading-7">{description}</div>
            </div>

            <PricingTable />
        </div>
    );
};
