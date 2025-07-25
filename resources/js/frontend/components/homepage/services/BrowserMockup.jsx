import React from 'react';

export const BrowserMockup = () => {
    return (
        <div className="flex overflow-hidden relative flex-col gap-2.5 items-start rounded-3xl w-[598px] max-md:w-full max-md:max-w-[500px] max-sm:w-full max-sm:max-w-full">
            <div className="relative self-stretch rounded-3xl bg-slate-900 h-[566px] max-sm:h-[300px]" />

            {/* Background blur effects */}
            <div className="absolute inset-0 pointer-events-none">
                <svg width="439" height="359" viewBox="0 0 439 359" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute top-0 left-0">
                    <g opacity="0.4" filter="url(#filter0_f_blur1)">
                        <circle cx="384" cy="-25" r="163" fill="#0392EA" />
                    </g>
                    <defs>
                        <filter id="filter0_f_blur1" x="0.300003" y="-408.7" width="767.4" height="767.4" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                            <feFlood floodOpacity="0" result="BackgroundImageFix" />
                            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                            <feGaussianBlur stdDeviation="110.35" result="effect1_foregroundBlur" />
                        </filter>
                    </defs>
                </svg>

                <svg width="482" height="343" viewBox="0 0 482 343" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 left-0">
                    <g opacity="0.4" filter="url(#filter0_f_blur2)">
                        <circle cx="98" cy="384" r="163" fill="#58BFFF" />
                    </g>
                    <defs>
                        <filter id="filter0_f_blur2" x="-285.7" y="0.300003" width="767.4" height="767.4" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                            <feFlood floodOpacity="0" result="BackgroundImageFix" />
                            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                            <feGaussianBlur stdDeviation="110.35" result="effect1_foregroundBlur" />
                        </filter>
                    </defs>
                </svg>
            </div>

            {/* Browser window mockup */}
            <article className="flex absolute flex-col items-start bg-white rounded-2xl shadow-md bottom-[-144.048px] right-[-221.609px] w-[675px]">
                {/* Browser header */}
                <header className="flex relative flex-col gap-1 justify-center items-start px-2 py-3.5 border-solid bg-zinc-50 border-b-[0.337px] border-b-neutral-400 border-b-opacity-30 h-[34px] w-[675px]">
                    <div className="flex relative justify-between items-center self-stretch">
                        <div className="flex relative gap-4 items-center">
                            {/* Traffic lights */}
                            <div className="flex relative gap-1.5 items-start" role="presentation">
                                <div className="relative w-2 h-2 bg-red-400 rounded-lg border-red-500 border-solid border-[0.34px]" aria-label="Close button" />
                                <div className="relative w-2 h-2 bg-amber-300 rounded-lg border-orange-400 border-solid border-[0.34px]" aria-label="Minimize button" />
                                <div className="relative w-2 h-2 bg-green-400 rounded-lg border-green-600 border-solid border-[0.34px]" aria-label="Maximize button" />
                            </div>

                            {/* Browser controls */}
                            <div className="flex relative gap-5 items-start">
                                <div className="relative w-3 h-[9px]">
                                    <div className="absolute top-0 left-0 shrink-0 w-3 bg-white rounded-sm border-solid border-[0.794px] border-neutral-500 h-[9px]" />
                                </div>
                                <nav className="flex gap-2" aria-label="Browser navigation">
                                    <button className="p-1" aria-label="Go back">
                                        <svg width="30" height="11" viewBox="0 0 30 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M5.65876 1.33069L1.40771 5.58173L5.65876 9.83277" stroke="#737373" strokeWidth="0.850208" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M24.3632 1.33069L28.6143 5.58173L24.3632 9.83277" stroke="#737373" strokeOpacity="0.5" strokeWidth="0.850208" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                </nav>
                            </div>
                        </div>

                        {/* Address bar */}
                        <div className="flex relative flex-col gap-1 items-start py-1 pr-20 pl-1 rounded-sm bg-zinc-100 w-[229px]">
                            <div className="flex relative justify-between items-center h-[5px] w-[209px]">
                                <button aria-label="Add bookmark">
                                    <svg width="6" height="6" viewBox="0 0 6 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <rect x="0.398193" y="0.506348" width="4.71762" height="4.71762" rx="2.35881" fill="#F2F2F2" stroke="#737373" strokeWidth="0.336973" />
                                        <path d="M1.63989 2.83533L3.87455 2.83533" stroke="#737373" strokeWidth="0.336973" strokeLinecap="round" />
                                        <path d="M2.75708 1.7478L2.75708 3.98246" stroke="#737373" strokeWidth="0.336973" strokeLinecap="round" />
                                    </svg>
                                </button>
                                <div className="flex relative shrink-0 gap-1 items-center w-[130px]">
                                    <div className="relative shrink-0 h-1 w-[3px]">
                                        <div className="absolute left-0 top-0.5 shrink-0 h-0.5 rounded-none bg-neutral-400 w-[3px]" />
                                        <div className="absolute top-0 left-0 shrink-0 w-0.5 rounded-sm border-solid border-[0.337px] border-neutral-400 h-[3px]" />
                                    </div>
                                    <span className="relative shrink-0 h-1 text-xs font-medium tracking-normal leading-6 text-neutral-600 w-[74px]">
                                        kadders.com
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Window controls */}
                        <div className="flex relative justify-between items-center w-14">
                            <button className="relative shrink-0 w-1.5 h-1.5" aria-label="Minimize window">
                                <div className="absolute top-0 left-0 shrink-0 w-1.5 h-1.5 bg-white rounded border-solid border-[0.48px] border-neutral-500" />
                            </button>
                            <button className="relative shrink-0 h-[7px] w-[5px]" aria-label="Restore window">
                                <div className="absolute left-0 top-0.5 shrink-0 bg-white rounded-none border-solid border-[0.505px] border-neutral-500 h-[5px] w-[5px]" />
                            </button>
                            <button className="relative shrink-0 h-[7px] w-[7px]" aria-label="Maximize window">
                                <div className="absolute top-0 left-0 shrink-0 bg-white rounded-none border-solid border-[0.505px] border-neutral-500 h-[5px] w-[5px]" />
                                <div className="absolute top-0.5 left-0.5 shrink-0 bg-white rounded-none border-solid border-[0.505px] border-neutral-500 h-[5px] w-[5px]" />
                            </button>
                        </div>
                    </div>
                </header>

                {/* Navigation tabs */}
                <nav className="flex relative gap-3 justify-center items-center self-stretch px-3.5 py-1.5 bg-zinc-100" aria-label="Website navigation">
                    <a href="#about" className="relative text-xs font-medium text-zinc-800">About Us</a>
                    <a href="#career" className="relative text-xs font-medium text-zinc-800">Career</a>
                    <a href="#contact" className="relative text-xs font-medium text-zinc-800">Contact Us</a>
                </nav>

                {/* Website header */}
                <header className="flex relative justify-between items-center self-stretch px-3.5 py-2.5 h-[34px] rounded-[37.478px]">
                    <div className="flex items-center">
                        <svg width="89" height="14" viewBox="0 0 89 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Kadders logo">
                            <g clipPath="url(#clip0_logo)">
                                <path d="M17.9377 2.85388H19.2684V10.8867H17.9377V2.85388ZM20.5123 6.98138V6.33096L26.7456 10.8785H24.9488L19.2576 6.67785L24.2686 2.85388H26.0627L20.5123 6.98138Z" fill="#0392EA" stroke="#0392EA" strokeWidth="0.271011" strokeMiterlimit="10" />
                                <path d="M27.3254 10.8867L31.4285 2.85388H32.8243L36.9599 10.8867H35.5317L31.9272 3.62084H32.3256L28.7184 10.8867H27.3254ZM29.5315 8.78632V7.85946H34.7132V8.78632H29.5315Z" fill="#0392EA" stroke="#0392EA" strokeWidth="0.271011" strokeMiterlimit="10" />
                                <path d="M42.0279 2.85381C42.9494 2.83445 43.8693 2.9402 44.7624 3.16818C45.4057 3.33289 46.0075 3.63012 46.5294 4.04084C46.9499 4.38054 47.2811 4.81779 47.4942 5.31459C47.6931 5.79574 47.7944 6.31161 47.7923 6.83226C47.7937 7.3597 47.6867 7.88182 47.4779 8.36618C47.2511 8.87214 46.9063 9.31636 46.4724 9.66161C45.9426 10.0762 45.3354 10.3812 44.6865 10.5587C43.8206 10.795 42.9252 10.9054 42.0279 10.8866H38.5237V2.85381H42.0279ZM39.8598 9.95972H42.0279C42.76 9.97759 43.4907 9.88625 44.1959 9.68871C44.6937 9.54612 45.1556 9.29949 45.551 8.96511C45.8639 8.69092 46.1057 8.345 46.2556 7.95695C46.3922 7.59764 46.4629 7.21665 46.4643 6.83226C46.4631 6.45225 46.3924 6.07567 46.2556 5.72111C46.1052 5.34101 45.8632 5.00399 45.551 4.74005C45.1539 4.41371 44.692 4.17539 44.1959 4.04084C43.4901 3.84639 42.7598 3.7551 42.0279 3.76983H39.8598V9.95972Z" fill="#0392EA" stroke="#0392EA" strokeWidth="0.271011" strokeMiterlimit="10" />
                                <path d="M53.3586 2.85383C54.2793 2.83438 55.1983 2.94014 56.0904 3.1682C56.7347 3.33256 57.3375 3.62981 57.8601 4.04086C58.2799 4.38132 58.6109 4.81836 58.8249 5.31461C59.0239 5.79576 59.1252 6.31163 59.1231 6.83227C59.1219 7.36029 59.0121 7.88243 58.8005 8.3662C58.5737 8.87216 58.229 9.31638 57.7951 9.66163C57.2648 10.0756 56.6578 10.3805 56.0091 10.5587C55.1433 10.795 54.2479 10.9055 53.3505 10.8866H49.8572V2.85383H53.3586ZM51.1906 9.95974H53.3586C54.0908 9.97761 54.8215 9.88627 55.5267 9.68873C56.0248 9.54692 56.4869 9.3002 56.8818 8.96513C57.1951 8.69131 57.4369 8.34527 57.5864 7.95697C57.723 7.59766 57.7937 7.21667 57.7951 6.83227C57.7939 6.45227 57.7231 6.07569 57.5864 5.72113C57.4357 5.34047 57.1926 5.00331 56.8791 4.74007C56.4824 4.41303 56.0204 4.17463 55.524 4.04086C54.8182 3.8464 54.0879 3.75512 53.3559 3.76985H51.1878L51.1906 9.95974Z" fill="#0392EA" stroke="#0392EA" strokeWidth="0.271011" strokeMiterlimit="10" />
                                <path d="M62.5135 7.35267V9.95979H68.8416V10.8867H61.1829V2.85388H68.8281V3.78074H62.5135V6.42581H67.679V7.35267H62.5135Z" fill="#0392EA" stroke="#0392EA" strokeWidth="0.271011" strokeMiterlimit="10" />
                                <path d="M71.0693 10.8867V2.85389H75.8364C76.488 2.83929 77.1379 2.92521 77.7633 3.10864C78.2354 3.23833 78.6599 3.50187 78.9856 3.86747C79.2748 4.22755 79.4249 4.67966 79.4084 5.14122C79.4167 5.45259 79.3388 5.7602 79.1834 6.03014C79.0283 6.28462 78.8146 6.49833 78.5601 6.65346C78.2705 6.83309 77.9539 6.96486 77.6224 7.04372C77.2383 7.1376 76.8464 7.19566 76.4516 7.21717L76.4164 7.14399C76.9233 7.15207 77.4285 7.20559 77.9259 7.30389C78.2944 7.368 78.6357 7.5396 78.907 7.79713C79.1624 8.09795 79.2882 8.48779 79.2566 8.88117V10.8839H77.9259V8.88388C77.9423 8.60859 77.8639 8.33598 77.7037 8.1115C77.5049 7.9006 77.2419 7.76147 76.9557 7.71583C76.4814 7.62665 75.9991 7.58759 75.5166 7.59929H72.3973V10.8867H71.0693ZM72.3973 6.67243H75.8364C76.5898 6.67243 77.1517 6.5306 77.5221 6.24695C77.6977 6.12156 77.8402 5.95544 77.9374 5.76285C78.0347 5.57025 78.0837 5.35694 78.0804 5.14122C78.0866 4.9385 78.0381 4.73785 77.9398 4.56042C77.8415 4.38299 77.6972 4.23535 77.5221 4.13306C77.1499 3.89638 76.588 3.77894 75.8364 3.78074H72.3973V6.67243Z" fill="#0392EA" stroke="#0392EA" strokeWidth="0.271011" strokeMiterlimit="10" />
                                <path d="M80.9044 8.27955H82.1077C82.1421 8.6252 82.2876 8.95039 82.5223 9.20641C82.7973 9.5001 83.1396 9.72241 83.5197 9.85413C84.0035 10.0193 84.5126 10.0982 85.0238 10.0872C85.4481 10.0979 85.8715 10.0422 86.2786 9.92188C86.5707 9.83974 86.8349 9.67952 87.0428 9.45845C87.2159 9.26979 87.3125 9.02341 87.3138 8.76737C87.3181 8.64504 87.2962 8.52319 87.2494 8.41006C87.2027 8.29692 87.1322 8.19513 87.0428 8.11153C86.8172 7.91828 86.5543 7.77346 86.2704 7.68604C85.8827 7.55424 85.4883 7.44297 85.0888 7.3527C84.6552 7.25242 84.2189 7.1386 83.7744 7.0058C83.3492 6.88139 82.9357 6.71997 82.5386 6.5234C82.1882 6.35825 81.8741 6.1252 81.6145 5.83774C81.3828 5.56837 81.2592 5.2227 81.2676 4.86752C81.2736 4.48224 81.4179 4.11195 81.6741 3.82413C81.9987 3.46305 82.4101 3.19069 82.8692 3.03278C83.4782 2.81864 84.121 2.71672 84.7663 2.73196C85.9299 2.73196 86.7998 2.96683 87.3762 3.43659C87.6547 3.65732 87.8756 3.94222 88.02 4.26693C88.1644 4.59163 88.228 4.94649 88.2055 5.30114H87.0103C87.0193 5.0514 86.9627 4.80365 86.8463 4.58255C86.7298 4.36146 86.5574 4.17472 86.3463 4.04094C85.8429 3.76629 85.2742 3.63418 84.7013 3.65881C84.1928 3.64625 83.6877 3.74523 83.2216 3.9488C83.035 4.01579 82.874 4.1392 82.7608 4.3019C82.6477 4.4646 82.588 4.65851 82.5901 4.85668C82.5867 5.02557 82.6359 5.19134 82.731 5.33095C82.8538 5.49225 83.0137 5.62149 83.1972 5.70766C83.4812 5.85392 83.7789 5.97193 84.0861 6.05997C84.4574 6.17109 84.9127 6.29304 85.4574 6.42313C85.8097 6.50714 86.1729 6.60471 86.5414 6.72124C86.8986 6.82905 87.2438 6.97345 87.5713 7.15215C87.8737 7.30796 88.1369 7.53035 88.341 7.80258C88.5436 8.09866 88.6453 8.45223 88.6309 8.81074C88.6298 9.20309 88.4993 9.58412 88.2597 9.89478C87.9547 10.2692 87.551 10.5508 87.0943 10.7078C86.4404 10.9343 85.7506 11.039 85.059 11.0168C84.4459 11.0287 83.8341 10.9567 83.2405 10.8027C82.7989 10.6857 82.3802 10.4951 82.002 10.239C81.7161 10.0425 81.4666 9.79762 81.2649 9.51537C81.1086 9.30152 80.9929 9.06087 80.9234 8.80532C80.8645 8.63593 80.8579 8.45275 80.9044 8.27955Z" fill="#0392EA" stroke="#0392EA" strokeWidth="0.271011" strokeMiterlimit="10" />
                                <path d="M3.34633 3.82952H-0.00878906L3.34633 0.281982V3.82952Z" fill="#58BFFF" />
                                <path d="M9.91592 6.90549L3.62305 13.529V0.281982L9.91592 6.90549Z" fill="#0392EA" />
                                <path d="M9.47677 6.03548L5.73682 2.07872L7.51736 0.181643L15.1057 0.140991L9.47677 6.03548Z" fill="#58BFFF" />
                                <path d="M9.57428 7.68591L5.82349 11.6454L7.60403 13.5425L15.1923 13.5804L9.57428 7.68591Z" fill="#58BFFF" />
                            </g>
                            <defs>
                                <clipPath id="clip0_logo">
                                    <rect width="88.6409" height="13.4828" fill="white" transform="translate(-0.00878906 0.0976562)" />
                                </clipPath>
                            </defs>
                        </svg>
                    </div>

                    <nav className="flex relative gap-5 items-center" aria-label="Main navigation">
                        <a href="#about" className="relative text-xs font-medium text-zinc-800">About Us</a>
                        <div className="flex relative gap-1 items-center">
                            <a href="#services" className="relative text-xs font-medium text-zinc-800">Services</a>
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <path d="M2.67773 3.66785L5.02013 6.01024L7.36252 3.66785" stroke="#0C0D0D" strokeWidth="0.780797" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <a href="#technologies" className="relative text-xs font-medium text-zinc-800">Technologies</a>
                        <a href="#blog" className="relative text-xs font-medium text-zinc-800">Blog</a>
                        <a href="#career" className="relative text-xs font-medium text-zinc-800">Career</a>
                        <a href="#contact" className="relative text-xs font-medium text-zinc-800">Contact Us</a>
                    </nav>

                    <button className="flex relative gap-1 justify-center items-center px-2.5 py-1.5 bg-sky-500 rounded-[46.379px]">
                        <span className="relative text-xs font-medium text-white">Get Quote</span>
                    </button>
                </header>

                {/* Website content */}
                <main className="flex relative flex-col gap-1 items-start self-stretch p-2.5">
                    <section className="flex relative flex-col gap-5 justify-center items-center self-stretch px-36 py-7 rounded-xl h-[394px]">
                        <div className="flex relative flex-col gap-7 justify-center items-center self-stretch">
                            <div className="flex relative flex-col gap-3.5 items-center self-stretch">
                                <div className="flex relative flex-col gap-1 items-center self-stretch">
                                    <div className="flex relative gap-1 justify-center items-center px-1.5 py-0.5 shadow-sm bg-white bg-opacity-10 rounded-[51.533px]">
                                        <span className="relative text-xs font-semibold tracking-wider leading-loose text-center text-white uppercase">
                                            Build. Scale. Elevate
                                        </span>
                                    </div>
                                    <h1 className="relative self-stretch text-3xl font-bold tracking-tight leading-9 text-center text-white">
                                        Empowering Digital Transformation for Modern Enterprises
                                    </h1>
                                </div>
                                <p className="relative self-stretch text-xs font-medium tracking-normal leading-3 text-center text-white">
                                    Kadders is your trusted IT partner delivering scalable software, cloud, and consulting solutions tailored for business growth.
                                </p>
                            </div>
                            <button className="flex relative gap-2 justify-center items-center px-3.5 py-2 bg-white shadow-sm rounded-[46.379px]">
                                <div className="flex items-center gap-2">
                                    <svg width="56" height="23" viewBox="0 0 56 23" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                        <circle cx="12.1283" cy="11.3353" r="10.775" fill="#D9D9D9" />
                                        <circle cx="12.1283" cy="11.3353" r="10.775" stroke="white" strokeWidth="0.936956" />
                                        <circle cx="28.0568" cy="11.3353" r="10.775" fill="#D9D9D9" />
                                        <circle cx="28.0568" cy="11.3353" r="10.775" stroke="white" strokeWidth="0.936956" />
                                        <circle cx="43.985" cy="11.3353" r="10.775" fill="#D9D9D9" />
                                        <circle cx="43.985" cy="11.3353" r="10.775" stroke="white" strokeWidth="0.936956" />
                                    </svg>
                                    <span className="relative text-xs font-semibold leading-3 text-sky-500">Contact us today</span>
                                </div>
                            </button>
                        </div>

                        {/* Decorative circles */}
                        <div className="absolute inset-0 pointer-events-none">
                            <svg width="413" height="332" viewBox="0 0 413 332" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute">
                                <circle cx="297.305" cy="196.835" r="296.781" stroke="white" strokeOpacity="0.4" strokeWidth="0.468478" />
                            </svg>
                            <svg width="340" height="332" viewBox="0 0 340 332" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute">
                                <circle cx="224.305" cy="196.835" r="223.698" stroke="white" strokeOpacity="0.4" strokeWidth="0.468478" />
                            </svg>
                        </div>
                    </section>
                </main>

                {/* Company logos section */}
                <section className="flex relative flex-col gap-7 items-center self-stretch px-14 pt-5 pb-9" aria-label="Our partners">
                    <div className="flex relative justify-center items-center self-stretch h-4 rounded-lg">
                        {Array.from({ length: 12 }, (_, i) => (
                            <div key={i} className="flex relative items-center self-stretch py-0 pr-5 pl-4">
                                <img
                                    src="https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=111"
                                    alt={`Partner company ${i + 1}`}
                                    className="absolute left-4 w-14 h-14 aspect-[55.66/55.66] top-[-19px]"
                                />
                            </div>
                        ))}
                    </div>
                </section>
            </article>
        </div>
    );
};
