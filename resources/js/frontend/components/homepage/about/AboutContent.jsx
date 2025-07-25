import React from 'react';
import AboutBadge from './AboutBadge';
import AboutHeading from './AboutHeading';

const AboutContent = () => {
    return (
        <div className="flex relative flex-col gap-2 items-start self-stretch pr-14 flex-[1_0_0] max-md:pr-0">
            <AboutBadge />
            <AboutHeading />
        </div>
    );
};

export default AboutContent;
