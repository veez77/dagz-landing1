"use client";

import { useState } from "react";
import { Copy, X, Loader2, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { submitAuditRequest } from "@/app/actions";
import { cn } from "@/lib/utils";

interface AuditModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function AuditModal({ isOpen, onClose }: AuditModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Close on Escape key
    if (typeof window !== "undefined") {
        window.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && isOpen) onClose();
        });
    }

    const handleSubmit = async (formData: FormData) => {
        setIsSubmitting(true);
        // Simulate network delay for better UX
        await new Promise(resolve => setTimeout(resolve, 1500));

        const result = await submitAuditRequest(formData);

        setIsSubmitting(false);
        if (result.success) {
            setIsSuccess(true);
            // Auto close after 3 seconds
            setTimeout(() => {
                setIsSuccess(false);
                onClose();
            }, 3000);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-md bg-dagz-surface border border-dagz-border rounded-xl shadow-2xl overflow-hidden"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
                        >
                            <X className="size-5" />
                        </button>

                        {isSuccess ? (
                            <div className="p-12 flex flex-col items-center text-center space-y-4">
                                <div className="size-16 rounded-full bg-dagz-green/20 flex items-center justify-center mb-4">
                                    <CheckCircle2 className="size-8 text-dagz-green" />
                                </div>
                                <h3 className="text-xl font-bold text-white">Request Sent!</h3>
                                <p className="text-slate-400">
                                    Thank you for your interest. We'll be in touch shortly with your audit details.
                                </p>
                            </div>
                        ) : (
                            <div className="p-8">
                                <div className="mb-6">
                                    <h2 className="text-2xl font-bold text-white mb-2">Start Silent Audit</h2>
                                    <p className="text-sm text-slate-400">
                                        Fill in your details to receive your personalized audit configuration.
                                    </p>
                                </div>

                                <form action={handleSubmit} className="space-y-4">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-xs font-medium text-slate-300">Full Name</label>
                                        <input
                                            name="name"
                                            type="text"
                                            required
                                            className="w-full h-10 px-3 rounded-md bg-black/40 border border-dagz-border text-white focus:outline-none focus:ring-2 focus:ring-dagz-blue/50"
                                            placeholder="John Doe"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-xs font-medium text-slate-300">Work Email</label>
                                        <input
                                            name="email"
                                            type="email"
                                            required
                                            className="w-full h-10 px-3 rounded-md bg-black/40 border border-dagz-border text-white focus:outline-none focus:ring-2 focus:ring-dagz-blue/50"
                                            placeholder="john@company.com"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="phone" className="text-xs font-medium text-slate-300">Phone Number</label>
                                        <input
                                            name="phone"
                                            type="tel"
                                            required
                                            className="w-full h-10 px-3 rounded-md bg-black/40 border border-dagz-border text-white focus:outline-none focus:ring-2 focus:ring-dagz-blue/50"
                                            placeholder="+1 (555) 000-0000"
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={isSubmitting}
                                        variant="glow"
                                        className="w-full mt-6"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="mr-2 size-4 animate-spin" />
                                                Sending...
                                            </>
                                        ) : (
                                            "Request Audit Access"
                                        )}
                                    </Button>
                                </form>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
