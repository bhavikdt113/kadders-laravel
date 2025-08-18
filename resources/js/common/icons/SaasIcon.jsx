export const SaasIcon = ({ className = "", height, width, viewbox = "0 0 32 32" }) => {
    return (
        <div data-svg-wrapper className={className}>
            <svg width={width} height={height} viewBox={`${viewbox}`} fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.84609 28L26.1538 28C27.1734 28 28 27.1734 28 26.1538L28 5.84609C28 4.82648 27.1734 3.99993 26.1538 3.99993L5.84609 3.99993C4.82648 3.99993 3.99993 4.82648 3.99993 5.84609L3.99993 26.1538C3.99993 27.1734 4.82648 28 5.84609 28Z" stroke="white" stroke-width="1.84616" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M8.61536 8.61523H12.3077M8.61536 13.2306H16.9231M24.3077 13.2306L18.7692 22.4614L12.3077 18.7691L8.61536 24.3076" stroke="#0392EA" stroke-width="1.84616" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </div>
    )
};