import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="bg-slate-950 border-t border-slate-900 py-12 px-6 relative z-10">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

                {/* Brand & Tagline */}
                <div className="text-center md:text-left">
                    <h3 className="text-2xl font-bold text-white mb-2">Anusha HM</h3>
                    <p className="text-slate-400 text-sm">Building Intelligence for the Future.</p>
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-6">
                    <Link href="https://github.com/Mkanusha1314" target="_blank" className="text-slate-400 hover:text-white transition-colors">
                        <Github className="h-5 w-5" />
                    </Link>
                    <Link href="https://linkedin.com" target="_blank" className="text-slate-400 hover:text-white transition-colors">
                        <Linkedin className="h-5 w-5" />
                    </Link>
                    <Link href="mailto:mkanusha1314@gmail.com" className="text-slate-400 hover:text-white transition-colors">
                        <Mail className="h-5 w-5" />
                    </Link>
                </div>

                {/* Copyright */}
                <div className="text-slate-500 text-sm">
                    &copy; {new Date().getFullYear()} Anusha HM. All rights reserved.
                </div>
            </div>
        </footer>
    );
};
