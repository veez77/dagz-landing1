"use client";

import { Section } from "@/components/ui/section";
import { motion } from "framer-motion";
import { Activity, BrainCircuit, Database, Search } from "lucide-react";

const steps = [
    {
        id: 1,
        title: "Analyze",
        description: "On every push, Dagz scans code changes to identify redundant steps and memory patterns.",
        icon: Activity,
    },
    {
        id: 2,
        title: "Orchestrate",
        description: "The engine selects only necessary tests and runs them in parallel with multi-algorithm optimization.",
        icon: BrainCircuit,
    },
    {
        id: 3,
        title: "Learn",
        description: "Results are stored as a baseline for future runs, constantly improving selection accuracy.",
        icon: Database,
    },
    {
        id: 4,
        title: "Explore",
        description: "Logs and metrics are instantly available for users to query and explore in real-time.",
        icon: Search,
    },
];

export function HowItWorks() {
    return (
        <Section id="how-it-works" className="bg-dagz-surface/30">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">The Dagz Intelligence Loop</h2>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    Continuous optimization that gets smarter with every commit.
                </p>
            </div>

            <div className="relative">
                {/* Connector Line (Desktop) */}
                <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-dagz-border">
                    <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-dagz-blue to-dagz-green w-1/2 opacity-50" />
                </div>

                <div className="grid md:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="relative flex flex-col items-center text-center group"
                        >
                            <div className="relative z-10 flex items-center justify-center size-24 rounded-2xl bg-dagz-surface border border-dagz-border group-hover:border-dagz-blue/50 transition-colors mb-6 shadow-xl">
                                <step.icon className="size-10 text-slate-400 group-hover:text-dagz-blue transition-colors" />
                                <div className="absolute inset-0 bg-dagz-blue/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl blur-xl" />
                            </div>

                            <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
