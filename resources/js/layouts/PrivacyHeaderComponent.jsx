import Navigation from '../common/Navigation';
import PromotionBanner from '../common/PromotionBannerComponent';

export default function PrivacyHeaderComponent() {
    return (
        <div className="header-section max-w-[1920px] mx-auto">
            <div>
                <PromotionBanner />
            </div>

            <div className='p-5'>
                <Navigation />
            </div>
        </div>
    );
}
