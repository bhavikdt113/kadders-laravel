import { useArrayTranslation } from "../../../../../useArrayTranslation";
import BadgeWhite from "../../../../../common/badges/BadgeWhite";

function PhpContentSection() {
    const badgeTitle = useArrayTranslation("why_php");

    return (
        <div className="w-full flex flex-col flex-1 shrink justify-center self-stretch lg:pr-20 my-auto basis-0 min-w-60 lg:max-w-[80%]">
            <div className="flex flex-col w-full lg:max-w-[80%]">
                <div className="flex relative flex-col gap-2 items-start self-stretch pr-14 flex-[1_0_0] max-lg:pr-0">
                    <BadgeWhite badgeTitle={badgeTitle} />
                </div>
                <h1 className="mt-2 text-5xl font-medium tracking-tighter leading-[58px] text-neutral-900 max-lg:max-w-full max-lg:text-4xl max-lg:leading-[54px]">
                    Custom PHP Development Built for Flexibility & Performance
                </h1>
            </div>

            <div className="mt-6 text-lg lg:text-2xl leading-8 text-neutral-500">
                <p>
                    PHP is one of the most powerful and widely used server-side
                    languages, perfect for businesses that need fully customized
                    web solutions. From dynamic websites to complex enterprise
                    applications, PHP gives you the flexibility to create
                    exactly what your business requires — all while keeping
                    performance and scalability in mind.
                </p>
                <br />
                <br />
                <p>
                    Because it's open-source and highly versatile, PHP supports
                    a wide range of frameworks like Laravel, Symfony, and
                    CodeIgniter, allowing us to tailor solutions that fit your
                    unique needs. You control your application, your data, and
                    the way your platform evolves — with the ability to scale as
                    your business grows.
                </p>
                <br />
                <br />
                <p>
                    With robust security practices, seamless third-party
                    integrations, and compatibility with modern technologies,
                    PHP provides everything you need to build fast, reliable,
                    and future-ready digital experiences that help you attract
                    customers, streamline operations, and accelerate growth.
                </p>
            </div>
        </div>
    );
}

export default PhpContentSection;
