import { MailIcon } from "../../icons/MailIcon";
import { PhoneIcon } from "../../icons/PhoneIcon";

const LocationCard = ({
    country,
    flagSrc,
    address,
    phone,
    salesEmail,
    isLast = false
}) => {
    return (
        <div
            className={`flex flex-col flex-1 shrink items-center self-stretch px-20 py-6 my-auto basis-0 min-w-60 max-md:px-5 ${!isLast ? 'md:border-r border-solid border-r-sky-900' : ''
                }`}
            role="region"
            aria-labelledby={`location-${country.toLowerCase()}`}
        >
            <div className="flex flex-col justify-center items-center w-34 min-h-24">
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

            <div className="self-stretch mt-4 px-24 text-base leading-6 text-center text-white not-italic">
                {address}
            </div>

            <div className="self-stretch h-15 md:h-10 px-5 py-3 bg-slate-900 flex flex-col md:flex-col justify-between items-center gap-3">
                <a
                    href={`tel:+${phone.replace(/\D+/g, '')}`}
                    className="mt-4 text-base font-medium text-center text-sky-500 hover:text-sky-400 focus:text-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-slate-900 rounded transition-colors"
                    aria-label={`Call ${country} office at ${phone}`}
                >
                    <div className="flex justify-start items-center gap-2">
                        <PhoneIcon className="size-4 relative overflow-hidden" height="16" width="16" />
                        {phone}
                    </div>
                </a>
                <a href={`mailto:${salesEmail}`}>
                    <div className="flex justify-end items-center gap-2">
                        <MailIcon className="relative" height="16" width="16" />
                        <div className="justify-start text-white text-xs font-medium font-['Inter']">{salesEmail}</div>
                    </div>
                </a>
            </div>
        </div>
    );
};

export default LocationCard;
