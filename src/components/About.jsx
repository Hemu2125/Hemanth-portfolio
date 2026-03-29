import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { GraduationCap, MapPin } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading title="About Me" subtitle="My academic journey and professional background" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="glass-card p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blue/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-accent-blue/20 transition-colors duration-500" />
              <h3 className="text-2xl font-display font-bold mb-4">Who I am</h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                I am a Software Engineer specializing in Backend Development and Distributed Systems.
                Currently pursuing my B.Tech in Computer Science and Engineering at NIT Durgapur,
                I have a strong foundation in algorithms, system design, and building scalable applications.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                My passion lies in solving complex technical challenges, whether it's optimizing database
                replication latency or building robust real-time communication platforms. I thrive in environments
                that demand high performance and clean architecture.
              </p>
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.2}>
              <div className="glass-card p-6 rounded-2xl flex gap-6 hover:-translate-y-1 transition-transform duration-300">
                <div className="w-14 h-14 rounded-full bg-accent-blue/10 flex items-center justify-center shrink-0">
                  <GraduationCap className="text-accent-blue" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold">National Institute of Technology, Durgapur</h4>
                  <p className="text-accent-purple font-medium mb-2">B.Tech in Computer Science and Engineering</p>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin size={14} /> West Bengal, India</span>
                    <span>Nov 2022 – May 2026</span>
                  </div>
                  <div className="mt-3 inline-block px-3 py-1 rounded-full bg-accent-blue/10 text-accent-blue text-sm font-semibold border border-accent-blue/20">
                    CGPA: 8.90/10
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="glass-card p-6 rounded-2xl flex gap-6 hover:-translate-y-1 transition-transform duration-300">
                <div className="w-14 h-14 rounded-full bg-accent-purple/10 flex items-center justify-center shrink-0">
                  <GraduationCap className="text-accent-purple" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold">Sri Chaitanya, Mayuri Bhavan</h4>
                  <p className="text-accent-blue font-medium mb-2">Board of Intermediate Education, AP</p>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin size={14} /> Vijayawada, India</span>
                    <span>May 2020 – May 2022</span>
                  </div>
                  <div className="mt-3 inline-block px-3 py-1 rounded-full bg-accent-purple/10 text-accent-purple text-sm font-semibold border border-accent-purple/20">
                    Marks: 978/1000
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
