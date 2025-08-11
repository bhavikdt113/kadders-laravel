import { useArrayTranslation } from "../useArrayTranslation";
import { MailIcon } from "./icons/MailIcon";
import { PhoneIcon } from "./icons/PhoneIcon";

export default function PromotionBanner() {
    const phoneNumberUS = useArrayTranslation('us_phone_number');
    const phoneNumberIND = useArrayTranslation('ind_phone_number');
    const salesEmail = useArrayTranslation('sales@kadders.com');

    return (
        <div className="self-stretch h-15 md:h-10 px-5 py-3 bg-slate-900 flex flex-col md:flex-row justify-between items-center">
            <div className="flex justify-start items-center gap-2">
                <a href={`tel:${phoneNumberUS}`}>
                    <PhoneIcon className="size-4 relative overflow-hidden" height="16" width="16" />
                </a>
                <div className="justify-start text-white text-xs font-medium font-['Inter']">US: {phoneNumberUS}</div>
                <span className="text-white">|</span>
                <div className="justify-start text-white text-xs font-medium font-['Inter']">IN: {phoneNumberIND}</div>
            </div>
            <div className="flex justify-end items-center gap-2">
                <a href={`mailto:${salesEmail}`}>
                    <MailIcon className="relative" height="16" width="16" />
                </a>
                <div className="justify-start text-white text-xs font-medium font-['Inter']">{salesEmail}</div>
            </div>
        </div>
    );
};