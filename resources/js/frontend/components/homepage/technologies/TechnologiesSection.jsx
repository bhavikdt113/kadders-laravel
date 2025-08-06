import BadgeWhite from "../../../../common/badges/BadgeWhite";
import { useArrayTranslation } from "../../../../useArrayTranslation";
import { TechnologyCard } from "./TechnologyCard";

export const TechnologiesSection = () => {
    const badgeTitle = useArrayTranslation("tech_badge");
    const heading = useArrayTranslation("tech_heading");

    const frontend = useArrayTranslation("frontend_technologies");
    const backend = useArrayTranslation("backend_technologies");
    const ecomm = useArrayTranslation("ecomm_technologies");
    const cms = useArrayTranslation("cms_technologies");
    const dbms = useArrayTranslation("dbms_technologies");
    const cloud = useArrayTranslation("cloud_technologies");
    const other = useArrayTranslation("other_technologies");

    const technologies = [
        ...ecomm,
        ...frontend,
        ...backend,
        ...cms,
        ...dbms,
        ...cloud,
        ...other,
    ];

    return (
        <div className="self-stretch md:px-20 py-48 bg-white inline-flex flex-col justify-start items-start gap-20">
            <div className="self-stretch md:pr-72 flex flex-col justify-start items-start gap-6">
                <div className="self-stretch flex flex-col justify-start items-start gap-6">
                    <div className="self-stretch flex flex-col justify-start items-start gap-2">
                        <BadgeWhite badgeTitle={badgeTitle} />
                        <div className="self-stretch justify-start text-neutral-900 text-5xl font-semibold font-['Mona_Sans'] leading-[57.60px]">{heading}</div>
                    </div>
                </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-5">
                <div className="self-stretch inline-flex justify-start items-center gap-6 flex-wrap content-center">
                    {technologies.map((tech) => (
                        <TechnologyCard width={40} height={40} imageWidth={20} imageHeight={20} title={tech.title} image={tech.image} />
                    ))}
                </div>
            </div>
        </div>
    )
};