
"use client";

import { motion } from "framer-motion";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Copy, Check, Calendar, Mail, Globe } from "lucide-react";
import { useState } from "react";

export const Contact = () => {
    const [copied, setCopied] = useState(false);
    const email = "mkanusha1314@gmail.com";
    const phone = "+91 8296503968";
    const location = "Bengaluru, India";

    const handleCopy = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className="py-24 px-6 relative border-t border-slate-900">
            <div className="max-w-3xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <h2 className="text-3xl font-bold">Get in Touch with Me.</h2>
                    <p className="text-slate-400">Available for Full-time Roles & Freelance Projects.</p>

                    <Card className="p-8 max-w-lg mx-auto flex flex-col gap-6 items-center">
                        <div className="flex items-center gap-3 text-slate-400">
                            <Globe className="h-5 w-5" />
                            <span>Open to Global Opportunities</span>
                        </div>

                        <button
                            onClick={handleCopy}
                            className="group relative w-full flex items-center justify-between p-4 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all active:scale-[0.99]"
                        >
                            <span className="text-lg md:text-xl font-mono text-white group-hover:text-blue-400 transition-colors">
                                {email}
                            </span>
                            <div className="p-2 rounded-md bg-slate-800 text-slate-400 group-hover:bg-blue-500/10 group-hover:text-blue-400 transition-colors">
                                {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                            </div>

                            {copied && (
                                <span className="absolute -top-8 right-0 text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded">
                                    Copied!
                                </span>
                            )}
                        </button>

                        <div className="w-full flex items-center gap-4 text-xs text-slate-500 uppercase tracking-widest my-2">
                            <div className="h-px bg-slate-800 flex-1" />
                            Connect
                            <div className="h-px bg-slate-800 flex-1" />
                        </div>

                        <div className="flex flex-col md:flex-row gap-4 w-full">
                            <div className="flex-1 p-4 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 font-mono">
                                {phone}
                            </div>
                            <div className="flex-1 p-4 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 font-mono">
                                {location}
                            </div>
                        </div>

                        <Button size="lg" className="w-full" onClick={() => window.open('https://linkedin.com/', '_blank')}>
                            <Calendar className="mr-2 h-4 w-4" />
                            View LinkedIn Profile
                        </Button>
                    </Card>

                    <footer className="pt-20 pb-8 text-center text-slate-600 text-sm">
                        <p>Designed by Anusha HM. Built on <span className="text-slate-400">Next.js & Vercel</span>.</p>
                    </footer>
                </motion.div>
            </div>
        </section>
    );
};
