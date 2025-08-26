const TableCell = ({ children }) => (
    <div
        className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5"
    >
        <div className="flex-1 justify-start font-['Mona_Sans'] leading-normal tracking-tight text-neutral-950 text-base font-normal" >
            {children}
        </div>
    </div>
);
export default TableCell;