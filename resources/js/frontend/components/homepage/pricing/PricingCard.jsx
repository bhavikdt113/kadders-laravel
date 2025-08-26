import { ArrowUpRight } from "../../../../common/icons/ArrowUpRight";

export const PricingCard = ({ title, description, imgSrc, features, isRecommended, href }) => {
    const cardClass = isRecommended
        ? "flex-1 h-[513px] px-8 py-10 relative bg-sky-950 rounded-3xl shadow-[0px_4px_24px_0px_rgba(23,165,252,0.40)] outline outline-4 outline-sky-500 inline-flex flex-col justify-between items-start overflow-hidden"
        : "flex-1 h-[513px] px-8 py-10 bg-sky-950 rounded-3xl inline-flex flex-col justify-between items-start";

    return (
        <div className={cardClass}>
            <img className="size-20" src={imgSrc} />
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
                <div className="self-stretch flex flex-col justify-start items-start gap-5">
                    <div className="self-stretch justify-start text-white text-2xl font-medium font-['Mona_Sans'] leading-loose">{title}</div>
                    <div className="self-stretch opacity-60 justify-start text-white text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">{description}</div>
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                    {features.map((feature, index) => (
                        <div key={index} className="justify-start text-white text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">{feature}</div>
                    ))}
                </div>
            </div>
            <div className="self-stretch inline-flex justify-end items-center gap-2.5">
                <a href={href}>
                    <div className="size- p-3 bg-white/10 rounded-[99px] outline outline-1 outline-offset-[-1px] outline-sky-900 flex justify-center items-center gap-2 hover:bg-white/20 transition-colors">
                        <ArrowUpRight height="20" width="20" />
                    </div>
                </a>
                {isRecommended ? <div className="size- px-4 py-2 top-0 absolute bg-sky-500 rounded-bl-lg rounded-br-lg shadow-[0px_0px_0px_2px_rgba(255,255,255,0.16)] inline-flex justify-center items-center gap-2.5 overflow-hidden">
                    <div className="justify-start text-white text-xs font-medium font-['Inter'] tracking-tight">Recommended </div>
                </div> : <div></div>}
            </div>
        </div>
    )
};