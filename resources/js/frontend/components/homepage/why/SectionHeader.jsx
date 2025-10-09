import BadgeWhite from "../../../../common/badges/BadgeWhite";

export const SectionHeader = ({ title, description }) => {
    return (
        <div className="flex-1 shrink self-stretch lg:pr-96 my-auto basis-0 min-w-60 max-lg:max-w-full">
            <BadgeWhite badgeTitle="Why Us?" />
            <div className="flex flex-col w-full max-lg:max-w-full">
                <h2 className="mt-2 text-5xl font-medium tracking-tighter leading-tight text-neutral-900 max-lg:max-w-full max-lg:text-4xl">
                    {title}
                </h2>
            </div>
            <p className="mt-6 text-xl tracking-tight leading-7 text-neutral-500 max-lg:max-w-full">
                {description}
            </p>
        </div>
    );
};
