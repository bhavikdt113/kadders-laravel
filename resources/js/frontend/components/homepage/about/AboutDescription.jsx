import { useArrayTranslation } from "../../../../useArrayTranslation";

const AboutDescription = () => {
    const about = useArrayTranslation("about_kadders");
    return (
        <div className="flex relative gap-2.5 items-center self-stretch px-0 py-10 flex-[1_0_0]">
            <article className="relative text-2xl leading-8 flex-[1_0_0] text-neutral-500">
                <p>{about.first_paragraph_right}</p>
                <br />
                <br />
                <p>{about.second_paragraph_right}</p>
            </article>
        </div>
    );
};

export default AboutDescription;
