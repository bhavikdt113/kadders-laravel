import { useEffect, useRef, useState } from "react";
import { useArrayTranslation } from "../../../../useArrayTranslation";
import BadgeDark from "../../../../common/badges/BadgeDark";

function ModelsSection() {
    const url = window.location.href;
    const currentTab = url.split('#')[1];

    useEffect(() => {
        if (currentTab === "fixed" || currentTab === "tm" || currentTab === "dedicated") {
            const scrollDiv = document.getElementById("pricing-models").offsetTop;
            window.scrollTo({
                top: scrollDiv,
                behavior: "smooth"
            });
        }
    });

    const [activeTab, setActiveTab] = useState(currentTab || "tm");
    const pricingModelHeading = useArrayTranslation("pricing_model_heading");
    const pricingModelDesc = useArrayTranslation("pricing_model_desc");

    const fixedPricing = useArrayTranslation("pricing_model_fixed");
    const timeMaterialPricing = useArrayTranslation("pricing_model_tm");
    const dedicatedTeamPricing = useArrayTranslation("pricing_model_dedicated");
    const tabs = useArrayTranslation("pricing_tabs");

    return (
        <div className="self-stretch p-5 lg:p-20 bg-slate-900 rounded-[32px] inline-flex flex-col justify-start items-start gap-20 w-full" id="pricing-models">
            <div className="self-stretch inline-flex justify-between items-center">
                <div className="flex-1 inline-flex flex-col justify-start items-start gap-6">
                    <div className="self-stretch flex flex-col justify-start items-start gap-2">
                        <BadgeDark badgeTitle="Pricing Model" />
                        <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">{pricingModelHeading}</div>
                    </div>
                    <div className="self-stretch justify-start text-neutral-300 text-xl font-normal font-['Mona_Sans'] leading-7">{pricingModelDesc}</div>
                </div>
            </div>

            <div className="self-stretch inline-flex flex-col justify-start items-start gap-8">
                {/* Tabs Header */}
                <div className="self-stretch p-2 bg-sky-950 rounded-2xl inline-flex justify-start items-start">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 px-2.5 py-4 rounded-xl flex cursor-pointer justify-center items-center transition-all duration-200 ${activeTab === tab.id
                                ? "bg-slate-900 shadow text-white"
                                : "opacity-60 text-white"
                                }`}
                        >
                            <span className="text-lg font-medium font-['Mona_Sans'] leading-relaxed">
                                {tab.label}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Tabs Content */}
                <div className="self-stretch inline-flex justify-start items-start gap-6">
                    <div className="flex-1 p-8 rounded-3xl outline outline-1 outline-offset-[-1px] outline-sky-900 flex justify-start items-start gap-6">
                        <div className="flex-1 self-stretch inline-flex flex-col justify-start items-start gap-6">
                            {activeTab === "fixed" && (
                                <>
                                    <h2 className="text-white text-3xl font-medium">Fixed Price Model</h2>

                                    {fixedPricing[0]["details"].map((item, index) =>
                                        <p key={index} className="text-zinc-100 text-base">{item}</p>
                                    )}

                                    <div className="self-stretch flex-row lg:inline-flex justify-start items-start gap-4">
                                        <div className="flex-1 rounded-[20px] inline-flex flex-col justify-center items-start overflow-hidden mb-4 w-full">
                                            <div className="self-stretch px-8 py-6 bg-sky-950 flex flex-col justify-center items-start gap-5">
                                                <div className="self-stretch justify-start text-neutral-50 text-lg font-medium font-['Mona_Sans'] leading-relaxed">✅ Pros</div>
                                            </div>
                                            <div className="self-stretch px-8 pt-4 pb-8 bg-sky-950 flex flex-col justify-start items-start gap-5">
                                                {timeMaterialPricing[0]["pros"].map((item, index) =>
                                                    <div className="self-stretch inline-flex justify-start items-start gap-2">
                                                        <div data-svg-wrapper className="relative">
                                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M9 18L15 12L9 6" stroke="#0392EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                            </svg>
                                                        </div>
                                                        <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                                                            <div className="self-stretch justify-start text-zinc-100 text-base font-medium font-['Mona_Sans'] leading-tight">{item.title}</div>
                                                            <div className="self-stretch justify-start text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">{item.sub_title}</div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex-1 self-stretch rounded-[20px] inline-flex flex-col justify-center items-start overflow-hidden mb-4 w-full">
                                            <div className="self-stretch px-8 py-6 bg-sky-950 flex flex-col justify-center items-start gap-5">
                                                <div className="self-stretch justify-start text-neutral-50 text-lg font-medium font-['Mona_Sans'] leading-relaxed">⚠️ Cons</div>
                                            </div>
                                            <div className="self-stretch flex-1 px-8 pt-4 pb-8 bg-sky-950 flex flex-col justify-start items-start gap-5">
                                                {fixedPricing[0]["pros"].map((item, index) =>
                                                    <div className="self-stretch inline-flex justify-start items-start gap-2">
                                                        <div data-svg-wrapper className="relative">
                                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M9 18L15 12L9 6" stroke="#0392EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                            </svg>
                                                        </div>
                                                        <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                                                            <div className="self-stretch justify-start text-zinc-100 text-base font-medium font-['Mona_Sans'] leading-tight">{item.title}</div>
                                                            <div className="self-stretch justify-start text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">{item.sub_title}</div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Time & Material Model */}
                            {activeTab === "tm" && (
                                <>
                                    <h2 className="text-white text-3xl font-medium">Time & Material Model</h2>

                                    {timeMaterialPricing[0]["details"].map((item, index) =>
                                        <p key={index} className="text-zinc-100 text-base">{item}</p>
                                    )}

                                    <div className="self-stretch flex-row lg:inline-flex justify-start items-start gap-4">
                                        <div className="flex-1 rounded-[20px] inline-flex flex-col justify-center items-start overflow-hidden mb-4 w-full">
                                            <div className="self-stretch px-8 py-6 bg-sky-950 flex flex-col justify-center items-start gap-5">
                                                <div className="self-stretch justify-start text-neutral-50 text-lg font-medium font-['Mona_Sans'] leading-relaxed">✅ Pros</div>
                                            </div>
                                            <div className="self-stretch px-8 pt-4 pb-8 bg-sky-950 flex flex-col justify-start items-start gap-5">
                                                {timeMaterialPricing[0]["pros"].map((item, index) =>
                                                    <div className="self-stretch inline-flex justify-start items-start gap-2">
                                                        <div data-svg-wrapper className="relative">
                                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M9 18L15 12L9 6" stroke="#0392EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                            </svg>
                                                        </div>
                                                        <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                                                            <div className="self-stretch justify-start text-zinc-100 text-base font-medium font-['Mona_Sans'] leading-tight">{item.title}</div>
                                                            <div className="self-stretch justify-start text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">{item.sub_title}</div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex-1 self-stretch rounded-[20px] inline-flex flex-col justify-center items-start overflow-hidden mb-4 w-full">
                                            <div className="self-stretch px-8 py-6 bg-sky-950 flex flex-col justify-center items-start gap-5">
                                                <div className="self-stretch justify-start text-neutral-50 text-lg font-medium font-['Mona_Sans'] leading-relaxed">⚠️ Cons</div>
                                            </div>
                                            <div className="self-stretch flex-1 px-8 pt-4 pb-8 bg-sky-950 flex flex-col justify-start items-start gap-5">
                                                {timeMaterialPricing[0]["cons"].map((item, index) =>
                                                    <div className="self-stretch inline-flex justify-start items-start gap-2">
                                                        <div data-svg-wrapper className="relative">
                                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M9 18L15 12L9 6" stroke="#0392EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                            </svg>
                                                        </div>
                                                        <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                                                            <div className="self-stretch justify-start text-zinc-100 text-base font-medium font-['Mona_Sans'] leading-tight">{item.title}</div>
                                                            <div className="self-stretch justify-start text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">{item.sub_title}</div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Dedicated Team Model */}
                            {activeTab === "dedicated" && (
                                <>
                                    <h2 className="text-white text-3xl font-medium">Dedicated Team Model</h2>

                                    {dedicatedTeamPricing[0]["details"].map((item, index) =>
                                        <p key={index} className="text-zinc-100 text-base">{item}</p>
                                    )}

                                    <div className="self-stretch flex-row lg:inline-flex justify-start items-start gap-4">
                                        <div className="flex-1 rounded-[20px] inline-flex flex-col justify-center items-start overflow-hidden mb-4 w-full">
                                            <div className="self-stretch px-8 py-6 bg-sky-950 flex flex-col justify-center items-start gap-5">
                                                <div className="self-stretch justify-start text-neutral-50 text-lg font-medium font-['Mona_Sans'] leading-relaxed">✅ Pros</div>
                                            </div>
                                            <div className="self-stretch px-8 pt-4 pb-8 bg-sky-950 flex flex-col justify-start items-start gap-5">
                                                {timeMaterialPricing[0]["pros"].map((item, index) =>
                                                    <div className="self-stretch inline-flex justify-start items-start gap-2">
                                                        <div data-svg-wrapper className="relative">
                                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M9 18L15 12L9 6" stroke="#0392EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                            </svg>
                                                        </div>
                                                        <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                                                            <div className="self-stretch justify-start text-zinc-100 text-base font-medium font-['Mona_Sans'] leading-tight">{item.title}</div>
                                                            <div className="self-stretch justify-start text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">{item.sub_title}</div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex-1 self-stretch rounded-[20px] inline-flex flex-col justify-center items-start overflow-hidden mb-4 w-full">
                                            <div className="self-stretch px-8 py-6 bg-sky-950 flex flex-col justify-center items-start gap-5">
                                                <div className="self-stretch justify-start text-neutral-50 text-lg font-medium font-['Mona_Sans'] leading-relaxed">⚠️ Cons</div>
                                            </div>
                                            <div className="self-stretch flex-1 px-8 pt-4 pb-8 bg-sky-950 flex flex-col justify-start items-start gap-5">
                                                {dedicatedTeamPricing[0]["pros"].map((item, index) =>
                                                    <div className="self-stretch inline-flex justify-start items-start gap-2">
                                                        <div data-svg-wrapper className="relative">
                                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M9 18L15 12L9 6" stroke="#0392EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                            </svg>
                                                        </div>
                                                        <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                                                            <div className="self-stretch justify-start text-zinc-100 text-base font-medium font-['Mona_Sans'] leading-tight">{item.title}</div>
                                                            <div className="self-stretch justify-start text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">{item.sub_title}</div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ModelsSection;