import StickyNavigation from "../common/StickyNavigation";
import WhySections from "../frontend/components/services/wordpress/why/WhySections";
import WhyKaddersSection from "../frontend/components/services/wordpress/kadders/WhyKaddersSection";
import { ProcessSection } from "../frontend/components/services/wordpress/process/ProcessSection";
import WordpressBestServices from "../frontend/components/services/wordpress/best-services/WordpressBestServices";
import JourneySection from "../frontend/components/services/wordpress/journey/JourneySection";
import BlogsSection from "../frontend/components/services/wordpress/blogs/BlogsSection";
import FaqSection from "../common/FaqSection";
import StickyMobileNavigation from "../common/StickyMobileNavigation";
import { ServiceBenefits } from "../common/ServiceBenefits";

export default function WordpressServiceComponent() {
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
                <WordpressBestServices />
            </div>
            <div className="px-2 md:p-8">
                <ServiceBenefits service="wordpress" />
            </div>
            <div className="px-2 md:px-8">
                <JourneySection />
            </div>
            <div className="px-2 md:p-8">
                <BlogsSection />
            </div>
            <div className="px-2 md:p-8">
                <FaqSection faqPage="wordpress" />
            </div>
        </div>
    )
}