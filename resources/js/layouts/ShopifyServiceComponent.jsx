import StickyNavigation from "../common/StickyNavigation";
import ShopifyBestServices from "../frontend/components/services/shopify/best-services/ShopifyBestServices";
import BlogsSection from "../frontend/components/services/shopify/blogs/BlogsSection";
import FaqSection from "../frontend/components/services/shopify/faq/FaqSection";
import JourneySection from "../frontend/components/services/shopify/journey/JourneySection";
import WhyKaddersSection from "../frontend/components/services/shopify/kadders/WhyKaddersSection";
import { ProcessSection } from "../frontend/components/services/shopify/process/ProcessSection";
import WhySections from "../frontend/components/services/shopify/why/WhySections";

export default function ShopifyServiceComponent() {
    return (
        <div className="main-section max-w-[1920px] mx-auto">
            <StickyNavigation />
            <div>
                <WhySections />
            </div>
            <div className="max-sm:px-2 md:p-8">
                <WhyKaddersSection />
            </div>
            <div className="max-sm:px-2 md:p-8">
                <ProcessSection />
            </div>
            <div className="max-sm:px-2 md:p-8">
                <ShopifyBestServices />
            </div>
            <div className="max-sm:px-2 md:px-8">
                <JourneySection />
            </div>
            <div className="max-sm:px-2 md:p-8">
                <BlogsSection />
            </div>
            <div className="max-sm:px-2 md:p-8">
                <FaqSection />
            </div>
        </div>
    )
}