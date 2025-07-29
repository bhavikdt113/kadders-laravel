import { MailIcon } from "./icons/MailIcon";
import { PhoneIcon } from "./icons/PhoneIcon";

export default function PromotionBanner() {
    const phoneNumberUS = "+1 12345 12345";
    const phoneNumberIND = "+91 12345 12345";
    const salesEmail = "sales@kadders.com";

    return (
        <div className="self-stretch h-10 px-5 py-3 bg-slate-900 bg-[#011D2F] w-full inline-flex justify-between items-center">
            <div className="size- flex justify-start items-center gap-2">
                <a href={`tel:${phoneNumberUS}`}>
                    <PhoneIcon className="size-4 relative overflow-hidden" height="16" width="16" />
                </a>
                <div className="justify-start text-white text-xs font-medium font-['Inter']">US: {phoneNumberUS}</div>
                <div className="justify-start text-white text-xs font-medium font-['Inter']">IN: {phoneNumberIND}</div>
            </div>
            <div className="size- flex justify-start items-center gap-2">
                <a href={`mailto:${salesEmail}`}>
                    <MailIcon className="relative" height="16" width="16" />
                </a>
                <div className="justify-start text-white text-xs font-medium font-['Inter']">{salesEmail}</div>
            </div>
        </div>
    );
};