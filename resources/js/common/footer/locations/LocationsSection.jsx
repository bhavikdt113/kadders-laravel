import { useArrayTranslation } from '../../../useArrayTranslation';
import LocationCard from './LocationCard';

const LocationsSection = () => {
    const locations = useArrayTranslation("locations");

    return (
        <section
            className="flex overflow-hidden flex-wrap justify-between items-center self-stretch px-20 pt-20 pb-10 bg-slate-900 max-md:px-5"
            aria-label="Office locations and contact information"
            role="region"
        >
            {locations.map((location, index) => (
                <LocationCard
                    key={location.country}
                    country={location.country}
                    flagSrc={location.flagSrc}
                    address={location.address}
                    phone={location.phone}
                    salesEmail={location.salesEmail}
                    isLast={index === locations.length - 1}
                />
            ))}
        </section>
    );
};

export default LocationsSection;
