import { useState } from "react";
import Accordion from "../../../../../common/Accordion";
import QuoteForm from "../../../../../common/QuoteForm";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";

function WhyKaddersSection() {
    const [openIndex, setOpenIndex] = useState(0); // first accordion open by default

    const items = [
        {
            title: "Conversion-Driven Design",
            content:
                "Our Shopify stores are absolutely stunning and highly effective in sales. Each and every detail, from the arrangement to the buttons, is made to improve the shopping experience and increase conversions, thus making the store a comfortable place for customers."
        },
        {
            title: "Personalized Shopify Solutions",
            content:
                "We understand that every business has its identity, so we offer tailored Shopify solutions. Whether starting a new store or expanding, we create unique features and experiences that reflect your vision, ensuring your store stands out and provides a personalized shopping experience."
        },
        {
            title: "Speed & SEO Optimization",
            content:
                "We focus on performance and display in every store we develop. We improve Shopify stores' load speed, navigation, and implement SEO best practices, leading to better search results, lower bounce rates, and increased organic traffic."
        },
        {
            title: "Mobile-First Experience",
            content:
                "With mobile traffic ruling eCommerce, we're mobile first. Our Shopify stores are mobile ready and responsive across all devices with intuitive navigation and fast load speeds to browse and shop with ease."
        },
        {
            title: "Integration-Ready Development",
            content:
                "Your Shopify store plays nicely with powerful tools. We provide flexibility for apps, APIs, CRMs, and services, future-proofing your store with scalable, integration-ready code."
        }
    ];

    const toggleAccordion = (index) => {
        setOpenIndex(index === openIndex ? null : index); // toggle open/close
    };

    return (
        <div className="self-stretch p-20 bg-slate-900 rounded-[32px] inline-flex flex-col justify-start items-start gap-20 w-full">
            <div className="self-stretch inline-flex justify-between items-center">
                <div className="flex-1 inline-flex flex-col justify-start items-start gap-6">
                    <div className="self-stretch flex flex-col justify-start items-start gap-2">
                        <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] inline-flex justify-center items-center gap-2.5 overflow-hidden">
                            <div className="text-center justify-start text-zinc-100 text-sm font-semibold font-['Mona_Sans'] uppercase leading-tight tracking-widest">why kadders?</div>
                        </div>
                        <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">Work with a Reliable Shopify Team</div>
                    </div>
                    <div className="self-stretch justify-start text-neutral-300 text-xl font-normal font-['Mona_Sans'] leading-7">We deliver high-performing Shopify stores with clean design and solid code.</div>
                </div>
            </div>
            <div className="self-stretch inline-flex justify-start items-start gap-6">
                <Accordion className="w-[60%] flex flex-col gap-8 pr-30" items={items} />

                <GoogleReCaptchaProvider reCaptchaKey={document.querySelector('meta[name="recaptcha-key"]').getAttribute('content')}>
                    <QuoteForm quoteFor="shopify" />
                </GoogleReCaptchaProvider>
            </div>
        </div>
    );
}

export default WhyKaddersSection;