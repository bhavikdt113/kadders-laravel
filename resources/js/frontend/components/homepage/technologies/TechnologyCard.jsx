export const TechnologyCard = ({ title, image, width, height, imageWidth, imageHeight }) => {
    return (
        <div className={`w-40 xs:w-36 h-${height} p-[35px_40px_25px_40px] bg-neutral-50 rounded-2xl outline outline-1 outline-offset-[-1px] outline-zinc-100 inline-flex flex-col justify-center items-center`}>
            <img className="w-20 h-20 pb-4" height={imageHeight} width={imageWidth} src={`${image}`} />
            <div className="max-w-50 w-50 flex justify-center text-zinc-900 text-base font-normal font-['Mona_Sans'] leading-tight break-all">{title}</div>
        </div>
    )
};