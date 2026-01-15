import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "glow"
    size?: "sm" | "md" | "lg"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dagz-blue disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
                    {
                        "bg-dagz-blue text-white hover:bg-dagz-blue/90 shadow-[0_0_15px_rgba(59,130,246,0.5)]": variant === "primary",
                        "bg-dagz-surface-highlight text-white hover:bg-dagz-surface-highlight/80": variant === "secondary",
                        "border border-dagz-border bg-transparent hover:bg-dagz-surface-highlight text-slate-300": variant === "outline",
                        "hover:bg-dagz-surface-highlight hover:text-white text-slate-400": variant === "ghost",
                        "bg-dagz-blue text-white shadow-[0_0_20px_rgba(59,130,246,0.6)] hover:shadow-[0_0_30px_rgba(59,130,246,0.8)] hover:scale-105 transition-all duration-300": variant === "glow",
                        "h-9 px-4 py-2": size === "sm",
                        "h-10 px-6 py-2": size === "md",
                        "h-12 px-8 text-base": size === "lg",
                    },
                    className
                )}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }
