
import { cn } from "@/lib/utils";

interface BadgeProps {
    children: React.ReactNode;
    variant?: "live" | "beta" | "default";
    className?: string;
}

export const Badge = ({ children, variant = "default", className }: BadgeProps) => {
    const variants = {
        live: "bg-green-500/10 text-green-400 border-green-500/20",
        beta: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
        default: "bg-slate-800 text-slate-300 border-slate-700",
    };

    return (
        <span
            className={cn(
                "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2",
                variants[variant],
                className
            )}
        >
            {variant === "live" && (
                <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
            )}
            {children}
        </span>
    );
};
