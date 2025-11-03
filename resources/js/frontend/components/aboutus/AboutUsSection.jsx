import BadgeWhite from "../../../common/badges/BadgeWhite";
import { PrimaryButton } from "../../../common/PrimaryButton";

export const AboutUsSection = () => {
    const cdnUrl = import.meta.env.VITE_CDN_URL;

    return (
        <div>
            <div className="w-full px-5 lg:px-72 py-20 inline-flex fle justify-center items-center gap-6">
                <div className="flex flex-col justify-center items-center gap-4">
                    <BadgeWhite badgeTitle="About Us" />
                    <div className="self-stretch flex flex-col justify-start items-start gap-4">
                        <div className="self-stretch text-center justify-start text-neutral-900 text-6xl font-medium font-['Mona_Sans'] leading-[76.80px]">
                            Your Partner in Scalable <br />
                            IT Solutions
                        </div>
                        <div className="self-stretch text-center justify-start text-neutral-500 text-xl font-normal font-['Mona_Sans'] leading-loose">
                            We combine technology, design, and strategy to help
                            businesses grow faster and smarter.
                        </div>
                    </div>

                    <PrimaryButton title="Work With Us" href="/contact-us" />
                </div>
            </div>

            <div
                className="box-border flex relative gap-4 items-start p-8 w-full flex-col lg:flex-row max-lg:h-auto max-lg:min-h-[auto] max-sm:gap-3 max-sm:p-3"
                role="img"
                aria-label="Image gallery showcasing three featured images"
            >
                <div className="w-full lg:w-[65%] lg:h-auto">
                    <img
                        src="https://api.builder.io/api/v1/image/assets/TEMP/95cd0a36c9899d98198d764d037d4f4065534213?width=1712"
                        alt="Featured gallery image - main showcase"
                        className="flex object-cover relative flex-col shrink-0 gap-20 lg:items-start self-stretch rounded-[32px] w-full"
                        priority={true}
                    />
                </div>

                <div className="w-full lg:w-[40%] flex relative flex-row lg:flex-col gap-5 justify-center items-start self-stretch">
                    <img
                        src="https://api.builder.io/api/v1/image/assets/TEMP/a403e9f38136498d7d82d51f27a57125cb7d4ea9?width=1056"
                        alt="Gallery image - secondary showcase top"
                        className=" object-cover relative gap-20 items-start self-stretch rounded-[32px] sm:rounded-2xl h-auto w-[48%] lg:w-full lg:h-[50%]"
                    />

                    <img
                        src="https://api.builder.io/api/v1/image/assets/TEMP/aa66a0104c5dab207ae6de03a2b12200d59d812d?width=1056"
                        alt="Gallery image - secondary showcase bottom"
                        className=" object-cover relative gap-20 items-start self-stretch rounded-[32px] sm:rounded-2xl h-auto w-[48%] lg:w-full lg:h-[50%]"
                    />
                </div>
            </div>

            <div className="self-stretch p-20 bg-white inline-flex flex-col justify-start items-start gap-28 overflow-hidden">
                <div className="self-stretch inline-flex justify-start items-start gap-6 flex-col lg:flex-row">
                    <div className="w-full lg:w-[40%] self-stretch justify-start text-zinc-900 text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">
                        At Kadders, we pride ourselves on clean code tailored to
                        your needs. Our mission is to partner with you,
                        providing tools for success.
                    </div>
                    <div className="w-full lg:w-[60%] flex-1 self-stretch lg:pl-8 flex justify-start items-start gap-2.5">
                        <div className="flex-1 justify-end text-neutral-500 text-xl font-normal font-['Mona_Sans'] leading-loose">
                            At Kadders, we specialize in transforming your
                            unique vision into scalable software solutions
                            through our innovative “Code + Ladders” approach.
                            This method seamlessly integrates clean engineering
                            principles with intuitive design, allowing us to
                            create products that not only meet your needs but
                            also stand on a robust foundation for future growth.
                            <br />
                            <br />
                            Our commitment to transparency is evident in our
                            step-by-step process, which ensures that you remain
                            actively involved from the initial planning stages
                            all the way through to the final launch. We
                            prioritize rigorous testing at each phase, coupled
                            with ongoing support, to guarantee that your
                            solution continues to climb higher and achieve its
                            full potential at every stage of its development.
                        </div>
                    </div>
                </div>
            </div>

            <div className="self-stretch p-5 lg:p-20 inline-flex flex-col justify-start items-start gap-2.5">
                <div className="self-stretch inline-flex justify-start items-start gap-6 flex flex-col lg:flex-row">
                    <div className="flex-1 self-stretch p-10 relative rounded-[20px] outline outline-1 outline-offset-[-1px] outline-neutral-300 inline-flex flex-col justify-start items-start gap-36 overflow-hidden">
                        <div className="self-stretch justify-start text-zinc-900 text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">
                            Vision
                        </div>
                        <div className="self-stretch justify-end text-neutral-600 text-xl font-normal font-['Mona_Sans'] leading-7">
                            We aim to be a driving force in digital
                            transformation—where every line of code, every
                            design element, and every interaction with our
                            customers showcases our dedication to innovation,
                            growth, and making a lasting impact.
                        </div>
                        <div
                            data-size="48"
                            className="size-96 left-[33rem] top-[-4rem] absolute overflow-hidden"
                        >
                            <img
                                src={`${cdnUrl}/images/aboutus-vision-bg.png`}
                                alt="Vision Background"
                                className="w-80 h-60 left-[15.50px] top-[62px] absolute"
                            />
                        </div>
                    </div>
                    <div className="flex-1 p-10 relative rounded-[20px] outline outline-1 outline-offset-[-1px] outline-neutral-300 inline-flex flex-col justify-start items-start gap-36 overflow-hidden">
                        <div className="self-stretch justify-start text-zinc-900 text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">
                            Mission
                        </div>
                        <div className="self-stretch justify-end text-neutral-600 text-xl font-normal font-['Mona_Sans'] leading-7">
                            At Kadders, we're all about empowering businesses
                            with smart, scalable, and beautifully crafted
                            digital solutions. We blend the precision of code
                            with the clarity of design to create more than just
                            software — we build ladders that help our clients
                            rise above the ordinary.
                        </div>
                        <div
                            data-size="48"
                            className="size-96 right-[-11rem] top-0 absolute overflow-hidden"
                        >
                            <img
                                src={`${cdnUrl}/images/aboutus-mission-bg.png`}
                                alt="Mission Background"
                                lassName="w-80 h-60 left-[15.50px] top-[62px] absolute"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-full self-stretch px-8 py-20 inline-flex flex-col justify-start items-start gap-2.5">
                <div className="self-stretch p-20 bg-slate-900 rounded-[32px] flex flex-col justify-start items-start gap-28 overflow-hidden">
                    <div className="self-stretch inline-flex justify-start items-start gap-6 flex flex-col lg:flex-row">
                        <div className="w-full lg:w-[40%] lg:h-[638px] pr-8 pb-6 rounded-3xl inline-flex flex-col justify-start items-start gap-6">
                            <div className="self-stretch flex flex-col justify-start items-start gap-4">
                                <div className="self-stretch justify-start text-white text-5xl font-medium font-['Mona_Sans'] leading-[57.60px]">
                                    What Drives Us
                                </div>
                                <div className="self-stretch justify-start text-white text-xl font-normal font-['Mona_Sans'] leading-7">
                                    At Kadders, our values shape how we work and
                                    collaborate. They guide decisions, ensuring
                                    we deliver impactful technology solutions.
                                </div>
                            </div>
                            <div
                                data-show-label="true"
                                data-show-leading-icon="false"
                                data-show-trailing-icon="false"
                                data-size="btn_lg"
                                data-state="Default"
                                data-veriant="Default"
                                className="size- px-8 py-5 bg-sky-500 rounded-2xl shadow-[0px_0px_0px_6px_rgba(255,255,255,0.16)] shadow-[0px_2px_1px_0px_rgba(0,117,189,0.20)] inline-flex justify-center items-center gap-2 overflow-hidden"
                            >
                                <div className="justify-start text-white text-lg font-semibold font-['Mona_Sans'] leading-snug">
                                    View open positions
                                </div>
                            </div>
                        </div>

                        <div className="w-full lg:w-[60%] flex-1 inline-flex flex-col justify-start items-start gap-6">
                            <div className="self-stretch inline-flex justify-start items-center gap-6 flex flex-col lg:flex-row">
                                <div className="flex-1 h-80 p-6 bg-sky-950 rounded-3xl inline-flex flex-col justify-between items-start">
                                    <div data-svg-wrapper className="relative">
                                        <svg
                                            width="40"
                                            height="40"
                                            viewBox="0 0 40 40"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M20.0002 3.33325V4.99992M5.00016 19.9999H3.3335M9.16683 9.16659L8.16667 8.16642M30.8335 9.16659L31.8339 8.16642M36.6668 19.9999H35.0002M16.6668 22.4999H23.3335M20.0002 22.4999V30.8333M25.8335 28.1232C28.3569 26.3079 30.0002 23.3458 30.0002 19.9999C30.0002 14.4771 25.523 9.99992 20.0002 9.99992C14.4773 9.99992 10.0002 14.4771 10.0002 19.9999C10.0002 23.3458 11.6434 26.3079 14.1668 28.1232V31.3333C14.1668 33.2001 14.1668 34.1335 14.5301 34.8466C14.8497 35.4738 15.3597 35.9837 15.9869 36.3033C16.6999 36.6666 17.6333 36.6666 19.5002 36.6666H20.5002C22.367 36.6666 23.3004 36.6666 24.0135 36.3033C24.6407 35.9837 25.1506 35.4738 25.4702 34.8466C25.8335 34.1335 25.8335 33.2001 25.8335 31.3333V28.1232Z"
                                                stroke="white"
                                                stroke-width="3.3"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                        </svg>
                                    </div>
                                    <div className="self-stretch flex flex-col justify-start items-start gap-3">
                                        <div className="justify-end text-white text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                            Innovation
                                        </div>
                                        <div className="self-stretch justify-end text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">
                                            We embrace modern technologies to
                                            create forward-thinking solutions.
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-1 h-80 p-6 bg-sky-950 rounded-3xl inline-flex flex-col justify-between items-start">
                                    <div data-svg-wrapper className="relative">
                                        <svg
                                            width="41"
                                            height="40"
                                            viewBox="0 0 41 40"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M33.8332 17.4999V11.3333C33.8332 8.53299 33.8332 7.13286 33.2882 6.0633C32.8088 5.12249 32.0439 4.35759 31.1031 3.87822C30.0336 3.33325 28.6334 3.33325 25.8332 3.33325H15.1665C12.3662 3.33325 10.9661 3.33325 9.89655 3.87822C8.95574 4.35759 8.19084 5.12249 7.71147 6.0633C7.1665 7.13286 7.1665 8.53299 7.1665 11.3333V28.6666C7.1665 31.4668 7.1665 32.867 7.71147 33.9365C8.19084 34.8773 8.95574 35.6422 9.89655 36.1216C10.9661 36.6666 12.3662 36.6666 15.1665 36.6666H19.6665M37.1665 36.6666L34.6665 34.1666M36.3332 29.9999C36.3332 33.2216 33.7215 35.8333 30.4998 35.8333C27.2782 35.8333 24.6665 33.2216 24.6665 29.9999C24.6665 26.7783 27.2782 24.1666 30.4998 24.1666C33.7215 24.1666 36.3332 26.7783 36.3332 29.9999Z"
                                                stroke="white"
                                                stroke-width="3.3"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                        </svg>
                                    </div>
                                    <div className="self-stretch flex flex-col justify-start items-start gap-3">
                                        <div className="self-stretch justify-end text-white text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                            Transparency
                                        </div>
                                        <div className="self-stretch justify-end text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">
                                            Open communication and honesty guide
                                            every project.
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="self-stretch inline-flex justify-start items-center gap-6 flex flex-col lg:flex-row">
                                <div className="flex-1 h-80 p-6 bg-sky-950 rounded-3xl inline-flex flex-col justify-between items-start">
                                    <div data-svg-wrapper className="relative">
                                        <svg
                                            width="40"
                                            height="40"
                                            viewBox="0 0 40 40"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M8.33373 36.6666H31.6671M4.16706 13.3333H35.8337M16.6671 3.33325L13.3337 13.3333L20.0004 30.8333L26.6671 13.3333L23.3337 3.33325M20.987 30.5813L35.8863 14.1921C36.1631 13.8877 36.3014 13.7354 36.3566 13.5621C36.4052 13.4094 36.4087 13.2459 36.3667 13.0912C36.3191 12.9157 36.1874 12.7577 35.924 12.4416L28.7335 3.81301C28.5866 3.63666 28.5131 3.54848 28.423 3.4851C28.3432 3.42893 28.2542 3.38722 28.1599 3.36187C28.0536 3.33325 27.9388 3.33325 27.7092 3.33325H12.2916C12.062 3.33325 11.9472 3.33325 11.8409 3.36187C11.7466 3.38722 11.6576 3.42893 11.5778 3.4851C11.4877 3.54848 11.4142 3.63666 11.2673 3.81301L4.07677 12.4416C3.81339 12.7577 3.68169 12.9157 3.63406 13.0912C3.59209 13.2459 3.59561 13.4094 3.64421 13.5621C3.69935 13.7354 3.83773 13.8876 4.11448 14.1921L19.0138 30.5813C19.3558 30.9576 19.5268 31.1457 19.7278 31.2152C19.9044 31.2764 20.0964 31.2764 20.2729 31.2152C20.4739 31.1457 20.645 30.9576 20.987 30.5813Z"
                                                stroke="white"
                                                stroke-width="3.3"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                        </svg>
                                    </div>
                                    <div className="self-stretch flex flex-col justify-start items-start gap-3">
                                        <div className="self-stretch justify-end text-white text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                            Quality
                                        </div>
                                        <div className="self-stretch justify-end text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">
                                            Every product we build is secure,
                                            scalable, and performance-driven.
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-1 h-80 p-6 bg-sky-950 rounded-3xl inline-flex flex-col justify-between items-start">
                                    <div data-svg-wrapper className="relative">
                                        <svg
                                            width="41"
                                            height="40"
                                            viewBox="0 0 41 40"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M18.8335 28.3334L22.1668 31.6667C22.4951 31.9951 22.8849 32.2555 23.3138 32.4332C23.7428 32.6108 24.2025 32.7023 24.6668 32.7023C25.1311 32.7023 25.5909 32.6108 26.0198 32.4332C26.4488 32.2555 26.8385 31.9951 27.1668 31.6667C27.4951 31.3384 27.7556 30.9487 27.9332 30.5197C28.1109 30.0908 28.2024 29.631 28.2024 29.1667C28.2024 28.7025 28.1109 28.2427 27.9332 27.8138C27.7556 27.3848 27.4951 26.9951 27.1668 26.6667"
                                                stroke="white"
                                                stroke-width="3.3"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                            <path
                                                d="M23.8327 23.3334L27.9994 27.5001C28.6624 28.1631 29.5617 28.5356 30.4994 28.5356C31.4371 28.5356 32.3364 28.1631 32.9994 27.5001C33.6624 26.8371 34.0349 25.9378 34.0349 25.0001C34.0349 24.0624 33.6624 23.1631 32.9994 22.5001L26.5327 16.0334C25.5952 15.0971 24.3244 14.5712 22.9994 14.5712C21.6744 14.5712 20.4036 15.0971 19.4661 16.0334L17.9994 17.5001C17.3364 18.1631 16.4371 18.5356 15.4994 18.5356C14.5617 18.5356 13.6624 18.1631 12.9994 17.5001C12.3364 16.8371 11.9639 15.9378 11.9639 15.0001C11.9639 14.0624 12.3364 13.1631 12.9994 12.5001L17.6827 7.81677C19.2031 6.30035 21.1859 5.33436 23.3171 5.07173C25.4484 4.8091 27.6063 5.26483 29.4494 6.36677L30.2327 6.83344C30.9424 7.26175 31.7861 7.4103 32.5994 7.25011L35.4994 6.66677"
                                                stroke="white"
                                                stroke-width="3.3"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                            <path
                                                d="M35.5002 5.00049L37.1668 23.3338H33.8335M5.50016 5.00049L3.8335 23.3338L14.6668 34.1672C15.3299 34.8302 16.2291 35.2027 17.1668 35.2027C18.1045 35.2027 19.0038 34.8302 19.6668 34.1672C20.3299 33.5041 20.7024 32.6048 20.7024 31.6672C20.7024 30.7295 20.3299 29.8302 19.6668 29.1672M5.50016 6.66716H18.8335"
                                                stroke="white"
                                                stroke-width="3.3"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                        </svg>
                                    </div>
                                    <div className="self-stretch flex flex-col justify-start items-start gap-3">
                                        <div className="self-stretch justify-end text-white text-2xl font-medium font-['Mona_Sans'] leading-loose">
                                            Collaboration
                                        </div>
                                        <div className="self-stretch justify-end text-neutral-300 text-base font-normal font-['Mona_Sans'] leading-normal tracking-tight">
                                            We see ourselves as partners in your
                                            success.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
