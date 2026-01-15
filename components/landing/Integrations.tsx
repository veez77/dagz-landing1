"use client";

import { Section } from "@/components/ui/section";

const integrations = [
    "GitHub Actions", "GitLab CI", "Jenkins", "CircleCI", "Azure DevOps", "Bitbucket Pipelines"
];

const languages = [
    "Python", "Node.js", "Go", "Rust", "Java", "Ruby"
];

export function Integrations() {
    return (
        <Section className="py-12 border-y border-dagz-border bg-black/20">
            <div className="text-center mb-8">
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Works seamlessly with your stack</h3>
            </div>

            <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                {integrations.map((name) => (
                    <div key={name} className="h-8 flex items-center justify-center text-lg font-bold text-slate-300">
                        {/* Placeholder for actual logos, using text for now */}
                        {name}
                    </div>
                ))}
            </div>

            <div className="mt-8 flex flex-col items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                    <span className="text-slate-500">Supported:</span>
                    <span className="px-2 py-0.5 rounded bg-dagz-blue/10 text-dagz-blue border border-dagz-blue/20 font-medium">Python</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                    <span>Coming Soon:</span>
                    <span>JavaScript/TypeScript</span>
                    <span>•</span>
                    <span>Java</span>
                    <span>•</span>
                    <span>Go</span>
                    <span>•</span>
                    <span>Rust</span>
                </div>
            </div>
        </Section>
    );
}
