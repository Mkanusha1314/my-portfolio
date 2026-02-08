"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Terminal, ChevronDown } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import { heroData } from "@/lib/data";

export const Hero = () => {
    return (
        <section className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20 overflow-hidden">

            {/* Ambient Background Glows (Subtle touch to let Dotted Surface shine) */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-cyan-600/10 blur-[150px] rounded-full pointer-events-none mix-blend-screen opacity-50" />
            <div className="absolute bottom-0 inset-x-0 h-[300px] bg-gradient-to-t from-background via-background/60 to-transparent pointer-events-none" />

            <div className="max-w-4xl mx-auto w-full z-10 text-center relative">



                {/* Main Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6 leading-[1.1]"
                >
                    Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-cyan-300 animate-gradient-x">Intelligence</span> <br />
                    for the Future.
                </motion.h1>

                {/* Subheading */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
                >
                    I'm {heroData.name}, {heroData.role} based in {heroData.location}.
                    {heroData.description}
                </motion.p>

                {/* CTA Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Link href="#projects">
                        <Button size="lg" className="h-12 px-8 rounded-full bg-white text-black hover:bg-slate-200 transition-all text-base font-semibold shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                            View Selected Work
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>

                    <Link href="/resume">
                        <Button size="lg" variant="outline" className="h-12 px-8 rounded-full border-slate-800 hover:bg-slate-900 text-slate-300 text-base hover:text-white transition-colors">
                            <ArrowRight className="mr-2 h-4 w-4" /> {/* Or Download icon, keeping original logic mostly */}
                            View Resume
                        </Button>
                    </Link>
                </motion.div>

                {/* Tech Stack Marquee (Static for now, implies movement) */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="mt-20 pt-10 border-t border-white/5"
                >
                    <p className="text-sm text-slate-600 mb-6 uppercase tracking-widest">Powering Solutions With</p>
                    <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Placeholder generic logos represented by text for clean look */}
                        {heroData.techStack.map((tech) => (
                            <span key={tech} className="text-xl font-bold text-slate-500 hover:text-white transition-colors cursor-default">
                                {tech}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-600 cursor-pointer hover:text-white transition-colors p-4"
                onClick={() => {
                    const projectsSection = document.getElementById('projects');
                    projectsSection?.scrollIntoView({ behavior: 'smooth' });
                }}
            >
                <ChevronDown className="h-6 w-6" />
            </motion.div>

        </section>
    );
};
