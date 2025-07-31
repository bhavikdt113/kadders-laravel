import AboutSection from "../homepage/about/AboutSection";
import { ContactUsSection } from "../homepage/ContactUsSection";
import { FaqSection } from "../faq/FaqSection";
import { IndustriesSection } from "../homepage/industries/IndustriesSection";
import JourneySection from "../homepage/journey/JourneySection";
import { PricingSection } from "../homepage/pricing/PricingSection";
import { ProcessSection } from "../homepage/process/ProcessSection";
import ServicesSection from "../homepage/services/ServicesSection";
import { TechnologiesSection } from "../homepage/technologies/TechnologiesSection";
import WhyChooseUs from "../homepage/why/WhyChooseUs";
import { BlogsSection } from "../homepage/blogs/BlogsSection";
import StickyNavigation from "../../../common/StickyNavigation";

export default function AppComponent() {
    return (
        <div className="main-section max-w-[1920px] mx-auto">
            <StickyNavigation />
            <div>
                <AboutSection />
            </div>
            <div className="p-8">
                <ServicesSection />
            </div>
            <div className="p-8">
                <WhyChooseUs />
            </div>
            <div className="px-8">
                <IndustriesSection />
            </div>
            <div className="p-8">
                <TechnologiesSection />
            </div>
            <div className="px-8">
                <PricingSection />
            </div>
            <div className="p-8">
                <ProcessSection />
            </div>
            <div className="px-8">
                <JourneySection />
            </div>
            <div className="p-8">
                <FaqSection />
            </div>
            <div className="p-8">
                <BlogsSection />
            </div>
            <div className="px-8 py-20">
                <ContactUsSection />
            </div>
        </div>
    )
}