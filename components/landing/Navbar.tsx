"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";


export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-dagz-border/50 bg-dagz-bg/80 backdrop-blur-md">
            <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
                    <div className="flex items-center">
                        <Image
                            src="/dagz-logo.png"
                            alt="Dagz"
                            width={120}
                            height={40}
                            className="h-8 w-auto"
                            priority
                        />
                    </div>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
                    <Link href="#how-it-works" className="hover:text-white transition-colors">How it Works</Link>

                    <Link href="/docs" className="hover:text-white transition-colors">Docs</Link>
                </div>

                {/* <div className="flex items-center gap-4">
                    <Button variant="ghost" className="hidden sm:flex">Login</Button>
                    <Button variant="glow" size="sm" onClick={() => setIsAuditModalOpen(true)}>Start Free Audit</Button>
                </div> */}
            </div>
        </nav>
    );
}
