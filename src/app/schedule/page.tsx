"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Clock, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const timeSlots = [
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
    "04:00 PM", "04:30 PM"
];

// Simple helper to generate current month days
const getDaysInMonth = () => {
    const days = [];
    // Just a mock for the current view - typically would use date-fns
    for (let i = 1; i <= 30; i++) {
        days.push(i);
    }
    return days;
};

export default function SchedulePage() {
    const [selectedDate, setSelectedDate] = useState<number | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [step, setStep] = useState(1); // 1: Select, 2: Form, 3: Success
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleConfirm = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(e.target as HTMLFormElement);
        // Append session details explicitly
        formData.append("Requested Date", `February ${selectedDate}, 2026`);
        formData.append("Requested Time", selectedTime || "");
        formData.append("_subject", `New Discovery Call Request from ${formData.get('name')}`);
        formData.append("_template", "table");
        formData.append("_captcha", "false");

        try {
            // Use FormSubmit.co for backend-free email sending
            await fetch("https://formsubmit.co/ajax/mkanusha1314@gmail.com", {
                method: "POST",
                body: formData,
            });
            // We proceed to success step regardless to show feedback, 
            // as some CORS policies might trigger warnings but still send.
            setStep(3);
        } catch (error) {
            console.error("Submission error", error);
            // Fallback to mailto if ajax fails
            const subject = `New Portfolio Inquiry: ${formData.get('name')}`;
            const body = `Name: ${formData.get('name')}%0D%0AEmail: ${formData.get('email')}%0D%0ADetails:%0D%0A${formData.get('details')}%0D%0ASlot: Feb ${selectedDate} at ${selectedTime}`;
            window.location.href = `mailto:mkanusha1314@gmail.com?subject=${subject}&body=${body}`;
            setStep(3);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="min-h-screen pt-32 pb-20 px-6 flex flex-col items-center justify-center relative overflow-hidden">

            {/* Background Ambience */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />

            <div className="max-w-4xl w-full z-10">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Get in Touch</h1>
                    <p className="text-slate-400">Let's discuss your project and how AI can accelerate your timeline.</p>
                </div>

                {step === 3 ? (
                    /* Success State - Full Width Centered */
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-xl mx-auto"
                    >
                        <Card className="p-12 bg-slate-950 border-slate-800 flex flex-col items-center text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-b from-green-500/10 to-transparent pointer-events-none" />

                            <div className="h-24 w-24 bg-green-500/10 rounded-full flex items-center justify-center mb-8 relative z-10">
                                <CheckCircle2 className="h-12 w-12 text-green-500" />
                            </div>

                            <h2 className="text-3xl font-bold text-white mb-4 relative z-10">Request Drafted!</h2>

                            <p className="text-slate-400 mb-8 leading-relaxed relative z-10">
                                I've prepared an email for our meeting on <br />
                                <span className="text-white font-medium">Feb {selectedDate} at {selectedTime}</span>.
                            </p>

                            <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800 mb-8 w-full relative z-10">
                                <p className="text-sm text-slate-500 mb-2">Next Step:</p>
                                <p className="text-cyan-400 font-medium flex items-center justify-center gap-2">
                                    Check your email app to send the message to me.
                                </p>
                            </div>

                            <Button onClick={() => window.location.href = '/'} variant="outline" className="min-w-[200px] relative z-10">
                                Return to Portfolio
                            </Button>
                        </Card>
                    </motion.div>
                ) : (
                    <>
                        {/* Booking Steps */}
                        {step === 1 && (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Card 1: Session Info */}
                                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                                    <Card className="p-6 bg-slate-900/50 border-slate-800 backdrop-blur-sm h-full flex flex-col">
                                        <div className="h-12 w-12 bg-cyan-500/10 rounded-xl flex items-center justify-center text-cyan-400 mb-6">
                                            <Clock className="h-6 w-6" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-white mb-2">Session Type</h3>
                                        <p className="text-sm text-slate-400 mb-6">A 30-minute consultation to discuss your project requirements.</p>

                                        <div className="mt-auto space-y-3">
                                            <div className="p-3 bg-black/20 rounded-lg border border-slate-800/50 flex justify-between items-center">
                                                <span className="text-sm text-slate-500">Duration</span>
                                                <span className="text-sm font-medium text-white">30 Mins</span>
                                            </div>
                                            <div className="p-3 bg-black/20 rounded-lg border border-slate-800/50 flex justify-between items-center">
                                                <span className="text-sm text-slate-500">Video</span>
                                                <span className="text-sm font-medium text-white">G-Meet</span>
                                            </div>
                                        </div>
                                    </Card>
                                </motion.div>

                                {/* Card 2: Date Selection */}
                                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                                    <Card className="p-6 bg-slate-950/50 border-slate-800 h-full backdrop-blur-sm">
                                        <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                                            <CalendarIcon className="h-4 w-4 text-slate-500" /> Select Date
                                        </h3>
                                        <div className="grid grid-cols-7 gap-1">
                                            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                                                <div key={i} className="text-center text-[10px] uppercase text-slate-600 font-bold py-2">{d}</div>
                                            ))}
                                            {getDaysInMonth().map((day) => (
                                                <button
                                                    key={day}
                                                    onClick={() => setSelectedDate(day)}
                                                    className={cn(
                                                        "aspect-square rounded-md flex items-center justify-center text-sm transition-all relative overflow-hidden",
                                                        selectedDate === day
                                                            ? "bg-cyan-600 text-white shadow-lg shadow-cyan-500/20"
                                                            : "bg-slate-900/50 text-slate-400 hover:bg-slate-800 hover:text-white"
                                                    )}
                                                >
                                                    {day}
                                                </button>
                                            ))}
                                        </div>
                                    </Card>
                                </motion.div>

                                {/* Card 3: Time Selection */}
                                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                                    <Card className="p-6 bg-slate-950/50 border-slate-800 h-full flex flex-col backdrop-blur-sm">
                                        <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                                            <Clock className="h-4 w-4 text-slate-500" /> Select Time
                                        </h3>

                                        <div className="grid grid-cols-2 gap-2 mb-6">
                                            {timeSlots.map((time) => (
                                                <button
                                                    key={time}
                                                    onClick={() => setSelectedTime(time)}
                                                    disabled={!selectedDate}
                                                    className={cn(
                                                        "py-2 px-2 rounded-md text-xs font-medium border transition-all text-center",
                                                        selectedTime === time
                                                            ? "bg-cyan-500/10 border-cyan-500 text-cyan-400"
                                                            : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white",
                                                        !selectedDate && "opacity-30 cursor-not-allowed"
                                                    )}
                                                >
                                                    {time}
                                                </button>
                                            ))}
                                        </div>

                                        <div className="mt-auto">
                                            <Button
                                                disabled={!selectedDate || !selectedTime}
                                                onClick={() => setStep(2)}
                                                className="w-full"
                                            >
                                                Next Step <ArrowRight className="ml-2 h-4 w-4" />
                                            </Button>
                                        </div>
                                    </Card>
                                </motion.div>
                            </div>
                        )}

                        {step === 2 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="max-w-2xl mx-auto"
                            >
                                <Card className="p-8 bg-slate-950 border-slate-800">
                                    <div className="flex items-center gap-4 p-4 border border-cyan-500/20 bg-cyan-500/5 rounded-lg mb-8">
                                        <div className="h-12 w-12 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold text-lg">
                                            {selectedDate}
                                        </div>
                                        <div>
                                            <p className="text-white font-medium text-lg">February {selectedDate}, 2026</p>
                                            <p className="text-cyan-300">at {selectedTime}</p>
                                        </div>
                                    </div>

                                    <form onSubmit={handleConfirm} className="space-y-6">
                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-xs uppercase text-slate-500 font-semibold tracking-wider">Name</label>
                                                <input required name="name" type="text" className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="John Doe" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs uppercase text-slate-500 font-semibold tracking-wider">Email</label>
                                                <input required name="email" type="email" className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="john@example.com" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs uppercase text-slate-500 font-semibold tracking-wider">Project Details</label>
                                            <textarea name="details" className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors h-32 resize-none" placeholder="Briefly describe what you're looking to build..." />
                                        </div>

                                        <div className="flex gap-4 pt-4">
                                            <Button type="button" variant="ghost" onClick={() => setStep(1)} disabled={isSubmitting}>Back</Button>
                                            <Button type="submit" className="flex-1 bg-white text-black hover:bg-slate-200" disabled={isSubmitting}>
                                                {isSubmitting ? "Sending Request..." : "Confirm Booking"}
                                            </Button>
                                        </div>
                                    </form>
                                </Card>
                            </motion.div>
                        )}
                    </>
                )}
            </div>
        </main>
    );
}
