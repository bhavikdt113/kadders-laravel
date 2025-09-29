import Marquee from "react-fast-marquee";
import BadgeDark from "../../../../common/badges/BadgeDark";
import { DottedLine } from "../../../../common/DottedLine";
import { CarIcon } from "../../../../common/icons/CarIcon";
import { EcommIcon } from "../../../../common/icons/EcommIcon";
import { EdtechIcon } from "../../../../common/icons/EdtechIcon";
import { EstateIcon } from "../../../../common/icons/EstateIcon";
import { FinanceIcon } from "../../../../common/icons/FinanceIcon";
import { FoodIcon } from "../../../../common/icons/FoodIcon";
import { HeartHandIcon } from "../../../../common/icons/HeartHandIcon";
import { HeartIcon } from "../../../../common/icons/HeartIcon";
import { IndustriesIcon } from "../../../../common/icons/IndustriesIcon";
import { LegalIcon } from "../../../../common/icons/LegalIcon";
import { LogisticsIcon } from "../../../../common/icons/LogisticsIcon";
import { ManufacturingIcon } from "../../../../common/icons/ManufacturingIcon";
import { PlaneIcon } from "../../../../common/icons/PlaneIcon";
import { SaasIcon } from "../../../../common/icons/SaasIcon";
import { useArrayTranslation } from "../../../../useArrayTranslation";

export const IndustriesSection = () => {
    const badgeTitle = useArrayTranslation("industries_badge");
    const heading = useArrayTranslation("industries_heading");
    const description = useArrayTranslation("industries_desc");

    const industriesFirstRow = [
        {
            title: "E-commerce & Retail",
            icon: <EcommIcon height={32} width={32} />,
        },
        {
            title: "Healthcare & Life Sciences",
            icon: <HeartIcon height={32} width={32} />,
        },
        {
            title: "Finance & Banking",
            icon: <FinanceIcon height={32} width={32} />,
        },
        {
            title: "EdTech & Online Learning",
            icon: <EdtechIcon height={32} width={32} />,
        },
    ];
    const industriesSecondRow = [
        {
            title: "Legal & Compliance",
            icon: <LegalIcon height={32} width={32} />,
        },
        {
            title: "Travel & Hospitality",
            icon: <PlaneIcon height={32} width={32} />,
        },
        {
            title: "Food & Beverage",
            icon: <FoodIcon height={32} width={32} />,
        },
        {
            title: "Real Estate & Property Tech",
            icon: <EstateIcon height={32} width={32} />,
        },
        {
            title: "Logistics & Supply Chain",
            icon: <LogisticsIcon height={32} width={32} />,
        },
    ];
    const industriesThirdRow = [
        {
            title: "Manufacturing & Industrial",
            icon: <ManufacturingIcon height={32} width={32} />,
        },
        {
            title: "SaaS & Software Products",
            icon: <SaasIcon height={32} width={32} />,
        },
        {
            title: "Automotive & Mobility",
            icon: <CarIcon height={32} width={32} />,
        },
        {
            title: "Nonprofits & NGOs",
            icon: <HeartHandIcon height={32} width={32} />,
        },
        {
            title: "Fashion & Lifestyle",
            icon: <LegalIcon height={32} width={32} />,
        },
    ];

    return (
        <div className="self-stretch w-full h-[810px] p-5 lg:p-20 relative bg-slate-900 rounded-[32px] inline-flex flex-col justify-center items-center gap-20 overflow-hidden">
            <div className="self-stretch lg:pr-[20rem] inline-flex justify-start items-center gap-6">
                <div className="flex-1 inline-flex flex-col justify-start items-start gap-6">
                    <div className="self-stretch flex flex-col justify-start items-start gap-2">
                        <BadgeDark badgeTitle={badgeTitle} />
                        <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">{heading}</div>
                    </div>
                    <div className="self-stretch justify-start text-zinc-100 text-xl font-normal font-['Mona_Sans'] leading-7">{description}</div>
                </div>
            </div>
            <div className="w-[95%] h-96 max-h-96 relative flex flex-col justify-center items-start gap-24 overflow-hidden marquee-area z-0">
                <div className="self-stretch h-5 relative flex flex-col justify-start items-start">
                    <div className="self-stretch p-3 flex flex-col justify-start items-start gap-2.5">
                        <DottedLine />
                    </div>
                    <div className="w-full left-[10px] top-[-21px] absolute inline-flex justify-start items-center">
                        <Marquee pauseOnHover="true" direction="right" speed={40}>
                            {industriesFirstRow.map((industry, index) => (
                                <div className="px-5 py-4 bg-sky-950 rounded-2xl flex justify-start items-center gap-3 mr-30">
                                    {industry.icon}
                                    <div className="justify-start text-white text-lg font-medium font-['Mona_Sans'] leading-snug">{industry.title}</div>
                                </div>
                            ))}
                        </Marquee>
                    </div>
                </div>
                <div className="self-stretch h-5 relative flex flex-col justify-start items-start">
                    <div className="self-stretch p-3 flex flex-col justify-start items-start gap-2.5">
                        <DottedLine />
                    </div>
                    <div className="w-full left-[10px] top-[-21px] absolute inline-flex justify-start items-center">
                        <Marquee pauseOnHover="true" direction="left" speed={30} className="inline-flex gap-50">
                            {industriesSecondRow.map((industry, index) => (
                                <div>
                                    <div className="px-5 py-4 bg-sky-950 rounded-2xl flex justify-start items-center gap-3 mr-30">
                                        {industry.icon}
                                        <div className="justify-start text-white text-lg font-medium font-['Mona_Sans'] leading-snug">{industry.title}</div>
                                    </div>
                                </div>
                            ))}
                        </Marquee>
                    </div>
                </div>
                <div className="self-stretch h-5 relative flex flex-col justify-start items-start">
                    <div className="self-stretch p-3 flex flex-col justify-start items-start gap-2.5">
                        <DottedLine />
                    </div>
                    <div className="w-full left-[10px] top-[-21px] absolute inline-flex justify-start items-center">
                        <Marquee pauseOnHover="true" direction="right" speed={50} className="inline-flex gap-50">
                            {industriesThirdRow.map((industry, index) => (
                                <div className="px-5 py-4 bg-sky-950 rounded-2xl flex justify-start items-center gap-3 mr-30">
                                    {industry.icon}
                                    <div className="justify-start text-white text-lg font-medium font-['Mona_Sans'] leading-snug">{industry.title}</div>
                                </div>
                            ))}
                        </Marquee>
                    </div>
                </div>
            </div>
            <div className="w-60 h-96 left-10 lg:left-27 top-[20rem] absolute bg-gradient-to-r from-slate-900 to-slate-900/0 max-sm:hidden lg:z-1" />
            <div className="w-48 h-96 right-[-10rem] lg:right-[-6rem] top-[45rem] absolute origin-top-left -rotate-180 bg-gradient-to-r from-slate-900 to-slate-900/0 max-sm:hidden lg:z-1" />
        </div >
    )
};