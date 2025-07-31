import { TechnologyCard } from "./TechnologyCard";

export const TechnologiesSection = () => {
    const technologies = [
        { title: "HTML", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "CSS", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Bootstrap 5", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Tailwind", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Figma", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "ReactNative", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "ReactJs", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "VueJS", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Remix", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Node", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "PHP", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Laravel", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Yii2", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "CodeIgnitor", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Wordpress", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Shopify", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Python", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "AWS", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Docker", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "MySQL", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "MongoDB", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "PostgreSQL", image: "/assets/images/technologies/tech-python.jpg" },
        { title: "Sqlite", image: "/assets/images/technologies/tech-python.jpg" },
    ];
    return (
        <div className="self-stretch md:px-20 py-48 bg-white inline-flex flex-col justify-start items-start gap-20">
            <div className="self-stretch md:pr-72 flex flex-col justify-start items-start gap-6">
                <div className="self-stretch flex flex-col justify-start items-start gap-6">
                    <div className="self-stretch flex flex-col justify-start items-start gap-2">
                        <div className="px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] inline-flex justify-center items-center gap-2.5 overflow-hidden">
                            <div className="text-center justify-start text-neutral-500 text-sm font-semibold font-['Mona_Sans'] uppercase leading-tight tracking-widest">Technologies we use</div>
                        </div>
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