import StickyNavigation from "../common/StickyNavigation";
import ShopifyBestServices from "../frontend/components/services/shopify/best-services/ShopifyBestServices";
import BlogsSection from "../frontend/components/services/shopify/blogs/BlogsSection";
import FaqSection from "../common/FaqSection";
import JourneySection from "../frontend/components/services/shopify/journey/JourneySection";
import WhyKaddersSection from "../frontend/components/services/shopify/kadders/WhyKaddersSection";
import { ProcessSection } from "../frontend/components/services/shopify/process/ProcessSection";
import WhySections from "../frontend/components/services/shopify/why/WhySections";
import StickyMobileNavigation from "../common/StickyMobileNavigation";
import { ServiceBenefits } from "../common/ServiceBenefits";

export default function ShopifyServiceComponent() {
    return (
        <div className="main-section max-w-[1920px] mx-auto">
            <StickyNavigation />
            <StickyMobileNavigation />

            <div>
                <WhySections />
            </div>
            <div className="px-2 lg:p-8">
                <WhyKaddersSection />
            </div>
            <div className="px-2 lg:p-8">
                <ProcessSection />
            </div>
            <div className="px-2 lg:p-8">
                <ShopifyBestServices />
            </div>
            <div className="px-2 lg:p-8">
                <ServiceBenefits service="shopify" />
            </div>
            <div className="px-2 lg:px-8">
                <JourneySection />
            </div>
            <div className="px-2 lg:p-8">
                <BlogsSection />
            </div>
            <div className="px-2 lg:p-8">
                <FaqSection faqPage="shopify" />
            </div>
        </div>
    )
}