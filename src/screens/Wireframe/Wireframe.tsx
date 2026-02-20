import { LinkedinIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../../components/ui/button";
import { About } from "../../components/sections/About";
import { Work } from "../../components/sections/Work";
import { Skills } from "../../components/sections/Skills";
import { Contact } from "../../components/sections/Contact";

const navigationItems = [
    { label: "ABOUT", href: "#about" },
    { label: "WORK", href: "#work" },
    { label: "SKILLS", href: "#skills" },
    { label: "CONTACT", href: "#contact" },
];

export const Wireframe = (): JSX.Element => {
    const [scrollY, setScrollY] = useState(0);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        document.documentElement.style.scrollBehavior = "smooth";
        // Load Orbitron font (Horizon-style geometric font)
        const link = document.createElement("link");
        link.href = "https://fonts.googleapis.com/css2?family=Orbitron:wght@700&display=swap";
        link.rel = "stylesheet";
        document.head.appendChild(link);
        return () => {
            document.documentElement.style.scrollBehavior = "auto";
        };
    }, []);

    return (
        <div className="bg-[#120720] w-full relative">
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div
                    className="absolute w-[521px] h-[246px] blur-[100px] bg-[linear-gradient(273deg,rgba(3,104,255,0.21)_0%,rgba(116,55,246,0.34)_37%,rgba(246,141,255,0)_100%)]"
                    style={{
                        top: `${150 - scrollY * 0.3}px`,
                        left: `${200 - scrollY * 0.2}px`,
                    }}
                />
                <div
                    className="absolute w-[521px] h-[246px] blur-[100px] bg-[linear-gradient(273deg,rgba(245,201,116,0.26)_0%,rgba(242,55,246,0.34)_22%,rgba(246,181,55,0.34)_23%,rgba(242,55,246,0.34)_47%,rgba(246,141,255,0)_100%)]"
                    style={{
                        top: `${300 - scrollY * 0.4}px`,
                        left: `${400 + scrollY * 0.2}px`,
                    }}
                />
                <div
                    className="absolute w-[761px] h-[362px] blur-[100px] bg-[linear-gradient(273deg,rgba(3,104,255,0.21)_0%,rgba(116,55,246,0.34)_37%,rgba(246,141,255,0)_100%)]"
                    style={{
                        top: `${700 + scrollY * 0.5}px`,
                        right: `${200 - scrollY * 0.3}px`,
                    }}
                />
                <div
                    className="absolute w-[761px] h-[362px] blur-[100px] bg-[linear-gradient(273deg,rgba(245,201,116,0.26)_0%,rgba(242,55,246,0.34)_22%,rgba(246,181,55,0.34)_23%,rgba(242,55,246,0.34)_47%,rgba(246,141,255,0)_100%)]"
                    style={{
                        top: `${1200 + scrollY * 0.4}px`,
                        right: `${400 + scrollY * 0.2}px`,
                    }}
                />
            </div>

            <header
                className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-[60px] py-6 transition-all duration-300 ${
                    isScrolled ? "bg-[#120720]/80 backdrop-blur-lg shadow-lg" : ""
                }`}
            >
                <div className="flex items-center">
                    <span
                        style={{
                            fontFamily: "'Orbitron', sans-serif",
                            fontWeight: 700,
                            fontSize: "clamp(16px, 2vw, 22px)",
                            color: "#ECECEC",
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                        }}
                    >
                        pxagnes
                    </span>
                </div>

                <nav className="hidden md:flex items-center gap-8 lg:gap-[100px]">
                    {navigationItems.map((item, index) => (
                        <a
                            key={index}
                            href={item.href}
                            className="text-white text-sm font-medium tracking-wide hover:text-[#f5c974] transition-colors cursor-pointer relative group"
                        >
                            {item.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#f5c974] transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    ))}
                </nav>

                <a
                    href="https://www.linkedin.com/in/ines-besbes-479086371 "
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden md:block"
                >
                    <LinkedinIcon className="w-6 h-6 text-white cursor-pointer hover:text-[#0368ff] transition-colors" />
                </a>
            </header>

            <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 md:px-20 pt-32 md:pt-0">

                <main className="flex flex-col items-center justify-center">
                    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 mb-12">
                        <h1
                            className="[font-family:'DM_Sans',Helvetica] font-medium text-[#fffefc] text-6xl md:text-8xl lg:text-[105px] tracking-[1.05px] leading-tight text-center md:text-right animate-fade-in"
                        >
                            BESBES
                            <br />
                            INES
                        </h1>

                        <div className="hidden md:block w-px h-[150px] md:h-[212px] bg-white/20" />

                        <div
                            className="[font-family:'Inter',Helvetica] font-normal text-[#f6f6f6] text-lg md:text-2xl lg:text-[32px] tracking-[1.60px] leading-relaxed md:leading-[46px] max-w-[593px] text-center md:text-left animate-fade-in"
                            style={{ animationDelay: "0.2s" }}
                        >
                            Backend Developer &amp; Creative Mind
                            <br />
                            Crafting digital experiences
                            <br />
                            through code, lens,
                            <br />
                            and sound.
                        </div>
                    </div>

                    <div
                        className="flex flex-col sm:flex-row items-center gap-6 md:gap-[42px] animate-fade-in"
                        style={{ animationDelay: "0.4s" }}
                    >
                        <Button
                            variant="ghost"
                            onClick={() =>
                                document
                                    .getElementById("work")
                                    ?.scrollIntoView({ behavior: "smooth" })
                            }
                            className="w-[199px] h-[75px] bg-[#52209240] hover:bg-[#52209260] hover:scale-105 rounded-[50px] backdrop-blur-[33px] [font-family:'Mulish',Helvetica] font-bold text-neutral-100 text-2xl transition-all duration-300"
                        >
                            View Work
                        </Button>

                        <Button
                            onClick={() => window.open("/cv.pdf", "_blank")}
                            className="w-[199px] h-[75px] bg-[#522092] hover:bg-[#6228a8] hover:scale-105 rounded-[50px] backdrop-blur-[33px] [font-family:'Mulish',Helvetica] font-bold text-neutral-100 text-2xl transition-all duration-300"
                        >
                            Curriculum Vitae
                        </Button>
                    </div>

                    <div
                        className="mt-20 animate-bounce cursor-pointer"
                        onClick={() =>
                            document
                                .getElementById("about")
                                ?.scrollIntoView({ behavior: "smooth" })
                        }
                    >
                        <svg
                            className="w-8 h-8 text-white/50 hover:text-white transition-colors"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                        </svg>
                    </div>
                </main>
            </div>

            <About />
            <Work />
            <Skills />
            <Contact />

            <footer className="relative z-10 py-12 px-6 md:px-20 border-t border-white/10">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[#f6f6f6] text-sm [font-family:'Inter',Helvetica]">
                        2024 Besbes Ines. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a
                            href="https://www.linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#f6f6f6] hover:text-white transition-colors"
                        >
                            <LinkedinIcon className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
};
