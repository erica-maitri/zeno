"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    className?: string;
    shimmerColor?: string;
    shimmerSize?: string;
    shimmerDuration?: string;
}

export const ShimmerButton = ({
    children,
    className,
    shimmerColor = "#ffffff",
    shimmerSize = "0.05em",
    shimmerDuration = "3s",
    ...props
}: ShimmerButtonProps) => {
    return (
        <button
            className={cn(
                "group relative flex items-center justify-center overflow-hidden rounded-full border border-white/10 bg-indigo-600 px-8 py-3 font-semibold text-white transition-all hover:scale-[1.02] active:scale-[0.98]",
                className
            )}
            {...props}
        >
            <div
                className="absolute inset-x-[-100%] inset-y-0 h-full w-[200%] transition-transform duration-1000 group-hover:duration-500"
                style={{
                    background: `linear-gradient(to right, transparent 0%, ${shimmerColor}10 40%, ${shimmerColor}20 50%, ${shimmerColor}10 60%, transparent 100%)`,
                    animation: `shimmer ${shimmerDuration} infinite linear alternate`,
                }}
            />
            <span className="relative z-10">{children}</span>

            <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
      `}</style>
        </button>
    );
};
