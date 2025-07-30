"use client";
import { HandWithGlow } from "./HandWithGlow";

function GlowHandDesign() {
    return (
        <div className="flex rounded-[24px_24px_0_0] bg-slate-900 w-full overflow-hidden relative gap-2.5 justify-center items-center self-stretch border-b border-solid border-b-sky-700">
            <HandWithGlow />
        </div>
    );
}

export default GlowHandDesign;
