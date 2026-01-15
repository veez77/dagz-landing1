"use client";

import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Cloud, Lock, ShieldCheck, Cpu } from "lucide-react";

export function BentoGrid() {
    return (
        <Section>
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">Intelligence at Scale</h2>
                <p className="text-slate-400">Built for security-conscious engineering teams.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto auto-rows-[300px]">
                {/* Feature 1: Smart Selection (Large) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="md:col-span-2 row-span-1 rounded-3xl bg-dagz-surface border border-dagz-border p-8 relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-dagz-blue/10 blur-[80px] rounded-full -mr-16 -mt-16 transition-opacity group-hover:opacity-100" />

                    <div className="relative z-10 h-full flex flex-col justify-between">
                        <div>
                            <div className="size-12 rounded-xl bg-dagz-blue/20 flex items-center justify-center mb-6">
                                <Cpu className="size-6 text-dagz-blue" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Smart Selection</h3>
                            <p className="text-slate-400 max-w-md">
                                Our Memory-Based Analysis engine maps your entire dependency graph to run only the tests relevant to your changes. 100% Accuracy guaranteed.
                            </p>
                        </div>
                        <div className="w-full h-32 bg-black/50 rounded-xl border border-dagz-border mt-6 p-4 font-mono text-xs text-slate-500 overflow-hidden">
                            <div className="text-dagz-green">$ dagz status</div>
                            <div className="grid grid-cols-8 gap-1 mt-2">
                                {Array.from({ length: 32 }).map((_, i) => (
                                    <div key={i} className={cn("h-4 rounded-sm", i % 7 === 0 ? "bg-dagz-blue" : "bg-slate-800")} />
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Feature 2: Cloud Efficiency */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    viewport={{ once: true }}
                    className="md:col-span-1 row-span-1 rounded-3xl bg-dagz-surface border border-dagz-border p-8 relative overflow-hidden group"
                >
                    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-dagz-green/5 to-transparent" />
                    <Cloud className="size-10 text-dagz-green mb-6" />
                    <h3 className="text-xl font-bold text-white mb-2">Cloud Efficiency</h3>
                    <p className="text-slate-400 text-sm">
                        Cut your AWS/GCP bills by up to 40% by eliminating redundant compute hours.
                    </p>
                    <div className="mt-8 text-3xl font-bold text-dagz-green">-40% <span className="text-sm font-normal text-slate-500">Cost</span></div>
                </motion.div>

                {/* Feature 3: Zero Data Egress (Security) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                    className="md:col-span-1 row-span-1 rounded-3xl bg-dagz-surface border border-dagz-border p-8 relative overflow-hidden group"
                >
                    <ShieldCheck className="size-10 text-white mb-6" />
                    <h3 className="text-xl font-bold text-white mb-2">Zero Data Egress</h3>
                    <p className="text-slate-400 text-sm">
                        Runs entirely within your Cloud or On-Prem servers. No source code ever flows to our servers. Only metadata.
                    </p>

                </motion.div>

                {/* Feature 4: Easy Integration */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    viewport={{ once: true }}
                    className="md:col-span-2 row-span-1 rounded-3xl bg-dagz-surface border border-dagz-border p-8 relative overflow-hidden flex flex-col md:flex-row items-center gap-8"
                >
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-2">Works with your stack</h3>
                        <p className="text-slate-400 text-sm">
                            Seamless integration with GitHub Actions, GitLab CI, Jenkins, and Azure-DevOps. Currently supporting Python (coming soon: JavaScript/TypeScript, Java, Go).
                        </p>
                    </div>

                    <div className="flex gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Logos would go here, using placeholders for now */}
                        <div className="size-12 bg-white/10 rounded-full" />
                        <div className="size-12 bg-white/10 rounded-full" />
                        <div className="size-12 bg-white/10 rounded-full" />
                        <div className="size-12 bg-white/10 rounded-full" />
                    </div>
                </motion.div>

            </div>
        </Section>
    );
}
