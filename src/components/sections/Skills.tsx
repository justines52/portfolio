import { useEffect, useRef, useState } from "react";

const skills = [
    { name: "Backend Development", level: 80, color: "#522092" },
    { name: "Database Design", level: 80, color: "#0368ff" },
    { name: "API Architecture", level: 80, color: "#f5c974" },
    { name: "Cloud Services", level: 20, color: "#f22def" },
    { name: "System Design", level: 70, color: "#7437f6" },
    { name: "Frontend Development", level: 70, color: "#f6b537" },
];

const tools = [
    // Frontend / UI
    "React", "HTML", "CSS", "Tailwind", "JavaFX", "Electron",

    // Backend / Server
    "Node.js", "Express.js", "Java", "Python","C","C++",

    // Databases
    "PostgreSQL", "MySQL", "SQLite", "JDBI",

    // Languages
    "JavaScript"
];

export const Skills = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [animatedLevels, setAnimatedLevels] = useState<number[]>(
        skills.map(() => 0)
    );
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    skills.forEach((skill, index) => {
                        setTimeout(() => {
                            setAnimatedLevels((prev) => {
                                const newLevels = [...prev];
                                newLevels[index] = skill.level;
                                return newLevels;
                            });
                        }, index * 150);
                    });
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="skills"
            ref={sectionRef}
            className="min-h-screen flex items-center justify-center px-6 md:px-20 py-20 relative"
        >
            <div className="max-w-6xl w-full">
                <div
                    className={`transition-all duration-1000 ${
                        isVisible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-10"
                    }`}
                >
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 [font-family:'DM_Sans',Helvetica]">
                        SKILLS & EXPERTISE
                    </h2>
                    <p className="text-[#f6f6f6] text-xl mb-16 max-w-2xl [font-family:'Inter',Helvetica]">
                        A comprehensive toolkit built through years of experience and
                        continuous learning.
                    </p>

                    <div className="grid md:grid-cols-2 gap-16">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-8 [font-family:'DM_Sans',Helvetica]">
                                Core Competencies
                            </h3>
                            <div className="space-y-6">
                                {skills.map((skill, index) => (
                                    <div key={index} className="group">
                                        <div className="flex justify-between mb-2">
                      <span className="text-[#f6f6f6] font-medium [font-family:'Inter',Helvetica]">
                        {skill.name}
                      </span>
                                            <span className="text-[#f6f6f6] font-medium">
                        {animatedLevels[index]}%
                      </span>
                                        </div>
                                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                            <div
                                                className="h-full rounded-full transition-all duration-1000 ease-out group-hover:scale-105 origin-left"
                                                style={{
                                                    width: `${animatedLevels[index]}%`,
                                                    backgroundColor: skill.color,
                                                    boxShadow: `0 0 20px ${skill.color}40`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold text-white mb-8 [font-family:'DM_Sans',Helvetica]">
                                Technologies & Tools
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {tools.map((tool, index) => (
                                    <div
                                        key={index}
                                        className={`px-4 py-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all duration-300 cursor-default ${
                                            isVisible
                                                ? "opacity-100 translate-y-0"
                                                : "opacity-0 translate-y-5"
                                        }`}
                                        style={{ transitionDelay: `${index * 50}ms` }}
                                    >
                    <span className="text-[#f6f6f6] font-medium [font-family:'Inter',Helvetica]">
                      {tool}
                    </span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-12 p-6 bg-gradient-to-br from-[#522092]/20 to-[#0368ff]/20 rounded-2xl border border-white/10 backdrop-blur-sm">
                                <p className="text-[#f6f6f6] text-lg leading-relaxed [font-family:'Inter',Helvetica]">
                                    Always exploring new technologies and methodologies to stay at
                                    the cutting edge of backend development.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
