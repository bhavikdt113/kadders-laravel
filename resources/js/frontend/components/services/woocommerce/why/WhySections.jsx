import WoocommerceContentSection from "./WoocommerceContentSection";
import WoocommerceImage from "./WoocommerceImage";

function WhySections() {
    return (
        <section
            className="flex flex-col justify-center self-stretch px-20 py-52 bg-white max-lg:px-5 max-lg:py-24"
            aria-labelledby="shopify-success-heading"
            role="main"
        >
            <div className="flex flex-col xl:flex-row flex-wrap gap-6 items-center xl:pr-10 w-full max-lg:max-w-full">
                <WoocommerceContentSection />
                <WoocommerceImage />
            </div>
        </section>
    );
}

export default WhySections;
