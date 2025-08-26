import { ArrowUpRight } from './icons/ArrowUpRight';
import { CallIcon } from './icons/CallIcon';

export const SecondaryButton = ({ title, target = "_self", href = "#", hasLink = false, hasCallButton = false }) => {
    return (
        <a href={href} data-show-label="true" data-show-leading-icon="false" data-show-trailing-icon="true" data-size="btn_md" target={target} data-state="Default" data-veriant="Secondary" className="px-6 py-4 bg-white/10 rounded-2xl shadow-[0px_0px_0px_6px_rgba(255,255,255,0.16)] shadow-[0px_2px_1px_0px_rgba(0,117,189,0.20)] outline outline-1 outline-offset-[-1px] outline-sky-500 inline-flex justify-center items-center gap-2 overflow-hidden max-sm:hidden hover:bg-white/20 focus:bg-white/5 transition-colors">
            <div className="justify-start text-sky-500 text-lg font-semibold font-['Mona_Sans'] leading-snug">{title}</div>
            {hasLink ? <ArrowUpRight height={20} width={20} /> : (hasCallButton ? <CallIcon height={20} width={20} /> : '')}
        </a>
    );
};
