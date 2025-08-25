const PTag = ({ title }) => {
    return (
        <div className="self-stretch px-9 flex flex-col justify-center items-center gap-2">
            <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <div className="self-stretch justify-end text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">{title}</div>
            </div>
        </div>
    );
}

export default PTag;