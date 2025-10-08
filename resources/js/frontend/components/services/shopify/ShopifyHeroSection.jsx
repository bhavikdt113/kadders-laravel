import BadgeDark from "../../../../common/badges/BadgeDark";
import Navigation from "../../../../common/Navigation";
import { PrimaryBigButton } from "../../../../common/PrimaryBigButton";
import { SquareBlocks } from "../../../../common/SquareBlocks";
import { ShopifyHero } from "./ShopifyHero";

export const ShopifyHeroSection = () => {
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
                                            Shopify Store Development Company
                                            USA{" "}
                                        </div>
                                    </div>
                                    <div className="self-stretch justify-start text-white text-sm lg:text-xl font-normal font-['Mona_Sans'] leading-loose">
                                        As a startup, our Shopify experts have
                                        industry experience. We build secure,
                                        scalable eCommerce stores and apps that
                                        enhance customer shopping. Our approach
                                        boosts sales while meeting business
                                        goals.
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
                            <ShopifyHero />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
