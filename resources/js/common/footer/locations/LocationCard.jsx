const LocationCard = ({ country, address, phone }) => {
    return (
        <div className="self-stretch max-sm:w-[20rem] w-[40rem] pr-6 lg:px-14 py-10 bg-slate-900 inline-flex justify-center items-center overflow-hidden max-sm:justify-start max-sm:items-start">
            <div className="w-96 md:p-6 flex justify-center items-start gap-4">
                <div className="size-24 relative overflow-hidden">
                    <div
                        data-svg-wrapper
                        className="left-[8px] top-[8px] absolute"
                    >
                        <svg
                            width="85"
                            height="84"
                            viewBox="0 0 85 84"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M42.6665 82C64.7579 82 82.6665 64.0914 82.6665 42C82.6665 19.9086 64.7579 2 42.6665 2C20.5751 2 2.6665 19.9086 2.6665 42C2.6665 64.0914 20.5751 82 42.6665 82Z"
                                fill="#D9D9D9"
                            />
                            <path
                                d="M42.6665 18V42L58.6665 50"
                                fill="#D9D9D9"
                            />
                            <path
                                d="M42.6665 18V42L58.6665 50M82.6665 42C82.6665 64.0914 64.7579 82 42.6665 82C20.5751 82 2.6665 64.0914 2.6665 42C2.6665 19.9086 20.5751 2 42.6665 2C64.7579 2 82.6665 19.9086 82.6665 42Z"
                                stroke="#0392EA"
                                stroke-width="4"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                    </div>
                </div>

                <div className="flex-1 inline-flex flex-col justify-start items-start gap-1">
                    <div className="justify-start text-white text-xl font-medium font-['Mona_Sans'] leading-relaxed">
                        {country}
                    </div>
                    <div className="self-stretch justify-start text-white text-sm font-normal font-['Mona_Sans'] leading-snug tracking-tight">
                        {address}
                    </div>
                    <div className="text-center justify-start text-sky-500 text-base font-medium font-['Mona_Sans'] leading-normal">
                        <a
                            href={`tel:+${phone.replace(/\D+/g, "")}`}
                            className="mt-4 text-base font-medium text-center text-sky-500 hover:text-sky-400 focus:text-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-slate-900 rounded transition-colors"
                            aria-label={`Call ${country} office at ${phone}`}
                        >
                            <div className="flex justify-start items-center gap-2">
                                {phone}
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LocationCard;
