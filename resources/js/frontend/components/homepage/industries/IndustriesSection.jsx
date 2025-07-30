import { IndustriesIcon } from "../../../../common/icons/IndustriesIcon";
import { PointerIcon } from "../../../../common/icons/PointerIcon";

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
        <div className="self-stretch w-full p-20 relative bg-slate-900 rounded-[32px] inline-flex flex-col justify-center items-center gap-20 overflow-hidden">
            <div className="self-stretch pr-[600px] inline-flex justify-start items-center gap-6">
                <div className="flex-1 inline-flex flex-col justify-start items-start gap-6">
                    <div className="self-stretch flex flex-col justify-start items-start gap-2">
                        <div className="px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] inline-flex justify-center items-center gap-2.5 overflow-hidden">
                            <div className="text-center justify-start text-zinc-100 text-sm font-semibold font-['Mona_Sans'] uppercase leading-tight tracking-widest">why us?</div>
                        </div>
                        <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">Industries we serve</div>
                    </div>
                    <div className="self-stretch justify-start text-zinc-100 text-xl font-normal font-['Mona_Sans'] leading-7">Partner with a team that understands growth, technology, and design — and knows how to scale all three.</div>
                </div>
            </div>
            <div className="w-full h-96 max-w-[1110px] max-h-96 relative flex flex-col justify-center items-start gap-24 overflow-hidden">
                <div className="self-stretch h-5 relative flex flex-col justify-start items-start">
                    <div className="self-stretch p-3 flex flex-col justify-start items-start gap-2.5">
                        <div className="self-stretch h-0 outline outline-1 outline-offset-[-0.50px] outline-white"></div>
                    </div>
                    <div className="w-[1247px] left-[-69px] top-[-21px] absolute inline-flex justify-start items-center gap-14">
                        {industriesFirstRow.map((industry, index) => (
                            <div className="px-10 py-4 bg-sky-950 rounded-2xl flex justify-start items-center gap-3">
                                {industry.icon}
                                <div className="justify-start text-white text-lg font-medium font-['Mona_Sans'] leading-snug">{industry.title}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="self-stretch h-5 relative flex flex-col justify-start items-start">
                    <div className="self-stretch p-5 flex flex-col justify-start items-start gap-2.5">
                        <div className="self-stretch h-0 outline outline-1 outline-offset-[-0.50px] outline-white"></div>
                    </div>
                    <div className="w-[1247px] left-[-69px] top-[-21px] absolute inline-flex justify-start items-center gap-14">
                        {industriesSecondRow.map((industry, index) => (
                            <div className="px-10 py-4 bg-sky-950 rounded-2xl flex justify-start items-center gap-3">
                                {industry.icon}
                                <div className="justify-start text-white text-lg font-medium font-['Mona_Sans'] leading-snug">{industry.title}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="self-stretch h-5 relative flex flex-col justify-start items-start">
                    <div className="self-stretch p-2.5 flex flex-col justify-start items-start gap-2.5">
                        <div className="self-stretch h-0 outline outline-1 outline-offset-[-0.50px] outline-white"></div>
                    </div>
                    <div className="w-[1247px] left-[-69px] top-[-21px] absolute inline-flex justify-start items-center gap-14">
                        {industriesThirdRow.map((industry, index) => (
                            <div className="px-10 py-4 bg-sky-950 rounded-2xl flex justify-start items-center gap-3">
                                {industry.icon}
                                <div className="justify-start text-white text-lg font-medium font-['Mona_Sans'] leading-snug">{industry.title}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div data-type="Pointer" className="size-14 left-[538px] top-[216px] absolute">
                    <PointerIcon height={36} width={36} />
                </div>
            </div>
            <div className="w-60 h-96 left-[17%] top-[42%] absolute bg-gradient-to-r from-slate-900 to-slate-900/0" />
            <div className="w-48 h-96 right-[9%] top-[92%] absolute origin-top-left -rotate-180 bg-gradient-to-r from-slate-900 to-slate-900/0" />
        </div>
    )
};