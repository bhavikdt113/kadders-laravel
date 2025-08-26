import { useArrayTranslation } from "../../../../../useArrayTranslation";
import BadgeWhite from "../../../../../common/badges/BadgeWhite";

function ShopifyContentSection() {
    const badgeTitle = useArrayTranslation("why_shopify");

    return (
        <div className="w-full flex flex-col flex-1 shrink justify-center self-stretch md:pr-20 my-auto basis-0 min-w-60 md:max-w-[80%]">
            <div className="flex flex-col w-full md:max-w-[80%]">
                <div className="flex relative flex-col gap-2 items-start self-stretch pr-14 flex-[1_0_0] max-md:pr-0">
                    <BadgeWhite badgeTitle={badgeTitle} />
                </div>
                <h1 className="mt-2 text-5xl font-medium tracking-tighter leading-[58px] text-neutral-900 max-md:max-w-full max-md:text-4xl max-md:leading-[54px]">
                    Everything You Need to Succeed on Shopify
                </h1>
            </div>

            <div className="mt-6 text-lg md:text-2xl leading-8 text-neutral-500">
                <p>
                    We don't just design Shopify stores — we create high-converting,
                    scalable eCommerce experiences that light up that long-term growth
                    engine.
                </p>
                <br />
                <br />
                <p>
                    Whether you're launching the next line of essentials or scaling an
                    established brand, our team leverages Shopify's power to deliver
                    blazing fast, secure, and conversion-optimized storefronts
                    customized for your business goals.
                </p>
                <br />
                <br />
                <p>
                    From bespoke theme and app integrations to performance optimization
                    and SEO-minded architecture, every element is designed to generate
                    traffic, engagement, and conversions.
                </p>
                <br />
                <br />
                <p>
                    Kadders makes Shopify a secret weapon — so your brand can sell
                    smarter, scale faster, and shine in cyberspace.
                </p>
            </div>
        </div>
    );
}

export default ShopifyContentSection;
