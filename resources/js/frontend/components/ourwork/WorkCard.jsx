import { useArrayTranslation } from "../../../useArrayTranslation";
import { TechnologyCard } from "../homepage/technologies/TechnologyCard";

export const WorkCard = ({ title, desc, technology }) => {
    const tech = `${technology}_technologies`;
    const technologies = useArrayTranslation(tech);
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    return (
        <div className="w-full px-2 lg:px-20 rounded-[32px] flex flex-col justify-start items-start gap-20">
            <div className="self-stretch flex flex-col justify-center items-start gap-4">
                <div className="self-stretch justify-start text-black text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">
                    {title}
                </div>
                <div className="self-stretch justify-start text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">
                    {desc}
                </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-5">
                <div className="self-stretch inline-flex justify-start items-center gap-6 flex-wrap content-center">
                    {technologies.map((tech, index) => (
                        <TechnologyCard
                            key={index}
                            width={36}
                            height={40}
                            imageWidth={20}
                            imageHeight={20}
                            title={tech.title}
                            image={cdnUrl + tech.image}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};
