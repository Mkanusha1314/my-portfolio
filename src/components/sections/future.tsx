
"use client";

import { motion } from "framer-motion";
import { Card } from "../ui/card";
import { CheckCircle2 } from "lucide-react";
import { futureRolesData } from "@/lib/data";

export const Future = () => {
    return (
        <section className="py-24 px-6 relative">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <div className="flex items-center gap-2 mb-4">
                        <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-green-400 font-medium">Open to Work (Immediate Joining)</span>
                    </div>
                    <h2 className="text-4xl font-bold mb-4">Ready for the Next Level.</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        {futureRolesData.map((role, idx) => (
                            <Card key={idx} className={`p-8 border-l-4 ${role.color === 'purple' ? 'border-l-purple-500' : 'border-l-blue-500'}`}>
                                <h3 className="text-xl font-bold text-white mb-2">{role.title}</h3>
                                <p className="text-slate-400 italic mb-4">{role.quote}</p>
                                <div className="flex items-center text-sm text-slate-500">
                                    <CheckCircle2 className={`h-4 w-4 mr-2 ${role.color === 'purple' ? 'text-purple-500' : 'text-blue-500'}`} />
                                    {role.detail}
                                </div>
                            </Card>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
