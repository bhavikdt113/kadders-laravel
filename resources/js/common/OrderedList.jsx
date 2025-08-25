const OrderedList = ({ items, listType = "list-disc" }) => {
    return (
        <div className="self-stretch flex flex-col justify-start items-start gap-3">
            <div className="self-stretch px-9 flex flex-col justify-center items-center gap-2">
                <ul className="self-stretch justify-end text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight pl-5">
                    {items.map((item, index) => (
                        <li key={index} className={listType}>{item}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default OrderedList;