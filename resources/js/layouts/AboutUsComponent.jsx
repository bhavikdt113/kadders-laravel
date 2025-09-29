import StickyMobileNavigation from "../common/StickyMobileNavigation";
import StickyNavigation from "../common/StickyNavigation";
import { AboutUsSection } from "../frontend/components/aboutus/AboutUsSection";
import JourneySection from "../frontend/components/aboutus/journey/JourneySection";

export default function AboutUsComponent() {
    return (
        <div className="main-section max-w-[1920px] mx-auto">
            <StickyNavigation />
            <StickyMobileNavigation />

            <AboutUsSection />

            <div className="px-2 lg:px-8">
                <JourneySection />
            </div>
        </div>
    )
}