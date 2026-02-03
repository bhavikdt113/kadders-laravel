import BadgeWhite from "./badges/BadgeWhite";
import { useArrayTranslation } from "../useArrayTranslation";

export const ServiceBenefits = ({ service }) => {
    const title = useArrayTranslation(`${service}_benefits_title`);
    const desc = useArrayTranslation(`${service}_benefits_desc`);
    const benefitsFirstRow = useArrayTranslation(`${service}_benefits_row_1`);
    const benefitsSecRow = useArrayTranslation(`${service}_benefits_row_2`);
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    return (
        <div className="self-stretch px-5 py-28 bg-white inline-flex flex-col justify-start items-start gap-20">
            <div className="self-stretch lg:pr-12 flex flex-col justify-start items-start gap-4">
                <BadgeWhite badgeTitle="Benefits" />

                <div className="self-stretch justify-start text-neutral-950 text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">
                    {title}
                </div>
                <div className="self-stretch justify-start text-neutral-500 text-xl font-normal font-['Mona_Sans'] leading-7">
                    {desc}
                </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
                <div className="self-stretch inline-flex flex-col lg:flex-row justify-start items-start gap-6">
                    {benefitsFirstRow.map((benefit, index) => (
                        <div
                            key={benefit.title}
                            className="flex-1 p-10 bg-neutral-50 rounded-3xl outline outline-1 outline-offset-[-1px] outline-zinc-100 inline-flex flex-col justify-start items-start gap-4"
                        >
                            <img
                                src={cdnUrl + benefit.img}
                                alt={benefit.title}
                                height={32}
                                width={32}
                            />

                            <div className="self-stretch justify-start text-neutral-950 text-xl font-medium font-['Mona_Sans'] leading-7">
                                {benefit.title}
                            </div>
                            <div className="self-stretch justify-start text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">
                                {benefit.desc}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="self-stretch inline-flex flex-col lg:flex-row justify-start items-start gap-6">
                    {benefitsSecRow.map((benefit, index) => (
                        <div
                            key={benefit.title}
                            className="flex-1 p-10 bg-neutral-50 rounded-3xl outline outline-1 outline-offset-[-1px] outline-zinc-100 inline-flex flex-col justify-start items-start gap-4"
                        >
                            <img
                                src={cdnUrl + benefit.img}
                                alt={benefit.title}
                                height={32}
                                width={32}
                            />

                            <div className="self-stretch justify-start text-neutral-950 text-xl font-medium font-['Mona_Sans'] leading-7">
                                {benefit.title}
                            </div>
                            <div className="self-stretch justify-start text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">
                                {benefit.desc}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
