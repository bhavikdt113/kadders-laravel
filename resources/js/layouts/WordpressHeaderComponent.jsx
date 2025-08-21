import PromotionBanner from '../common/PromotionBannerComponent';
import { WordpressHeroSection } from '../frontend/components/services/wordpress/WordpressHeroSection';

export default function WordpressHeaderComponent() {
    return (
        <div className="header-section max-w-[1920px] mx-auto">
            <div>
                <PromotionBanner />
            </div>

            <div>
                <WordpressHeroSection />
            </div>
        </div>
    );
}
