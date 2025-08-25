import { SearchIcon } from "../../../../../common/icons/SearchIcon";
import { CodeIcon } from "../../../../../common/icons/CodeIcon";
import { LineChartUpIcon } from "../../../../../common/icons/LineChartUpIcon";
import { PenIcon } from "../../../../../common/icons/PenIcon";
import { RocketIcon } from "../../../../../common/icons/RocketIcon";

export const MiddleLine = ({ lineRef, activeIconIndex }) => {
    return (
        <div className="self-stretch md:px-5 md:py-2.5 hidden md:relative md:inline-flex flex-col justify-center items-start gap-2.5 ">
            <div className="w-full flex-1 origin-top-left outline outline-2 outline-offset-[-1px] outline-zinc-100 relative">
                <div className="absolute left-1/2 -translate-x-1/2 w-1 top-0 bottom-0 rounded-full bg-zinc-200"></div>
                <div
                    ref={lineRef}
                    className="absolute left-1/2 -translate-x-1/2 w-1 bg-sky-500 origin-top rounded-full"
                    style={{
                        top: 0,
                        height: "0%",
                        transition: "height 0.1s linear",
                    }}
                ></div>
            </div>

            <div
                className={`w-10 h-10 p-2.5 left-0 top-[30px] absolute rounded-lg shadow inline-flex justify-center items-center overflow-hidden
                    ${activeIconIndex >= 0 ? "bg-sky-500" : "bg-white"}`}
            >
                <SearchIcon
                    width={24}
                    height={24}
                    stroke={activeIconIndex >= 0 ? "white" : undefined}
                    fill={activeIconIndex >= 0 ? "white" : undefined}
                />
            </div>

            <div
                className={`w-10 h-10 p-2.5 left-[2px] top-[305px] absolute rounded-lg shadow inline-flex justify-center items-center overflow-hidden
                    ${activeIconIndex >= 1 ? "bg-sky-500" : "bg-white"}`}
            >
                <PenIcon
                    width={24}
                    height={24}
                    stroke={activeIconIndex >= 1 ? "white" : "#0392EA"}
                />
            </div>

            <div
                className={`w-10 h-10 p-2.5 left-[2px] top-[580px] absolute rounded-lg shadow inline-flex justify-center items-center overflow-hidden
                    ${activeIconIndex >= 2 ? "bg-sky-500" : "bg-white"}`}
            >
                <CodeIcon
                    width={24}
                    height={24}
                    stroke={activeIconIndex >= 2 ? "white" : "#0392EA"}
                />
            </div>

            <div
                className={`w-10 h-10 p-2.5 left-[2px] top-[850px] absolute rounded-lg shadow inline-flex justify-center items-center overflow-hidden
                    ${activeIconIndex >= 3 ? "bg-sky-500" : "bg-white"}`}
            >
                <RocketIcon
                    width={24}
                    height={24}
                    stroke={activeIconIndex >= 3 ? "white" : "#0392EA"}
                    fill={activeIconIndex >= 3 ? "white" : "#0392EA"}
                />
            </div>

            <div
                className={`w-10 h-10 p-2.5 left-[2px] top-[1130px] absolute rounded-lg shadow inline-flex justify-center items-center overflow-hidden
                    ${activeIconIndex >= 4 ? "bg-sky-500" : "bg-white"}`}
            >
                <LineChartUpIcon
                    width={24}
                    height={24}
                    stroke={activeIconIndex >= 4 ? "white" : "#0392EA"}
                    fill={activeIconIndex >= 4 ? "white" : "#0392EA"}
                />
            </div>
        </div>
    )
};