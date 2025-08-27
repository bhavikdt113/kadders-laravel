function WordpressImage() {
    return (
        <div className="flex flex-col justify-center items-center gap-2 w-[40%]">
            <img className="h-150 w-150" src="/assets/images/wordpress-logo-big.png" />

            {/* Left side lines */}
            <div>
                <div className="flex flex-row relative">
                    <div className="absolute top-[-28.7rem] left-[-8.2rem] rotate-90">
                        <svg width="3" height="100" viewBox="0 0 3 148" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M1.43457 0.137817L1.43456 147.667"
                                stroke="url(#paint0_linear)"
                                strokeWidth="2.32329"
                                strokeDasharray="148"
                                strokeDashoffset="148"
                            >
                                <animate attributeName="stroke-dashoffset" from="148" to="0" dur="2s" fill="freeze" />
                            </path>
                            <defs>
                                <linearGradient id="paint0_linear" x1="0.93457" y1="0.137817" x2="0.934564" y2="147.667" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#0392EA" />
                                    <stop offset="1" stopColor="#0392EA" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                </div>

                <div className="flex flex-row relative">
                    <div className="absolute top-[-26.5rem] left-[-8.6rem] rotate-[-21deg]">
                        <svg width="3" height="188" viewBox="0 0 3 148" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M1.43457 0.137817L1.43456 147.667"
                                stroke="url(#paint0_linear)"
                                strokeWidth="2.32329"
                                strokeDasharray="148"
                                strokeDashoffset="148"
                            >
                                <animate attributeName="stroke-dashoffset" from="148" to="0" dur="2.5s" fill="freeze" />
                            </path>
                        </svg>
                    </div>
                </div>

                <div className="flex flex-row relative">
                    <div className="absolute top-[-26.7rem] left-[-4.7rem] rotate-[-19deg]">
                        <svg width="3" height="188" viewBox="0 0 3 148" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M1.43457 0.137817L1.43456 147.667"
                                stroke="url(#paint0_linear)"
                                strokeWidth="2.32329"
                                strokeDasharray="148"
                                strokeDashoffset="148"
                            >
                                <animate attributeName="stroke-dashoffset" from="148" to="0" dur="3s" fill="freeze" />
                            </path>
                        </svg>
                    </div>
                </div>
            </div>

            {/* Right side lines */}
            <div>
                <div className="flex flex-row relative">
                    <div className="absolute top-[-29.2rem] left-[1rem] rotate-90">
                        <svg width="3" height="100" viewBox="0 0 3 148" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M1.43457 0.137817L1.43456 147.667"
                                stroke="url(#paint0_linear)"
                                strokeWidth="2.32329"
                                strokeDasharray="148"
                                strokeDashoffset="148"
                            >
                                <animate attributeName="stroke-dashoffset" from="148" to="0" dur="2s" fill="freeze" />
                            </path>
                        </svg>
                    </div>
                </div>

                <div className="flex flex-row relative">
                    <div className="absolute top-[-27rem] left-[0.7rem] rotate-[-21deg]">
                        <svg width="3" height="188" viewBox="0 0 3 148" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M1.43457 0.137817L1.43456 147.667"
                                stroke="url(#paint0_linear)"
                                strokeWidth="2.32329"
                                strokeDasharray="148"
                                strokeDashoffset="148"
                            >
                                <animate attributeName="stroke-dashoffset" from="148" to="0" dur="2.5s" fill="freeze" />
                            </path>
                        </svg>
                    </div>
                </div>

                <div className="flex flex-row relative">
                    <div className="absolute top-[-27rem] left-[4.7rem] rotate-[-19deg]">
                        <svg width="3" height="188" viewBox="0 0 3 148" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M1.43457 0.137817L1.43456 147.667"
                                stroke="url(#paint0_linear)"
                                strokeWidth="2.32329"
                                strokeDasharray="148"
                                strokeDashoffset="148"
                            >
                                <animate attributeName="stroke-dashoffset" from="148" to="0" dur="3s" fill="freeze" />
                            </path>
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default WordpressImage;
