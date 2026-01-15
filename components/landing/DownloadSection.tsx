"use client";

import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Copy, Terminal } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function DownloadSection() {
    const [copied, setCopied] = useState(false);
    const command = "pip install dagz-cli";

    const handleCopy = () => {
        navigator.clipboard.writeText(command);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Section className="border-y border-dagz-border bg-dagz-surface/20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 max-w-5xl mx-auto">
                <div className="flex-1 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dagz-blue/10 text-dagz-blue text-xs font-medium mb-4 border border-dagz-blue/20">
                        <Terminal className="size-3" />
                        Developer Edition
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-4">Try Dagz Locally</h2>
                    <p className="text-slate-400 mb-6 max-w-lg">
                        Experience the power of Memory-Based Analysis on your own machine.
                        The lightweight CLI runs entirely offline and helps you optimize your local workflow.
                    </p>
                    <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start text-sm text-slate-500">
                        <span className="flex items-center gap-1.5">
                            <div className="size-1.5 rounded-full bg-dagz-green" />
                            Python 3.8+
                        </span>
                        <span className="flex items-center gap-1.5">
                            <div className="size-1.5 rounded-full bg-dagz-green" />
                            Windows / Mac / Linux
                        </span>
                    </div>
                </div>

                <div className="w-full max-w-md">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="rounded-xl border border-dagz-border bg-black/50 p-6 backdrop-blur-sm relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-dagz-blue/10 blur-[40px] rounded-full -mr-10 -mt-10" />

                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-mono text-slate-500">Install via pip</span>
                        </div>

                        <div className="flex items-center gap-3 bg-dagz-surface border border-dagz-border rounded-lg p-3 font-mono text-sm relative group-hover:border-dagz-blue/30 transition-colors">
                            <span className="text-dagz-green">$</span>
                            <span className="text-white flex-1">{command}</span>
                            <Button
                                size="sm"
                                variant="ghost"
                                className={cn("h-8 w-8 p-0 hover:bg-slate-700 hover:text-white", copied && "text-dagz-green hover:text-dagz-green")}
                                onClick={handleCopy}
                            >
                                {copied ? <div className="font-sans text-[10px] font-bold">OK</div> : <Copy className="size-4" />}
                            </Button>
                        </div>

                        <div className="mt-4 text-xs text-slate-500 text-center">
                            Get up and running in <span className="text-white">less than 30 seconds</span>.
                        </div>
                    </motion.div>
                </div>
            </div>
        </Section>
    );
}
