import { useState } from "react";
import { useArrayTranslation } from "../../../../useArrayTranslation";

function ModelsSection() {
    const [openIndex, setOpenIndex] = useState(0); // first accordion open by default
    const items = useArrayTranslation("shopify_kadders_accordion");

    return (
        <div className="self-stretch p-20 bg-slate-900 rounded-[32px] inline-flex flex-col justify-start items-start gap-20 w-full">
            <div className="self-stretch inline-flex justify-between items-center">
                <div className="flex-1 inline-flex flex-col justify-start items-start gap-6">
                    <div className="self-stretch flex flex-col justify-start items-start gap-2">
                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] inline-flex justify-center items-center gap-2.5 overflow-hidden">
                            <div className="text-center justify-start text-zinc-100 text-sm font-semibold font-['Mona_Sans'] uppercase leading-tight tracking-widest">Pricing Model</div>
                        </div>
                        <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">Flexible Pricing Plans Tailored to Your Growth</div>
                    </div>
                    <div className="self-stretch justify-start text-neutral-300 text-xl font-normal font-['Mona_Sans'] leading-7">We provide flexible partnership options that enable you to utilize our innovative solutions and achieve your business goals.</div>
                </div>
            </div>

            <div className="self-stretch inline-flex flex-col justify-start items-start gap-8">
                <div className="self-stretch p-2 bg-sky-950 rounded-2xl inline-flex justify-start items-start">
                    <div className="flex-1 px-2.5 py-4 bg-slate-900 rounded-xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.25)] flex justify-center items-center gap-2.5">
                        <div className="justify-start text-white text-lg font-medium font-['Mona_Sans'] leading-relaxed">Fixed Price Model</div>
                    </div>
                    <div className="flex-1 px-2.5 py-4 rounded-xl flex justify-center items-center gap-2.5">
                        <div className="opacity-60 justify-start text-white text-lg font-medium font-['Mona_Sans'] leading-relaxed">Time & Material Model</div>
                    </div>
                    <div className="flex-1 px-2.5 py-4 rounded-xl flex justify-center items-center gap-2.5">
                        <div className="opacity-60 justify-start text-white text-lg font-medium font-['Mona_Sans'] leading-relaxed">Dedicated Team Model</div>
                    </div>
                </div>
                <div className="self-stretch inline-flex justify-start items-start gap-6">
                    <div className="flex-1 p-8 rounded-3xl outline outline-1 outline-offset-[-1px] outline-sky-900 flex justify-start items-start gap-6">
                        <div className="flex-1 self-stretch inline-flex flex-col justify-start items-start gap-6">
                            <div className="self-stretch flex flex-col justify-start items-start gap-4">
                                <div className="self-stretch flex flex-col justify-start items-start gap-6">
                                    <div className="self-stretch justify-start text-white text-3xl font-medium font-['Mona_Sans'] leading-10">Fixed Price Model</div>
                                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                                        <div className="self-stretch justify-start text-zinc-100 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">With a fixed-price model, you agree on the total project cost before any work begins. It’s straightforward and works best when your goals, features, timeline, and budget are clearly defined from the start.<br /><br />You share your requirements, and the development team helps fine-tune them to align with your vision. Since all key decisions stay in your hands, this model is ideal for projects with a clear scope and no surprises.<br /><br />It’s perfect when you know exactly what you want — and want it delivered on time and within a set budget.</div>
                                    </div>
                                </div>
                                <div className="self-stretch inline-flex justify-start items-start gap-4">
                                    <div className="flex-1 rounded-[20px] inline-flex flex-col justify-center items-start overflow-hidden">
                                        <div className="self-stretch px-8 py-6 bg-sky-950 flex flex-col justify-center items-start gap-5">
                                            <div className="self-stretch justify-start text-neutral-50 text-lg font-medium font-['Mona_Sans'] leading-relaxed">✅ Pros</div>
                                        </div>
                                        <div className="self-stretch px-8 pt-4 pb-8 bg-sky-950 flex flex-col justify-start items-start gap-5">
                                            <div className="self-stretch inline-flex justify-start items-start gap-2">
                                                <div className="size-6 relative overflow-hidden">
                                                    <div className="w-1.5 h-3 left-[9px] top-[6px] absolute outline outline-2 outline-offset-[-1px] outline-sky-500" />
                                                </div>
                                                <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                                                    <div className="self-stretch justify-start text-zinc-100 text-base font-medium font-['Mona_Sans'] leading-tight">Clear Budget Planning</div>
                                                    <div className="self-stretch justify-start text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Know exactly what you’ll pay — no surprise costs or scope creep.</div>
                                                </div>
                                            </div>
                                            <div className="self-stretch inline-flex justify-start items-start gap-2">
                                                <div data-svg-wrapper className="relative">
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M9 18L15 12L9 6" stroke="#0392EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                    </svg>
                                                </div>
                                                <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                                                    <div className="self-stretch justify-start text-zinc-100 text-base font-medium font-['Mona_Sans'] leading-tight">Defined Scope & Timeline</div>
                                                    <div className="self-stretch justify-start text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Everything is planned upfront, giving you a predictable delivery schedule and feature set.</div>
                                                </div>
                                            </div>
                                            <div className="self-stretch inline-flex justify-start items-start gap-2">
                                                <div data-svg-wrapper className="relative">
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M9 18L15 12L9 6" stroke="#0392EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                    </svg>
                                                </div>
                                                <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                                                    <div className="self-stretch justify-start text-zinc-100 text-base font-medium font-['Mona_Sans'] leading-tight">Low Risk for Clients</div>
                                                    <div className="self-stretch justify-start text-zinc-100 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">The development team manages budget and timeline risks, not you.</div>
                                                </div>
                                            </div>
                                            <div className="self-stretch inline-flex justify-start items-start gap-2">
                                                <div data-svg-wrapper className="relative">
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M9 18L15 12L9 6" stroke="#0392EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                    </svg>
                                                </div>
                                                <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                                                    <div className="self-stretch justify-start text-zinc-100 text-base font-medium font-['Mona_Sans'] leading-tight">Simplified Project Management</div>
                                                    <div className="self-stretch justify-start text-zinc-100 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">With all tasks outlined early, there’s less need for ongoing supervision.</div>
                                                </div>
                                            </div>
                                            <div className="self-stretch inline-flex justify-start items-start gap-2">
                                                <div data-svg-wrapper className="relative">
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M9 18L15 12L9 6" stroke="#0392EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                    </svg>
                                                </div>
                                                <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                                                    <div className="self-stretch justify-start text-zinc-100 text-base font-medium font-['Mona_Sans'] leading-tight">Great for Small to Medium Projects</div>
                                                    <div className="self-stretch justify-start text-zinc-100 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Best suited for short-term, one-time builds where requirements won’t change.</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex-1 self-stretch rounded-[20px] inline-flex flex-col justify-center items-start overflow-hidden">
                                        <div className="self-stretch px-8 py-6 bg-sky-950 flex flex-col justify-center items-start gap-5">
                                            <div className="self-stretch justify-start text-neutral-50 text-lg font-medium font-['Mona_Sans'] leading-relaxed">⚠️ Cons</div>
                                        </div>
                                        <div className="self-stretch flex-1 px-8 pt-4 pb-8 bg-sky-950 flex flex-col justify-start items-start gap-5">
                                            <div className="self-stretch inline-flex justify-start items-start gap-2">
                                                <div data-svg-wrapper className="relative">
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M9 18L15 12L9 6" stroke="#0392EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                    </svg>
                                                </div>
                                                <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                                                    <div className="self-stretch justify-start text-zinc-100 text-base font-medium font-['Mona_Sans'] leading-tight">Limited Flexibility</div>
                                                    <div className="self-stretch justify-start text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Changes or new features may need a separate contract or added cost.</div>
                                                </div>
                                            </div>
                                            <div className="self-stretch inline-flex justify-start items-start gap-2">
                                                <div data-svg-wrapper className="relative">
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M9 18L15 12L9 6" stroke="#0392EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                    </svg>
                                                </div>
                                                <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                                                    <div className="self-stretch justify-start text-zinc-100 text-base font-medium font-['Mona_Sans'] leading-tight">Longer Planning Phase</div>
                                                    <div className="self-stretch justify-start text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Requires more effort upfront to clearly define goals, features, and deliverables.</div>
                                                </div>
                                            </div>
                                            <div className="self-stretch inline-flex justify-start items-start gap-2">
                                                <div data-svg-wrapper className="relative">
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M9 18L15 12L9 6" stroke="#0392EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                    </svg>
                                                </div>
                                                <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                                                    <div className="self-stretch justify-start text-zinc-100 text-base font-medium font-['Mona_Sans'] leading-tight">Estimate-Dependent</div>
                                                    <div className="self-stretch justify-start text-zinc-100 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Inaccurate estimations can lead to rushed work or delays if the team tries to stay within budget.</div>
                                                </div>
                                            </div>
                                            <div className="self-stretch inline-flex justify-start items-start gap-2">
                                                <div data-svg-wrapper className="relative">
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M9 18L15 12L9 6" stroke="#0392EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                    </svg>
                                                </div>
                                                <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                                                    <div className="self-stretch justify-start text-zinc-100 text-base font-medium font-['Mona_Sans'] leading-tight">Not Ideal for Evolving Projects</div>
                                                    <div className="self-stretch justify-start text-zinc-100 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">If your product is likely to grow or pivot, this model can slow you down.</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ModelsSection;