export const HamburgerIcon = ({ className = "", height, width, viewBox = "0 0 24 24" }) => {
    return (
        <div data-svg-wrapper className={className}>
            <svg width={width} height={height} viewBox={viewBox} fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 12H21M3 6H21M3 18H15" stroke="#0C0D0D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </div>
    )
};