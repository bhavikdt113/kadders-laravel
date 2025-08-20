import { useState } from "react";
import Accordion from "../../../../../common/Accordion";
import QuoteForm from "../../../../../common/QuoteForm";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";

function WhyKaddersSection() {
    const [openIndex, setOpenIndex] = useState(0); // first accordion open by default

    const items = [
        {
            title: "Flexible & Fully Customizable Design",
            content:
                "With WordPress, you have complete control over how your site looks and feels — and we take full advantage of that. From the layout to the typography, we create fully responsive, pixel-perfect themes that are tailored specifically to your brand and business objectives. Forget about templates — we focus on crafting unique experiences just for you."
        },
        {
            title: "Custom WordPress Development",
            content:
                "We don't just stop at basic setups. Our team specializes in building custom themes, developing unique plugins, and configuring WordPress to meet your specific business requirements. Whether you need a corporate site, a portfolio, or a complex content management system, we customize every project to align perfectly with your vision."
        },
        {
            title: "Performance & Technical SEO Optimization",
            content:
                "Speed and searchability are essential for every site we create. We optimize WordPress at the code level to ensure fast loading times, clean markup, mobile performance, and SEO readiness — all to help your site get indexed quickly and rank higher in search results."
        },
        {
            title: "Responsive & Mobile-Optimized Experience",
            content:
                "Your visitors come from all sorts of devices, and we ensure that your WordPress site runs smoothly on all of them. We implement responsive grids, user-friendly mobile navigation, and quick loading times on mobile-first devices to provide a seamless experience for every user."
        },
        {
            title: "Integration-Ready & Scalable Architecture",
            content:
                "Looking to connect CRM tools, third-party APIs, payment gateways, or marketing automation? We design WordPress sites that are ready for growth — easily integrable, scalable, and future-proof, no matter how your business evolves."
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
                        <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">Partner with a Trusted WordPress Development Team</div>
                    </div>
                    <div className="self-stretch justify-start text-neutral-300 text-xl font-normal font-['Mona_Sans'] leading-7">Build secure, scalable, and high-performing WordPress websites — with experts who get it right the first time.</div>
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