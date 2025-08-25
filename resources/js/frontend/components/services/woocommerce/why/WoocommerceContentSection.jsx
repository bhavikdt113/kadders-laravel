import { useArrayTranslation } from "../../../../../useArrayTranslation";
import BadgeWhite from "../../../../../common/badges/BadgeWhite";

function WoocommerceContentSection() {
    const badgeTitle = useArrayTranslation("why_woocommerce");

    return (
        <div className="flex flex-col flex-1 shrink justify-center self-stretch pr-20 my-auto basis-0 min-w-60 max-md:max-w-[80%]">
            <div className="flex flex-col w-full md:max-w-[80%]">
                <div className="flex relative flex-col gap-2 items-start self-stretch pr-14 flex-[1_0_0] max-md:pr-0">
                    <BadgeWhite badgeTitle={badgeTitle} />
                </div>
                <h1 className="mt-2 text-5xl font-medium tracking-tighter leading-[58px] text-neutral-900 max-md:max-w-full max-md:text-4xl max-md:leading-[54px]">
                    WooCommerce eCommerce Powered by WordPress
                </h1>
            </div>

            <div className="mt-6 text-2xl leading-8 text-neutral-500">
                <p>
                    WooCommerce is a powerful and flexible eCommerce solution built for WordPress, perfect for businesses that want full control over their online store. From physical products to digital downloads and subscriptions, you can sell it all while managing everything from one easy-to-use dashboard.
                </p>
                <br />
                <br />
                <p>
                    Because it's open-source and endlessly customizable, WooCommerce lets you choose from thousands of themes and extensions to create a store that feels truly yours. You own your website, your data, and the way your business grows — with the flexibility to scale at your own pace.
                </p>
                <br />
                <br />
                <p>
                    With secure payment options like PayPal and Stripe, advanced shipping features, and built-in SEO advantages, WooCommerce gives you everything you need to attract customers, boost sales, and grow your business on your terms.
                </p>
            </div>
        </div>
    );
}

export default WoocommerceContentSection;
