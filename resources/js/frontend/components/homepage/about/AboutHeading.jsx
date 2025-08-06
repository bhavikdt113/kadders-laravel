"use client";
import { useEffect, useRef, useState } from "react";
import { useArrayTranslation } from "../../../../useArrayTranslation";

const AboutHeading = () => {
    const containerRef = useRef(null);
    const about = useArrayTranslation("about_kadders");
    const [highlightedWords, setHighlightedWords] = useState([]);

    const words1 = about.heading_sentence_one.split(" ");
    const words2 = about.heading_sentence_two.split(" ");
    const allWords = [...words1, ...words2];

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;

            const rect = containerRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            // How much of the container is visible
            const visibleTop = Math.min(Math.max(0, windowHeight - rect.top), (rect.height + 300));
            const scrollProgress = Math.min(1, visibleTop / (rect.height + 300));

            const totalWords = allWords.length;
            const visibleWordCount = Math.floor(scrollProgress * totalWords);

            const newHighlighted = Array.from({ length: visibleWordCount }, (_, i) => i);
            setHighlightedWords(newHighlighted);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll(); // Initial check

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const renderWords = (words, offset = 0) =>
        words.map((word, index) => {
            const isHighlighted = highlightedWords.includes(index + offset);
            return (
                <span
                    key={index + offset}
                    className={`transition-colors duration-500 ease-in-out ${isHighlighted ? "text-black" : "text-neutral-300"
                        }`}
                >
                    {word + " "}
                </span>
            );
        });

    return (
        <header
            ref={containerRef}
            className="relative self-stretch text-5xl font-medium tracking-tighter leading-[57.6px]"
        >
            <h1>
                {renderWords(words1)}
                {renderWords(words2, words1.length)}
            </h1>
        </header>
    );
};

export default AboutHeading;
