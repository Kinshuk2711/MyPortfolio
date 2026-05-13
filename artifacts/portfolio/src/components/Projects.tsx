import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Neon Nexus",
    description: "A high-performance real-time data visualization dashboard for financial analytics, built with WebGL and React.",
    tech: ["React", "WebGL", "TypeScript", "WebSocket"],
    github: "#",
    live: "#"
  },
  {
    title: "Aura E-Commerce",
    description: "Headless e-commerce platform with an immersive 3D product explorer and lightning-fast checkout flow.",
    tech: ["Next.js", "Three.js", "Stripe", "Tailwind"],
    github: "#",
    live: "#"
  },
  {
    title: "Pulse Social",
    description: "Decentralized social network client focusing on absolute privacy and cryptographic identity.",
    tech: ["React Native", "GraphQL", "Rust", "WebRTC"],
    github: "#",
    live: "#"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-32 px-6 md:px-16 lg:px-32 relative bg-secondary/30">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <div className="flex items-center gap-4 mb-16">
          <div className="h-[1px] w-12 bg-primary" />
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wider">02. Selected Work</h2>
        </div>

        <div className="grid grid-cols-1 gap-24">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 items-center group`}
            >
              {/* Project Image Placeholder */}
              <div 
                className="w-full md:w-3/5 aspect-video bg-secondary border border-border relative overflow-hidden transition-all duration-500 group-hover:border-primary/50"
                data-interactive="true"
              >
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-mono text-muted-foreground group-hover:text-primary transition-colors">IMG_NOT_FOUND</span>
                </div>
              </div>

              {/* Project Info */}
              <div className={`w-full md:w-2/5 flex flex-col ${idx % 2 === 1 ? 'md:items-start text-left' : 'md:items-end md:text-right'}`}>
                <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-primary transition-colors">{project.title}</h3>
                <div className="bg-card border border-border p-6 mb-6 z-10 shadow-xl relative">
                  <p className="text-muted-foreground">{project.description}</p>
                </div>
                <div className={`flex flex-wrap gap-3 mb-6 ${idx % 2 === 1 ? 'justify-start' : 'md:justify-end'}`}>
                  {project.tech.map(t => (
                    <span key={t} className="font-mono text-xs text-primary">{t}</span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href={project.github} className="text-foreground hover:text-primary transition-colors" data-interactive="true" data-testid={`link-github-${idx}`}>
                    <Github size={24} />
                  </a>
                  <a href={project.live} className="text-foreground hover:text-primary transition-colors" data-interactive="true" data-testid={`link-live-${idx}`}>
                    <ExternalLink size={24} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
