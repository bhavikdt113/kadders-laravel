import { ArrowUpRight } from "./icons/ArrowUpRight";

export const ServiceBlogCard = ({ title, author, publishedDate, blogLink, image }) => {
    return (
        <div className="h-[570px] p-4 rounded-3xl inline-flex flex-col justify-end items-end gap-6">
            <img className="h-full rounded-[10px]" src={image} />
            <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <div className="size- opacity-60 inline-flex justify-start items-center gap-1">
                    <div className="justify-center text-white text-xs font-medium font-['Mona_Sans'] leading-none">{author}</div>
                    <div data-svg-wrapper>
                        <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="10.3333" cy="10" r="2" fill="white" />
                        </svg>
                    </div>
                    <div className="justify-center text-white text-xs font-medium font-['Mona_Sans'] leading-none">{publishedDate}</div>
                </div>
                <div className="self-stretch justify-start text-white text-lg font-medium font-['Mona_Sans'] leading-relaxed">{title}</div>
            </div>
            <div data-show-label="false" data-show-leading-icon="false" data-show-trailing-icon="true" data-size="btn_md" data-state="Default" data-veriant="Secondary" className="w-12 px-6 py-4 bg-white/10 rounded-2xl shadow-[0px_0px_0px_6px_rgba(255,255,255,0.16)] shadow-[0px_2px_1px_0px_rgba(0,117,189,0.20)] outline outline-1 outline-offset-[-1px] outline-sky-500 inline-flex justify-center items-center gap-2 overflow-hidden">
                <a href={blogLink}>
                    <ArrowUpRight height={20} width={20} />
                </a>
            </div>
        </div>
    )
};