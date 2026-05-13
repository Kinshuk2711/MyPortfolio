import { motion } from "framer-motion";

const skills = [
  "React", "TypeScript", "Node.js", "Next.js", "PostgreSQL",
  "Tailwind CSS", "Framer Motion", "GraphQL", "Python", "AWS"
];

export function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-16 lg:px-32 relative">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <div className="flex items-center gap-4 mb-12">
          <div className="h-[1px] w-12 bg-primary" />
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wider">01. About Me</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I don't just write code; I design systems that feel alive. My background in both engineering and design allows me to bridge the gap between technical complexity and sensory experience.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When I'm not building high-performance web applications, I'm experimenting with generative art, studying typography, or optimizing rendering performance.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-mono text-primary mb-6">TECHNOLOGY_STACK</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, type: "spring" }}
                  className="px-4 py-2 border border-border text-foreground font-mono text-sm hover:border-primary hover:text-primary transition-colors"
                  data-interactive="true"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
