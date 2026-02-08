import { ResumeActions } from "@/components/resume-actions";
import { Mail, Github, Linkedin, Phone } from "lucide-react";

export default function ResumePage() {
    return (
        <main className="min-h-screen bg-slate-50 py-12 px-4 md:px-8 print:bg-white print:p-0">
            {/* Header / Actions - Client Component */}
            <ResumeActions />

            {/* Resume Paper */}
            <div className="max-w-4xl mx-auto bg-white shadow-xl print:shadow-none p-8 md:p-12 text-slate-900 font-serif leading-relaxed" style={{ minHeight: '297mm' }}>

                {/* Header */}
                <header className="text-center mb-8 border-b-2 border-slate-900 pb-6">
                    <h1 className="text-4xl font-bold uppercase tracking-wider mb-2">Anusha H M</h1>
                    <p className="text-lg mb-2">Bengaluru, India</p>
                    <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
                        <a href="mailto:mkanusha1314@gmail.com" className="flex items-center gap-1 hover:underline">
                            <Mail className="h-3 w-3" /> mkanusha1314@gmail.com
                        </a>
                        <span>|</span>
                        <a href="https://linkedin.com" target="_blank" className="flex items-center gap-1 hover:underline">
                            <Linkedin className="h-3 w-3" /> LinkedIn
                        </a>
                        <span>|</span>
                        <a href="https://github.com/Mkanusha1314" target="_blank" className="flex items-center gap-1 hover:underline">
                            <Github className="h-3 w-3" /> Github
                        </a>
                        <span>|</span>
                        <span className="flex items-center gap-1">
                            <Phone className="h-3 w-3" /> +91 8296503968
                        </span>
                    </div>
                </header>

                {/* Professional Summary */}
                <section className="mb-8">
                    <h2 className="text-lg font-bold uppercase border-b border-slate-300 mb-4 pb-1">Professional Summary</h2>
                    <p className="text-sm text-justify">
                        Passionate and detail-oriented individual with a strong foundation in software development, AI, machine learning, IT support, troubleshooting, and developing efficient tech solutions. Committed to creating intelligent, reliable systems while continuously learning and applying emerging technologies to solve real-world challenges.
                    </p>
                </section>

                {/* Experience */}
                <section className="mb-8">
                    <h2 className="text-lg font-bold uppercase border-b border-slate-300 mb-4 pb-1">Experience</h2>

                    <div className="mb-4">
                        <div className="flex justify-between items-baseline mb-1">
                            <h3 className="font-bold text-md">AI Developer</h3>
                            <span className="text-sm font-medium">April 2025 – Present</span>
                        </div>
                        <div className="flex justify-between items-baseline mb-2 text-sm">
                            <span className="italic">AITSP, Mysuru</span>
                            <span className="italic">1 Year of Experience</span>
                        </div>
                        <ul className="list-disc list-outside ml-5 text-sm space-y-1">
                            <li>Worked on LLMs, NLP, Python, OpenAI API, and Flask to build AI-powered chatbots and automation solutions.</li>
                        </ul>
                    </div>
                </section>

                {/* Technical Skills */}
                <section className="mb-8">
                    <h2 className="text-lg font-bold uppercase border-b border-slate-300 mb-4 pb-1">Technical Skills</h2>
                    <ul className="text-sm space-y-2">
                        <li>
                            <span className="font-bold">AI & Machine Learning:</span> Deep Learning, NLP, Generative AI, Prompt Engineering.
                        </li>
                        <li>
                            <span className="font-bold">Programming & Web:</span> Python, Next.js, React Native, TypeScript, Flask, MySQL, Firebase, AWS.
                        </li>
                        <li>
                            <span className="font-bold">Hardware & Software Support:</span> Experienced in troubleshooting peripherals, MS Office issues, antivirus setup, OS installation, and formatting.
                        </li>
                        <li>
                            <span className="font-bold">Remote Support & Tools:</span> Proficient with TeamViewer, AnyDesk, RDP, and handling tickets via ServiceNow, Zendesk, and Jira Service Desk.
                        </li>
                        <li>
                            <span className="font-bold">User & System Administration:</span> Skilled in Active Directory tasks like user management, password resets, and applying basic group policies.
                        </li>
                    </ul>
                </section>

                {/* Projects */}
                <section className="mb-8">
                    <h2 className="text-lg font-bold uppercase border-b border-slate-300 mb-4 pb-1">Projects</h2>

                    <div className="mb-4">
                        <div className="flex justify-between items-baseline mb-1">
                            <h3 className="font-bold">Classification of Yoga Hand Mudras</h3>
                            <span className="text-sm">2024</span>
                        </div>
                        <p className="text-xs italic mb-1">Tech Stack: Python, Open-CV, Machine Learning</p>
                        <ul className="list-disc list-outside ml-5 text-sm space-y-1">
                            <li><span className="font-semibold">Accurate Gesture Recognition:</span> Implemented key-point detection to classify yoga hand mudras precisely.</li>
                            <li><span className="font-semibold">Health & Wellness Support:</span> Promoted correct yoga practices through reliable ML-based gesture identification.</li>
                        </ul>
                    </div>

                    <div className="mb-4">
                        <div className="flex justify-between items-baseline mb-1">
                            <h3 className="font-bold">AI-Based 8 Puzzle Solver</h3>
                            <span className="text-sm">2024</span>
                        </div>
                        <p className="text-xs italic mb-1">Tech Stack: Python, Reinforcement Learning, A* Algorithm</p>
                        <ul className="list-disc list-outside ml-5 text-sm space-y-1">
                            <li><span className="font-semibold">Intelligent Path-finding:</span> Designed an AI agent to solve the 8-puzzle using path-finding and reinforcement learning.</li>
                            <li><span className="font-semibold">Algorithm Evaluation:</span> Demonstrated the effectiveness of various AI techniques for real-time problem-solving.</li>
                        </ul>
                    </div>

                    <div className="mb-4">
                        <div className="flex justify-between items-baseline mb-1">
                            <h3 className="font-bold">Railway Management System</h3>
                            <span className="text-sm">2024</span>
                        </div>
                        <p className="text-xs italic mb-1">Tech Stack: HTML, CSS, JavaScript, MySQL</p>
                        <ul className="list-disc list-outside ml-5 text-sm space-y-1">
                            <li><span className="font-semibold">Seamless Train Operations:</span> Developed a system for ticket booking, scheduling, and operations management.</li>
                            <li><span className="font-semibold">Secure Reservation:</span> Improved security and efficiency of seat reservations using database-driven automation.</li>
                        </ul>
                    </div>
                </section>

                {/* Education */}
                <section className="mb-8">
                    <h2 className="text-lg font-bold uppercase border-b border-slate-300 mb-4 pb-1">Education</h2>

                    <div className="mb-3">
                        <div className="flex justify-between items-baseline">
                            <h3 className="font-bold">University of Mysore</h3>
                            <span className="text-sm">Nov 2022 - Sept 2024</span>
                        </div>
                        <div className="flex justify-between items-baseline text-sm">
                            <span>Master's Of Computer Applications (MCA)</span>
                            <span>Mysuru, Karnataka</span>
                        </div>
                        <p className="text-sm mt-1">CGPA: 6.3</p>
                    </div>

                    <div className="mb-3">
                        <div className="flex justify-between items-baseline">
                            <h3 className="font-bold">Maharani’s Science College for Women</h3>
                            <span className="text-sm">June 2019 - Sept 2022</span>
                        </div>
                        <div className="flex justify-between items-baseline text-sm">
                            <span>Bachelor of Computer Applications (BCA)</span>
                            <span>Mysuru, Karnataka</span>
                        </div>
                        <p className="text-sm mt-1">CGPA: 7.4</p>
                    </div>

                    <div className="mb-3">
                        <div className="flex justify-between items-baseline">
                            <h3 className="font-bold">Kannada Bharathi College</h3>
                            <span className="text-sm">June 2018 - May 2019</span>
                        </div>
                        <div className="flex justify-between items-baseline text-sm">
                            <span>12th Board Examination</span>
                            <span>Kushalnagar, Karnataka</span>
                        </div>
                        <p className="text-sm mt-1">Percentage: 64.56%</p>
                    </div>
                </section>

                {/* Certificates */}
                <section>
                    <h2 className="text-lg font-bold uppercase border-b border-slate-300 mb-4 pb-1">Certificates</h2>
                    <ul className="list-decimal list-outside ml-5 text-sm space-y-2">
                        <li>
                            <span className="font-semibold">Machine Learning</span> – Certificate of Completion, Simplilearn SkillUp (Mar 2025)
                        </li>
                        <li>
                            <span className="font-semibold">30-Days Power BI Micro Course</span> – Certificate of Completion, Learn More Pro (Feb 2025)
                        </li>
                        <li>
                            <span className="font-semibold">30-Days SQL Micro Course</span> – Certificate of Completion, Learn More Pro (Feb 2025)
                        </li>
                    </ul>
                </section>

            </div>
        </main>
    );
}
