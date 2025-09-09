import BadgeWhite from "../common/badges/BadgeWhite";
import H1Tag from "../common/H1Tag";
import H2Tag from "../common/H2Tag";
import OrderedList from "../common/OrderedList";
import PTag from "../common/PTag";
import StickyMobileNavigation from "../common/StickyMobileNavigation";
import StickyNavigation from "../common/StickyNavigation";
import TitleTag from "../common/TitleTag";
import { useArrayTranslation } from "../useArrayTranslation";

export default function PrivacyServiceComponent() {
    const phoneNumberUS = useArrayTranslation('us_phone_number');
    const phoneNumberIND = useArrayTranslation('ind_phone_number');

    return (
        <div className="main-section max-w-[1920px] mx-auto">
            <StickyNavigation />
            <StickyMobileNavigation />

            <div className="w-full px-10 md:px-72 py-10 inline-flex flex-col justify-start items-center gap-6">
                <div className="self-stretch flex flex-col justify-start items-center gap-4">
                    <BadgeWhite badgeTitle="Privacy Policy" />
                    <TitleTag title="Kadders Privacy Policy" />
                </div>
            </div>

            <div className="w-full md:px-72 py-10 inline-flex flex-col justify-start items-center gap-6">
                <div className="px-10 md:px-62 flex flex-col justify-start items-center gap-4">
                    <div className="self-stretch justify-end text-neutral-400 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Last Updated: 11/08/2025</div>

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Information We Collect" orderNumber={1} />

                        <div className="self-stretch flex flex-col justify-start items-start gap-3">
                            <H2Tag title="Personal Information" orderNumber={1} />
                            <PTag title="We may collect personal information such as:" />

                            <OrderedList items={[
                                "Name",
                                "Contact information (email address, phone number, mailing address)",
                                "IP address",
                                "Product and service selections",
                                "Other information identifying you"
                            ]} />

                            <PTag title="By providing your mobile number on our website, you agree to receive communications by text messages and voice calls regarding your inquiry." />
                            <OrderedList items={[
                                "You may opt out by replying STOP",
                                "You may request more information by replying HELP",
                                "Message frequency may vary; message and data rates may apply",
                                "We do not sell, share, or distribute your mobile number to third parties",
                                "Your mobile number will be used solely for customer support and service-related communications",
                                "Text messaging originator opt-in data and consent will never be shared with third parties"
                            ]} />

                            <PTag title="We may collect personal information at various points, including but not limited to:" />
                            <OrderedList items={[
                                "When you communicate with us as a customer or prospective customer",
                                "When you visit our website or use our platform",
                                "When you register as an end-user of our products or services",
                                "When you submit forms such as “Contact Us” or “Let's Talk” or “Get a quote” to get in touch with our experts"
                            ]} />
                        </div>
                        <div className="self-stretch flex flex-col justify-start items-start gap-3">
                            <H2Tag title="Non-Personal Information" orderNumber={2} />
                            <PTag title="We may collect non-personal information such as:" />

                            <OrderedList items={[
                                "Browser type",
                                "Device type",
                                "Technical details like operating system and internet service provider",
                                "Website usage data (via tools such as Google Analytics)"
                            ]} />

                            <PTag title="This information helps us analyze trends and improve our services." />
                        </div>
                    </div>

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Cookies" orderNumber={2} />

                        <div className="self-stretch flex flex-col justify-start items-start gap-3">
                            <H2Tag title="What Are Cookies?" orderNumber={1} />

                            <PTag title="Cookies are small text files stored on your device to perform various functions, such as remembering your preferences and enhancing your browsing experience." />
                        </div>

                        <div className="self-stretch flex flex-col justify-start items-start gap-3">
                            <H2Tag title="How We Use Cookies" orderNumber={2} />

                            <PTag title="We use cookies to:" />

                            <OrderedList items={[
                                "Personalize your",
                                "Experience",
                                "Understand website usage",
                                "Improve content and offerings"
                            ]} />

                            <PTag title="We do not collect personally identifiable information through cookies. Some cookies are managed by third-party services, including Google Analytics, LinkedIn, X, Facebook, Hubspot, hrefs, and Microsoft Clarity, to help us understand how visitors interact with our site." />

                            <PTag title="Types of cookies we may use:" />

                            <div className="self-stretch px-9 flex flex-col justify-center items-center gap-2">
                                <ul className="self-stretch justify-end text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight pl-5">
                                    <li className="list-disc"><span class="text-zinc-900 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Required Cookies</span><span class="text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight"> - Necessary for site functionality</span></li>
                                    <li className="list-disc"><span class="text-zinc-900 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Analytics Cookies</span><span class="text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight"> - Track traffic sources and user behavior</span></li>
                                    <li className="list-disc"><span class="text-zinc-900 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Performance Cookies</span><span class="text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight"> - Monitor speed, responsiveness, and technical issues</span></li>
                                    <li className="list-disc"><span class="text-zinc-900 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Targeting Cookies</span><span class="text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight"> - Enable personalized advertising (opt-out available)</span></li>
                                </ul>
                            </div>
                        </div>
                        <div className="self-stretch flex flex-col justify-start items-start gap-3">
                            <H2Tag title="Managing Cookies" orderNumber={3} />

                            <PTag title="You can manage your cookie preferences through the 'Manage Cookie Preference' option via the cookie icon on our site. You may also configure your browser to block or accept cookies. However, disabling cookies may limit certain features." />
                        </div>
                    </div>
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Disclosing Your Information" orderNumber={3} />
                        <PTag title="We do not disclose your personal information to third parties except in the following circumstances:" />

                        <OrderedList items={[
                            "If required by law or legal process",
                            "To prevent or reduce fraud risks",
                            "In connection with the sale, transfer, or reorganization of our business (with safeguards in place)",
                            "With trusted business partners, affiliates, and advertisers in aggregate form that does not personally identify you"
                        ]} />
                    </div>

                    <PTag title="We do not sell, trade, or rent personal information to others." />

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Security" orderNumber={4} />
                        <PTag title="We use reasonable administrative, technical, and physical safeguards to protect your information from unauthorized access, use, loss, or destruction. Data is stored on secure servers managed by Kadders or its authorized service providers." />

                        <PTag title="However, please note that unencrypted data transmitted over the internet may be intercepted by third parties. Use discretion when sharing sensitive information online." />
                    </div>

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Links to Third-Party Websites" orderNumber={5} />
                        <PTag title="Our website may contain links to third-party sites. Kadders is not responsible for their privacy practices, content, or policies" />
                    </div>
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Access to Your Personal Information" orderNumber={6} />

                        <div className="self-stretch flex flex-col justify-start items-start gap-3">
                            <div className="self-stretch px-9 flex flex-col justify-center items-center gap-2">
                                <div className="self-stretch justify-end">
                                    <span class="text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">You may request access, updates, or deletion of your personal information by contacting us at </span>
                                    <a href="mailto:hello@kadders.com" class="text-sky-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">hello@kadders.com</a>
                                    <span class="text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">. We will make reasonable efforts to delete such data, though complete or immediate removal cannot be guaranteed.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Authenticity of Information" orderNumber={7} />
                        <PTag title="You are responsible for the accuracy and authenticity of the information you provide. Kadders is not liable for false or misleading information submitted by you." />
                    </div>
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Children's Privacy" orderNumber={8} />
                        <PTag title="Our services are intended for business and professional users. We do not knowingly collect personal information from children under the age of 13." />
                    </div>
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Grievance Redressal" orderNumber={9} />
                        <div className="self-stretch flex flex-col justify-start items-start gap-3">
                            <div className="self-stretch px-9 flex flex-col justify-center items-center gap-2">
                                <div className="self-stretch justify-end">
                                    <span class="text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">For concerns or grievances regarding personal information, contact us at </span>
                                    <a href="mailto:hello@kadders.com" class="text-sky-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">hello@kadders.com</a>
                                    <span class="text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">. We will address issues promptly.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Changes to This Privacy Policy" orderNumber={10} />
                        <PTag title="Kadders reserves the right to update this Privacy Policy at any time without prior notice. Changes will be reflected with an updated “Last Updated” date. Continued use of our website after changes signifies your acceptance of the updated terms." />
                    </div>
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Contact Us" orderNumber={11} />

                        <div className="self-stretch flex flex-col justify-start items-start gap-3">
                            <div className="self-stretch px-9 flex flex-col justify-center items-center gap-2">
                                <div className="self-stretch justify-end text-neutral-950 text-xl font-normal font-['Mona_Sans'] leading-7">Kadders</div>
                                <div className="self-stretch justify-end">
                                    <span class="text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Address: 5900 Balcones Drive, Suite 100, Austin, TX, 78731 <br />Phone: </span>
                                    <a href={`tel:+${phoneNumberUS.replace(/\D+/g, '')}`} class="text-sky-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">+1 (512) 254-9606<br /></a>
                                    <span class="text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Email: </span>
                                    <a href="mailto:hello@kadders.com" class="text-sky-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">hello@kadders.com</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}