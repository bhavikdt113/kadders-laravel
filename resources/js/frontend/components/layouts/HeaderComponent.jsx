import PromotionBanner from '../../../common/PromotionBannerComponent';
import HeroSection from '../homepage/hero/HeroSection';

export default function HeaderComponent() {
    return (
        <div className="app-component">
            <PromotionBanner />
            <div className="p-8">
                <HeroSection />
            </div>
        </div>
    );
}
