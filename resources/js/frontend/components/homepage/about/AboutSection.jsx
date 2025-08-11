import React from 'react';
import AboutContent from './AboutContent';
import AboutDescription from './AboutDescription';
import LogoIcon from '../../../../common/logo/LogoIcon';

const AboutSection = () => {
    return (
        <section
            className="flex relative flex-col gap-2.5 items-start self-stretch px-10 md:px-20 py-52 bg-white"
            aria-labelledby="about-heading"
            role="region"
        >
            <div className="flex relative gap-14 items-start self-stretch bg-white rounded-3xl max-md:flex-col max-md:gap-8 max-sm:gap-6">
                <AboutContent />
                <AboutDescription />
            </div>
            <LogoIcon />
        </section>
    );
};

export default AboutSection;
