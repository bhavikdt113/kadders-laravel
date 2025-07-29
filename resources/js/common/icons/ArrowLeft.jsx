export const ArrowLeft = ({ className = "", height, width }) => {
    return (
        <div data-svg-wrapper className={className}>
            <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M61.2727 39H16.7273M16.7273 39L39 61.2727M16.7273 39L39 16.7273" stroke="white" stroke-width="4.51613" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </div>
    )
};