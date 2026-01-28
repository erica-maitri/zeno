"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const Marquee = ({
    className,
    children,
    reverse,
}: {
    className?: string;
    children: React.ReactNode;
    reverse?: boolean;
}) => {
    return (
        <div className={cn("flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)]", className)}>
            <motion.div
                animate={{
                    x: reverse ? [0, "calc(-50% - var(--gap)/2)"] : ["calc(-50% - var(--gap)/2)", 0],
                }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="flex min-w-full shrink-0 [gap:var(--gap)]"
            >
                {children}
                {children}
            </motion.div>
        </div>
    );
};
