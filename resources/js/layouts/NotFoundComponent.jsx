import { PrimaryBigButton } from "../common/PrimaryBigButton";

export default function NotFoundComponent() {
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

                    <PrimaryBigButton title="Go Home" href="/" />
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
