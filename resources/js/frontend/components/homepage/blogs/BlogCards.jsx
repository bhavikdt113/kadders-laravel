import { ArrowUpRight } from "../../../../common/icons/ArrowUpRight";

export const BlogsCards = ({ title, author, publishedDate, blogLink, image, isLast = false }) => {
    return (
        <div className={`self-stretch py-6 inline-flex justify-start items-center gap-6 ${!isLast ? 'border-b border-sky-900' : ''}`}>
            <img className="w-40 h-40 sm:w-40 sm:h-40  sm:w-40 sm:h-40  sm:w-40 sm:h-40  rounded-[10px]" src={image} />
            <div className="flex-1 inline-flex flex-col justify-start items-start gap-3">
                <div className="opacity-60 inline-flex justify-start items-center gap-1">
                    <div className="justify-center text-white text-xs font-medium font-['Mona_Sans'] leading-none">
                        {author}
                    </div>
                    <div className="w-5 h-5 p-2.5 flex justify-center items-center gap-2.5">
                        <div className="w-1 h-1 bg-white rounded-full" />
                    </div>
                    <div className="justify-center text-white text-xs font-medium font-['Mona_Sans'] leading-none">{publishedDate}</div>
                </div>
                <div className="self-stretch justify-start text-white text-xl font-medium font-['Mona_Sans'] leading-relaxed">{title}</div>
            </div>

            <a href={blogLink}>
                <div data-show-label="false" data-show-leading-icon="false" data-show-trailing-icon="true" data-size="btn_md" data-state="Default" data-veriant="Secondary" className="w-12 px-6 py-4 bg-white/10 rounded-2xl shadow-[0px_0px_0px_6px_rgba(255,255,255,0.16)] shadow-[0px_2px_1px_0px_rgba(0,117,189,0.20)] outline outline-1 outline-offset-[-1px] outline-sky-500 flex justify-center items-center gap-2 overflow-hidden hover:bg-white/20 transition-colors">
                    <ArrowUpRight height={20} width={20} />
                </div>
            </a>
        </div>
    )
};