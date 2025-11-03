import { PrimaryBigButton } from "../common/PrimaryBigButton";

export default function NotFoundComponent() {
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    return (
        <div className="main-section max-w-[1920px] mx-auto">
            <div className="w-full size-lf-stretch relative inline-flex flex-col justify-start items-center">
                <div className="size- py-36 flex flex-col justify-start items-center gap-6">
                    <div className="size- flex flex-col justify-start items-start gap-4">
                        <div className="w-full text-center justify-start text-neutral-900 text-6xl font-medium font-['Mona_Sans'] leading-[76.80px]">
                            Whoops! Page not found
                        </div>
                        <div className="w-full text-center justify-start text-neutral-500 text-xl font-normal font-['Mona_Sans'] leading-loose">
                            The page you are looking for doesn't exist or has
                            been moved.
                        </div>
                    </div>

                    <a href="/" target="_self" className="z-10">
                        <button
                            data-show-label="true"
                            data-show-leading-icon="false"
                            data-show-trailing-icon="false"
                            data-size="btn_lg"
                            data-state="Default"
                            data-veriant="Default"
                            className="cursor-pointer px-8 py-5 bg-sky-500 rounded-2xl shadow-[0px_0px_0px_6px_rgba(255,255,255,0.16)] shadow-[0px_2px_1px_0px_rgba(0,117,189,0.20)] inline-flex justify-center items-center gap-2 overflow-hidden hover:bg-sky-600 transition-colors z-10"
                        >
                            <div className="justify-start text-white text-lg font-semibold font-['Mona_Sans'] leading-snug">
                                Go Home
                            </div>
                        </button>
                    </a>
                </div>
            </div>

            <div className="left-0 flex justify-center item-center">
                <img
                    src={`${cdnUrl}/images/404.png`}
                    alt="Footer Background"
                    className="w-[70%] bottom-0 opacity-80 left-0"
                />
            </div>
            <div className="left-0 flex justify-end absolute bottom-0 right-[18rem]">
                <img
                    src={`${cdnUrl}/images/flying-logo.png`}
                    alt="Footer Background"
                    className="opacity-80 left-0"
                />
            </div>
        </div>
    );
}
