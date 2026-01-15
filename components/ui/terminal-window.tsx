"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface TerminalWindowProps {
    title?: string;
    children: React.ReactNode;
    className?: string;
    headerClassName?: string;
}

export function TerminalWindow({ title = "bash", children, className, headerClassName }: TerminalWindowProps) {
    return (
        <div className={cn("rounded-xl border border-dagz-border bg-[#0B1120] overflow-hidden shadow-2xl shadow-black/50 font-mono text-sm", className)}>
            <div className={cn("flex items-center gap-2 px-4 py-3 bg-dagz-surface/50 border-b border-dagz-border", headerClassName)}>
                <div className="flex gap-1.5">
                    <div className="size-3 rounded-full bg-red-500/20 shadow-[0_0_8px_rgba(239,68,68,0.4)]" />
                    <div className="size-3 rounded-full bg-yellow-500/20 shadow-[0_0_8px_rgba(234,179,8,0.4)]" />
                    <div className="size-3 rounded-full bg-green-500/20 shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
                </div>
                <div className="ml-2 text-xs text-slate-500 font-medium">{title}</div>
            </div>
            <div className="p-4 text-slate-300">
                {children}
            </div>
        </div>
    );
}
