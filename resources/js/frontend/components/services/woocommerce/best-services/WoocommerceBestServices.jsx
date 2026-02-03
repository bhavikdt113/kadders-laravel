import { useState } from "react";
import { CallIcon } from "../../../../../common/icons/CallIcon";
import { useArrayTranslation } from "../../../../../useArrayTranslation";

function WoocommerceBestServices() {
    const servicesLeft = useArrayTranslation("woocommerce_services_left");
    const servicesRight = useArrayTranslation("woocommerce_services_right");
    const [openIndex, setOpenIndex] = useState("R-0");
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    const toggleCard = (id) => {
        setOpenIndex(openIndex === id ? null : id);
    };

    const renderCard = (service, id) => {
        const isOpen = openIndex === id;

        return (
            <div
                key={id}
                className={`self-stretch p-8 rounded-[32px] outline outline-1 outline-sky-500 transition-all duration-300 flex flex-col gap-6 ${
                    isOpen ? "bg-slate-800" : "bg-slate-900"
                }`}
            >
                <div className="relative">
                    <img
                        className="self-stretch flex-1 rounded-[10px]"
                        src={cdnUrl + service.img}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h3 className="text-white text-2xl font-medium leading-loose">
                        {service.title}
                    </h3>
                    <div className="text-neutral-300 text-base leading-normal tracking-tight space-y-2">
                        {isOpen ? (
                            service.full.map((para, i) => <p key={i}>{para}</p>)
                        ) : (
                            <p>
                                {service.full[0].length > 210
                                    ? service.full[0].slice(0, 210) + "..."
                                    : service.full[0]}
                            </p>
                        )}
                    </div>
                    <button
                        onClick={() => toggleCard(id)}
                        className="text-sky-500 text-base font-semibold leading-tight text-left cursor-pointer"
                    >
                        {isOpen ? "Read less" : "Read more"}
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="self-stretch p-5 lg:p-20 bg-slate-900 rounded-[32px] flex flex-col gap-16">
            {/* Header */}
            <div className="self-stretch inline-flex lg:flex-row flex-col justify-start items-center gap-6">
                <div className="flex-1 lg:pr-48 inline-flex flex-col justify-start items-start gap-6">
                    <div className="self-stretch flex flex-col justify-start items-start gap-2">
                        <div className="px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] inline-flex justify-center items-center gap-2.5 overflow-hidden">
                            <div className="text-center justify-start text-zinc-100 text-sm font-semibold uppercase leading-tight tracking-widest">
                                Woocommerce SERVICES
                            </div>
                        </div>
                        <div className="self-stretch justify-start text-white text-5xl font-medium leading-[57.60px]">
                            Best services from top WooCommerce developers.
                        </div>
                    </div>
                    <div className="self-stretch justify-start text-neutral-300 text-xl leading-7">
                        At Kadders, our expert team of Shopify specialists is
                        ready to elevate your brand to new heights. We're
                        dedicated to planting the seeds of your success and
                        guiding you through every step of the journey.
                    </div>
                </div>

                <a href="#">
                    <div className="px-8 py-5 bg-white/10 rounded-2xl outline outline-1 outline-offset-[-1px] outline-sky-500 flex justify-center items-center gap-2 overflow-hidden">
                        <div className="text-sky-500 text-lg font-semibold leading-snug">
                            Schedule a call
                        </div>
                        <CallIcon height={20} width={20} />
                    </div>
                </a>
            </div>

            {/* Cards */}
            <div className="flex lg:flex-row flex-col gap-6 items-start">
                <div className="flex-1 flex flex-col gap-6">
                    {servicesLeft.map((service, index) =>
                        renderCard(service, `L-${index}`)
                    )}
                </div>
                <div className="flex-1 flex flex-col gap-6">
                    {servicesRight.map((service, index) =>
                        renderCard(service, `R-${index}`)
                    )}
                </div>
            </div>
        </div>
    );
}

export default WoocommerceBestServices;
