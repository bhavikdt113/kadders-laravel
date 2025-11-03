import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { BadgeTransparent } from "./badges/BadgeTransparent";
import ContactForm from "./ContactForm";
import { useArrayTranslation } from "../useArrayTranslation";

export const ContactUsSection = () => {
    const badgeTitle = useArrayTranslation("contact_badge");
    const heading = useArrayTranslation("contact_heading");
    const description = useArrayTranslation("contact_desc");
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    return (
        <div
            className="self-stretch w-full bg-white rounded-[32px] inline-flex flex-col justify-center items-start gap-20"
            style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url('${cdnUrl}/images/contact-bg.jpg')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
        >
            <div className="self-stretch p-5 relative rounded-[32px] inline-flex justify-start lg:items-start gap-10 overflow-hidden flex flex-col lg:flex-row">
                <div className="w-full lg:w-[2063.21px] h-[1047.67px] left-[1725.82px] top-[318.73px] absolute origin-top-left rotate-[155.55deg] bg-gradient-to-b from-teal-950/0 to-teal-950" />
                <div className="flex-1 pl-5 pr-28 py-5 inline-flex flex-col justify-start items-start gap-4 lg:z-11">
                    <BadgeTransparent badgeTitle={badgeTitle} />
                    <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">
                        {heading}
                    </div>
                    <div className="self-stretch justify-start text-neutral-300 text-xl font-normal font-['Mona_Sans'] leading-7">
                        {description}
                    </div>
                </div>

                <div className="z-11">
                    <GoogleReCaptchaProvider
                        reCaptchaKey={document
                            .querySelector('meta[name="recaptcha-key"]')
                            .getAttribute("content")}
                    >
                        <ContactForm />
                    </GoogleReCaptchaProvider>
                </div>
            </div>
        </div>
    );
};
