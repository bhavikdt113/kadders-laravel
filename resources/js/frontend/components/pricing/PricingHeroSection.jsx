import BadgeDark from "../../../common/badges/BadgeDark";
import Navigation from "../../../common/Navigation";
import { PrimaryBigButton } from "../../../common/PrimaryBigButton";
import { SquareBlocks } from "../../../common/SquareBlocks";

export const PricingHeroSection = () => {
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    return (
        <div className="max-sm:px-2 max-sm:pt-2 lg:p-8 lg:p-8 xl:p-8 2xl:p-8">
            <div className="w-full self-stretch bg-white inline-flex flex-col justify-center items-center gap-10">
                <div className="self-stretch h-[900px] lg:rounded-[32px] flex flex-col justify-start items-start overflow-hidden">
                    <div className="self-stretch flex-1 p-6 relative bg-slate-900 flex flex-col justify-start items-start gap-20 overflow-hidden">
                        <Navigation />

                        <div className="self-stretch px-2 lg:px-14 inline-flex justify-start items-center z-9 flex-col gap-4 lg:flex-row lg:gap-2">
                            <div className="w-full lg:w-1/2 self-stretch pr-14 inline-flex flex-col justify-start items-start gap-10">
                                <div className="self-stretch flex flex-col justify-start items-start gap-10">
                                    <div className="self-stretch flex flex-col justify-start items-start gap-2.5">
                                        <BadgeDark badgeTitle="Shopify Development" />
                                        <div className="self-stretch justify-start text-white text-6xl font-medium font-['Mona_Sans'] leading-[76.80px]">
                                            Flexible Engagement Models for
                                            Businesses
                                        </div>
                                    </div>
                                    <div className="self-stretch justify-start text-white text-sm lg:text-xl font-normal font-['Mona_Sans'] leading-loose">
                                        Build strong relationships with clear
                                        communication, trust, and smooth project
                                        delivery. Select from our flexible
                                        engagement models designed to meet your
                                        specific needs and budget.
                                    </div>
                                </div>
                                <div className="size- inline-flex justify-start items-start gap-4">
                                    <PrimaryBigButton
                                       title="Get a Free Quote"
                                        href="/contact-us"
                                    />
                                </div>
                            </div>

                            <SquareBlocks />
                            <div className="hidden flex-1 p-3.5 relative rounded-[32px] lg:inline-flex flex-col justify-end items-end gap-3.5">
                                <img
                                    className="h-full right-[-6rem] relative"
                                    src={`${cdnUrl}/images/pricing-hero.png`}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
