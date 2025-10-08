import PhpContentSection from "./PhpContentSection";
import PhpImage from "./PhpImage";

function WhySections() {
    return (
        <section
            className="flex flex-col justify-center self-stretch px-20 py-40 bg-white max-lg:px-5 max-lg:py-24"
            aria-labelledby="shopify-success-heading"
            role="main"
        >
            <div className="flex flex-col lg:flex-row flex-wrap gap-6 items-center lg:pr-10 w-full max-lg:max-w-full">
                <PhpContentSection />
                <PhpImage />
            </div>
        </section>
    );
}

export default WhySections;
