import { useArrayTranslation } from "../../../useArrayTranslation";
import LocationCard from "./LocationCard";

const LocationsSection = () => {
    const locations = useArrayTranslation("locations");
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    return (
        <div className="w-full self-stretch bg-gray-800 inline-flex flex-col justify-start items-start overflow-hidden">
            <div className="bg-slate-900 w-full handson">
                <div class="map pt-[45px]">
                    <img
                        decoding="async"
                        src={`${cdnUrl}/images/footer-map.png`}
                        alt="location"
                    />
                    <div class="pins">
                        <div class="india">
                            <img
                                decoding="async"
                                src={`${cdnUrl}/images/marker-pin.png`}
                                alt="Map pin"
                            />
                        </div>
                        <div class="usa">
                            <img
                                decoding="async"
                                src={`${cdnUrl}/images/marker-pin.png`}
                                alt="Map pin"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-full self-stretch max-sm:px-2 px-14 py-10 bg-slate-900 inline-flex max-sm:flex max-sm:flex-col justify-end lg:justify-between items-center overflow-hidden">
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
