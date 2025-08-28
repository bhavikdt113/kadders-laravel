export const BlogsCardsMobile = ({ title, author, publishedDate, blogLink, image }) => {
    const truncatedTitle = title.length > 55
        ? title.slice(0, 55) + "..."
        : title;

    return (
        <div className="w-full self-stretch py-6 border-b border-sky-950 inline-flex justify-start items-start gap-4">
            <img className="w-24 self-stretch rounded-[10px]" src={image} />
            <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                <div className="size- opacity-60 inline-flex justify-start items-center gap-1">
                    <div className="justify-center text-white text-[10px] font-medium font-['Inter'] tracking-tight">{author}</div>
                    <div className="size-5 p-2.5 flex justify-center items-center gap-2.5">
                        <div className="size-1 bg-white rounded-full" />
                    </div>
                    <div className="justify-center text-white text-[10px] font-medium font-['Inter'] tracking-tight">{publishedDate}</div>
                </div>
                <a href={blogLink}>
                    <div className="self-stretch justify-start text-white text-lg font-medium font-['Mona_Sans'] leading-relaxed hover:bg-white/20 transition-colors">{truncatedTitle}</div>
                </a>
            </div>
        </div>
    )
};