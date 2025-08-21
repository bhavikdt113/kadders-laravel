import PromotionBanner from '../common/PromotionBannerComponent';
import { ShopifyHeroSection } from '../frontend/components/services/shopify/ShopifyHeroSection';

export default function ShopifyHeaderComponent() {
    return (
        <div className="header-section max-w-[1920px] mx-auto">
            <div>
                <PromotionBanner />
            </div>

            <div>
                <ShopifyHeroSection />
            </div>
        </div>
    );
}
