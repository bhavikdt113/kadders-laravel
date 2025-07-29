import LocationCard from './LocationCard';

const LocationsSection = () => {
    const locations = [
        {
            country: 'USA',
            flagSrc: 'https://api.builder.io/api/v1/image/assets/TEMP/757e66740dee1a49f6beda4f2b0c2d559c017c75?placeholderIfAbsent=true&apiKey=b29e2e4df52d492aa09df9be3d9f124d',
            address: '420 Sierra Vista Dr, Beverly Hills, CA 90210, USA',
            phone: '+1 202-555-0198'
        },
        {
            country: 'India',
            flagSrc: 'https://api.builder.io/api/v1/image/assets/TEMP/076638d48175a0ed4860e343a89ff3f0bb47892a?placeholderIfAbsent=true&apiKey=b29e2e4df52d492aa09df9be3d9f124d',
            address: '123 Mango Lane, Jaipur, Rajasthan, 302001, India',
            phone: '+91 98765 43210'
        },
        {
            country: 'UAE',
            flagSrc: 'https://api.builder.io/api/v1/image/assets/TEMP/40abba8ba23d9b748b24c79cf5a7c24386fef778?placeholderIfAbsent=true&apiKey=b29e2e4df52d492aa09df9be3d9f124d',
            address: '19th Floor, Burj Khalifa, Dubai, UAE',
            phone: '+971 50 123 4567'
        }
    ];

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
                    isLast={index === locations.length - 1}
                />
            ))}
        </section>
    );
};

export default LocationsSection;
