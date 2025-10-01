import React from "react";
import { cn } from "@/lib/utils";

export const Container = ({ children, className }) => {
    return <div className={cn("max-w-5xl mx-auto", className)}>{children}</div>;
};
