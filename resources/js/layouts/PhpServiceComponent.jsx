import FaqSection from "../common/FaqSection";
import { ServiceBenefits } from "../common/ServiceBenefits";
import StickyMobileNavigation from "../common/StickyMobileNavigation";
import StickyNavigation from "../common/StickyNavigation";
import PhpBestServices from "../frontend/components/services/php/best-services/PhpBestServices";
import BlogsSection from "../frontend/components/services/php/blogs/BlogsSection";
import JourneySection from "../frontend/components/services/php/journey/JourneySection";
import WhyKaddersSection from "../frontend/components/services/php/kadders/WhyKaddersSection";
import { ProcessSection } from "../frontend/components/services/php/process/ProcessSection";
import WhySections from "../frontend/components/services/php/why/WhySections";

export default function PhpServiceComponent() {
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
                <PhpBestServices />
            </div>
            <div className="px-2 lg:p-8">
                <ServiceBenefits service="php" />
            </div>
            <div className="px-2 lg:px-8">
                <JourneySection />
            </div>
            <div className="px-2 lg:p-8">
                <BlogsSection />
            </div>
            <div className="px-2 lg:p-8">
                <FaqSection faqPage="php" />
            </div>
        </div>
    );
}
