import React from "react";
import { cn } from "../lib/utils";

const navLinks = [
    { title: "Founders", href: "/founders" },
    { title: "Guide", href: "/guide" },
    { title: "Pricing", href: "/pricing" },
    { title: "Log in", href: "/login" },
];

export const Navbar = () => {
    return (
        <div className={cn("flex items-center justify-between px-4 py-3")}>
            <h1 className={cn("text-2xl font-bold text-blue-900")}>Fintech</h1>
            <div className={cn("flex gap-4 items-center")}>
                {navLinks.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        className={cn(
                            "text-neutral-700 hover:text-neutral-400 font-medium text-sm transition duration-180 ease-out"
                        )}
                    >
                        {link.title}
                    </a>
                ))}
                <button className="bg-blue-500 text-white px-4 py-2 font-medium text-sm cursor-pointer rounded-lg hover:bg-blue-600 active:bg-blue-700 transition duration-180 ease-out [text-shadow:0px_1px_1px_rgba(0,_0,_0,_0.16)] shadow-[0px_1px_4px_-1px_rgba(30,_31,_37,_0.38)]">
                    Get started
                </button>
            </div>
        </div>
    );
};
