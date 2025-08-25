import BadgeWhite from "../../../common/badges/BadgeWhite";
import { useArrayTranslation } from "../../../useArrayTranslation";
import { TechCard } from "./TechCard"

export const TechSection = () => {
    const techsections = useArrayTranslation("techsections");

    return (
        <div>
            <div className="w-full self-stretch px-72 py-20 inline-flex flex-col justify-start items-center gap-6">
                <div className="self-stretch flex flex-col justify-start items-center gap-4">
                    <BadgeWhite badgeTitle="Technologies" />
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <div className="self-stretch text-center justify-start text-neutral-900 text-6xl font-medium font-['Mona_Sans'] leading-[76.80px]">Technologies We <br />Work With</div>
                        <div className="self-stretch text-center justify-start text-neutral-500 text-xl font-normal font-['Mona_Sans'] leading-loose">From frontend frameworks to cloud solutions, we use the right stack to deliver scalable, high-performing products</div>
                    </div>
                </div>
            </div>

            <div className="size- px-5 py-20 inline-flex flex-col justify-start items-start gap-20">
                {techsections.map((tsec, index) => (
                    <TechCard
                        key={index}
                        title={tsec.title}
                        desc={tsec.desc}
                        technology={tsec.tech}
                    />
                ))}
            </div>
        </div>
    )
}