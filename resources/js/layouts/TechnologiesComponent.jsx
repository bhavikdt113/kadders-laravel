import StickyNavigation from "../common/StickyNavigation";
import { TechSection } from "../frontend/components/technologies/TechSection";

export default function TechnologiesComponent() {
    return (
        <div className="main-section max-w-[1920px] mx-auto">
            <StickyNavigation />
            <TechSection />
        </div>
    )
}