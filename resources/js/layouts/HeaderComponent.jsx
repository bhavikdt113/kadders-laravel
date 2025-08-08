import PromotionBanner from '../common/PromotionBannerComponent';
import HeroSection from '../frontend/components/homepage/hero/HeroSection';

export default function HeaderComponent() {
    return (
        <div className="header-section max-w-[1920px] mx-auto">
            <div>
                <PromotionBanner />
            </div>

            <div className="max-sm:px-2 max-sm:pt-2 md:p-8 lg:p-8 xl:p-8 2xl:p-8">
                <HeroSection />
            </div>
        </div>
    );
}
