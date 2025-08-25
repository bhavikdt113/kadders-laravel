import { PrimaryBigButton } from "../../../../../common/PrimaryBigButton";
import { SecondaryButton } from "../../../../../common/SecondaryButton";
import { useArrayTranslation } from "../../../../../useArrayTranslation";

function JourneySection() {
    const heading = useArrayTranslation("wordpress_vision_heading");
    const description = useArrayTranslation("wordpress_vision_desc");

    return (
        <div className="py-20">
            <div className="self-stretch w-full h-[490px] p-10 md:p-20 relative rounded-[32px] inline-flex justify-start items-start gap-6 overflow-hidden">

                <img
                    src="/assets/images/wordpress-layer.jpg"
                    alt="Background"
                    className="absolute inset-0 w-full h-full object-cover z-[-1] rounded-[32px]"
                />

                <div className="w-full h-[500px] absolute left-0 top-0 bg-gradient-to-b from-teal-950/0 to-teal-950 backdrop-blur-[5px]" />

                <div className="w-full md:pr-[160px] inline-flex flex-col justify-start items-start gap-6 z-9">
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <div className="self-stretch flex flex-col justify-start items-center gap-5">
                            <div className="self-stretch flex flex-col justify-start items-start gap-2">
                                <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">
                                    {heading}
                                </div>
                            </div>
                        </div>
                        <div className="self-stretch flex flex-col justify-start items-center gap-5">
                            <div className="self-stretch flex flex-col justify-start items-start gap-2">
                                <div className="self-stretch justify-start text-white text-xl font-normal font-['Mona_Sans'] leading-7">
                                    {description}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-row gap-6">
                        <PrimaryBigButton title="Start Your Journey" href="#" />
                        <SecondaryButton title="Get Your Custom Quote" href="#" />
                    </div>
                </div>

                <div className="top-0 justify-end w-full">
                    <img
                        src="/assets/images/wordpress-logo-vector.png"
                        alt="Background"
                        className="inset-0 w-[60%] h-full object-cover rounded-[32px] z-9 relative top-0 left-[25rem]"
                    />
                </div>
            </div>
        </div>
    );
}

export default JourneySection;
