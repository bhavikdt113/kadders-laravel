import BadgeWhite from "../../../../common/badges/BadgeWhite";

export const SectionHeader = ({ title, description }) => {
    return (
        <header className="flex-1 shrink self-stretch pr-96 my-auto basis-0 min-w-60 max-md:max-w-full">
            <BadgeWhite badgeTitle="Why Us?" />
            <div className="flex flex-col w-full max-md:max-w-full">
                <h1 className="mt-2 text-5xl font-medium tracking-tighter leading-tight text-neutral-900 max-md:max-w-full max-md:text-4xl">
                    {title}
                </h1>
            </div>
            <p className="mt-6 text-xl tracking-tight leading-7 text-neutral-500 max-md:max-w-full">
                {description}
            </p>
        </header>
    );
};
