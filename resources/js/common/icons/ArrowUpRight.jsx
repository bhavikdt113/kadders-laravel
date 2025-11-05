export const ArrowUpRight = ({ className = "", height, width, stroke="white" }) => {
    return (
        <div data-svg-wrapper className={className}>
            <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.83337 14.1667L14.1667 5.83337M14.1667 5.83337H5.83337M14.1667 5.83337V14.1667" stroke={stroke} stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </div>
    )
};