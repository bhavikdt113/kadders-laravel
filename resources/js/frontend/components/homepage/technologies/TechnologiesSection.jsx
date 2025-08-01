import BadgeWhite from "../../../../common/badges/BadgeWhite";
import { TechnologyCard } from "./TechnologyCard";

export const TechnologiesSection = () => {
    const frontend = [
        { title: "HTML", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "CSS", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Bootstrap 5", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Tailwind", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Figma", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "ReactNative", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "ReactJs", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "VueJS", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Remix", image: "/assets/images/technologies/tech-python.jpg" },
    ];

    const backend = [
        { title: "Node", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "PHP", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Laravel", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Yii2", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "CodeIgnitor", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Python", image: "/assets/images/technologies/tech-python.jpg" },
    ];

    const ecomm = [
        { title: "Shopify", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Woo-commerce", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Odoo", image: "/assets/images/technologies/tech-python.jpg" },
    ];

    const cms = [
        { title: "Wordpress", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Silverstripe", image: "/assets/images/technologies/tech-python.jpg" },
    ];

    const dbms = [
        { title: "MySQL", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "MongoDB", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "PostgreSQL", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "SQlite", image: "/assets/images/technologies/tech-python.jpg" },
    ];

    const cloud = [
        { title: "AWS", image: "/assets/images/technologies/tech-python.jpg" },
    ];

    const other = [
        { title: "Docker", image: "/assets/images/technologies/tech-python.jpg" },
    ];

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
                        <BadgeWhite badgeTitle="Technologies We Use" />
                        <div className="self-stretch justify-start text-neutral-900 text-5xl font-semibold font-['Mona_Sans'] leading-[57.60px]">Our tech stack is the ladder to your digital future.</div>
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