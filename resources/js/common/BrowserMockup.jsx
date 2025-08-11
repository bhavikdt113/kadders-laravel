export const BrowserMockup = ({ title, image }) => {
    return (
        <div className="w-[100%] relative rounded-3xl md:inline-flex flex-col justify-start items-start gap-2.5 overflow-hidden">
            <div className="self-stretch h-[566px] bg-slate-900 rounded-3xl" />
            <div className="w-80 h-80 left-[380px] top-[-188px] absolute opacity-40 bg-sky-500 rounded-full blur-[110.35px]" />
            <div className="w-80 h-80 left-[-65px] top-[444px] absolute opacity-40 bg-blue-400 rounded-full blur-[110.35px]" />
            <div className="w-full left-[15%] top-[10%] md:w-[674.61px] md:left-[145px] md:top-[138px] absolute bg-white rounded-2xl shadow-[0px_0px_0px_10px_rgba(255,255,255,0.25)] shadow-[0px_4px_9px_0px_rgba(0,0,0,0.10)] flex flex-col justify-start items-start overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="self-stretch h-[566px] object-cover rounded-2xl"
                />
            </div>
        </div>
    );
};
