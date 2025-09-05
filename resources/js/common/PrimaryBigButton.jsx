export const PrimaryBigButton = ({ title, href, target = "_self", buttonFull = false }) => {
    return (
        <a href={href} target={target} className={`${buttonFull ? 'w-full' : ''}`}>
            <button data-show-label="true" data-show-leading-icon="false" data-show-trailing-icon="false" data-size="btn_lg" data-state="Default" data-veriant="Default" className={`cursor-pointer px-8 py-5 bg-sky-500 rounded-2xl shadow-[0px_0px_0px_6px_rgba(255,255,255,0.16)] shadow-[0px_2px_1px_0px_rgba(0,117,189,0.20)] inline-flex justify-center items-center gap-2 overflow-hidden hover:bg-sky-600 transition-colors ${buttonFull ? 'w-full' : ''}`}>
                <div className="justify-start text-white text-lg font-semibold font-['Mona_Sans'] leading-snug">{title}</div>
            </button>
        </a>
    )
};