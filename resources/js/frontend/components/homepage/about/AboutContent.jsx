import BadgeWhite from '../../../../common/badges/BadgeWhite';
import { useArrayTranslation } from '../../../../useArrayTranslation';
import AboutHeading from './AboutHeading';

const AboutContent = () => {
    const badgeTitle = useArrayTranslation("about_badge");

    return (
        <div className="flex relative flex-col gap-2 items-start self-stretch pr-14 flex-[1_0_0] max-md:pr-0">
            <BadgeWhite badgeTitle={badgeTitle} />
            <AboutHeading />
        </div>
    );
};

export default AboutContent;
