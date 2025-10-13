import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import BadgeWhite from "../common/badges/BadgeWhite";
import ContactForm from "../common/ContactForm";
import FaqSection from "../common/FaqSection";
import StickyMobileNavigation from "../common/StickyMobileNavigation";
import StickyNavigation from "../common/StickyNavigation";

export default function ContactUsComponent() {
    return (
        <div className="main-section max-w-[1920px] mx-auto">
            <StickyNavigation />
            <StickyMobileNavigation />

            <div className="w-full px-5 lg:px-72 py-20 inline-flex fle justify-center items-center gap-6">
                <div className="flex flex-col justify-center items-center gap-4">
                    <BadgeWhite badgeTitle="Contact Us" />
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <div className="self-stretch text-center justify-start text-neutral-900 max-sm:text-5xl text-6xl font-medium font-['Mona_Sans'] leading-[76.80px]">Let's begin with a<br />conversation</div>
                        <div className="self-stretch text-center justify-start text-neutral-500 text-xl font-normal font-['Mona_Sans'] leading-loose">We'd love to hear from you. Whether you're ready to start a project or just exploring ideas, our team is here to help.</div>
                    </div>
                </div>
            </div>

            <div className="px-2 lg:px-8">
                <div className="w-full flex justify-center items-center">
                    <GoogleReCaptchaProvider reCaptchaKey={document.querySelector('meta[name="recaptcha-key"]').getAttribute('content')}>
                        <ContactForm buttonFull={true} formWidth="lg:w-[800px]" />
                    </GoogleReCaptchaProvider>
                </div>
            </div>

            <div className="px-2 lg:p-8">
                <FaqSection faqPage="contactus" />
            </div>
        </div >
    )
}