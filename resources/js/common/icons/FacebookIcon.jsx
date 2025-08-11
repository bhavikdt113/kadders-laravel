export const FacebookIcon = ({ className = "", height, width }) => {
    return (
        <div data-svg-wrapper className={className}>
            <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.5558 10.0003C18.5558 5.40033 14.8225 1.66699 10.2225 1.66699C5.62249 1.66699 1.88916 5.40033 1.88916 10.0003C1.88916 14.0337 4.75583 17.392 8.55583 18.167V12.5003H6.88916V10.0003H8.55583V7.91699C8.55583 6.30866 9.86416 5.00033 11.4725 5.00033H13.5558V7.50033H11.8892C11.4308 7.50033 11.0558 7.87533 11.0558 8.33366V10.0003H13.5558V12.5003H11.0558V18.292C15.2642 17.8753 18.5558 14.3253 18.5558 10.0003Z" fill="white" />
            </svg>
        </div>
    )
};