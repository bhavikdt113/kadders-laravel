import BadgeDark from "../../../../../common/badges/BadgeDark";
import { SecondaryButton } from "../../../../../common/SecondaryButton";
import { ServiceBlogCard } from "../../../../../common/ServiceBlogCard";
import { useArrayTranslation } from "../../../../../useArrayTranslation";

function BlogsSection() {
    const badgeTitle = useArrayTranslation("woocommerce_blog_badge");
    const heading = useArrayTranslation("woocommerce_blog_heading");
    const description = useArrayTranslation("woocommerce_blog_desc");
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    const wooBlogs = useArrayTranslation("woocommerce_blogs");
    const viewAllBlogs = useArrayTranslation("view_all_blogs");
    const wooBlogsUrl = useArrayTranslation("woocommerce_blogs_url");

    return (
        <div className="w-full p-5 lg:p-20 relative bg-slate-900 rounded-[32px] inline-flex flex-col justify-center items-start gap-40 overflow-hidden">
            <div className="self-stretch inline-flex justify-start items-center gap-4">
                <div className="lg:pr-36 inline-flex flex-col justify-start items-start gap-2">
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
                    href={wooBlogsUrl}
                    hasLink="true"
                />
            </div>

            <div className="self-stretch flex flex-col md:flex-row justify-start items-center gap-6">
                {wooBlogs.map((blog, index) => (
                    <ServiceBlogCard
                        title={blog.title}
                        author={blog.author}
                        publishedDate={blog.publishedDate}
                        blogLink={blog.blogLink}
                        image={cdnUrl + blog.image}
                    />
                ))}
            </div>
        </div>
    );
}

export default BlogsSection;
