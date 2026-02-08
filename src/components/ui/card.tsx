
import { cn } from "@/lib/utils";
import { HTMLMotionProps, motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps extends HTMLMotionProps<"div"> {
    children: ReactNode;
    className?: string;
    gradual?: boolean;
}

export const Card = ({ children, className, gradual, ...props }: CardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }} // Re-using original initial for now, as new variables are not defined
            whileInView={{ opacity: 1, y: 0 }} // Re-using original whileInView for now
            viewport={{ once: true, margin: "-100px" }} // Re-using original viewport for now
            // variants={variants} // variants not defined, omitting for now
            transition={{ duration: 0.5, ease: "easeOut" }} // Re-using original transition for now
            className={cn(
                "relative rounded-3xl overflow-hidden bg-slate-900/40 border border-white/5 backdrop-blur-md transition-all duration-500",
                "hover:border-cyan-500/30 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]",
                "group",
                className
            )}
            {...props} // Keeping {...props} as it was in the original
        >
            {/* Spotlight Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-duration-500 pointer-events-none" />

            <div className="relative z-10 h-full">
                {children}
            </div>
        </motion.div>
    );
};
