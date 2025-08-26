const TableHeadCell = ({ children }) => (
    <div className="flex-1 px-6 py-4 flex justify-start items-center gap-2.5">
        <div className="justify-start text-black-900 text-sm font-medium font-['Mona_Sans'] leading-none">{children}</div>
    </div>
);
export default TableHeadCell;