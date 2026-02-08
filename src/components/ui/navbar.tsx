
"use client";

import { motion } from "framer-motion";
import { Copy, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
    { name: "Experience", href: "/#timeline" },
    { name: "Work", href: "/#projects" },
    { name: "Skills", href: "/#skills" },
];

export const Navbar = () => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText("mkanusha1314@gmail.com");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4 pointer-events-none"
        >
            <div className="pointer-events-auto bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-full px-2 py-2 flex items-center shadow-xl shadow-black/20">
                <Link href="/" className="px-4 py-2 font-bold text-white hover:text-slate-300 transition-colors">
                    Anusha HM
                </Link>

                <div className="h-6 w-px bg-slate-800 mx-2 hidden md:block" />

                <ul className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link
                                href={link.href}
                                className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors rounded-full hover:bg-slate-800"
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>


                <div className="flex items-center gap-6 ml-4">
                    <Link href="/schedule" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                        Get in Touch
                    </Link>

                    <Link href="/schedule">
                        <button className="bg-white hover:bg-slate-200 text-black text-sm font-bold px-5 py-2.5 rounded-full transition-all shadow-lg shadow-white/20 flex items-center gap-2">
                            Open to Work
                        </button>
                    </Link>
                </div>
            </div>
        </motion.nav>
    );
};
