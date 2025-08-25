import WoocommerceContentSection from "./WoocommerceContentSection";
import WoocommerceImage from "./WoocommerceImage";

function WhySections() {
    return (
        <section
            className="flex flex-col justify-center self-stretch px-20 py-52 bg-white max-md:px-5 max-md:py-24"
            aria-labelledby="shopify-success-heading"
            role="main"
        >
            <div className="flex flex-wrap gap-6 items-center pr-10 w-full max-md:pr-5 max-md:max-w-full">
                <WoocommerceContentSection />
                <WoocommerceImage />
            </div>
        </section>
    );
}

export default WhySections;
