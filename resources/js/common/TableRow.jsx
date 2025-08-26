const TableRow = ({ children, roundTop = false, roundBottom = false }) => (
    <div className={`self-stretch bg-white border-b border-zinc-100 inline-flex justify-start items-start ${roundTop ? "rounded-t-2xl" : ""} ${roundBottom ? "rounded-b-2xl" : ""}`}>
        {children}
    </div>
);

export default TableRow;