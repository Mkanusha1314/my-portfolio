
"use client";

import { motion } from "framer-motion";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { ExternalLink, ArrowUpRight, Zap } from "lucide-react";
import Link from "next/link";
import { projectsData } from "@/lib/data";

export const Projects = () => {
    return (
        <section id="projects" className="py-24 px-6 relative bg-slate-950/20">
            <div className="max-w-6xl mx-auto">
                <div className="mb-16">
                    <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
                    <p className="text-slate-400">Building scalable engines for the AI era.</p>
                </div>

                <div className="flex flex-col gap-12">
                    {projectsData.map((project) => {
                        // Render Featured Card (GTMAxis)
                        if (project.type === 'featured') {
                            return (
                                <Link key={project.id} href={project.link} target="_blank" className="w-full group">
                                    <Card gradual className={`h-[500px] p-0 relative overflow-hidden border-${project.visualColor}-500/20 hover:border-${project.visualColor}-500/50 transition-all duration-500`}>
                                        <div className={`absolute inset-0 bg-gradient-to-br from-${project.visualColor}-500/10 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                        <div className="flex flex-col h-full relative z-10">
                                            <div className="flex-1 p-8 flex flex-col justify-center relative">
                                                <div className={`absolute top-6 right-6 p-2 rounded-full bg-${project.visualColor}-500/10 text-${project.visualColor}-400 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all`}>
                                                    <ArrowUpRight className="h-5 w-5" />
                                                </div>
                                                <div className="flex items-center gap-3 mb-4">
                                                    <Badge variant="live" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 px-3">{project.status}</Badge>
                                                    <span className="h-px flex-1 bg-gradient-to-r from-slate-800 to-transparent"></span>
                                                </div>
                                                <h3 className={`text-4xl font-bold text-white mb-3 group-hover:text-${project.visualColor}-100 transition-colors`}>{project.title}</h3>
                                                <p className="text-slate-400 text-lg leading-relaxed mb-6">{project.description}</p>
                                                <div className="flex gap-2">
                                                    {project.tags.map((tag) => (
                                                        <span key={tag} className="px-3 py-1 rounded-md bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 shadow-sm">{tag}</span>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className={`h-24 bg-gradient-to-t from-${project.visualColor}-950/40 to-transparent w-full border-t border-white/5 relative overflow-hidden`}>
                                                <div className="absolute inset-0 bg-grid-white opacity-[0.05]" />
                                                <div className={`absolute -right-10 -bottom-20 w-60 h-60 bg-${project.visualColor}-500/20 blur-[80px] rounded-full`} />
                                            </div>
                                        </div>
                                    </Card>
                                </Link>
                            );
                        }

                        // Render Tall Card (Mevreon)
                        if (project.type === 'tall') {
                            return (
                                <Link key={project.id} href={project.link} target="_blank" className="w-full group">
                                    <Card className="h-[400px] flex flex-col justify-end p-8 relative overflow-hidden bg-slate-900/20">
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                                        <div className="absolute top-8 right-8">
                                            <ExternalLink className="h-5 w-5 text-slate-500 group-hover:text-white transition-colors" />
                                        </div>
                                        <div className="relative z-10">
                                            <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                                            <p className="text-slate-400 mb-4">{project.description}</p>
                                            <p className="text-xs text-slate-600 uppercase tracking-widest font-semibold">Global Enterprise UI/UX</p>
                                        </div>
                                    </Card>
                                </Link>
                            );
                        }

                        // Render Wide Card (Community Hub)
                        if (project.type === 'wide') {
                            return (
                                <Link key={project.id} href={project.link} target="_blank" className="w-full group">
                                    <Card className="h-[250px] flex flex-col md:flex-row md:items-center justify-between p-8 group-hover:bg-slate-900/40 transition-colors">
                                        <div>
                                            <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                                            <p className="text-slate-400">{project.description}</p>
                                        </div>
                                        <div className="mt-4 md:mt-0 flex gap-2">
                                            {project.tags.map(tag => <Badge key={tag}>{tag}</Badge>)}
                                        </div>
                                    </Card>
                                </Link>
                            );
                        }

                        // Render Standard Card (Project 10x) - Non-Link
                        if (project.type === 'standard') {
                            return (
                                <div key={project.id} className="w-full">
                                    <Card className="h-[250px] p-6 flex flex-col justify-between hover:bg-slate-900/60 transition-colors cursor-default">
                                        <div className={`h-10 w-10 rounded-lg bg-${project.visualColor}-500/10 flex items-center justify-center mb-4`}>
                                            <Zap className={`h-5 w-5 text-${project.visualColor}-500`} />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-white">{project.title}</h3>
                                            <p className="text-slate-400 text-sm mt-1">{project.description}</p>
                                        </div>
                                    </Card>
                                </div>
                            );
                        }

                        return null; // Skip if not matched in first grid (e.g. beta)
                    })}
                </div>

                <div className="flex flex-col gap-6 mt-12">
                    {projectsData.filter(p => p.type === 'beta').map(project => (
                        <Card key={project.id} className="w-full p-6 flex items-center justify-between hover:bg-slate-900/40 transition-colors">
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <h3 className="text-lg font-bold text-white">{project.title}</h3>
                                    <Badge variant="beta">{project.tags[0]}</Badge>
                                </div>
                                <p className="text-slate-400 text-sm">{project.description}</p>
                            </div>
                            <div className={`h-10 w-10 rounded-full bg-${project.visualColor}-500/10 flex items-center justify-center`}>
                                <span className={`font-mono text-${project.visualColor}-400 font-bold`}>{project.icon}</span>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};
