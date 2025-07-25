import AboutSection from "../homepage/about/AboutSection";
import ServicesSection from "../homepage/services/ServicesSection";

export default function AppComponent() {
    return (
        <div className="about-section">
            <AboutSection />
            <ServicesSection />
        </div>
    )
}