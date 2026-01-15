import { cn } from "@/lib/utils";
import React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    container?: boolean;
}

export function Section({
    className,
    children,
    container = true,
    ...props
}: SectionProps) {
    return (
        <section
            className={cn("py-16 md:py-24 relative overflow-hidden", className)}
            {...props}
        >
            {container ? (
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    {children}
                </div>
            ) : (
                children
            )}
        </section>
    );
}
