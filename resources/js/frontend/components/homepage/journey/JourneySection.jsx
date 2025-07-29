function JourneySection() {
    return (
        <div className="py-20">
            <div className="self-stretch w-full h-[490px] p-20 relative rounded-[32px] inline-flex justify-start items-start gap-6 overflow-hidden">

                {/* Background Image */}
                <img
                    src="/assets/images/journey.jpg"
                    alt="Background"
                    className="absolute inset-0 w-full h-full object-cover z-[-1] rounded-[32px]"
                />

                {/* Content */}
                <div className="flex-1 pr-[600px] inline-flex flex-col justify-start items-start gap-6">
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <div className="self-stretch flex flex-col justify-start items-center gap-5">
                            <div className="self-stretch flex flex-col justify-start items-start gap-2">
                                <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">
                                    Where Vision Meets Structure
                                </div>
                            </div>
                        </div>
                        <div className="self-stretch flex flex-col justify-start items-center gap-5">
                            <div className="self-stretch flex flex-col justify-start items-start gap-2">
                                <div className="self-stretch justify-start text-white text-xl font-normal font-['Mona_Sans'] leading-7">
                                    Engineering Growth, One Step at a Time
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Button */}
                    <div
                        data-show-label="true"
                        data-show-leading-icon="false"
                        data-show-trailing-icon="false"
                        data-size="btn_lg"
                        data-state="Default"
                        data-veriant="Default"
                        className="px-8 py-5 bg-sky-500 rounded-2xl shadow-[0px_0px_0px_6px_rgba(255,255,255,0.16)] shadow-[0px_2px_1px_0px_rgba(0,117,189,0.20)] inline-flex justify-center items-center gap-2 overflow-hidden"
                    >
                        <div className="justify-start text-white text-lg font-semibold font-['Mona_Sans'] leading-snug">
                            Start Your Journey
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default JourneySection;
