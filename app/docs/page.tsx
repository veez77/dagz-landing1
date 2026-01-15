"use client";

import { useState } from "react";
import { AuditModal } from "@/components/landing/AuditModal";

import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Section } from "@/components/ui/section";
import { TerminalWindow } from "@/components/ui/terminal-window";
import { Button } from "@/components/ui/button";
import { ArrowRight, Book, Shield, Terminal, Eye, FileText, Play, Download, Loader2, FileCheck, Copy, Check } from "lucide-react";
import Link from "next/link";

interface CodeBlockProps {
    code: string;
}

function CodeBlock({ code }: CodeBlockProps) {
    const [isCopied, setIsCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    return (
        <div className="relative group bg-black/50 rounded-lg border border-dagz-border overflow-hidden">
            <div className="flex items-center justify-between p-3 font-mono text-xs text-slate-300">
                <span>$ {code}</span>
                <button
                    onClick={handleCopy}
                    className="text-slate-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                    title="Copy to clipboard"
                >
                    {isCopied ? <Check className="size-3.5 text-dagz-green" /> : <Copy className="size-3.5" />}
                </button>
            </div>
        </div>
    );
}

export default function DocsPage() {
    const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
    const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);

    const handlePdfDownload = () => {
        setIsDownloadingPdf(true);
        setTimeout(() => {
            const link = document.createElement('a');
            link.href = '/dagz-technical-spec.pdf';
            link.download = 'dragz-technical-spec.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setIsDownloadingPdf(false);
        }, 1500);
    };

    return (
        <main className="min-h-screen bg-dagz-bg text-white selection:bg-dagz-blue/30 selection:text-white overflow-x-hidden font-sans">
            <Navbar />
            <AuditModal isOpen={isAuditModalOpen} onClose={() => setIsAuditModalOpen(false)} />

            <Section className="pt-32 pb-20">
                <div className="max-w-4xl mx-auto mb-16 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dagz-blue/10 text-dagz-blue text-xs font-medium mb-6 border border-dagz-blue/20">
                        <Book className="size-3" />
                        Documentation
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Onboarding Guides
                    </h1>
                    <p className="text-xl text-slate-400">
                        Choose your path to start optimizing your CI pipeline with Dagz.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">

                    {/* Path 1: Developer Trial */}
                    <div className="relative group">
                        <div className="absolute inset-0 bg-dagz-blue/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="relative h-full rounded-2xl border border-dagz-border bg-dagz-surface/50 p-8 flex flex-col">
                            <div className="size-12 rounded-xl bg-dagz-blue/20 flex items-center justify-center mb-6 border border-dagz-blue/30">
                                <Terminal className="size-6 text-dagz-blue" />
                            </div>
                            <h2 className="text-2xl font-bold mb-4">Developer Trial</h2>
                            <p className="text-slate-400 mb-8 flex-1">
                                Perfect for individual developers or small teams wanting to test Dagz locally or on a single repository.
                            </p>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <h3 className="font-medium text-white flex items-center gap-2">
                                        <span className="flex items-center justify-center size-5 rounded-full bg-slate-800 text-xs border border-slate-700">1</span>
                                        Install CLI
                                    </h3>
                                    <CodeBlock code="pip install dagz-cli" />
                                </div>

                                <div className="space-y-2">
                                    <h3 className="font-medium text-white flex items-center gap-2">
                                        <span className="flex items-center justify-center size-5 rounded-full bg-slate-800 text-xs border border-slate-700">2</span>
                                        Initialize Repo
                                    </h3>
                                    <CodeBlock code="dagz init" />
                                </div>

                                <div className="space-y-2">
                                    <h3 className="font-medium text-white flex items-center gap-2">
                                        <span className="flex items-center justify-center size-5 rounded-full bg-slate-800 text-xs border border-slate-700">3</span>
                                        Run Analysis
                                    </h3>
                                    <CodeBlock code="dagz run --dry-run" />
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-dagz-border">
                                <Link href="/" className="inline-flex items-center text-sm font-medium text-dagz-blue hover:text-dagz-blue/80 transition-colors">
                                    Download Developer Edition <ArrowRight className="ml-1 size-4" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Path 2: Enterprise Version */}
                    <div className="relative group">
                        <div className="absolute inset-0 bg-dagz-green/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="relative h-full rounded-2xl border border-dagz-border bg-dagz-surface/50 p-8 flex flex-col">
                            <div className="size-12 rounded-xl bg-dagz-green/20 flex items-center justify-center mb-6 border border-dagz-green/30">
                                <Shield className="size-6 text-dagz-green" />
                            </div>
                            <h2 className="text-2xl font-bold mb-4">Enterprise Version</h2>
                            <p className="text-slate-400 mb-8 flex-1">
                                For organizations requiring VPC deployment, SOC2 compliance, and infinite scale orchestration.
                            </p>

                            <div className="space-y-6">
                                {/* Step 1 */}
                                <div className="flex gap-4">
                                    <div className="size-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700 text-slate-400">
                                        <Eye className="size-4" />
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-white">Step 1: Read-Only Install</h3>
                                        <p className="text-sm text-slate-500 mt-1">Install the CLI in "Shadow Mode". We analyze your builds without affecting execution.</p>
                                    </div>
                                </div>

                                {/* Step 2 */}
                                <div className="flex gap-4">
                                    <div className="size-8 rounded-lg bg-dagz-green/10 flex items-center justify-center shrink-0 border border-dagz-green/20 text-dagz-green">
                                        <FileText className="size-4" />
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-white">Step 2: Savings Report</h3>
                                        <p className="text-sm text-slate-500 mt-1">Receive a detailed breakdown of potential time and cost savings based on your actual data.</p>
                                    </div>
                                </div>

                                {/* Step 3 */}
                                <div className="flex gap-4">
                                    <div className="size-8 rounded-lg bg-dagz-blue/10 flex items-center justify-center shrink-0 border border-dagz-blue/20 text-dagz-blue">
                                        <Play className="size-4" />
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-white">Step 3: Active Pilot</h3>
                                        <p className="text-sm text-slate-500 mt-1">Turn on orchestration for a subset of your tests to validate the savings in production.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-dagz-border">
                                <Button variant="glow" className="w-full" onClick={() => setIsAuditModalOpen(true)}>
                                    Schedule Onboarding Call
                                </Button>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Technical Resources Section */}
                <div className="max-w-4xl mx-auto mt-20">
                    <div className="rounded-xl border border-dagz-border bg-dagz-surface/30 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-start gap-4">
                            <div className="size-12 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                                <FileCheck className="size-6 text-slate-300" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">Technical Specification</h3>
                                <p className="text-slate-400 max-w-md text-sm">
                                    Download the complete technical breakdown of Dagz's Memory-Based Runtime Analysis and security architecture.
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="outline"
                            className="shrink-0 border-slate-700 hover:bg-slate-800 text-slate-300 min-w-[200px]"
                            onClick={handlePdfDownload}
                            disabled={isDownloadingPdf}
                        >
                            {isDownloadingPdf ? <Loader2 className="mr-2 size-4 animate-spin" /> : <Download className="mr-2 size-4" />}
                            {isDownloadingPdf ? "Preparing PDF..." : "Download Technical Brief"}
                        </Button>
                    </div>
                </div>

            </Section>

            <Footer />
        </main>
    );
}
