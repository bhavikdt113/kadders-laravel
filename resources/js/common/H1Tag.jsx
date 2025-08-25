const H1Tag = ({ orderNumber, title }) => {
    return (
        <div className="self-stretch inline-flex justify-start items-start gap-2">
            <div className="w-4 justify-end text-neutral-900 text-3xl font-medium font-['Mona_Sans'] leading-10">{orderNumber}.</div>
            <div className="justify-end text-neutral-900 text-3xl font-medium font-['Mona_Sans'] leading-10 pl-2">{title}</div>
        </div>
    );
}

export default H1Tag;