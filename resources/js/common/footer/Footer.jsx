import { KaddersDarkLogo } from '../logo/KaddersDarkLogo';
import { NewsletterSubscription } from './NewsletterSubscription';
import { FooterNavColumn } from './FooterNavColumn';
import { FooterBottom } from './FooterBottom';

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
        <footer className="flex relative flex-col gap-6 items-start self-stretch px-20 pt-10 pb-32 bg-slate-900" role="contentinfo">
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
                    <FooterNavColumn title="SERVICES" links={servicesLinks} />
                </div>
            </div>

            <FooterBottom />
        </footer>
    );
};

export default Footer;
