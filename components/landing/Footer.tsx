import Link from "next/link";
import Image from "next/image";

export function Footer() {
    return (
        <footer className="border-t border-dagz-border bg-dagz-bg py-12">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight mb-4">
                            <Image
                                src="/dagz-logo.png"
                                alt="Dagz"
                                width={120}
                                height={40}
                                className="h-8 w-auto"
                            />
                        </Link>
                        <p className="text-sm text-slate-400">
                            Saving 90% of the CI time as you know it today
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><Link href="#" className="hover:text-dagz-blue">Memory Analysis</Link></li>
                            <li><Link href="#" className="hover:text-dagz-blue">Orchestration</Link></li>
                            <li><Link href="#" className="hover:text-dagz-blue">Integrations</Link></li>

                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-4">Resources</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><Link href="#" className="hover:text-dagz-blue">Documentation</Link></li>
                            <li><Link href="#" className="hover:text-dagz-blue">API Reference</Link></li>
                            <li><Link href="#" className="hover:text-dagz-blue">Blog</Link></li>
                            <li><Link href="#" className="hover:text-dagz-blue">Community</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><Link href="#" className="hover:text-dagz-blue">About</Link></li>
                            <li><Link href="#" className="hover:text-dagz-blue">Careers</Link></li>
                            <li><Link href="#" className="hover:text-dagz-blue">Legal</Link></li>
                            <li><Link href="#" className="hover:text-dagz-blue">Contact</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-dagz-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
                    <div>© {new Date().getFullYear()} Dagz Inc. All rights reserved.</div>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <div className="size-2 rounded-full bg-green-500 animate-pulse" />
                            <span>System Normal</span>
                        </div>
                        <div className="px-2 py-0.5 border border-slate-700 rounded text-[10px] bg-slate-800">
                            SOC2 Ready
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
