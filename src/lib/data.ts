import { Code2, Database, Wrench, Award, Terminal, Cpu, Zap, ExternalLink, ArrowUpRight } from "lucide-react";

export const heroData = {
    name: "Anusha HM",
    role: "Lead AI & Full-Stack Developer | Product Architect",
    location: "Bangalore",
    tagline: "Building Intelligence for the Future.",
    description: "I bridge the gap between complex AI research and scalable, production-ready applications.",
    cta: {
        primary: "View Selected Work",
        secondary: "Download Resume",
    },
    techStack: ['Next.js', 'React Native', 'Firebase', 'Vercel', 'OpenAI', 'Python']
};

export const projectsData = [
    {
        id: "gtmaxis",
        title: "GTMAxis.ai",
        description: "The Intelligent GTM Engine. Automated market entry & lead discovery using specialized LLM agents.",
        tags: ["Next.js 14", "Python", "OpenAI"],
        link: "https://www.gtmaxis.ai/",
        featured: true,
        status: "Live Production",
        gridClass: "md:col-span-2 md:row-span-2",
        visualColor: "cyan",
        type: "featured"
    },
    {
        id: "mevreon",
        title: "Mevreon / MEID",
        description: "High-performance design for US markets. Global Enterprise UI/UX.",
        tags: [],
        link: "https://meid.vercel.app/",
        featured: false,
        gridClass: "md:col-span-1 md:row-span-2",
        visualColor: "zinc",
        type: "tall"
    },
    {
        id: "community-hub",
        title: "Community Hub",
        description: "Enterprise Engagement Ecosystem. Real-time resource sharing.",
        tags: ["React", "Firebase"],
        link: "https://community.aitsp.in/",
        featured: false,
        gridClass: "md:col-span-2",
        visualColor: "zinc",
        type: "wide"
    },
    {
        id: "project-10x",
        title: "Project 10x",
        description: "Tools that increased team velocity by 10x.",
        tags: [],
        link: "#", // No link in original?
        featured: false,
        gridClass: "md:col-span-1",
        icon: "Zap",
        visualColor: "yellow",
        type: "standard"
    },
    {
        id: "ai-recruitment",
        title: "AI Recruitment Platform",
        description: "Smart Resume Parser with NLP matching.",
        tags: ["Beta"],
        link: "#",
        featured: false,
        gridClass: "p-6 md:col-span-2 lg:col-span-2",
        icon: "AI",
        visualColor: "purple",
        type: "beta"
    }
];

export const skillsData = {
    core: [
        "Deep Learning", "NLP", "Machine Learning", "RAG Pipelines", "Python (Data Structures)", "FastAPI", "REST API", "React.js", "Node.js", "Next.js 14", "React Native", "Firebase", "OpenAI API", "HuggingFace", "TailwindCSS", "Git"
    ],
    certifications: [
        { name: "Machine Learning", issuer: "Simplilearn", color: "yellow" },
        { name: "Power BI Specialized", issuer: "Learn More Pro", color: "green" }
    ],
    tools: [
        "Jira", "ServiceNow", "Active Directory", "Linux", "TeamViewer", "Git"
    ]
};

export const timelineData = [
    {
        role: "AI Developer",
        company: "TNBIT (AITSP)",
        period: "Jan 2026 – Present",
        description: [
            "Leading & Mentoring: Training a cross-functional team to ensure high-quality execution and adherence to modern AI standards.",
            "Strategic Evolution: Collaborating with the Founder to align technical roadmaps with GTM Axis business goals.",
            "Advanced Implementation: Owning the end-to-end scale of AI frameworks for global market readiness.",
            "Solution Engineering: Bridging high-level product concepts with scalable engineering reality."
        ],
    },
    {
        role: "Junior AI Developer",
        company: "TNBIT (Connectify Hub)",
        period: "Aug 2025 – Dec 2025",
        description: [
            "Product Ownership: Built GTM Axis and Community Platform from scratch, taking them from blank screen to live launch.",
            "Core AI Engine: Engineered the logic for customer profiling and competitor tracking, automating 80% of manual research.",
            "Full-Stack Development: Managed responsive UI/UX for US clients and ensured backend stability.",
            "Business Translation: Designed interfaces that turn complex AI data into actionable business insights."
        ],
    },
    {
        role: "AI Intern",
        company: "AITSP (Mysuru)",
        period: "May 2025 – Jul 2025",
        description: [
            "Contributed to real-time projects using Large Language Models (LLMs) and NLP.",
            "Built AI-powered applications that generate intelligent responses and automate tasks.",
            "Focused on enhancing user experience through intelligent automation."
        ],
    },
];

export const futureRolesData = [
    {
        title: "Full-Stack AI Engineer",
        quote: "\"I build the Model AND the Platform.\"",
        detail: "End-to-end Architecture",
        color: "purple"
    },
    {
        title: "AI Product Engineer",
        quote: "\"I turn business goals into shipped AI products.\"",
        detail: "User-Centric Development",
        color: "blue"
    }
];
