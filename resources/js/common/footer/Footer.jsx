import { KaddersDarkLogo } from "../logo/KaddersDarkLogo";
import { NewsletterSubscription } from "./NewsletterSubscription";
import { FooterNavColumn } from "./FooterNavColumn";
import { FooterBottom } from "./FooterBottom";
import { useArrayTranslation } from "../../useArrayTranslation";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { InstaColorIcon } from "../icons/InstaColorIcon";
import { FacebookColorIcon } from "../icons/FacebookColorIcon";
import { YouTubeColorIcon } from "../icons/YouTubeColorIcon";
import { TwitterColorIcon } from "../icons/TwitterColorIcon";
import { LinkedInColorIcon } from "../icons/LinkedInColorIcon";

export const Footer = () => {
    const cdnUrl = import.meta.env.VITE_CDN_URL;
    const companyLinks = useArrayTranslation("company_links");
    const servicesLinks = useArrayTranslation("service_links");
    const logoText = useArrayTranslation("footer_logo_text");
    const footerBg = useArrayTranslation("footer_bg_img");
    const instaLink = useArrayTranslation("insta_link");
    const fbLink = useArrayTranslation("fb_link");
    const exLink = useArrayTranslation("ex_link");
    const linkedinLink = useArrayTranslation("linkedin_link");
    const youtubeLink = useArrayTranslation("youtube_link");

    return (
        <footer
            className="flex relative flex-col gap-6 items-start self-stretch lg:px-20 pt-10 bg-slate-900 rounded-[0_0_24px_24px]"
            role="contentinfo"
        >
            <div className="flex relative items-start self-stretch h-auto lg:h-auto flex-col lg:flex-row max-sm:gap-5 max-sm:h-auto">
                <section className="flex relative flex-col gap-8 items-start self-stretch p-5 w-[443px] max-lg:w-full max-lg:max-w-[443px]">
                    <div className="flex relative flex-col gap-6 items-start self-stretch">
                        <KaddersDarkLogo height={34} width={221} href="/" />
                        <p className="relative self-stretch text-sm tracking-normal leading-6 text-white text-opacity-60">
                            {logoText}
                        </p>
                    </div>
                    <GoogleReCaptchaProvider
                        reCaptchaKey={document
                            .querySelector('meta[name="recaptcha-key"]')
                            .getAttribute("content")}
                    >
                        <NewsletterSubscription />
                    </GoogleReCaptchaProvider>
                </section>

                <div className="flex relative items-start flex-[1_0_0] flex-row md:gap-3">
                    <FooterNavColumn title="COMPANY" links={companyLinks} />
                    <FooterNavColumn title="SERVICES" links={servicesLinks} />

                    <div className="self-stretch md:p-6 max-sm:py-6 max-sm:pr-2 inline-flex flex-col justify-start items-start gap-4">
                        <div className="self-stretch justify-start text-sky-500 text-xs font-medium font-['Mona_Sans'] uppercase leading-none tracking-wide">
                            Social
                        </div>
                        <div className="self-stretch h-5 inline-flex justify-between items-center md:gap-2 max-sm:flex max-sm:flex-col max-sm:gap-6">
                            <a
                                href={instaLink}
                                target="_blank"
                                title="Instagram"
                            >
                                <InstaColorIcon height="20" width="21" />
                            </a>
                            <a href={fbLink} target="_blank" title="Facebook">
                                <FacebookColorIcon height="20" width="21" />
                            </a>
                            <a
                                href={youtubeLink}
                                target="_blank"
                                title="YouTube"
                            >
                                <YouTubeColorIcon height="20" width="30" />
                            </a>
                            <a href={exLink} target="_blank" title="Twitter">
                                <TwitterColorIcon height="20" width="21" />
                            </a>
                            <a
                                href={linkedinLink}
                                target="_blank"
                                title="LinkedIn"
                            >
                                <LinkedInColorIcon height="20" width="21" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <FooterBottom />

            <div className="left-0">
                <img
                    src={cdnUrl + footerBg}
                    alt="Footer Background"
                    className="absolute w-full bottom-0 opacity-10 left-0"
                />
            </div>
        </footer>
    );
};

export default Footer;
