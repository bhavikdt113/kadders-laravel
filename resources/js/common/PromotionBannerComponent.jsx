import { MailIcon } from "./icons/MailIcon";
import { PhoneIcon } from "./icons/PhoneIcon";

export default function PromotionBanner() {
    const phoneNumberUS = "+1 12345 12345";
    const phoneNumberIND = "+91 12345 12345";
    const salesEmail = "sales@kadders.com";

    return (
        <div className="self-stretch h-15 md:h-10 px-5 py-3 bg-slate-900 flex flex-col md:flex-row justify-between items-center">
            <div className="flex justify-start items-center gap-2">
                <a href={`tel:${phoneNumberUS}`}>
                    <PhoneIcon className="size-4 relative overflow-hidden" height="16" width="16" />
                </a>
                <div className="justify-start text-white text-xs font-medium font-['Inter']">US: {phoneNumberUS}</div>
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