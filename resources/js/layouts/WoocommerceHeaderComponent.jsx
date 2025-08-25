import PromotionBanner from '../common/PromotionBannerComponent';
import { WoocommerceHeroSection } from '../frontend/components/services/woocommerce/WoocommerceHeroSection';

export default function WoocommerceHeaderComponent() {
    return (
        <div className="header-section max-w-[1920px] mx-auto">
            <div>
                <PromotionBanner />
            </div>

            <div>
                <WoocommerceHeroSection />
            </div>
        </div>
    );
}
