import GlowHandDesign from "../common/footer/design/GlowHandDesign";
import Footer from "../common/footer/Footer";
import LocationsSection from "../common/footer/locations/LocationsSection";

export default function FooterComponent() {
    return (
        <footer className="footer-section max-w-[1920px] mx-auto">
            <div className="max-sm:px-2 pt-10 md:px-8 lg:px-8 xl:px-8 2xl:px-8">
                <GlowHandDesign />
            </div>
            <div className="max-sm:px-2 md:px-8 lg:px-8 xl:px-8 2xl:px-8">
                <LocationsSection />
            </div>
            <div className="max-sm:px-2 md:px-8 lg:px-8 xl:px-8 2xl:px-8 pb-8">
                <Footer />
            </div>
        </footer>
    )
}