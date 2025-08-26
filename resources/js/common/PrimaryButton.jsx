export const PrimaryButton = ({ title, href, target = "_self" }) => {
    return (
        <a href={href} target={target} className="px-5 py-3 bg-sky-500 rounded-xl flex justify-center items-center gap-2 hover:bg-sky-600 transition-colors">
            <div className="text-white text-base font-semibold font-['Inter'] leading-tight">
                {title}
            </div>
        </a>
    )
};