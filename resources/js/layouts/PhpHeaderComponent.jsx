import PromotionBanner from "../common/PromotionBannerComponent";
import { PhpHeroSection } from "../frontend/components/services/php/PhpHeroSection";

export default function PhpHeaderComponent() {
    return (
        <div className="header-section max-w-[1920px] mx-auto">
            <div>
                <PromotionBanner />
            </div>

            <div>
                <PhpHeroSection />
            </div>
        </div>
    );
}
