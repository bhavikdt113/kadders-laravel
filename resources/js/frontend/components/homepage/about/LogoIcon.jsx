import React from 'react';

const LogoIcon = () => {
    return (
        <div
            className="absolute"
            style={{
                width: '110.417px',
                height: '110.417px',
                transform: 'rotate(-14.804deg)',
                left: '190px',
                top: '124px',
                filter: 'drop-shadow(0 14px 24px rgba(0, 0, 0, 0.08))'
            }}
            role="img"
            aria-label="Kadders company logo"
        >
            <svg width="159" height="161" viewBox="0 0 159 161" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g>
                    <g filter="url(#filter1_di_492_8079)">
                        <circle cx="79.4824" cy="67.4824" r="55.2085" transform="rotate(-14.8041 79.4824 67.4824)" fill="#0392EA" />
                    </g>
                    <path d="M64.9804 61.4444L55.7201 64.3728L62.3927 49.7289L64.9804 61.4444Z" fill="#58BFFF" />
                    <path d="M85.356 65.8689L72.8188 93.2352L63.1558 49.4875L85.356 65.8689Z" fill="white" />
                    <path d="M83.5096 63.3792L70.3008 53.5764L73.8314 45.7573L94.7459 39L83.5096 63.3792Z" fill="#58BFFF" />
                    <path d="M84.9828 68.7446L77.5186 85.0943L83.8168 89.8052L104.789 83.3074L84.9828 68.7446Z" fill="#58BFFF" />
                </g>
                <defs>
                    <filter id="filter0_d_492_8079" x="0.260376" y="2.26038" width="158.444" height="158.444" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                        <feFlood flood-opacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feOffset dy="14" />
                        <feGaussianBlur stdDeviation="12" />
                        <feComposite in2="hardAlpha" operator="out" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0" />
                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_492_8079" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_492_8079" result="shape" />
                    </filter>
                    <filter id="filter1_di_492_8079" x="10.2604" y="2.26038" width="138.444" height="138.444" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                        <feFlood flood-opacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feOffset dy="4" />
                        <feGaussianBlur stdDeviation="7" />
                        <feComposite in2="hardAlpha" operator="out" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0" />
                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_492_8079" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_492_8079" result="shape" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <feMorphology radius="1.60025" operator="erode" in="SourceAlpha" result="effect2_innerShadow_492_8079" />
                        <feOffset dx="6.40098" dy="11.2017" />
                        <feGaussianBlur stdDeviation="7.04108" />
                        <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
                        <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0" />
                        <feBlend mode="normal" in2="shape" result="effect2_innerShadow_492_8079" />
                    </filter>
                </defs>
            </svg>
        </div>
    );
};

export default LogoIcon;
