import { useArrayTranslation } from "../useArrayTranslation";
import { MailIcon } from "./icons/MailIcon";
import { PhoneIcon } from "./icons/PhoneIcon";

export default function PromotionBanner() {
    const phoneNumberUS = useArrayTranslation('us_phone_number');
    const phoneNumberIND = useArrayTranslation('ind_phone_number');
    const salesEmail = useArrayTranslation('hello@kadders.com');

    return (
        <div className="self-stretch h-15 lg:h-10 md:px-5 py-3 bg-slate-900 flex flex-col lg:flex-row justify-between items-center">
            <div className="flex justify-start items-center gap-2">
                <PhoneIcon className="size-4 relative overflow-hidden" height="16" width="16" />
                <a href={`tel:+${phoneNumberUS.replace(/\D+/g, '')}`}>
                    <div className="justify-start text-white text-xs font-medium font-['Inter']">US: {phoneNumberUS}</div>
                </a>
                <span className="text-white">|</span>
                <a href={`tel:+${phoneNumberIND.replace(/\D+/g, '')}`}>
                    <div className="justify-start text-white text-xs font-medium font-['Inter']">IN: {phoneNumberIND}</div>
                </a>
            </div>
            <a href={`mailto:${salesEmail}`}>
                <div className="flex justify-end items-center gap-2">
                    <MailIcon className="relative" height="16" width="16" />
                    <div className="justify-start text-white text-xs font-medium font-['Inter']">{salesEmail}</div>
                </div>
            </a>
        </div>
    );
};