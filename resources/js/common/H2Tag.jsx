const H2Tag = ({ orderNumber, title }) => {
    return (
        <div className="self-stretch px-4 inline-flex justify-start items-start gap-2">
            <div className="justify-end text-neutral-900 text-xl font-medium font-['Mona_Sans'] leading-relaxed">{orderNumber}.</div>
            <div className="justify-end text-neutral-900 text-xl font-medium font-['Mona_Sans'] leading-relaxed">{title}</div>
        </div>
    );
}

export default H2Tag;