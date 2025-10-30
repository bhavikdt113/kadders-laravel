import BadgeWhite from "../../../common/badges/BadgeWhite";
import { useArrayTranslation } from "../../../useArrayTranslation";
import { WorkCard } from "./WorkCard";

export const OurWorkSection = () => {
    const techsections = useArrayTranslation("techsections");

    return (
        <div>
            <div className="w-full px-5 lg:px-72 py-20 inline-flex flex-col justify-start items-center gap-6">
                <div className="flex flex-col justify-start items-center gap-4">
                    <BadgeWhite badgeTitle="Our Work" />
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <div className="self-stretch text-center justify-start text-neutral-900 text-6xl font-medium font-['Mona_Sans'] leading-[76.80px]">
                            Let's take a closer look at <br />
                            our projects
                        </div>
                        <div className="self-stretch text-center justify-start text-neutral-500 text-xl font-normal font-['Mona_Sans'] leading-loose">
                            A showcase of strategy, design, and technology that
                            drives real impact for our clients.
                        </div>
                    </div>
                </div>
            </div>

            <div className="size- px-5 py-20 inline-flex flex-col justify-start items-start gap-20">
                <div className="w-full p-5 inline-flex flex-col justify-start items-center gap-10">
                    <div className="size- p-2 bg-neutral-50 rounded-[20px] outline outline-1 outline-offset-[-0.50px] outline-zinc-100 inline-flex justify-start items-center overflow-hidden">
                        <div className="self-stretch px-10 py-4 bg-white rounded-2xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.12)] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.08)] inline-flex flex-col justify-center items-center gap-2.5">
                            <div className="justify-start text-neutral-900 text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                All
                            </div>
                        </div>
                        <div className="self-stretch px-10 py-4 rounded-lg inline-flex flex-col justify-center items-center gap-2.5">
                            <div className="justify-start text-zinc-400 text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                WordPress
                            </div>
                        </div>
                        <div className="self-stretch px-10 py-4 rounded-lg inline-flex flex-col justify-center items-center gap-2.5">
                            <div className="justify-start text-zinc-400 text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                Shopify
                            </div>
                        </div>
                        <div className="self-stretch px-10 py-4 rounded-lg inline-flex flex-col justify-center items-center gap-2.5">
                            <div className="justify-start text-zinc-400 text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                NodeJD
                            </div>
                        </div>
                        <div className="self-stretch px-10 py-4 rounded-lg inline-flex flex-col justify-center items-center gap-2.5">
                            <div className="justify-start text-zinc-400 text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                Python
                            </div>
                        </div>
                        <div className="self-stretch px-10 py-4 rounded-lg inline-flex flex-col justify-center items-center gap-2.5">
                            <div className="justify-start text-zinc-400 text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                Laravel
                            </div>
                        </div>
                    </div>
                    <div className="self-stretch inline-flex justify-start items-start gap-6">
                        <div className="flex-1 inline-flex flex-col justify-start items-start gap-6">
                            <div className="self-stretch p-6 relative bg-stone-50 rounded-[32px] shadow-[0px_0px_0px_8px_rgba(3,146,234,0.20)] outline outline-1 outline-offset-[-1px] outline-sky-500 flex flex-col justify-start items-end overflow-hidden">
                                <div className="w-52 h-[1140.39px] left-[-219px] top-[-95.35px] absolute origin-top-left rotate-[-39deg] opacity-50 bg-stone-300/20 blur-3xl" />
                                <div className="self-stretch py-14 flex flex-col justify-center items-center gap-2.5">
                                    <img
                                        className="w-[476px] h-80 rounded-xl shadow-[0px_4px_24px_0px_rgba(0,0,0,0.25)] outline outline-4 outline-white"
                                        src="https://placehold.co/476x307"
                                    />
                                </div>
                                <div className="self-stretch flex flex-col justify-center items-start gap-3">
                                    <div className="self-stretch justify-start text-black text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                        Efficient property management ensuring
                                        maintenance and lasting value.
                                    </div>
                                    <div className="self-stretch justify-start text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">
                                        Delivering end-to-end management
                                        solutions that enhance operational
                                        efficiency, tenant satisfaction, and
                                        property performance.
                                    </div>
                                    <div className="size- inline-flex justify-start items-start gap-4">
                                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] flex justify-center items-center gap-2.5 overflow-hidden">
                                            <div className="text-center justify-start text-sky-500 text-base font-medium font-['Mona_Sans'] leading-snug">
                                                Wordpress
                                            </div>
                                        </div>
                                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] flex justify-center items-center gap-2.5 overflow-hidden">
                                            <div className="text-center justify-start text-sky-500 text-base font-medium font-['Mona_Sans'] leading-snug">
                                                Laravel
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    data-show-label="false"
                                    data-show-leading-icon="false"
                                    data-show-trailing-icon="true"
                                    data-size="btn_lg"
                                    data-state="Default"
                                    data-veriant="Default"
                                    className="w-14 px-8 py-5 left-[604px] top-[24px] absolute bg-sky-500 rounded-2xl shadow-[0px_0px_0px_6px_rgba(255,255,255,0.16)] shadow-[0px_2px_1px_0px_rgba(0,117,189,0.20)] inline-flex justify-center items-center gap-2 overflow-hidden"
                                >
                                    <div className="size-5 relative overflow-hidden">
                                        <div className="size-2 left-[5.83px] top-[5.83px] absolute outline outline-[1.67px] outline-offset-[-0.83px] outline-white" />
                                    </div>
                                </div>
                                <div
                                    data-type="Pointer"
                                    className="size-16 left-[611px] top-[68px] absolute"
                                >
                                    <div className="w-10 h-11 left-[14.76px] top-[12.06px] absolute bg-white" />
                                    <div className="w-10 h-11 left-[14.76px] top-[12.06px] absolute outline outline-2 outline-offset-[-1.03px] outline-neutral-800" />
                                    <div className="w-0.5 h-3 left-[44px] top-[35.75px] absolute bg-neutral-800" />
                                    <div className="w-0.5 h-3 left-[38.50px] top-[35.75px] absolute bg-neutral-800" />
                                    <div className="w-0.5 h-3 left-[33px] top-[35.75px] absolute bg-neutral-800" />
                                </div>
                            </div>
                            <div className="self-stretch h-[661px] p-6 relative bg-stone-50 rounded-[32px] flex flex-col justify-between items-end overflow-hidden">
                                <div className="w-52 h-[1140.39px] left-[-95px] top-[-48.35px] absolute origin-top-left rotate-[-39deg] opacity-50 bg-stone-300/20 blur-3xl" />
                                <div
                                    data-show-label="false"
                                    data-show-leading-icon="false"
                                    data-show-trailing-icon="true"
                                    data-size="btn_lg"
                                    data-state="Default"
                                    data-veriant="Secondary"
                                    className="w-14 px-8 py-5 bg-white/10 rounded-2xl outline outline-1 outline-offset-[-1px] outline-sky-500 inline-flex justify-center items-center gap-2 overflow-hidden"
                                >
                                    <div className="size-5 relative overflow-hidden">
                                        <div className="size-2 left-[5.83px] top-[5.83px] absolute outline outline-[1.67px] outline-offset-[-0.83px] outline-sky-500" />
                                    </div>
                                </div>
                                <div className="self-stretch flex flex-col justify-center items-start gap-3">
                                    <div className="self-stretch justify-start text-black text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                        Singapore’s iconic horticultural
                                        destination where nature meets
                                        architecture.
                                    </div>
                                    <div className="self-stretch justify-start text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">
                                        Explore cooled conservatories, towering
                                        Supertrees, and themed gardens, all
                                        crafted to inspire sustainability,
                                        wonder, and a deeper connection with
                                        nature.
                                    </div>
                                    <div className="size- inline-flex justify-start items-start gap-4">
                                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] flex justify-center items-center gap-2.5 overflow-hidden">
                                            <div className="text-center justify-start text-sky-500 text-base font-medium font-['Mona_Sans'] leading-snug">
                                                Wordpress
                                            </div>
                                        </div>
                                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] flex justify-center items-center gap-2.5 overflow-hidden">
                                            <div className="text-center justify-start text-sky-500 text-base font-medium font-['Mona_Sans'] leading-snug">
                                                Laravel
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <img
                                    className="w-[476px] h-80 left-[106px] top-[84px] absolute rounded-xl shadow-[0px_4px_24px_0px_rgba(0,0,0,0.25)] outline outline-4 outline-white"
                                    src="https://placehold.co/476x307"
                                />
                            </div>
                            <div className="self-stretch h-[661px] p-6 relative bg-stone-50 rounded-[32px] flex flex-col justify-between items-end overflow-hidden">
                                <div className="w-52 h-[1140.39px] left-[-95px] top-[-48.35px] absolute origin-top-left rotate-[-39deg] opacity-50 bg-stone-300/20 blur-3xl" />
                                <div
                                    data-show-label="false"
                                    data-show-leading-icon="false"
                                    data-show-trailing-icon="true"
                                    data-size="btn_lg"
                                    data-state="Default"
                                    data-veriant="Secondary"
                                    className="w-14 px-8 py-5 bg-white/10 rounded-2xl outline outline-1 outline-offset-[-1px] outline-sky-500 inline-flex justify-center items-center gap-2 overflow-hidden"
                                >
                                    <div className="size-5 relative overflow-hidden">
                                        <div className="size-2 left-[5.83px] top-[5.83px] absolute outline outline-[1.67px] outline-offset-[-0.83px] outline-sky-500" />
                                    </div>
                                </div>
                                <div className="self-stretch flex flex-col justify-center items-start gap-3">
                                    <div className="self-stretch justify-start text-black text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                        Singapore’s iconic horticultural
                                        destination where nature meets
                                        architecture.
                                    </div>
                                    <div className="self-stretch justify-start text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">
                                        Explore cooled conservatories, towering
                                        Supertrees, and themed gardens, all
                                        crafted to inspire sustainability,
                                        wonder, and a deeper connection with
                                        nature.
                                    </div>
                                    <div className="size- inline-flex justify-start items-start gap-4">
                                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] flex justify-center items-center gap-2.5 overflow-hidden">
                                            <div className="text-center justify-start text-sky-500 text-base font-medium font-['Mona_Sans'] leading-snug">
                                                Wordpress
                                            </div>
                                        </div>
                                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] flex justify-center items-center gap-2.5 overflow-hidden">
                                            <div className="text-center justify-start text-sky-500 text-base font-medium font-['Mona_Sans'] leading-snug">
                                                Laravel
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <img
                                    className="w-[476px] h-80 left-[106px] top-[84px] absolute rounded-xl shadow-[0px_4px_24px_0px_rgba(0,0,0,0.25)] outline outline-4 outline-white"
                                    src="https://placehold.co/476x307"
                                />
                            </div>
                            <div className="self-stretch h-[661px] p-6 relative bg-stone-50 rounded-[32px] flex flex-col justify-between items-end overflow-hidden">
                                <div className="w-52 h-[1140.39px] left-[-95px] top-[-48.35px] absolute origin-top-left rotate-[-39deg] opacity-50 bg-stone-300/20 blur-3xl" />
                                <div
                                    data-show-label="false"
                                    data-show-leading-icon="false"
                                    data-show-trailing-icon="true"
                                    data-size="btn_lg"
                                    data-state="Default"
                                    data-veriant="Secondary"
                                    className="w-14 px-8 py-5 bg-white/10 rounded-2xl outline outline-1 outline-offset-[-1px] outline-sky-500 inline-flex justify-center items-center gap-2 overflow-hidden"
                                >
                                    <div className="size-5 relative overflow-hidden">
                                        <div className="size-2 left-[5.83px] top-[5.83px] absolute outline outline-[1.67px] outline-offset-[-0.83px] outline-sky-500" />
                                    </div>
                                </div>
                                <div className="self-stretch flex flex-col justify-center items-start gap-3">
                                    <div className="self-stretch justify-start text-black text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                        Singapore’s iconic horticultural
                                        destination where nature meets
                                        architecture.
                                    </div>
                                    <div className="self-stretch justify-start text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">
                                        Explore cooled conservatories, towering
                                        Supertrees, and themed gardens, all
                                        crafted to inspire sustainability,
                                        wonder, and a deeper connection with
                                        nature.
                                    </div>
                                    <div className="size- inline-flex justify-start items-start gap-4">
                                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] flex justify-center items-center gap-2.5 overflow-hidden">
                                            <div className="text-center justify-start text-sky-500 text-base font-medium font-['Mona_Sans'] leading-snug">
                                                Wordpress
                                            </div>
                                        </div>
                                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] flex justify-center items-center gap-2.5 overflow-hidden">
                                            <div className="text-center justify-start text-sky-500 text-base font-medium font-['Mona_Sans'] leading-snug">
                                                Laravel
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <img
                                    className="w-[476px] h-80 left-[106px] top-[84px] absolute rounded-xl shadow-[0px_4px_24px_0px_rgba(0,0,0,0.25)] outline outline-4 outline-white"
                                    src="https://placehold.co/476x307"
                                />
                            </div>
                        </div>
                        <div className="flex-1 inline-flex flex-col justify-start items-start gap-6">
                            <div className="self-stretch h-[661px] p-6 relative bg-stone-50 rounded-[32px] flex flex-col justify-between items-end overflow-hidden">
                                <div className="w-52 h-[1140.39px] left-[-95px] top-[-48.35px] absolute origin-top-left rotate-[-39deg] opacity-50 bg-stone-300/20 blur-3xl" />
                                <div
                                    data-show-label="false"
                                    data-show-leading-icon="false"
                                    data-show-trailing-icon="true"
                                    data-size="btn_lg"
                                    data-state="Default"
                                    data-veriant="Secondary"
                                    className="w-14 px-8 py-5 bg-white/10 rounded-2xl outline outline-1 outline-offset-[-1px] outline-sky-500 inline-flex justify-center items-center gap-2 overflow-hidden"
                                >
                                    <div className="size-5 relative overflow-hidden">
                                        <div className="size-2 left-[5.83px] top-[5.83px] absolute outline outline-[1.67px] outline-offset-[-0.83px] outline-sky-500" />
                                    </div>
                                </div>
                                <div className="self-stretch flex flex-col justify-center items-start gap-3">
                                    <div className="self-stretch justify-start text-black text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                        Efficient property management ensuring
                                        maintenance and lasting value.
                                    </div>
                                    <div className="self-stretch justify-start text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">
                                        Delivering end-to-end management
                                        solutions that enhance operational
                                        efficiency, tenant satisfaction, and
                                        property performance.
                                    </div>
                                    <div className="size- inline-flex justify-start items-start gap-4">
                                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] flex justify-center items-center gap-2.5 overflow-hidden">
                                            <div className="text-center justify-start text-sky-500 text-base font-medium font-['Mona_Sans'] leading-snug">
                                                Wordpress
                                            </div>
                                        </div>
                                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] flex justify-center items-center gap-2.5 overflow-hidden">
                                            <div className="text-center justify-start text-sky-500 text-base font-medium font-['Mona_Sans'] leading-snug">
                                                Laravel
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <img
                                    className="w-[476px] h-80 left-[106px] top-[84px] absolute rounded-xl shadow-[0px_4px_24px_0px_rgba(0,0,0,0.25)] outline outline-4 outline-white"
                                    src="https://placehold.co/476x307"
                                />
                            </div>
                            <div className="self-stretch h-[661px] p-6 relative bg-stone-50 rounded-[32px] flex flex-col justify-between items-end overflow-hidden">
                                <div className="w-52 h-[1140.39px] left-[-95px] top-[-48.35px] absolute origin-top-left rotate-[-39deg] opacity-50 bg-stone-300/20 blur-3xl" />
                                <div
                                    data-show-label="false"
                                    data-show-leading-icon="false"
                                    data-show-trailing-icon="true"
                                    data-size="btn_lg"
                                    data-state="Default"
                                    data-veriant="Secondary"
                                    className="w-14 px-8 py-5 bg-white/10 rounded-2xl outline outline-1 outline-offset-[-1px] outline-sky-500 inline-flex justify-center items-center gap-2 overflow-hidden"
                                >
                                    <div className="size-5 relative overflow-hidden">
                                        <div className="size-2 left-[5.83px] top-[5.83px] absolute outline outline-[1.67px] outline-offset-[-0.83px] outline-sky-500" />
                                    </div>
                                </div>
                                <div className="self-stretch flex flex-col justify-center items-start gap-3">
                                    <div className="self-stretch justify-start text-black text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                        Singapore’s iconic horticultural
                                        destination where nature meets
                                        architecture.
                                    </div>
                                    <div className="self-stretch justify-start text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">
                                        Explore cooled conservatories, towering
                                        Supertrees, and themed gardens, all
                                        crafted to inspire sustainability,
                                        wonder, and a deeper connection with
                                        nature.
                                    </div>
                                    <div className="size- inline-flex justify-start items-start gap-4">
                                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] flex justify-center items-center gap-2.5 overflow-hidden">
                                            <div className="text-center justify-start text-sky-500 text-base font-medium font-['Mona_Sans'] leading-snug">
                                                Wordpress
                                            </div>
                                        </div>
                                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] flex justify-center items-center gap-2.5 overflow-hidden">
                                            <div className="text-center justify-start text-sky-500 text-base font-medium font-['Mona_Sans'] leading-snug">
                                                Laravel
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <img
                                    className="w-[476px] h-80 left-[106px] top-[84px] absolute rounded-xl shadow-[0px_4px_24px_0px_rgba(0,0,0,0.25)] outline outline-4 outline-white"
                                    src="https://placehold.co/476x307"
                                />
                            </div>
                            <div className="self-stretch h-[661px] p-6 relative bg-stone-50 rounded-[32px] flex flex-col justify-between items-end overflow-hidden">
                                <div className="w-52 h-[1140.39px] left-[-95px] top-[-48.35px] absolute origin-top-left rotate-[-39deg] opacity-50 bg-stone-300/20 blur-3xl" />
                                <div
                                    data-show-label="false"
                                    data-show-leading-icon="false"
                                    data-show-trailing-icon="true"
                                    data-size="btn_lg"
                                    data-state="Default"
                                    data-veriant="Secondary"
                                    className="w-14 px-8 py-5 bg-white/10 rounded-2xl outline outline-1 outline-offset-[-1px] outline-sky-500 inline-flex justify-center items-center gap-2 overflow-hidden"
                                >
                                    <div className="size-5 relative overflow-hidden">
                                        <div className="size-2 left-[5.83px] top-[5.83px] absolute outline outline-[1.67px] outline-offset-[-0.83px] outline-sky-500" />
                                    </div>
                                </div>
                                <div className="self-stretch flex flex-col justify-center items-start gap-3">
                                    <div className="self-stretch justify-start text-black text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                        Singapore’s iconic horticultural
                                        destination where nature meets
                                        architecture.
                                    </div>
                                    <div className="self-stretch justify-start text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">
                                        Explore cooled conservatories, towering
                                        Supertrees, and themed gardens, all
                                        crafted to inspire sustainability,
                                        wonder, and a deeper connection with
                                        nature.
                                    </div>
                                    <div className="size- inline-flex justify-start items-start gap-4">
                                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] flex justify-center items-center gap-2.5 overflow-hidden">
                                            <div className="text-center justify-start text-sky-500 text-base font-medium font-['Mona_Sans'] leading-snug">
                                                Wordpress
                                            </div>
                                        </div>
                                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] flex justify-center items-center gap-2.5 overflow-hidden">
                                            <div className="text-center justify-start text-sky-500 text-base font-medium font-['Mona_Sans'] leading-snug">
                                                Laravel
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <img
                                    className="w-[476px] h-80 left-[106px] top-[84px] absolute rounded-xl shadow-[0px_4px_24px_0px_rgba(0,0,0,0.25)] outline outline-4 outline-white"
                                    src="https://placehold.co/476x307"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
