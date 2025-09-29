"use client";
import * as React from "react";
import { ChevronDown } from "./icons/ChevronDown";
import { CloseIcon } from "./icons/CloseIcon";
import { PenIcon } from "./icons/PenIcon";
import { KaddersLogoWhite } from "./logo/KaddersLogoWhite";

export const MobileMenu = ({ topLevelMenu, megaMenu, onClose }) => {
    const [openMainIndex, setOpenMainIndex] = React.useState(null);
    const [openMegaIndex, setOpenMegaIndex] = React.useState(null);
    const [openSubMega, setOpenSubMega] = React.useState({});
    const [isVisible, setIsVisible] = React.useState(false);

    React.useEffect(() => {
        const t = setTimeout(() => setIsVisible(true), 10);
        return () => clearTimeout(t);
    }, []);

    const handleClose = () => {
        setIsVisible(false);
        setTimeout(onClose, 300); // match transition
    };

    const toggleMain = (idx) => {
        setOpenMainIndex((prev) => (prev === idx ? null : idx));
        setOpenMegaIndex(null);
        setOpenSubMega({});
    };

    const toggleMega = (idx) => {
        setOpenMegaIndex((prev) => (prev === idx ? null : idx));
        setOpenSubMega({});
    };

    const toggleSubMega = (catIdx, gi) => {
        setOpenSubMega((prev) => ({
            ...prev,
            [catIdx]: prev[catIdx] === gi ? null : gi
        }));
    };

    return (
        <div className="fixed inset-0 z-50 flex top-15">
            <div
                className={`flex-1 bg-black/40 transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
                onClick={handleClose}
            ></div>

            <div
                className={`w-full bg-white h-[60rem] p-4 overflow-y-auto transform transition-transform duration-300 ease-in-out ${isVisible ? "translate-x-0" : "translate-x-full"}`}
            >
                <div className="flex justify-between items-center mb-6">
                    <a href="/">
                        <KaddersLogoWhite height={30} width={210} />
                    </a>
                    <button onClick={handleClose}>
                        <CloseIcon height={24} width={24} />
                    </button>
                </div>

                {/* Top-level menu */}
                <div className="w-full bg-white flex flex-col justify-start items-start">
                    {topLevelMenu.map((item, idx) => {
                        const isMainOpen = openMainIndex === idx;
                        if (item.hasMega) {
                            return (
                                <div key={idx} className="w-full bg-white flex flex-col justify-start items-start">
                                    <div className="self-stretch py-4 border-b border-zinc-100 inline-flex justify-between items-center" onClick={() => toggleMain(idx)}>
                                        <div className="flex justify-start items-center gap-3">
                                            <PenIcon height={20} width={20} stroke="#0392EA" />
                                            <div className="text-neutral-500 text-sm font-medium font-['Mona_Sans'] leading-tight">
                                                {item.title}
                                            </div>
                                        </div>

                                        <ChevronDown
                                            className={`transform transition-transform duration-300 ease-in-out origin-center ${isMainOpen ? "rotate-x-180" : "rotate-x-0"
                                                }`}
                                            style={{ transform: isMainOpen ? "rotateX(180deg)" : "rotateX(0deg)" }}
                                            height={14}
                                            width={14}
                                            viewBox="0 0 16 14"
                                        />
                                    </div>

                                    {/* Accordion for mega menu */}
                                    <div
                                        className={`w-full overflow-hidden transition-all duration-300 ${isMainOpen ? "max-h-[1000px]" : "max-h-0"}`}
                                    >
                                        <div className="pl-5 pb-3">
                                            {megaMenu.map((cat, catIdx) => {
                                                const isCatOpen = openMegaIndex === catIdx;
                                                return (
                                                    <div key={cat.key} className="w-full bg-white flex flex-col justify-start items-start">
                                                        <div className="w-full py-4 border-b border-zinc-100 inline-flex justify-between items-center" onClick={() => toggleMega(catIdx)}>
                                                            <div className="flex justify-start items-center gap-3">
                                                                <div className="text-neutral-500 text-sm font-medium font-['Mona_Sans'] leading-tight">
                                                                    {cat.title}
                                                                </div>
                                                            </div>

                                                            <ChevronDown
                                                                className={`transform transition-transform duration-300 ease-in-out origin-center ${isCatOpen ? "rotate-x-180" : "rotate-x-0"
                                                                    }`}
                                                                style={{ transform: isCatOpen ? "rotateX(180deg)" : "rotateX(0deg)" }}
                                                                height={14}
                                                                width={14}
                                                                viewBox="0 0 16 14"
                                                            />
                                                        </div>

                                                        {/* Sub-accordion for groups */}
                                                        <div
                                                            className={`w-full overflow-hidden transition-all duration-300 ${isCatOpen ? "max-h-[800px]" : "max-h-0"}`}
                                                        >
                                                            <div className="pl-5 pb-2 space-y-3">
                                                                {cat.groups.map((group, gi) => {
                                                                    const isSubCatOpen = openSubMega[catIdx] === gi;
                                                                    return (
                                                                        <div key={gi} className="w-full bg-white flex flex-col justify-start items-start">
                                                                            <div className="w-full py-4 border-b border-zinc-100 inline-flex justify-between items-center" onClick={() => toggleSubMega(catIdx, gi)}>
                                                                                <div className="flex justify-start items-center gap-3">
                                                                                    <div className="text-neutral-500 text-sm font-medium font-['Mona_Sans'] leading-tight">
                                                                                        {group.heading}
                                                                                    </div>
                                                                                </div>

                                                                                <ChevronDown
                                                                                    className={`transform transition-transform duration-300 ease-in-out origin-center ${isSubCatOpen ? "rotate-x-180" : "rotate-x-0"
                                                                                        }`}
                                                                                    style={{ transform: isSubCatOpen ? "rotateX(180deg)" : "rotateX(0deg)" }}
                                                                                    height={14}
                                                                                    width={14}
                                                                                    viewBox="0 0 16 14"
                                                                                />
                                                                            </div>

                                                                            {/* Items */}
                                                                            <div
                                                                                className={`overflow-hidden transition-all duration-300 ${isSubCatOpen ? "max-h-[500px]" : "max-h-0"}`}
                                                                            >
                                                                                <ul className="mt-1 space-y-1 pl-4 pb-2">
                                                                                    {group.items.map((it, ii) => (
                                                                                        <li key={ii}>
                                                                                            <a
                                                                                                href={it.url}
                                                                                                className="block text-sm text-gray-600 hover:text-sky-500 py-2"
                                                                                                onClick={handleClose}
                                                                                            >
                                                                                                {it.title}
                                                                                            </a>
                                                                                        </li>
                                                                                    ))}
                                                                                </ul>
                                                                            </div>
                                                                        </div>
                                                                    );
                                                                })}
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            );
                        }

                        // Non-mega menu items
                        return (
                            <a
                                key={idx}
                                href={item.url}
                                className="self-stretch py-4 border-b border-zinc-100 inline-flex justify-between items-center"
                                onClick={handleClose}
                            >
                                <div className="flex justify-start items-center gap-3">
                                    <PenIcon height={20} width={20} stroke="#0392EA" />
                                    <div className="text-neutral-500 text-sm font-medium font-['Mona_Sans'] leading-tight">
                                        {item.title}
                                    </div>
                                </div>
                            </a>
                        );
                    })}

                    <div className="pt-10">
                        <a
                            href="/contact-us"
                            className="flex lg:hidden gap-2 justify-center items-center px-5 py-3 bg-sky-500 rounded-xl cursor-pointer max-sm:px-4 max-sm:py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:ring-offset-2 hover:bg-sky-600 transition-colors"
                        >
                            <span className="text-base font-semibold leading-5 text-white max-sm:text-sm">
                                Get Quote
                            </span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};
