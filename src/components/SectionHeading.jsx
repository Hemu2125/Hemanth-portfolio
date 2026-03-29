import { Reveal } from "./Reveal";

export function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-16 flex flex-col items-center text-center">
      <Reveal>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="text-gradient">{title}</span>
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">{subtitle}</p>
        </Reveal>
      )}
      <Reveal delay={0.2}>
        <div className="h-1 w-20 bg-linear-to-r from-accent-blue to-accent-purple rounded-full mt-6" />
      </Reveal>
    </div>
  );
}
