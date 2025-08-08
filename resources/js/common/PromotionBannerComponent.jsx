import { useArrayTranslation } from "../useArrayTranslation";
import { MailIcon } from "./icons/MailIcon";
import { PhoneIcon } from "./icons/PhoneIcon";

export default function PromotionBanner() {
    const phoneNumberUS = useArrayTranslation('us_phone_number');
    const phoneNumberIND = useArrayTranslation('ind_phone_number');
    const salesEmail = useArrayTranslation('sales@kadders.com');

    return (
        <div class="bg-slate-900 text-white text-xs px-4 py-2 flex flex-col sm:flex-row justify-between items-center">
            <div class="flex gap-3 items-center">
                <a href="tel:+11234512345" class="hover:underline">US: {phoneNumberUS}</a>
                <span>|</span>
                <a href="tel:+911234512345" class="hover:underline">IN: {phoneNumberIND}</a>
            </div>
            <div class="mt-2 sm:mt-0">
                <a href="mailto:sales@kadders.com" class="hover:underline">{salesEmail}</a>
            </div>
        </div>
    );
};