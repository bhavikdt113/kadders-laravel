export const EstateIcon = ({ className = "", height, width, viewbox = "0 0 32 32" }) => {
    return (
        <div data-svg-wrapper className={className}>
            <svg width={width} height={height} viewBox={`${viewbox}`} fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.66675 21.3333C5.77132 21.3333 6.66675 20.1394 6.66675 18.6667C6.66675 17.1939 5.77132 16 4.66675 16C3.56218 16 2.66675 17.1939 2.66675 18.6667C2.66675 20.1394 3.56218 21.3333 4.66675 21.3333Z" stroke="#0392EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M4.66675 21.3335V29.3335" stroke="#0392EA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M28.0001 29.3333V9.97996C28.0001 8.51596 28.0001 7.78529 27.5787 7.16663C27.1587 6.54929 26.3841 6.14396 24.8334 5.33196L22.8601 4.29996C20.4281 3.02529 19.2107 2.38796 18.2734 2.78263C17.3334 3.17729 17.3334 4.32663 17.3334 6.62263V12M29.3334 29.3333H2.66675M28.0001 10.6666H25.3334M28.0001 14.6666H25.3334M28.0001 18.6666H25.3334" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M15.3334 17.3333H16.6667M15.3334 21.3333H16.6667M10.6667 17.3333C10.6667 14.8187 10.6667 13.5627 11.4481 12.7813C12.2294 12 13.4854 12 16.0001 12C18.5147 12 19.7707 12 20.5521 12.7813C21.3334 13.5627 21.3334 14.8187 21.3334 17.3333V29.3333H10.6667V17.3333Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </div>
    )
};