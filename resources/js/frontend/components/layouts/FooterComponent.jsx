import GlowHandDesign from "../../../common/footer/design/GlowHandDesign";
import Footer from "../../../common/footer/Footer";
import LocationsSection from "../../../common/footer/locations/LocationsSection";

export default function FooterComponent() {
    return (
        <footer className="footer-section max-w-[1920px] mx-auto">
            <div className="pt-10 px-8">
                <GlowHandDesign />
            </div>
            <div className="px-8">
                <LocationsSection />
            </div>
            <div className="px-8 pb-8">
                <Footer />
            </div>
        </footer>
    )
}