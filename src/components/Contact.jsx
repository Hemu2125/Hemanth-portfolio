import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Mail, Github, Linkedin, Send, Instagram } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      toast({
        title: "Form is not configured",
        description: "Set VITE_WEB3FORMS_ACCESS_KEY in your .env file.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject || `Portfolio Contact from ${formData.name}`,
          message: formData.message,
          botcheck: "",
        }),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.message || "Unable to send message right now.");
      }

      toast({
        title: "Message sent",
        description: "Thanks for reaching out. I will get back to you soon.",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast({
        title: "Failed to send",
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong while sending your message.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-secondary/10 border-t border-border/50">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionHeading
          title="Get In Touch"
          subtitle="I'm currently open to new opportunities. Whether you have a question or just want to say hi, feel free to reach out!"
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mt-12">
          <div className="lg:col-span-2 space-y-6">
            <Reveal delay={0.1}>
              <a
                href="mailto:chhsk2125@gmail.com"
                className="glass-card p-6 rounded-2xl flex items-center gap-4 hover:-translate-y-1 hover:border-accent-blue/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-accent-blue/10 flex items-center justify-center shrink-0 group-hover:bg-accent-blue group-hover:text-white transition-colors text-accent-blue">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">Email</p>
                  <p className="font-bold">chhsk2125@gmail.com</p>
                </div>
              </a>
            </Reveal>

            <Reveal delay={0.2}>
              <a
                href="https://www.linkedin.com/in/hemanth-sai-krishna-chinta-747570274/"
                target="_blank"
                rel="noreferrer"
                className="glass-card p-6 rounded-2xl flex items-center gap-4 hover:-translate-y-1 hover:border-blue-500/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors text-blue-500">
                  <Linkedin size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">LinkedIn</p>
                  <p className="font-bold">Hemanth Sai Krishna</p>
                </div>
              </a>
            </Reveal>

            <Reveal delay={0.3}>
              <a
                href="https://github.com/hemu2125"
                target="_blank"
                rel="noreferrer"
                className="glass-card p-6 rounded-2xl flex items-center gap-4 hover:-translate-y-1 hover:border-accent-purple/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-accent-purple/10 flex items-center justify-center shrink-0 group-hover:bg-accent-purple group-hover:text-white transition-colors text-accent-purple">
                  <Github size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">GitHub</p>
                  <p className="font-bold">hemu2125</p>
                </div>
              </a>
            </Reveal>
            <Reveal delay={0.4}>
              <a
                href="https://www.instagram.com/ch_h_s_k/"
                target="_blank"
                rel="noreferrer"
                className="glass-card p-6 rounded-2xl flex items-center gap-4 hover:-translate-y-1 hover:border-accent-purple/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-accent-purple/10 flex items-center justify-center shrink-0 group-hover:bg-accent-purple group-hover:text-white transition-colors text-accent-purple">
                  <Instagram size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">Instagram</p>
                  <p className="font-bold">ch_h_s_k</p>
                </div>
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-3">
            <Reveal delay={0.4}>
              <form onSubmit={handleSubmit} className="glass-card p-8 rounded-3xl space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-foreground ml-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all placeholder:text-muted-foreground/50"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground ml-1">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all placeholder:text-muted-foreground/50"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-foreground ml-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-accent-purple focus:ring-1 focus:ring-accent-purple outline-none transition-all placeholder:text-muted-foreground/50"
                    placeholder="Project Opportunity"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground ml-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-accent-purple focus:ring-1 focus:ring-accent-purple outline-none transition-all placeholder:text-muted-foreground/50 resize-none"
                    placeholder="Hello Hemanth, I'd like to talk about..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-linear-to-r from-accent-blue to-accent-purple text-white font-bold text-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-accent-purple/25 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Send size={20} />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="mt-24 pt-8 border-t border-border/50 text-center">
        <p className="text-muted-foreground text-sm font-medium">
          © {new Date().getFullYear()} Hemanth Sai Krishna Chinta. All rights reserved.
        </p>
      </div>
    </section>
  );
}
