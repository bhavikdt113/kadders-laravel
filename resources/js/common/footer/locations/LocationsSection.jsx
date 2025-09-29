import { useArrayTranslation } from '../../../useArrayTranslation';
import LocationCard from './LocationCard';

const LocationsSection = () => {
    const locations = useArrayTranslation("locations");

    return (
        <div className="w-full self-stretch bg-gray-800 inline-flex flex-col justify-start items-start overflow-hidden">
            <div className='bg-slate-900 w-full'>
                <img src="/assets/images/location-map-bg.png" alt="Locations Background" className="self-stretch w-full" />
            </div>

            <div className="w-full self-stretch px-2 lg:px-44 py-10 bg-slate-900 inline-flex justify-between items-center overflow-hidden">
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
            </div>
        </div>
    );
};

export default LocationsSection;
