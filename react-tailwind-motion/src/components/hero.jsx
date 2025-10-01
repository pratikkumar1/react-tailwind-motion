import React from "react";

export const Hero = () => {
    return (
        <div className="flex flex-col gap-[24px] items-center justify-center mt-[80px] mx-auto">
            <button className="text-neutral-800 text-[12px] font-medium px-2.5 py-[3px] mb-6 bg-neutral-100 hover:bg-neutral-200/50 active:bg-neutral-300/50 rounded-full border-[1px] border-neutral-300/50 transition duration-180 ease-out cursor-pointer">
                Cap table basics →
            </button>
            <h1 className="text-5xl/tight tracking-tighter font-[600] max-w-xl text-center ">
                Magically simplify accounting and taxes
            </h1>
            <p className="text-base font-normal text-neutral-600 max-w-xl text-center ">
                Automated bookkeeping, effortless tax filing, real-time
                insights. <br /> Set up in 10 mins. Back to building by 12:35am.
            </p>
            <div className="flex gap-2">
                <button className="bg-blue-500 text-white px-4 py-2 font-medium text-sm cursor-pointer rounded-lg hover:bg-blue-600 active:bg-blue-700 transition duration-180 ease-out [text-shadow:0px_1px_1px_rgba(0,_0,_0,_0.16)] shadow-[0px_1px_4px_-1px_rgba(30,_31,_37,_0.38)]">
                    Get started
                </button>
                <button className="text-neutral-600 px-4 py-2 font-medium text-sm cursor-pointer rounded-lg hover:bg-neutral-500/10 active:bg-neutral-500/15 transition duration-180 ease-out">
                    Pricing →
                </button>
            </div>
            <p className="text-xs font-normal text-neutral-400 max-w-xl text-center ">
                For US-based C-Corps, LLCs, and PBCs.
            </p>
        </div>
    );
};
