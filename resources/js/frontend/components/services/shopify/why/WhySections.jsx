import ShopifyContentSection from "./ShopifyContentSection";
import ShopifyImage from "./ShopifyImage";

function WhySections() {
    return (
        <section
            className="flex flex-col justify-center self-stretch px-20 py-40 bg-white max-md:px-5 max-md:py-24"
            aria-labelledby="shopify-success-heading"
            role="main"
        >
            <div className="flex flex-col md:flex-row flex-wrap gap-6 items-center md:pr-10 w-full max-md:max-w-full">
                <ShopifyContentSection />
                <ShopifyImage />
            </div>
        </section>
    );
}

export default WhySections;
