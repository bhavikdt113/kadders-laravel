export const FinanceIcon = ({ className = "", height, width, viewbox = "0 0 32 32" }) => {
    return (
        <div data-svg-wrapper className={className}>
            <svg width={width} height={height} viewBox={`${viewbox}`} fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_1109_17750)">
                    <path d="M29.7143 25.1426H2.28568C1.6545 25.1426 1.14282 25.6543 1.14282 26.2854V29.714C1.14282 30.3452 1.6545 30.8569 2.28568 30.8569H29.7143C30.3454 30.8569 30.8571 30.3452 30.8571 29.714V26.2854C30.8571 25.6543 30.3454 25.1426 29.7143 25.1426Z" stroke="white" stroke-width="2.28571" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M4.57129 12.5713V25.1427M10.2856 12.5713V25.1427M15.9999 12.5713V25.1427M21.7141 12.5713V25.1427M27.4284 12.5713V25.1427" stroke="white" stroke-width="2.28571" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M29.5085 12.5713H2.49133C1.21133 12.5713 0.662762 11.177 1.66848 10.5141L15.177 1.66842C15.4265 1.5217 15.7105 1.44434 15.9999 1.44434C16.2893 1.44434 16.5734 1.5217 16.8228 1.66842L30.3313 10.5141C31.337 11.177 30.7885 12.5713 29.5085 12.5713Z" stroke="#0392EA" stroke-width="2.28571" stroke-linecap="round" stroke-linejoin="round" />
                </g>
                <defs>
                    <clipPath id="clip0_1109_17750">
                        <rect width="32" height="32" fill="white" />
                    </clipPath>
                </defs>
            </svg>
        </div>
    )
};