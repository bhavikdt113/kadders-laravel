import { useArrayTranslation } from "../../../../../useArrayTranslation";
import BadgeWhite from "../../../../../common/badges/BadgeWhite";

function WordpressContentSection() {
    const badgeTitle = useArrayTranslation("why_shopify");

    return (
        <div className="flex flex-col flex-1 shrink justify-center self-stretch pr-20 my-auto basis-0 min-w-60 max-lg:max-w-[80%]">
            <div className="flex flex-col w-full lg:max-w-[80%]">
                <div className="flex relative flex-col gap-2 items-start self-stretch pr-14 flex-[1_0_0] max-lg:pr-0">
                    <BadgeWhite badgeTitle={badgeTitle} />
                </div>
                <h1 className="mt-2 text-5xl font-medium tracking-tighter leading-[58px] text-neutral-900 max-lg:max-w-full max-lg:text-4xl max-lg:leading-[54px]">
                    Fueling Business Growth with WordPress Precision
                </h1>
            </div>

            <div className="mt-6 text-2xl leading-8 text-neutral-500">
                <p>
                    At Kadders, we don't just build WordPress websites — we craft scalable, high-performing digital solutions that drive results
                </p>
                <br />
                <br />
                <p>
                    Whether you're a startup, SME, or enterprise, our team leverages the flexibility of WordPress to design fast, secure, and fully customized websites tailored to your business goals.
                </p>
                <br />
                <br />
                <p>
                    From seamless UX design to plugin optimization, performance tuning to SEO best practices — we align every pixel and line of code with your growth strategy.
                </p>
                <br />
                <br />
                <p>
                    Kadders makes WordPress work smarter — so your business can grow faster.
                </p>
            </div>
        </div>
    );
}

export default WordpressContentSection;
