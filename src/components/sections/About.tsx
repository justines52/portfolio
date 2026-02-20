import { useEffect, useRef, useState } from "react";
import myPhoto from "./me.jpg"; // ← Put your photo in your project folder

export const About = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="about"
            ref={sectionRef}
            className="min-h-screen flex items-center justify-center px-6 md:px-20 py-20 relative"
        >
            <div className="max-w-6xl w-full">
                <div
                    className={`transition-all duration-1000 ${
                        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    }`}
                >
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-12 [font-family:'DM_Sans',Helvetica]">
                        ABOUT ME
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* PHOTO */}
                        <div
                            className={`transition-all duration-1000 delay-200 ${
                                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                            }`}
                        >
                            <div className="w-full h-[400px] bg-gradient-to-br from-[#522092]/30 to-[#0368ff]/20 rounded-3xl backdrop-blur-sm border border-white/10 overflow-hidden flex items-center justify-center">
                                <img
                                    src={myPhoto}
                                    alt="Ines Besbes"
                                    className="w-full h-full object-cover rounded-3xl hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>

                        {/* TEXT */}
                        <div
                            className={`transition-all duration-1000 delay-400 ${
                                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
                            }`}
                        >
                            <p className="text-[#f6f6f6] text-lg md:text-xl leading-relaxed mb-6 [font-family:'Inter',Helvetica]">
                                I'm a passionate <span className="text-[#f5c974] font-semibold">Backend Developer</span> with a creative
                                twist. I don't just write code—I craft digital experiences that
                                merge functionality with artistry.
                            </p>

                            <p className="text-[#f6f6f6] text-lg md:text-xl leading-relaxed mb-6 [font-family:'Inter',Helvetica]">
                                Beyond the terminal, you'll find me behind a camera lens or
                                mixing sounds. This multidisciplinary approach gives me a unique
                                perspective on problem-solving and innovation.
                            </p>

                            <div className="space-y-4 mt-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-2 h-2 bg-[#522092] rounded-full"></div>
                                    <span className="text-[#f6f6f6] text-lg">Innovative Backend Solutions</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-2 h-2 bg-[#0368ff] rounded-full"></div>
                                    <span className="text-[#f6f6f6] text-lg">Creative Problem Solver</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-2 h-2 bg-[#f5c974] rounded-full"></div>
                                    <span className="text-[#f6f6f6] text-lg">Multidisciplinary Artist</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};