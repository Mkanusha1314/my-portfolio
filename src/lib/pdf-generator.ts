
import { jsPDF } from "jspdf";

export async function generatePDF() {
    const doc = new jsPDF();

    // Colors
    const black = "#000000";
    const darkGray = "#333333";
    const lightGray = "#666666";
    const blue = "#2563eb";

    // Margins
    let yPos = 20;
    const leftMargin = 20;
    const lineHeight = 7;

    // Header
    doc.setFontSize(22);
    doc.setTextColor(black);
    doc.text("ANUSHA H M", leftMargin, yPos);
    yPos += 8;

    doc.setFontSize(10);
    doc.setTextColor(darkGray);
    doc.text("Bengaluru, India | mkanusha1314@gmail.com | +91 8296503968", leftMargin, yPos);
    yPos += 12; // Gap after header

    // Section Function
    const addSectionTitle = (title: string) => {
        doc.setFontSize(12);
        doc.setTextColor(blue);
        doc.setFont("helvetica", "bold");
        doc.text(title.toUpperCase(), leftMargin, yPos);
        doc.setDrawColor(200, 200, 200);
        doc.line(leftMargin, yPos + 2, 190, yPos + 2);
        yPos += 10;
    };

    const addJob = (title: string, company: string, date: string, details: string[]) => {
        doc.setFontSize(11);
        doc.setTextColor(black);
        doc.setFont("helvetica", "bold");
        doc.text(title, leftMargin, yPos);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        const dateWidth = doc.getStringUnitWidth(date) * 10 / doc.internal.scaleFactor;
        doc.text(date, 190 - dateWidth - 15, yPos); // Align right
        yPos += 5;

        doc.setFont("helvetica", "italic");
        doc.setTextColor(darkGray);
        doc.text(company, leftMargin, yPos);
        yPos += 6;

        doc.setFont("helvetica", "normal");
        doc.setTextColor(black);
        details.forEach(detail => {
            doc.text(`• ${detail}`, leftMargin + 5, yPos);
            yPos += 5;
        });
        yPos += 4;
    };

    // PROFESSIONAL SUMMARY
    addSectionTitle("Professional Summary");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(black);
    const summary = "Passionate and detail-oriented individual with a strong foundation in software development, AI, machine learning, IT support, troubleshooting, and developing efficient tech solutions. Committed to creating intelligent, reliable systems while continuously learning and applying emerging technologies to solve real-world challenges.";
    const splitSummary = doc.splitTextToSize(summary, 170);
    doc.text(splitSummary, leftMargin, yPos);
    yPos += (splitSummary.length * 5) + 6;

    // EXPERIENCE
    addSectionTitle("Experience");
    addJob(
        "Junior AI Developer",
        "AITSP | Mysuru",
        "April 2025 – Present",
        [
            "Worked on LLMs, NLP, Python, OpenAI API, and Flask.",
            "Built AI-powered chatbots and automation solutions.",
            "Integrated full-stack AI applications with Next.js."
        ]
    );

    // TECHNICAL SKILLS
    addSectionTitle("Technical Skills");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(black);

    doc.setFont("helvetica", "bold");
    doc.text("Programming & Database:", leftMargin, yPos);
    doc.setFont("helvetica", "normal");
    doc.text("C, C++, Python, HTML, CSS, MySQL, Next.js, Flask", leftMargin + 50, yPos);
    yPos += 6;

    doc.setFont("helvetica", "bold");
    doc.text("Tools & Platforms:", leftMargin, yPos);
    doc.setFont("helvetica", "normal");
    doc.text("OpenAI API, ServiceNow, Jira, TeamViewer, Power BI", leftMargin + 50, yPos);
    yPos += 6;

    doc.setFont("helvetica", "bold");
    doc.text("System Admin:", leftMargin, yPos);
    doc.setFont("helvetica", "normal");
    doc.text("Active Directory, OS Installation, Troubleshooting", leftMargin + 50, yPos);
    yPos += 10;

    // PROJECTS
    addSectionTitle("Key Projects");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("Classification of Yoga Hand Mudras", leftMargin, yPos);
    doc.setFont("helvetica", "normal");
    doc.text("2024", 170, yPos);
    yPos += 5;
    doc.text("• Utilized Python, OpenCV, and Machine Learning for accurate gesture recognition.", leftMargin + 5, yPos);
    yPos += 5;
    doc.text("• Promoted correct yoga practices through reliable ML-based identification.", leftMargin + 5, yPos);
    yPos += 8;

    doc.setFont("helvetica", "bold");
    doc.text("AI-Based 8 Puzzle Solver", leftMargin, yPos);
    doc.setFont("helvetica", "normal");
    doc.text("2024", 170, yPos);
    yPos += 5;
    doc.text("• Designed an AI agent using A* Algorithm and Reinforcement Learning.", leftMargin + 5, yPos);
    yPos += 8;

    // EDUCATION
    addSectionTitle("Education");
    addJob("Master's Of Computer Applications", "University of Mysore", "2022 - 2024", ["CGPA: 6.3"]);
    addJob("Bachelor of Computer Applications", "Maharani's Science College", "2019 - 2022", ["CGPA: 7.4"]);

    // CERTIFICATES
    addSectionTitle("Certifications");
    doc.setFont("helvetica", "normal");
    doc.text("• Machine Learning (Simplilearn SkillUp) - Mar 2025", leftMargin, yPos); yPos += 6;
    doc.text("• 30-Days Power BI Micro Course (Learn More Pro) - Feb 2025", leftMargin, yPos); yPos += 6;
    doc.text("• 30-Days SQL Micro Course (Learn More Pro) - Feb 2025", leftMargin, yPos);

    const pdfOutput = doc.output("arraybuffer");
    return Buffer.from(pdfOutput);
}
