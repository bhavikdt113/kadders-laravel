export const TwitterIcon = ({ className = "", height, width }) => {
    return (
        <div data-svg-wrapper className={className}>
            <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.85125 12.2092L12.8196 17.5H18.6529L12.1046 8.76833L17.5529 2.5H15.3446L11.0804 7.405L7.40291 2.5H1.56958L7.82791 10.8458L2.04458 17.5H4.25291L8.85125 12.2092ZM13.6529 15.8333L4.90291 4.16667H6.56958L15.3196 15.8333H13.6529Z" fill="white" />
            </svg>
        </div>
    )
};