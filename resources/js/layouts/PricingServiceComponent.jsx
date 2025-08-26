import StickyNavigation from "../common/StickyNavigation";
import FaqSection from "../common/FaqSection";
import StickyMobileNavigation from "../common/StickyMobileNavigation";
import WhySections from "../frontend/components/pricing/why/WhySections";
import ModelsSection from "../frontend/components/pricing/models/ModelsSection";
import { ProcessSection } from "../frontend/components/pricing/process/ProcessSection";
import JourneySection from "../frontend/components/pricing/journey/JourneySection";
import BlogsSection from "../frontend/components/pricing/blogs/BlogsSection";
import { ContactUsSection } from "../common/ContactUsSection";

export default function PricingServiceComponent() {
    return (
        <div className="main-section max-w-[1920px] mx-auto">
            <StickyNavigation />
            <StickyMobileNavigation />

            <div>
                <WhySections />
            </div>
            <div className="max-sm:px-2 md:p-8">
                <ModelsSection />
            </div>
            <div className="max-sm:px-2 md:p-8">
                <ProcessSection />
            </div>
            <div className="max-sm:px-2 md:px-8">
                <JourneySection />
            </div>
            <div className="max-sm:px-2 md:p-8">
                <BlogsSection />
            </div>
            <div className="max-sm:px-2 md:p-8">
                <FaqSection faqPage="pricing" />
            </div>
            <div className="max-sm:px-2 md:px-8 py-20">
                <ContactUsSection />
            </div>
        </div>
    )
}