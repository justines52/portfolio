import { Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { supabase } from "../../lib/supabase";
import { Button } from "../ui/button";

export const Contact = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus("idle");

        try {
            const { error } = await supabase.from("contact_messages").insert([
                {
                    name: formData.name,
                    email: formData.email,
                    subject: formData.subject,
                    message: formData.message,
                },
            ]);

            if (error) throw error;

            setSubmitStatus("success");
            setFormData({ name: "", email: "", subject: "", message: "" });
        } catch (error) {
            console.error("Error submitting form:", error);
            setSubmitStatus("error");
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setSubmitStatus("idle"), 5000);
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    return (
        <section
            id="contact"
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
                        GET IN TOUCH
                    </h2>
                    <p className="text-[#f6f6f6] text-xl mb-16 max-w-2xl [font-family:'Inter',Helvetica]">
                        Have a project in mind or want to collaborate? Let's create something
                        amazing together.
                    </p>

                    <div className="grid md:grid-cols-2 gap-12">
                        <div
                            className={`transition-all duration-1000 delay-200 ${
                                isVisible
                                    ? "opacity-100 translate-x-0"
                                    : "opacity-0 -translate-x-10"
                            }`}
                        >
                            <div className="space-y-8">
                                <div className="flex items-start gap-4 group cursor-pointer">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#522092]/40 to-[#0368ff]/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                        <Mail className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-lg mb-1 [font-family:'DM_Sans',Helvetica]">
                                            Email
                                        </h3>
                                        <p className="text-[#f6f6f6] [font-family:'Inter',Helvetica]">
                                            inesbesbes03@gmail.com
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 group cursor-pointer">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0368ff]/40 to-[#f5c974]/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                        <Phone className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-lg mb-1 [font-family:'DM_Sans',Helvetica]">
                                            Phone
                                        </h3>
                                        <p className="text-[#f6f6f6] [font-family:'Inter',Helvetica]">
                                            +213 659-047-403
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 group cursor-pointer">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#f5c974]/40 to-[#f22def]/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                        <MapPin className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-lg mb-1 [font-family:'DM_Sans',Helvetica]">
                                            Location
                                        </h3>
                                        <p className="text-[#f6f6f6] [font-family:'Inter',Helvetica]">
                                            Algeria-Oran
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-12 p-6 bg-gradient-to-br from-[#522092]/20 to-[#0368ff]/20 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <p className="text-[#f6f6f6] text-base leading-relaxed [font-family:'Inter',Helvetica]">
                                        I'm always open to discussing new projects, creative ideas, or
                                        opportunities to be part of your vision.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div
                            className={`transition-all duration-1000 delay-400 ${
                                isVisible
                                    ? "opacity-100 translate-x-0"
                                    : "opacity-0 translate-x-10"
                            }`}
                        >
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Your Name"
                                        className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#f6f6f6]/50 focus:outline-none focus:border-[#522092] transition-colors [font-family:'Inter',Helvetica]"
                                    />
                                </div>

                                <div>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="Your Email"
                                        className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#f6f6f6]/50 focus:outline-none focus:border-[#522092] transition-colors [font-family:'Inter',Helvetica]"
                                    />
                                </div>

                                <div>
                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        placeholder="Subject"
                                        className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#f6f6f6]/50 focus:outline-none focus:border-[#522092] transition-colors [font-family:'Inter',Helvetica]"
                                    />
                                </div>

                                <div>
                  <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Your Message"
                      rows={6}
                      className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#f6f6f6]/50 focus:outline-none focus:border-[#522092] transition-colors resize-none [font-family:'Inter',Helvetica]"
                  />
                                </div>

                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full h-14 bg-[#522092] hover:bg-[#6228a8] rounded-xl [font-family:'Mulish',Helvetica] font-bold text-white text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                >
                                    {isSubmitting ? "Sending..." : "Send Message"}
                                </Button>

                                {submitStatus === "success" && (
                                    <div className="p-4 bg-green-500/20 border border-green-500/30 rounded-xl text-green-300 text-center [font-family:'Inter',Helvetica]">
                                        Message sent successfully! I'll get back to you soon.
                                    </div>
                                )}

                                {submitStatus === "error" && (
                                    <div className="p-4 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300 text-center [font-family:'Inter',Helvetica]">
                                        Failed to send message. Please try again.
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
