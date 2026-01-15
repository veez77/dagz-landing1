"use client";

import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { TerminalWindow } from "@/components/ui/terminal-window";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock, Terminal, Download, Loader2 } from "lucide-react";
import { useState } from "react";
import { AuditModal } from "./AuditModal";

export function Hero() {
    const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);

    const handleDownload = () => {
        setIsDownloading(true);
        // Simulate preparation time
        setTimeout(() => {
            const link = document.createElement('a');
            link.href = '/dagz-developer-edition.txt';
            link.download = 'dagz-developer-edition.txt';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setIsDownloading(false);
        }, 1500);
    };

    return (
        <Section className="pt-32 pb-20 relative">
            <AuditModal isOpen={isAuditModalOpen} onClose={() => setIsAuditModalOpen(false)} />
            {/* Background glow effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-dagz-blue/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16 space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
                        Stop Waiting for <span className="text-transparent bg-clip-text bg-gradient-to-r from-dagz-blue to-dagz-green">CI</span>.
                    </h1>
                    <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
                        Dagz is built to empower engineering teams by delivering unparalleled CI performance, cost
                        efficiency, and actionable insights, all while integrating effortlessly into existing workflows.
                        <br className="hidden md:block" />
                        Experience blazing-fast pipelines with minimal overhead and maximum accuracy.
                    </p>
                </motion.div>

                <motion.div
                    className="flex flex-wrap items-center justify-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <Button variant="glow" size="lg" className="group" onClick={() => setIsAuditModalOpen(true)}>
                        Start Silent Audit
                        <ArrowRight className="ml-2 size-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button variant="outline" size="lg" className="gap-2 border-slate-700 hover:bg-slate-800 text-slate-300" onClick={handleDownload} disabled={isDownloading}>
                        {isDownloading ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
                        {isDownloading ? "Preparing Download..." : "Developer Trial Version"}
                    </Button>
                </motion.div>

                <motion.div
                    className="pt-8 text-sm text-slate-500 font-medium"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    Trusted by engineering teams at
                    <div className="flex gap-8 items-center justify-center mt-4 opacity-50 grayscale">
                        {/* Placeholder Logos */}
                        <div className="h-6 w-24 bg-slate-700/50 rounded animate-pulse" />
                        <div className="h-6 w-24 bg-slate-700/50 rounded animate-pulse" />
                        <div className="h-6 w-24 bg-slate-700/50 rounded animate-pulse" />
                        <div className="h-6 w-24 bg-slate-700/50 rounded animate-pulse" />
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
            >
                {/* Comparison: Standard CI */}
                <TerminalWindow title="Standard CI" className="bg-black/50 border-red-500/20">
                    <div className="space-y-2 opacity-75">
                        <div className="flex justify-between text-slate-400">
                            <span>Running tests...</span>
                            <span className="text-red-400">Slow</span>
                        </div>
                        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-slate-600 w-[45%]" />
                        </div>
                        <div className="pt-4 space-y-1 text-xs text-slate-500">
                            <p>$ jest --runInBand</p>
                            <p>&gt; Test suite failed to run</p>
                            <p className="text-red-400">... Timeout (45m 12s)</p>
                        </div>
                    </div>
                </TerminalWindow>

                {/* Comparison: Dagz CI */}
                <TerminalWindow title="Dagz Optimized" className="bg-dagz-blue/5 border-dagz-blue/30 shadow-[0_0_50px_rgba(59,130,246,0.2)]">
                    <div className="space-y-4">
                        <div className="flex justify-between items-center text-dagz-blue">
                            <span className="flex items-center gap-2">
                                <ZapIcon />
                                Memory Optimization Active
                            </span>
                            <span className="text-dagz-green font-bold">92% Faster</span>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between text-xs text-slate-400">
                                <span>Analysis</span>
                                <span className="text-dagz-green">Done (0.4s)</span>
                            </div>
                            <div className="flex justify-between text-xs text-slate-400">
                                <span>Selection</span>
                                <span className="text-white">42/4500 tests</span>
                            </div>
                        </div>

                        <div className="p-3 bg-black/40 rounded border border-dagz-blue/20 text-xs font-mono space-y-1">
                            <p className="text-slate-400">$ dagz run --smart</p>
                            <p className="text-dagz-blue">&gt; Analyzing memory footprint...</p>
                            <p className="text-slate-300">&gt; Skipping 4,458 redundant tests</p>
                            <div className="flex items-center gap-2 text-dagz-green pt-2">
                                <CheckCircle2 className="size-3" />
                                <span>Success in 4m 12s</span>
                            </div>
                        </div>
                    </div>
                </TerminalWindow>
            </motion.div>
        </Section>
    );
}

function ZapIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="size-4 animate-pulse">
            <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
        </svg>
    );
}
