"use client";

import { motion } from "framer-motion";
import { Badge } from "../ui/badge";
import { Code2, Database, Wrench, Award, Terminal, Cpu } from "lucide-react";
import { skillsData } from "@/lib/data";

export const Skills = () => {
    return (
        <section id="skills" className="py-32 px-6 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute inset-0 bg-grid-white opacity-[0.02] pointer-events-none" />
            <div className="absolute right-0 top-1/4 w-96 h-96 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl font-bold mb-4">Technical Ecosystem</h2>
                    <p className="text-slate-400">The tools I use to build intelligent systems.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

                    {/* Core Stack - Large Focus */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="md:col-span-8 p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/50 to-slate-950 border border-slate-800 relative overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="flex items-center gap-3 mb-6 relative z-10">
                            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                                <Code2 className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white">Core Engineering</h3>
                                <p className="text-sm text-slate-500">Full-Stack AI Development</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
                            {skillsData.core.map((tech) => (
                                <div key={tech} className="bg-slate-950/50 border border-slate-800/50 p-4 rounded-xl text-center hover:border-slate-600 transition-colors">
                                    <span className="font-medium text-slate-300">{tech}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Certifications - Vertical Highlight */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="md:col-span-4 p-8 rounded-3xl bg-slate-900/30 border border-slate-800 backdrop-blur-sm flex flex-col justify-between"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 rounded-xl bg-yellow-500/10 text-yellow-500">
                                <Award className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold text-white">Certifications</h3>
                        </div>

                        <ul className="space-y-4">
                            {skillsData.certifications.map((cert) => (
                                <li key={cert.name} className="flex items-start gap-3">
                                    <div className={`mt-1.5 h-1.5 w-1.5 rounded-full bg-${cert.color}-500 shadow-[0_0_10px_${cert.color}]`} />
                                    <div>
                                        <span className="block text-white font-medium">{cert.name}</span>
                                        <span className="text-xs text-slate-500">{cert.issuer}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Tooling & Admin - Horizontal */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="md:col-span-12 p-8 rounded-3xl bg-slate-950 border border-slate-800 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between"
                    >
                        <div className="flex items-center gap-4 min-w-[200px]">
                            <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                                <Wrench className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">Tools & Ops</h3>
                                <p className="text-sm text-slate-500">Workflow & Admin</p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3 flex-1">
                            {skillsData.tools.map((tool) => (
                                <Badge key={tool} variant="default" className="bg-slate-900 border-slate-800 hover:bg-slate-800 text-slate-400 px-4 py-2 text-sm">
                                    {tool}
                                </Badge>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};
