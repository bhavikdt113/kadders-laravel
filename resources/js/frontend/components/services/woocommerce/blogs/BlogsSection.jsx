import { ServiceBlogCard } from "../../../../../common/ServiceBlogCard";
import { useArrayTranslation } from "../../../../../useArrayTranslation";

function BlogsSection() {
    const shopifyBlogs = useArrayTranslation("woocommerce_blogs");

    return (
        <div className="w-full p-20 relative bg-slate-900 rounded-[32px] inline-flex flex-col justify-center items-start gap-40 overflow-hidden">
            <div className="self-stretch inline-flex justify-start items-center gap-4">
                <div className="pr-36 inline-flex flex-col justify-start items-start gap-2">
                    <div className="size- px-3.5 py-1.5 bg-white/10 rounded-xl shadow-[0px_0px_0px_3px_rgba(0,0,0,0.05)] inline-flex justify-center items-center gap-2.5 overflow-hidden">
                        <div className="text-center justify-start text-zinc-100 text-xs font-semibold font-['Mona_Sans'] uppercase leading-none tracking-wider">Our blogs</div>
                    </div>
                    <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">News & Insights from our blog</div>
                    <div className="self-stretch opacity-60 justify-start text-zinc-100 text-xl font-normal font-['Mona_Sans'] leading-7">Empower your team with tools designed to streamline workflows and boost efficiency. Drive faster results and reach your goals with ease.</div>
                </div>
                <div data-show-label="true" data-show-leading-icon="false" data-show-trailing-icon="true" data-size="btn_lg" data-state="Default" data-veriant="Secondary" className="size- px-8 py-5 bg-white/10 rounded-2xl outline outline-1 outline-offset-[-1px] outline-sky-500 flex justify-center items-center gap-2 overflow-hidden">
                    <div className="justify-start text-sky-500 text-lg font-semibold font-['Mona_Sans'] leading-snug">View all blogs</div>
                    <div data-svg-wrapper className="relative">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.83325 14.1668L14.1666 5.8335M14.1666 5.8335H5.83325M14.1666 5.8335V14.1668" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </div>
                </div>
            </div>

            <div className="self-stretch inline-flex justify-start items-center gap-6">
                {shopifyBlogs.map((blog, index) =>
                    <ServiceBlogCard
                        title={blog.title}
                        author={blog.author}
                        publishedDate={blog.publishedDate}
                        blogLink={blog.blogLink}
                        image={blog.image}
                    />
                )}
            </div>
        </div>
    );
}

export default BlogsSection;