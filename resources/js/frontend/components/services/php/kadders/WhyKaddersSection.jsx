import { useState } from "react";
import Accordion from "../../../../../common/Accordion";
import QuoteForm from "../../../../../common/QuoteForm";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { useArrayTranslation } from "../../../../../useArrayTranslation";

function WhyKaddersSection() {
    const [openIndex, setOpenIndex] = useState(0); // first accordion open by default
    const items = useArrayTranslation("php_kadders_accordion");

    return (
        <div className="self-stretch p-8 lg:p-20 bg-slate-900 rounded-[32px] lg:inline-flex flex-col justify-start items-start gap-20 w-full">
            <div className="self-stretch lg:inline-flex justify-between items-center">
                <div className="flex-1 lg:inline-flex flex-col justify-start items-start gap-6">
                    <div className="self-stretch flex flex-col justify-start items-start gap-2">
                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] lg:inline-flex justify-center items-center gap-2.5 overflow-hidden">
                            <div className="text-center justify-start text-zinc-100 text-sm font-semibold font-['Mona_Sans'] uppercase leading-tight tracking-widest">
                                why kadders?
                            </div>
                        </div>
                        <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">
                            Build Smarter Web Applications with Kadders PHP
                            Expertise
                        </div>
                    </div>
                    <div className="self-stretch justify-start text-neutral-300 text-xl font-normal font-['Mona_Sans'] leading-7">
                        Tailored solutions, scalable performance, and
                        future-ready architectures — we make PHP work for your
                        business growth.
                    </div>
                </div>
            </div>
            <div className="self-stretch lg:inline-flex justify-start items-start gap-6 flex-col gap-6 lg:flex-row">
                <Accordion
                    className="w-full lg:w-[60%] flex flex-col gap-8 pr-2 lg:pr-30"
                    items={items}
                />

                <GoogleReCaptchaProvider
                    reCaptchaKey={document
                        .querySelector('meta[name="recaptcha-key"]')
                        .getAttribute("content")}
                >
                    <QuoteForm quoteFor="php" />
                </GoogleReCaptchaProvider>
            </div>
        </div>
    );
}

export default WhyKaddersSection;
