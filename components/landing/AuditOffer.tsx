"use client";

import { useState } from "react";
import { AuditModal } from "./AuditModal";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, Play, Eye } from "lucide-react";

export function AuditOffer() {
    const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);

    return (
        <Section className="bg-gradient-to-b from-dagz-bg to-dagz-surface/20">
            <AuditModal isOpen={isAuditModalOpen} onClose={() => setIsAuditModalOpen(false)} />
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Start with a Silent Audit</h2>
                <p className="text-slate-400 mb-12">
                    See exactly how much time and money you can save without changing your current workflow.
                    Zero risk, instant insights.
                </p>

                <div className="grid md:grid-cols-3 gap-6 text-left">
                    {/* Step 1 */}
                    <div className="bg-dagz-surface border border-dagz-border p-6 rounded-xl relative">
                        <div className="absolute -top-3 left-6 px-3 py-1 bg-dagz-surface border border-dagz-border text-xs text-dagz-blue font-bold uppercase tracking-wider rounded-full">Step 1</div>
                        <div className="size-10 bg-slate-800 rounded-lg flex items-center justify-center mb-4 text-slate-400">
                            <Eye className="size-5" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">Read-Only Install</h3>
                        <p className="text-sm text-slate-400">Install the CLI in "Shadow Mode". We analyze your builds without affecting execution.</p>
                    </div>

                    {/* Step 2 */}
                    <div className="bg-dagz-surface border border-dagz-border p-6 rounded-xl relative">
                        <div className="absolute -top-3 left-6 px-3 py-1 bg-dagz-surface border border-dagz-border text-xs text-dagz-green font-bold uppercase tracking-wider rounded-full">Step 2</div>
                        <div className="size-10 bg-dagz-green/10 rounded-lg flex items-center justify-center mb-4 text-dagz-green">
                            <FileText className="size-5" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">Savings Report</h3>
                        <p className="text-sm text-slate-400">Receive a detailed breakdown of potential time and cost savings based on your actual data.</p>
                    </div>

                    {/* Step 3 */}
                    <div className="bg-dagz-surface border border-dagz-border p-6 rounded-xl relative">
                        <div className="absolute -top-3 left-6 px-3 py-1 bg-dagz-surface border border-dagz-border text-xs text-white font-bold uppercase tracking-wider rounded-full">Step 3</div>
                        <div className="size-10 bg-dagz-blue/10 rounded-lg flex items-center justify-center mb-4 text-dagz-blue">
                            <Play className="size-5" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">Active Pilot</h3>
                        <p className="text-sm text-slate-400">Turn on orchestration for a subset of your tests to validate the savings in production.</p>
                    </div>
                </div>

                <div className="mt-12">
                    <Button variant="glow" size="lg" className="group" onClick={() => setIsAuditModalOpen(true)}>
                        Start Your Free Audit
                        <ArrowRight className="ml-2 size-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <p className="mt-4 text-xs text-slate-500">No credit card required • SOC2 Ready</p>
                </div>
            </div>
        </Section>
    );
}
