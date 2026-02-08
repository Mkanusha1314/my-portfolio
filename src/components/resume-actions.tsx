"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import Link from "next/link";

export const ResumeActions = () => {
    return (
        <div className="max-w-4xl mx-auto mb-8 flex justify-between items-center print:hidden">
            <Link href="/">
                <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-100">
                    &larr; Back to Portfolio
                </Button>
            </Link>
            <Button onClick={() => window.print()} className="bg-slate-900 text-white hover:bg-slate-800">
                <Download className="mr-2 h-4 w-4" /> Save as PDF
            </Button>
        </div>
    );
};
