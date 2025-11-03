import BadgeDark from "../../../../common/badges/BadgeDark";
import { ArrowUpRight } from "../../../../common/icons/ArrowUpRight";
import { SecondaryButton } from "../../../../common/SecondaryButton";
import { useArrayTranslation } from "../../../../useArrayTranslation";
import { BlogsCards } from "./BlogCards";
import { BlogsCardsMobile } from "./BlogCardsMobile";

export const BlogsSection = () => {
    const badgeTitle = useArrayTranslation("blog_badge");
    const heading = useArrayTranslation("blog_heading");
    const description = useArrayTranslation("blog_desc");
    const viewAllBlogs = useArrayTranslation("view_all_blogs");
    const homePageBlogsUrl = useArrayTranslation("home_page_blogs_url");
    const mainBlog = useArrayTranslation("main_blog");
    const blogs = useArrayTranslation("blogs");
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    return (
        <div className="w-full p-5 lg:p-20 relative bg-slate-900 rounded-[32px] inline-flex flex-col justify-center items-start gap-10 lg:gap-20 overflow-hidden">
            <div className="self-stretch inline-flex justify-start items-center gap-4 flex flex-col lg:flex-row">
                <div className="flex-1 lg:pr-36 inline-flex flex-col justify-start items-start gap-2">
                    <BadgeDark badgeTitle={badgeTitle} />
                    <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">
                        {heading}
                    </div>
                    <div className="self-stretch opacity-60 justify-start text-zinc-100 text-xl font-normal font-['Mona_Sans'] leading-7">
                        {description}
                    </div>
                </div>

                <SecondaryButton
                    title={viewAllBlogs}
                    href={homePageBlogsUrl}
                    hasLink="true"
                />
            </div>

            <div className="hidden lg:block">
                <div className="self-stretch inline-flex justify-start items-center gap-6">
                    <div className="w-[40%] self-stretch p-8 rounded-3xl inline-flex flex-col justify-end items-end gap-6">
                        <img
                            className="self-stretch flex-1 rounded-[10px]"
                            src={cdnUrl + mainBlog.image}
                        />
                        <div className="self-stretch flex flex-col justify-start items-start gap-3">
                            <div className="opacity-60 inline-flex justify-start items-center gap-1">
                                <div className="justify-center text-white text-xs font-medium font-['Mona_Sans'] leading-none">
                                    {mainBlog.author}
                                </div>
                                <div className="w-5 h-5 p-2.5 flex justify-center items-center gap-2.5">
                                    <div className="w-1 h-1 bg-white rounded-full" />
                                </div>
                                <div className="justify-center text-white text-xs font-medium font-['Mona_Sans'] leading-none">
                                    {mainBlog.publishedDate}
                                </div>
                            </div>
                            <div className="self-stretch justify-start text-white text-xl font-medium font-['Mona_Sans'] leading-relaxed">
                                {mainBlog.title}
                            </div>
                        </div>
                        <div
                            data-show-label="false"
                            data-show-leading-icon="false"
                            data-show-trailing-icon="true"
                            data-size="btn_md"
                            data-state="Default"
                            data-veriant="Secondary"
                            className="w-12 px-6 py-4 bg-white/10 rounded-2xl shadow-[0px_0px_0px_6px_rgba(255,255,255,0.16)] shadow-[0px_2px_1px_0px_rgba(0,117,189,0.20)] outline outline-1 outline-offset-[-1px] outline-sky-500 inline-flex justify-center items-center gap-2 overflow-hidden hover:bg-white/20 transition-colors"
                        >
                            <a href={mainBlog.blogLink}>
                                <ArrowUpRight height={20} width={20} />
                            </a>
                        </div>
                    </div>
                    <div className="flex-1 px-8 inline-flex flex-col justify-center items-start">
                        {blogs.map((blog) => (
                            <BlogsCards
                                title={blog.title}
                                author={blog.author}
                                publishedDate={blog.publishedDate}
                                blogLink={blog.blogLink}
                                image={cdnUrl + blog.image}
                                isLast={blog.isLast}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <div className="lg:hidden">
                {blogs.map((blog) => (
                    <BlogsCardsMobile
                        title={blog.title}
                        author={blog.author}
                        publishedDate={blog.publishedDate}
                        blogLink={blog.blogLink}
                        image={cdnUrl + blog.image}
                    />
                ))}
            </div>

            <div className="lg:hidden max-sm:pt-8">
                <a href="#">
                    <div
                        data-show-label="true"
                        data-show-leading-icon="false"
                        data-show-trailing-icon="true"
                        data-size="btn_lg"
                        data-state="Default"
                        data-veriant="Secondary"
                        className="px-8 py-5 bg-white/10 rounded-2xl outline outline-1 outline-offset-[-1px] outline-sky-500 flex justify-center items-center gap-2 overflow-hidden"
                    >
                        <div className="justify-start text-sky-500 text-lg font-semibold font-['Mona_Sans'] leading-snug">
                            {viewAllBlogs}
                        </div>
                        <a href="#">
                            <ArrowUpRight height={20} width={20} />
                        </a>
                    </div>
                </a>
            </div>
        </div>
    );
};
