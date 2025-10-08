import BadgeDark from "../../../../common/badges/BadgeDark";
import Navigation from "../../../../common/Navigation";
import { PrimaryBigButton } from "../../../../common/PrimaryBigButton";
import { SquareBlocks } from "../../../../common/SquareBlocks";
import { WooHero } from "./WooHero";

export const WoocommerceHeroSection = () => {
    return (
        <div className="max-sm:px-2 max-sm:pt-2 lg:p-8 lg:p-8 xl:p-8 2xl:p-8">
            <div className="w-full self-stretch bg-white inline-flex flex-col justify-center items-center gap-10">
                <div className="self-stretch h-[900px] rounded-[32px] flex flex-col justify-start items-start overflow-hidden">
                    <div className="self-stretch flex-1 p-6 relative bg-slate-900 flex flex-col justify-start items-start gap-20 overflow-hidden">
                        <Navigation />

                        <div className="self-stretch px-2 lg:pl-14 inline-flex justify-start items-center z-9 flex-col gap-4 lg:flex-row lg:gap-2">
                            <div className="w-1/2 self-stretch pr-14 inline-flex flex-col justify-start items-start gap-10">
                                <div className="self-stretch flex flex-col justify-start items-start gap-10">
                                    <div className="self-stretch flex flex-col justify-start items-start gap-2.5">
                                        <BadgeDark badgeTitle="Woocommerce Development" />
                                        <div className="self-stretch justify-start text-white text-6xl font-medium font-['Mona_Sans'] leading-[76.80px]">
                                            WordPress plugin that builds your
                                            eCommerce store.{" "}
                                        </div>
                                    </div>
                                    <div className="self-stretch justify-start text-white text-sm lg:text-xl font-normal font-['Mona_Sans'] leading-loose">
                                        WooCommerce is a powerful WordPress
                                        plugin that builds your eCommerce store
                                        with ease and flexibility. At Kadders we
                                        offer complete WooCommerce development
                                        services to help you launch, manage, and
                                        grow your online store.{" "}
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
                            <WooHero />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
