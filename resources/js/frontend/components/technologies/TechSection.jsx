import { useArrayTranslation } from "../../../useArrayTranslation";
import { TechCard } from "./TechCard"

export const TechSection = () => {
    const techsections = useArrayTranslation("techsections");

    return (
        <div>
            <div className="w-full self-stretch px-72 py-20 inline-flex flex-col justify-start items-center gap-6">
                <div className="self-stretch flex flex-col justify-start items-center gap-4">
                    <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] inline-flex justify-center items-center gap-2.5 overflow-hidden">
                        <div className="text-center justify-start text-neutral-500 text-sm font-semibold font-['Mona_Sans'] uppercase leading-tight tracking-widest">Technologies</div>
                    </div>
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