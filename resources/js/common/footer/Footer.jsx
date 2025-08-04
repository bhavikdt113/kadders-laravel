import { KaddersDarkLogo } from '../logo/KaddersDarkLogo';
import { NewsletterSubscription } from './NewsletterSubscription';
import { FooterNavColumn } from './FooterNavColumn';
import { FooterBottom } from './FooterBottom';
import { FacebookIcon } from '../icons/FacebookIcon';
import { TwitterIcon } from '../icons/TwitterIcon';
import { LinkedInIcon } from '../icons/LinkedInIcon';
import { InstaIcon } from '../icons/InstaIcon';

const companyLinks = [
    { text: 'About us', href: '#' },
    { text: 'Blogs', href: '#' },
    { text: 'Careers', href: '#' },
    { text: 'Contact', href: '#' }
];

const servicesLinks = [
    { text: 'Web Development', href: '#' },
    { text: 'Mobile App Development', href: '#' },
    { text: 'UI/UX Design', href: '#' },
    { text: 'SEO & Digital Marketing', href: '#' }
];

const logoText = "Kadders Tech revolutionizes tech with user-friendly solutions. The Kadders Hub simplifies your digital life by integrating with devices.";

export const Footer = () => {
    return (
        <footer className="flex relative flex-col gap-6 items-start self-stretch px-20 pt-10 bg-slate-900 rounded-[0_0_24px_24px]" role="contentinfo">
            <div className="flex relative gap-6 items-start self-stretch h-[262px] max-md:h-auto max-sm:flex-col max-sm:gap-5 max-sm:h-auto">
                <section className="flex relative flex-col gap-8 items-start self-stretch p-6 w-[443px] max-md:w-full max-md:max-w-[443px]">
                    <div className="flex relative flex-col gap-6 items-start self-stretch">
                        <KaddersDarkLogo height={34} width={221} />
                        <p className="relative self-stretch text-sm tracking-normal leading-6 text-white text-opacity-60">
                            {logoText}
                        </p>
                    </div>
                    <NewsletterSubscription />
                </section>

                <div className="flex relative gap-6 items-start flex-[1_0_0] max-sm:flex-col max-sm:gap-3 max-sm:items-start">
                    <FooterNavColumn title="COMPANY" links={companyLinks} />
                    <FooterNavColumn title="SERVICES" links={servicesLinks} />
                    <div className="self-stretch p-6 inline-flex flex-col justify-start items-start gap-4">
                        <div className="self-stretch justify-start text-sky-500 text-xs font-medium font-['Mona_Sans'] uppercase leading-none tracking-wide">Social</div>
                        <div className="self-stretch h-5 inline-flex justify-between items-center gap-6">
                            <InstaIcon height="20" width="21" />
                            <TwitterIcon height="20" width="21" />
                            <FacebookIcon height="20" width="21" />
                            <LinkedInIcon height="20" width="21" />
                        </div>
                    </div>
                </div>
            </div>

            <FooterBottom />

            <div className="left-0">
                <img src="/assets/images/footer-bg.png" alt="Footer Background" className="absolute w-full bottom-0 opacity-10 left-0" />
            </div>
        </footer>
    );
};

export default Footer;
