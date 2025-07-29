export const ChevronDown = ({ className = "", height, width }) => {
    return (
        <div className={className}>
            <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.60522 8L10.6052 13L15.6052 8" stroke="#0C0D0D" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </div>
    )
};