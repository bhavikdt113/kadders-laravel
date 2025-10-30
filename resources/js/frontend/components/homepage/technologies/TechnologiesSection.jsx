import { useState, useEffect } from "react";
import BadgeWhite from "../../../../common/badges/BadgeWhite";
import { useArrayTranslation } from "../../../../useArrayTranslation";
import { TechnologyCard } from "./TechnologyCard";

export const TechnologiesSection = () => {
    const badgeTitle = useArrayTranslation("tech_badge");
    const heading = useArrayTranslation("tech_heading");
    const cdnUrl = import.meta.env.VITE_CDN_URL;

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

    const [showAll, setShowAll] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    const VISIBLE_COUNT = 8;

    // Detect screen size
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    // Show all on desktop, toggle on mobile
    const visibleTechnologies =
        isMobile && !showAll
            ? technologies.slice(0, VISIBLE_COUNT)
            : technologies;

    return (
        <div className="self-stretch max-sm:px-1 px-10 py-48 bg-white inline-flex flex-col justify-start items-start gap-20">
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
                <div className="self-stretch flex flex-col justify-start items-start gap-6">
                    <div className="self-stretch flex flex-col justify-start items-start gap-2">
                        <BadgeWhite badgeTitle={badgeTitle} />
                        <div className="self-stretch justify-start text-neutral-900 text-5xl font-semibold font-['Mona_Sans'] leading-[57.60px]">
                            {heading}
                        </div>
                    </div>
                </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-5">
                <div className="self-stretch flex flex-col justify-start items-center gap-6 flex-wrap content-center">
                    <div className="self-stretch inline-flex justify-start items-center gap-6 flex-wrap content-center">
                        {visibleTechnologies.map((tech, index) => (
                            <TechnologyCard
                                key={index}
                                width={40}
                                height={40}
                                imageWidth={20}
                                imageHeight={20}
                                title={tech.title}
                                image={cdnUrl + tech.image}
                            />
                        ))}
                    </div>

                    {/* Only show button on mobile */}
                    {isMobile && technologies.length > VISIBLE_COUNT && (
                        <div
                            onClick={() => setShowAll(!showAll)}
                            className="w-full px-6 py-4 rounded-2xl inline-flex justify-center items-center gap-2 overflow-hidden cursor-pointer"
                        >
                            <div className="text-sky-500 text-lg font-semibold font-['Mona_Sans'] leading-snug">
                                {showAll ? "View Less" : "View All"}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
