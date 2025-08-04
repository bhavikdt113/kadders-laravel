import BadgeDark from "../../../../common/badges/BadgeDark";
import { IndustriesIcon } from "../../../../common/icons/IndustriesIcon";

export const IndustriesSection = () => {
    const industriesFirstRow = [
        {
            title: "Manufacturing",
            icon: <IndustriesIcon />,
        },
        {
            title: "Healthcare & Life Sciences",
            icon: <IndustriesIcon />,
        },
        {
            title: "Finance & Banking",
            icon: <IndustriesIcon />,
        },
        {
            title: "Retail",
            icon: <IndustriesIcon />,
        },
    ];
    const industriesSecondRow = [
        {
            title: "Education",
            icon: <IndustriesIcon />,
        },
        {
            title: "Travel",
            icon: <IndustriesIcon />,
        },
        {
            title: "Entertainment",
            icon: <IndustriesIcon />,
        },
        {
            title: "Transportation",
            icon: <IndustriesIcon />,
        },
        {
            title: "Real Estate",
            icon: <IndustriesIcon />,
        },
    ];
    const industriesThirdRow = [
        {
            title: "Government & Public Sector",
            icon: <IndustriesIcon />,
        },
        {
            title: "Telecommunications",
            icon: <IndustriesIcon />,
        },
        {
            title: "Legal",
            icon: <IndustriesIcon />,
        },
        {
            title: "Agriculture",
            icon: <IndustriesIcon />,
        },
    ];

    return (
        <div className="self-stretch w-full h-[810px] p-20 relative bg-slate-900 rounded-[32px] inline-flex flex-col justify-center items-center gap-20 overflow-hidden">
            <div className="self-stretch pr-[600px] inline-flex justify-start items-center gap-6">
                <div className="flex-1 inline-flex flex-col justify-start items-start gap-6">
                    <div className="self-stretch flex flex-col justify-start items-start gap-2">
                        <BadgeDark badgeTitle="Industries" />
                        <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">Industries we serve</div>
                    </div>
                    <div className="self-stretch justify-start text-zinc-100 text-xl font-normal font-['Mona_Sans'] leading-7">Partner with a team that understands growth, technology, and design — and knows how to scale all three.</div>
                </div>
            </div>
            <div className="w-[95%] h-96 max-h-96 relative flex flex-col justify-center items-start gap-24 overflow-hidden">
                <div className="self-stretch h-5 relative flex flex-col justify-start items-start">
                    <div className="self-stretch p-3 flex flex-col justify-start items-start gap-2.5">
                        <div class="dotted-line-separator">
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                        </div>
                    </div>
                    <div className="w-full left-[10px] top-[-21px] absolute inline-flex justify-start items-center marquee-right">
                        <div className="marquee-inner">
                            {industriesFirstRow.map((industry, index) => (
                                <div className="px-10 py-4 bg-sky-950 rounded-2xl flex justify-start items-center gap-3">
                                    {industry.icon}
                                    <div className="justify-start text-white text-lg font-medium font-['Mona_Sans'] leading-snug">{industry.title}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="self-stretch h-5 relative flex flex-col justify-start items-start">
                    <div className="self-stretch p-3 flex flex-col justify-start items-start gap-2.5">
                        <div class="dotted-line-separator">
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                        </div>
                    </div>
                    <div className="w-full left-[10px] top-[-21px] absolute inline-flex justify-start items-center marquee-left">
                        <div className="marquee-inner">
                            {industriesSecondRow.map((industry, index) => (
                                <div>
                                    <div className="px-10 py-4 bg-sky-950 rounded-2xl flex justify-start items-center gap-3">
                                        {industry.icon}
                                        <div className="justify-start text-white text-lg font-medium font-['Mona_Sans'] leading-snug">{industry.title}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="self-stretch h-5 relative flex flex-col justify-start items-start">
                    <div className="self-stretch p-3 flex flex-col justify-start items-start gap-2.5">
                        <div class="dotted-line-separator">
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                            <img src="/assets/images/dotted-line.png" loading="lazy" alt="" class="dotted-line" />
                        </div>
                    </div>
                    <div className="w-full left-[10px] top-[-21px] absolute inline-flex justify-start items-center marquee-right">
                        <div className="marquee-inner">
                            {industriesThirdRow.map((industry, index) => (
                                <div className="px-10 py-4 bg-sky-950 rounded-2xl flex justify-start items-center gap-3">
                                    {industry.icon}
                                    <div className="justify-start text-white text-lg font-medium font-['Mona_Sans'] leading-snug">{industry.title}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-60 h-96 left-30 top-[42%] absolute bg-gradient-to-r from-slate-900 to-slate-900/0" />
            <div className="w-48 h-96 right-[-4%] top-[92%] absolute origin-top-left -rotate-180 bg-gradient-to-r from-slate-900 to-slate-900/0" />
        </div >
    )
};