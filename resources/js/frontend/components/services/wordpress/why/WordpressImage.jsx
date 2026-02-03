function WordpressImage() {
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    return (
        <div className="hidden lg:flex flex-col gap-2 xl:w-[40%] h-[610px] xl:h-auto justify-end items-end">
            <img
                className="h-120 w-120"
                src={`${cdnUrl}/images/wordpress-logo-big.png`}
            />

            {/* Left side lines */}
            <div>
                <div className="flex flex-row relative">
                    <div className="absolute top-[-31.7rem] left-[-31.2rem]">
                        <svg
                            className="absolute"
                            width="520"
                            height="520"
                            viewBox="0 0 400 400"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <circle
                                cx="200"
                                cy="200"
                                r="180"
                                stroke="url(#circleGradient)"
                                strokeWidth="1"
                                strokeDasharray="6,6"
                            >
                                <animateTransform
                                    attributeName="transform"
                                    type="rotate"
                                    from="0 200 200"
                                    to="360 200 200"
                                    dur="34s"
                                    repeatCount="indefinite"
                                />
                            </circle>

                            <defs>
                                <linearGradient
                                    id="circleGradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="400"
                                    gradientUnits="userSpaceOnUse"
                                >
                                    <stop stopColor="#0392EA" />
                                    <stop
                                        offset="1"
                                        stopColor="#0392EA"
                                        stopOpacity="1"
                                    />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                </div>

                <div className="flex flex-row relative">
                    <div className="absolute top-[-23.1rem] left-[-21.9rem] rotate-90">
                        <svg
                            width="3"
                            height="80"
                            viewBox="0 0 3 148"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M1.43457 0.137817L1.43456 147.667"
                                stroke="url(#paint0_linear)"
                                strokeWidth="2.32329"
                                strokeDasharray="0,148"
                            >
                                <animate
                                    attributeName="stroke-dasharray"
                                    values="0,148;6,6;6,6"
                                    keyTimes="0;0.5;1"
                                    dur="4s"
                                    repeatCount="indefinite"
                                />
                            </path>
                            <defs>
                                <linearGradient
                                    id="paint0_linear"
                                    x1="0.93457"
                                    y1="0.137817"
                                    x2="0.934564"
                                    y2="147.667"
                                    gradientUnits="userSpaceOnUse"
                                >
                                    <stop stopColor="#0392EA" />
                                    <stop
                                        offset="1"
                                        stopColor="#0392EA"
                                        stopOpacity="1"
                                    />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                </div>

                <div className="flex flex-row relative">
                    <div className="absolute top-[-20.5rem] left-[-20.8rem] rotate-[-21deg]">
                        <svg
                            width="3"
                            height="210"
                            viewBox="0 0 3 250"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M1.43457 0.137817L1.43456 250.667"
                                stroke="url(#paint0_linear)"
                                strokeWidth="2.32329"
                                strokeDasharray="0,148"
                            >
                                <animate
                                    attributeName="stroke-dasharray"
                                    values="0,148;6,6;6,6"
                                    keyTimes="0;0.5;1"
                                    dur="4s"
                                    repeatCount="indefinite"
                                />
                            </path>
                        </svg>
                    </div>
                </div>

                <div className="flex flex-row relative">
                    <div className="absolute top-[-20.5rem] left-[-18.3rem] rotate-[-20deg]">
                        <svg
                            width="3"
                            height="160"
                            viewBox="0 0 3 200"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M1.43457 0.137817L1.43456 200.667"
                                stroke="url(#paint0_linear)"
                                strokeWidth="2.32329"
                                strokeDasharray="0,148"
                            >
                                <animate
                                    attributeName="stroke-dasharray"
                                    values="0,148;6,6;6,6"
                                    keyTimes="0;0.5;1"
                                    dur="4s"
                                    repeatCount="indefinite"
                                />
                            </path>
                        </svg>
                    </div>
                </div>

                <div className="flex flex-row relative">
                    <div className="absolute top-[-15.8rem] left-[-16.1rem] rotate-[21deg]">
                        <svg
                            width="3"
                            height="140"
                            viewBox="0 0 3 180"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M1.43457 0.137817L1.43456 180.667"
                                stroke="url(#paint0_linear)"
                                strokeWidth="2.32329"
                                strokeDasharray="0,148"
                            >
                                <animate
                                    attributeName="stroke-dasharray"
                                    values="0,148;6,6;6,6"
                                    keyTimes="0;0.5;1"
                                    dur="4s"
                                    repeatCount="indefinite"
                                />
                            </path>
                        </svg>
                    </div>
                </div>
            </div>

            {/* Right side lines */}
            <div>
                <div className="flex flex-row relative">
                    <div className="absolute top-[-23.6rem] left-[-14.5rem] rotate-90">
                        <svg
                            width="3"
                            height="80"
                            viewBox="0 0 3 148"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M1.43457 0.137817L1.43456 147.667"
                                stroke="url(#paint0_linear)"
                                strokeWidth="2.32329"
                                strokeDasharray="0,148"
                            >
                                <animate
                                    attributeName="stroke-dasharray"
                                    values="0,148;6,6;6,6"
                                    keyTimes="0;0.5;1"
                                    dur="4s"
                                    repeatCount="indefinite"
                                />
                            </path>
                        </svg>
                    </div>
                </div>

                <div className="flex flex-row relative">
                    <div className="absolute top-[-21rem] left-[-13.6rem] rotate-[-21deg]">
                        <svg
                            width="3"
                            height="200"
                            viewBox="0 0 3 260"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M1.43457 0.137817L1.43456 260.667"
                                stroke="url(#paint0_linear)"
                                strokeWidth="2.32329"
                                strokeDasharray="0,148"
                            >
                                <animate
                                    attributeName="stroke-dasharray"
                                    values="0,148;6,6;6,6"
                                    keyTimes="0;0.5;1"
                                    dur="4s"
                                    repeatCount="indefinite"
                                />
                            </path>
                        </svg>
                    </div>
                </div>

                <div className="flex flex-row relative">
                    <div className="absolute top-[-21rem] left-[-11rem] rotate-[-20deg]">
                        <svg
                            width="3"
                            height="160"
                            viewBox="0 0 3 200"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M1.43457 0.137817L1.43456 200.667"
                                stroke="url(#paint0_linear)"
                                strokeWidth="2.32329"
                                strokeDasharray="0,148"
                            >
                                <animate
                                    attributeName="stroke-dasharray"
                                    values="0,148;6,6;6,6"
                                    keyTimes="0;0.5;1"
                                    dur="4s"
                                    repeatCount="indefinite"
                                />
                            </path>
                        </svg>
                    </div>
                </div>

                <div className="flex flex-row relative">
                    <div className="absolute top-[-17.9rem] left-[-8.2rem] rotate-[21deg]">
                        <svg
                            width="3"
                            height="160"
                            viewBox="0 0 3 200"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M1.43457 0.137817L1.43456 200.667"
                                stroke="url(#paint0_linear)"
                                strokeWidth="2.32329"
                                strokeDasharray="0,148"
                            >
                                <animate
                                    attributeName="stroke-dasharray"
                                    values="0,148;6,6;6,6"
                                    keyTimes="0;0.5;1"
                                    dur="4s"
                                    repeatCount="indefinite"
                                />
                            </path>
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default WordpressImage;
