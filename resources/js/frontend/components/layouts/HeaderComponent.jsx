import HeroSection from '../homepage/HeroSection';
import PromotionBanner from '../homepage/PromotionBanner';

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
