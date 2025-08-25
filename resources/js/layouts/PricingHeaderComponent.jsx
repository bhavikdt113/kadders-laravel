import PromotionBanner from "../common/PromotionBannerComponent";
import { PricingHeroSection } from "../frontend/components/pricing/PricingHeroSection";

export default function PricingHeaderComponent() {
    return (
        <div className="header-section max-w-[1920px] mx-auto">
            <div>
                <PromotionBanner />
            </div>

            <div>
                <PricingHeroSection />
            </div>
        </div>
    );
}
