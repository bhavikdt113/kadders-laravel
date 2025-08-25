import AboutSection from "../frontend/components/homepage/about/AboutSection";
import { ContactUsSection } from "../frontend/components/homepage/ContactUsSection";
import { IndustriesSection } from "../frontend/components/homepage/industries/IndustriesSection";
import JourneySection from "../frontend/components/homepage/journey/JourneySection";
import { PricingSection } from "../frontend/components/homepage/pricing/PricingSection";
import { ProcessSection } from "../frontend/components/homepage/process/ProcessSection";
import ServicesSection from "../frontend/components/homepage/services/ServicesSection";
import { TechnologiesSection } from "../frontend/components/homepage/technologies/TechnologiesSection";
import WhyChooseUs from "../frontend/components/homepage/why/WhyChooseUs";
import { BlogsSection } from "../frontend/components/homepage/blogs/BlogsSection";
import StickyNavigation from "../common/StickyNavigation";
import FaqSection from "../common/FaqSection";
import StickyMobileNavigation from "../common/StickyMobileNavigation";

export default function AppComponent() {
    return (
        <div className="main-section max-w-[1920px] mx-auto">
            <StickyNavigation />
            <StickyMobileNavigation />

            <div>
                <AboutSection />
            </div>
            <div className="max-sm:px-2 md:p-8">
                <ServicesSection />
            </div>
            <div className="max-sm:px-2 md:p-8">
                <WhyChooseUs />
            </div>
            <div className="max-sm:px-2 md:px-8">
                <IndustriesSection />
            </div>
            <div className="p-8">
                <TechnologiesSection />
            </div>
            <div className="max-sm:px-2 md:px-8">
                <PricingSection />
            </div>
            <div className="max-sm:px-2 md:p-8">
                <ProcessSection />
            </div>
            <div className="max-sm:px-2 md:px-8">
                <JourneySection />
            </div>
            <div className="max-sm:px-2 md:p-8">
                <FaqSection faqPage="homepage" />
            </div>
            <div className="max-sm:px-2 md:p-8">
                <BlogsSection />
            </div>
            <div className="max-sm:px-2 md:px-8 py-20">
                <ContactUsSection />
            </div>
        </div>
    )
}