"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const BentoGrid = ({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) => {
    return (
        <div
            className={cn(
                "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto ",
                className
            )}
        >
            {children}
        </div>
    );
};

export const BentoCard = ({
    name,
    className,
    background,
    Icon,
    description,
    href,
    cta,
}: {
    name: string;
    className?: string;
    background?: ReactNode;
    Icon: any;
    description: string;
    href: string;
    cta: string;
}) => (
    <motion.div
        whileHover={{ y: -5 }}
        className={cn(
            "group relative col-span-1 flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/50 backdrop-blur-xl transition-all hover:border-white/20",
            className
        )}
    >
        <div className="absolute inset-0 z-0 opacity-20 transition-opacity group-hover:opacity-30">
            {background}
        </div>

        <div className="z-10 flex flex-col p-6 h-full">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-800/50 text-indigo-400 mb-4 transition-colors group-hover:bg-indigo-500/20 group-hover:text-indigo-300">
                <Icon size={24} />
            </div>

            <div>
                <h3 className="text-xl font-bold tracking-tight text-zinc-100 mb-2">
                    {name}
                </h3>
                <p className="max-w-[12rem] text-sm text-zinc-400 group-hover:text-zinc-200 transition-colors">
                    {description}
                </p>
            </div>

            <div className="mt-auto pt-4 flex items-center gap-2 text-xs font-semibold text-zinc-500 transition-colors group-hover:text-indigo-400">
                <span>{cta}</span>
                <div className="h-[1px] w-4 bg-zinc-800 transition-all group-hover:w-8 group-hover:bg-indigo-500/50" />
            </div>
        </div>

        {/* Hover Glow Effect */}
        <div className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="absolute inset-[-1px] rounded-3xl border border-indigo-500/50 [mask-image:linear-gradient(to_bottom,transparent,black)]" />
        </div>
    </motion.div>
);
