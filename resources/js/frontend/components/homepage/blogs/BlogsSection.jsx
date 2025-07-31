import { ArrowUpRight } from "../../../../common/icons/ArrowUpRight";
import { BlogsCards } from "./BlogCards";

export const BlogsSection = () => {
    const blogs = [
        {
            title: "Explore the Top 5 Web Development Trends for 2025 as the digital landscape evolves.",
            author: "Vihaan Chaudhry",
            publishedDate: "12 Nov. 2024",
            blogLink: "#",
            image: "/assets/images/blog-1.jpg"
        },
        {
            title: "Mobile-First Design: Why It Matters More Than Ever",
            author: "Ishita Batra",
            publishedDate: "15 Nov. 2024",
            blogLink: "#",
            image: "/assets/images/blog-2.jpg"
        },
        {
            title: "Building Brand Credibility Through Content & Strategy",
            author: "Dev Kapoor",
            publishedDate: "24 Nov. 2024",
            blogLink: "#",
            image: "/assets/images/blog-3.jpg"
        },
    ];
    return (
        <div className="w-full p-20 relative bg-slate-900 rounded-[32px] inline-flex flex-col justify-center items-start gap-20 overflow-hidden">
            <div className="w-full h-[2088.22px] left-[1836.22px] top-[-1040px] absolute origin-top-left rotate-90 bg-blend-luminosity blur-[52.85px]" />
            <div className="self-stretch inline-flex justify-start items-center gap-4">
                <div className="flex-1 pr-36 inline-flex flex-col justify-start items-start gap-2">
                    <div className="px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] inline-flex justify-center items-center gap-2.5 overflow-hidden">
                        <div className="text-center justify-start text-zinc-100 text-sm font-semibold font-['Mona_Sans'] uppercase leading-tight tracking-widest">Our blogs</div>
                    </div>
                    <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">News & Insights from our blog</div>
                    <div className="self-stretch opacity-60 justify-start text-zinc-100 text-xl font-normal font-['Mona_Sans'] leading-7">Empower your team with tools designed to streamline workflows and boost efficiency. Drive faster results and reach your goals with ease.</div>
                </div>
                <div data-show-label="true" data-show-leading-icon="false" data-show-trailing-icon="true" data-size="btn_lg" data-state="Default" data-veriant="Secondary" className="px-8 py-5 bg-white/10 rounded-2xl outline outline-1 outline-offset-[-1px] outline-sky-500 flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-sky-500 text-lg font-semibold font-['Mona_Sans'] leading-snug">View all blogs</div>
                    <a href="#"><ArrowUpRight height={20} width={20} /></a>
                </div>
            </div>
            <div className="self-stretch inline-flex justify-start items-center gap-6">
                <div className="w-[40%] self-stretch p-8 rounded-3xl inline-flex flex-col justify-end items-end gap-6">
                    <img className="self-stretch flex-1 rounded-[10px]" src="/assets/images/blog-1.jpg" />
                    <div className="self-stretch flex flex-col justify-start items-start gap-3">
                        <div className="opacity-60 inline-flex justify-start items-center gap-1">
                            <div className="justify-center text-white text-xs font-medium font-['Mona_Sans'] leading-none">Ayaan Devarajan</div>
                            <div className="w-5 h-5 p-2.5 flex justify-center items-center gap-2.5">
                                <div className="w-1 h-1 bg-white rounded-full" />
                            </div>
                            <div className="justify-center text-white text-xs font-medium font-['Mona_Sans'] leading-none">24 Nov. 2024</div>
                        </div>
                        <div className="self-stretch justify-start text-white text-xl font-medium font-['Mona_Sans'] leading-relaxed">Explore the Top 5 Web Development Trends for 2025 as the digital landscape evolves.</div>
                    </div>
                    <div data-show-label="false" data-show-leading-icon="false" data-show-trailing-icon="true" data-size="btn_md" data-state="Default" data-veriant="Secondary" className="w-12 px-6 py-4 bg-white/10 rounded-2xl shadow-[0px_0px_0px_6px_rgba(255,255,255,0.16)] shadow-[0px_2px_1px_0px_rgba(0,117,189,0.20)] outline outline-1 outline-offset-[-1px] outline-sky-500 inline-flex justify-center items-center gap-2 overflow-hidden">
                        <a href="#"><ArrowUpRight height={20} width={20} /></a>
                    </div>
                </div>
                <div className="flex-1 px-8 inline-flex flex-col justify-center items-start">
                    {blogs.map((blog) => (
                        <BlogsCards
                            title={blog.title}
                            author={blog.author}
                            publisedDate={blog.publishedDate}
                            blogLink={blog.blogLink}
                            image={blog.image}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
};