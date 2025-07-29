const LocationCard = ({
    country,
    flagSrc,
    address,
    phone,
    isLast = false
}) => {
    return (
        <article
            className={`flex flex-col flex-1 shrink items-center self-stretch px-20 py-6 my-auto basis-0 min-w-60 max-md:px-5 ${!isLast ? 'border-r border-solid border-r-sky-700' : ''
                }`}
            role="region"
            aria-labelledby={`location-${country.toLowerCase()}`}
        >
            <div className="flex flex-col justify-center items-center w-24 min-h-24">
                <img
                    src={flagSrc}
                    alt={`${country} flag`}
                    className="object-contain w-full"
                    style={{ aspectRatio: 'auto' }}
                />
            </div>

            <h2
                id={`location-${country.toLowerCase()}`}
                className="mt-4 text-2xl font-semibold leading-snug text-center text-white"
            >
                {country}
            </h2>

            <address className="self-stretch mt-4 text-base leading-6 text-center text-white not-italic">
                {address}
            </address>

            <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="mt-4 text-base font-medium text-center text-sky-500 hover:text-sky-400 focus:text-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-slate-900 rounded transition-colors"
                aria-label={`Call ${country} office at ${phone}`}
            >
                {phone}
            </a>
        </article>
    );
};

export default LocationCard;
