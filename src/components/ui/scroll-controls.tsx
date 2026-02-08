"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, ArrowDown } from "lucide-react";
import { Button } from "./button";

export const ScrollControls = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const scrollToBottom = () => {
        window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: "smooth",
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="fixed bottom-8 right-8 z-50 flex flex-col items-center bg-slate-900/90 backdrop-blur-xl border border-white/5 rounded-full shadow-2xl overflow-hidden"
                >
                    <button
                        onClick={scrollToTop}
                        className="p-3 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                        title="Scroll to Top"
                    >
                        <ArrowUp className="h-5 w-5" />
                    </button>

                    <div className="w-4 h-[1px] bg-white/5" />

                    <button
                        onClick={scrollToBottom}
                        className="p-3 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                        title="Scroll to Bottom"
                    >
                        <ArrowDown className="h-5 w-5" />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
