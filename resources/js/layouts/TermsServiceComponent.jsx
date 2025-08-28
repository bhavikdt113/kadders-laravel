import BadgeWhite from "../common/badges/BadgeWhite";
import H1Tag from "../common/H1Tag";
import OrderedList from "../common/OrderedList";
import PTag from "../common/PTag";
import StickyMobileNavigation from "../common/StickyMobileNavigation";
import StickyNavigation from "../common/StickyNavigation";
import TitleTag from "../common/TitleTag";
import { useArrayTranslation } from "../useArrayTranslation";

export default function TermsServiceComponent() {
    const phoneNumberUS = useArrayTranslation('us_phone_number');
    const phoneNumberIND = useArrayTranslation('ind_phone_number');

    return (
        <div className="main-section max-w-[1920px] mx-auto">
            <StickyNavigation />
            <StickyMobileNavigation />

            <div className="w-full px-10 md:px-72 py-10 inline-flex flex-col justify-start items-center gap-6">
                <div className="self-stretch flex flex-col justify-start items-center gap-4">
                    <BadgeWhite badgeTitle="Terms Of Service" />
                    <TitleTag title="Kadders Terms Of Service" />
                </div>
            </div>

            <div className="w-full md:px-72 py-10 inline-flex flex-col justify-start items-center gap-6">
                <div className="px-10 md:px-62 flex flex-col justify-start items-center gap-4">
                    <div className="self-stretch justify-end text-neutral-400 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Last Updated: 11/08/2025</div>

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Acceptance of Terms" orderNumber={1} />

                        <PTag title="By accessing or using Kadders' website and services, you agree to be bound by these Terms of Service (“Terms”). If you do not agree, please do not use our services. You confirm that you are at least 18 years old or have the legal authority to enter into this agreement on behalf of a business entity." />
                    </div>

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Services Provided" orderNumber={2} />
                        <PTag title="Kadders offers professional services in:" />
                        <OrderedList items={[
                            "Web design and development",
                            "SEO and digital marketing",
                            "Branding and design services"
                        ]} />
                        <PTag title="The exact scope of services for a project will be defined in a written proposal or agreement between you and Kadders." />
                    </div>

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Project Scope and Payments" orderNumber={3} />
                        <OrderedList items={[
                            "A detailed project scope, deliverables, and fees will be outlined in a written agreement before work begins.",
                            "A deposit may be required prior to the start of a project.",
                            "Payments are due according to the agreed schedule. Late payments may result in suspension of work and could incur additional charges.",
                            "All invoices must be settled within the time frame stated on the invoice."
                        ]} />
                    </div>

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Client Responsibilities" orderNumber={4} />
                        <PTag title="To ensure timely delivery of services, you agree to:" />

                        <OrderedList items={[
                            "Provide accurate and complete information, materials, and approvals as required.",
                            "Secure any necessary rights, licenses, or permissions for content you supply.",
                            "Use Kadders' services only for lawful purposes.",
                            "Not engage in activities such as reverse engineering, misuse of services, or distribution of harmful or illegal content."
                        ]} />
                    </div>

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Intellectual Property" orderNumber={5} />

                        <OrderedList items={[
                            "Kadders retains ownership of all intellectual property created during the course of a project unless otherwise agreed in writing.",
                            "Upon full payment, you are granted a non-exclusive license to use the final deliverables for their intended purpose.",
                            "You retain ownership of all materials you provide to Kadders.",
                            "You agree to indemnify Kadders from any claims related to content you supply."
                        ]} />
                    </div>

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Confidentiality" orderNumber={6} />
                        <PTag title="Both parties agree to maintain the confidentiality of proprietary or non-public information shared during the course of the project. Such information may only be used to fulfill project obligations or as required by law." />
                    </div>

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Warranties and Disclaimers" orderNumber={7} />
                        <OrderedList items={[
                            'Services are provided “as is” and “as available.”',
                            "Kadders makes no guarantees of specific results, including but not limited to search engine rankings or traffic growth.",
                            "No warranties are given regarding merchantability, fitness for a particular purpose, or non-infringement."
                        ]} />
                    </div>

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Limitation of Liability" orderNumber={8} />
                        <PTag title="To the fullest extent permitted by law:" />

                        <OrderedList items={[
                            "Kadders is not liable for indirect, incidental, or consequential damages, including loss of profits or business interruption.",
                            "In no event will Kadders' total liability exceed the fees paid by you for the specific service giving rise to the claim."
                        ]} />
                    </div>

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Indemnification" orderNumber={9} />
                        <PTag title="You agree to indemnify and hold harmless Kadders, its employees, and partners from any claims, damages, or expenses arising out of your use of the services or breach of these Terms." />
                    </div>

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Termination" orderNumber={10} />

                        <OrderedList items={[
                            "Kadders reserves the right to suspend or terminate services if payments are overdue or if you breach these Terms.",
                            "You may terminate your use of Kadders' services at any time by providing written notice.",
                            "Upon termination, any outstanding fees become immediately due."
                        ]} />
                    </div>

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Governing Law" orderNumber={11} />
                        <PTag title="These Terms are governed by the laws of India. Any disputes will be subject to the exclusive jurisdiction of the courts located in Ahmedabad, Gujarat." />
                    </div>

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Changes to Terms" orderNumber={12} />
                        <PTag title="Kadders may update these Terms from time to time. If significant changes are made, we will provide notice through our website or direct communication. Continued use of services after updates means you accept the revised Terms." />
                    </div>

                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <H1Tag title="Contact Us" orderNumber={13} />

                        <div className="self-stretch flex flex-col justify-start items-start gap-3">
                            <div className="self-stretch px-9 flex flex-col justify-center items-center gap-2">
                                <div className="self-stretch justify-end text-neutral-950 text-xl font-normal font-['Mona_Sans'] leading-7">Kadders</div>
                                <div className="self-stretch justify-end">
                                    <span class="text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Address: 5900 Balcones Drive, Suite 100, Austin, TX, 78731 <br />Phone: </span>
                                    <a href={`tel:+${phoneNumberUS.replace(/\D+/g, '')}`} class="text-sky-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">+1 512 254 9606<br /></a>
                                    <span class="text-neutral-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">Email: </span>
                                    <a href="mailto:sales@kadders.com" class="text-sky-500 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">sales@kadders.com</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}