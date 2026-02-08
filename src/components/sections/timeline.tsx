
"use client";

import { motion } from "framer-motion";
import { Card } from "../ui/card";

import { timelineData } from "@/lib/data";

export const Timeline = () => {
    return (
        <section id="timeline" className="py-24 px-6 relative">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl font-bold mb-4">My 1-Year Journey</h2>
                    <p className="text-slate-400">Rapid growth from Intern to Lead in 12 months.</p>
                </motion.div>

                <div className="relative space-y-12">
                    {/* Gradient Line */}
                    <div className="absolute left-[19px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-slate-800" />

                    {timelineData.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative pl-12"
                        >
                            {/* Timeline Dot with Glow */}
                            <div className="absolute left-[13px] top-6 h-3.5 w-3.5 rounded-full bg-black border-2 border-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] z-10" />

                            <Card className="relative p-8 hover:bg-slate-900/50 transition-colors border-slate-900 hover:border-slate-700 group">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
                                    <div>
                                        <h3 className="text-xl font-semibold text-white">{step.role}</h3>
                                        <p className="text-blue-400 text-sm font-medium">{step.company}</p>
                                    </div>
                                    <span className="text-sm font-mono text-slate-500 bg-slate-900 px-3 py-1 rounded-full w-fit">
                                        {step.period}
                                    </span>
                                </div>
                                <ul className="space-y-2">
                                    {step.description.map((item, i) => (
                                        <li key={i} className="text-slate-400 text-sm flex items-start">
                                            <span className="mr-2 text-slate-600">•</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
