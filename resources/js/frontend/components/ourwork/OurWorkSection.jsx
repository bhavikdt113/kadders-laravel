import { useState } from "react";
import BadgeWhite from "../../../common/badges/BadgeWhite";
import { useArrayTranslation } from "../../../useArrayTranslation";

export const OurWorkSection = () => {
    const TABS = useArrayTranslation("our_work_tabs");
    const PROJECTS = useArrayTranslation("our_work_projects");
    const [activeTab, setActiveTab] = useState("All");
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    const filteredProjects =
        activeTab === "All"
            ? PROJECTS
            : PROJECTS.filter((p) => p.tags.includes(activeTab));

    return (
        <div className="w-full px-5 lg:px-10 flex flex-col items-center gap-10">
            {/* === Header Section === */}
            <div class="w-full px-5 lg:px-72 py-20 inline-flex flex-col justify-start items-center gap-6">
                <div class="flex flex-col justify-start items-center gap-4">
                    <BadgeWhite badgeTitle="Our Work" />
                    <div class="self-stretch flex flex-col justify-start items-start gap-4">
                        <div class="self-stretch text-center justify-start text-neutral-900 text-6xl font-medium font-['Mona_Sans'] leading-[76.80px]">
                            Let's take a closer look at <br />
                            our projects
                        </div>
                        <div class="self-stretch text-center justify-start text-neutral-500 text-xl font-normal font-['Mona_Sans'] leading-loose">
                            A showcase of strategy, design, and technology that
                            drives real impact for our clients.
                        </div>
                    </div>
                </div>
            </div>

            {/* === Tabs === */}
            <div className="size- p-2 bg-neutral-50 rounded-[20px] outline outline-1 outline-offset-[-0.50px] outline-zinc-100 inline-flex max-sm:flex-col justify-start items-center overflow-hidden">
                {TABS.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`self-stretch px-10 py-4 inline-flex flex-col justify-center items-center  gap-2.5 ${
                            activeTab === tab
                                ? "bg-white rounded-2xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.12)] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.08)]"
                                : "text-zinc-400 hover:text-neutral-700"
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* === Projects Grid === */}
            <div className="grid md:grid-cols-2 gap-8 w-full">
                {filteredProjects.map((project) => (
                    <div
                        key={project.id}
                        className="p-6 bg-stone-50 rounded-[32px] shadow hover:shadow-lg transition-all duration-300 flex flex-col gap-4"
                    >
                        <div className="self-stretch py-14 flex flex-col justify-center items-center gap-2.5">
                            <img
                                src={cdnUrl + project.image}
                                alt={project.title}
                                className="w-[476px] h-80 rounded-xl shadow-[0px_4px_24px_0px_rgba(0,0,0,0.25)] outline outline-4 outline-white shadow"
                            />
                        </div>

                        <h3 className="text-2xl font-medium text-neutral-900">
                            <a
                                href={project.link}
                                className="cursor-pointer hover:underline"
                                target="_new"
                            >
                                {project.title}
                            </a>
                        </h3>
                        <p className="text-neutral-500">
                            {project.description}
                        </p>

                        <div class="size- inline-flex justify-start items-start gap-4">
                            {project.tags.map((tag) => (
                                <div
                                    key={tag}
                                    class="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] flex justify-center items-center gap-2.5 overflow-hidden"
                                >
                                    <div class="text-center justify-start text-sky-500 text-base font-medium font-['Mona_Sans'] leading-snug">
                                        {tag}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
