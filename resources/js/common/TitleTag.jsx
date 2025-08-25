const TitleTag = ({ title }) => {
    return (
        <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="self-stretch text-center justify-start text-neutral-900 text-6xl font-medium font-['Mona_Sans'] leading-[76.80px]">{title}</div>
        </div>
    )
}

export default TitleTag;