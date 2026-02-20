import { useEffect, useRef, useState } from "react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
    {
        id: 1,
        title: "Dermatology Pharmacy Management App (CHU)",
        description: "Desktop application to manage pharmacy stock.\n" +
            "Handles products, lots, orders, entries, and exits.\n" +
            "JavaFX interface with tables, forms, and PDF reports.\n" +
            "Secure login system with encrypted passwords.",
        tags: ["Java", "JavaFX", "MySQL"],
        color: "from-[#522092]/40 to-[#0368ff]/40",
        githubLink: "https://github.com/justines52/GestionPharma",
        projectLink: "https://drive.google.com/drive/folders/1fT4oPcp1BXZ9OY1JGrNgxkXvpW06SmXy?usp=drive_link", // Add live link if available
    },
    {
        id: 2,
        title: "Law Firm Dashboard",
        description: "Dashboard for a legal office.\n" +
            "Includes case management and file tracking.\n" +
            "Dynamic view switching between sections like “Dashboard” and “Cases.”\n" +
            "Voice-to-text feature to transcribe notes.",
        tags: ["Electron", "Node.js", "HTML", "CSS","JavaScript"],
        color: "from-[#0368ff]/40 to-[#f5c974]/40",
        githubLink: "https://github.com/justines52/LawFirm",
        projectLink: "",
    },
    {
        id: 3,
        title: "Reservation App",
        description: "Desktop application to manage reservations.\n" +
            "Allows users to book, view, and cancel reservations.\n" +
            "Admin panel to manage users and reservation slots.\n" +
            "Interactive interface with tables and forms for easy management.",
        tags: ["Java", "JavaFX", "SQLite"],
        color: "from-[#f22def]/40 to-[#522092]/40",
        githubLink: "https://github.com/justines52/Reservation-System",
        projectLink: "",
    },
];

export const Work = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="work"
            ref={sectionRef}
            className="min-h-screen flex items-center justify-center px-6 md:px-20 py-20 relative"
        >
            <div className="max-w-7xl w-full">
                <div
                    className={`transition-all duration-1000 ${
                        isVisible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-10"
                    }`}
                >
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 [font-family:'DM_Sans',Helvetica]">
                        MY WORK
                    </h2>
                    <p className="text-[#f6f6f6] text-xl mb-16 max-w-2xl [font-family:'Inter',Helvetica]">
                        A collection of projects showcasing my expertise in backend
                        development, system architecture, and creative problem-solving.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8">
                        {projects.map((project, index) => (
                            <div
                                key={project.id}
                                className={`transition-all duration-1000 ${
                                    isVisible
                                        ? "opacity-100 translate-y-0"
                                        : "opacity-0 translate-y-10"
                                }`}
                                style={{ transitionDelay: `${(index + 1) * 150}ms` }}
                            >
                                <div className="group relative h-full">
                                    <div
                                        className={`absolute inset-0 bg-gradient-to-br ${project.color} rounded-3xl opacity-50 group-hover:opacity-70 transition-opacity duration-500 blur-xl`}
                                    />

                                    <div className="relative bg-[#1a0f2e]/80 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all duration-500 h-full flex flex-col group-hover:transform group-hover:scale-[1.02]">
                                        <h3 className="text-2xl font-bold text-white mb-4 [font-family:'DM_Sans',Helvetica]">
                                            {project.title}
                                        </h3>

                                        <p className="text-[#f6f6f6] text-base mb-6 flex-grow [font-family:'Inter',Helvetica]">
                                            {project.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {project.tags.map((tag, tagIndex) => (
                                                <span
                                                    key={tagIndex}
                                                    className="px-3 py-1 bg-white/5 rounded-full text-sm text-[#f6f6f6] border border-white/10"
                                                >
                          {tag}
                        </span>
                                            ))}
                                        </div>

                                        <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                            {project.projectLink && (
                                                <a href={project.projectLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#f6f6f6] hover:text-white transition-colors">
                                                    <ExternalLink className="w-5 h-5" />
                                                    <span className="text-sm">View Project</span>
                                                </a>
                                            )}
                                            {project.githubLink && (
                                                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#f6f6f6] hover:text-white transition-colors">
                                                    <Github className="w-5 h-5" />
                                                    <span className="text-sm">Source Code</span>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
