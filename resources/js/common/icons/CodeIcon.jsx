export const CodeIcon = ({ className = "", stroke = "white", height, width }) => {
    return (
        <div data-svg-wrapper className={className}>
            <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 17L22 12L17 7M7 7L2 12L7 17M14 3L10 21" stroke={stroke} stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </div>
    )
}