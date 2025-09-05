import FaqSection from "../common/FaqSection";
import { ServiceBenefits } from "../common/ServiceBenefits";
import StickyMobileNavigation from "../common/StickyMobileNavigation";
import StickyNavigation from "../common/StickyNavigation";
import WoocommerceBestServices from "../frontend/components/services/woocommerce/best-services/WoocommerceBestServices";
import BlogsSection from "../frontend/components/services/woocommerce/blogs/BlogsSection";
import JourneySection from "../frontend/components/services/woocommerce/journey/JourneySection";
import WhyKaddersSection from "../frontend/components/services/woocommerce/kadders/WhyKaddersSection";
import { ProcessSection } from "../frontend/components/services/woocommerce/process/ProcessSection";
import WhySections from "../frontend/components/services/woocommerce/why/WhySections";

export default function WoocommerceServiceComponent() {
    return (
        <div className="main-section max-w-[1920px] mx-auto">
            <StickyNavigation />
            <StickyMobileNavigation />

            <div>
                <WhySections />
            </div>
            <div className="px-2 md:p-8">
                <WhyKaddersSection />
            </div>
            <div className="px-2 md:p-8">
                <ProcessSection />
            </div>
            <div className="px-2 md:p-8">
                <WoocommerceBestServices />
            </div>
            <div className="px-2 md:p-8">
                <ServiceBenefits service="woocommerce" />
            </div>
            <div className="px-2 md:px-8">
                <JourneySection />
            </div>
            <div className="px-2 md:p-8">
                <BlogsSection />
            </div>
            <div className="px-2 md:p-8">
                <FaqSection faqPage="woocommerce" />
            </div>
        </div>
    )
}