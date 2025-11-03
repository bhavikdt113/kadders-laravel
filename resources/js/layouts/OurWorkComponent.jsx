import StickyMobileNavigation from "../common/StickyMobileNavigation";
import StickyNavigation from "../common/StickyNavigation";
import { OurWorkSection } from "../frontend/components/ourwork/OurWorkSection";

export default function OurWorkComponent() {
    return (
        <div className="main-section max-w-[1920px] mx-auto">
            <StickyNavigation />
            <StickyMobileNavigation />

            <OurWorkSection />
        </div>
    );
}
