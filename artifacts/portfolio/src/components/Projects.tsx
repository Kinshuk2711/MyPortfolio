import { motion } from "framer-motion";
import { ExternalLink, Github, Award } from "lucide-react";
import { BlockchainGraph } from "./BlockchainGraph";
import { DSABarChart } from "./DSABarChart";

const projects = [
  {
    title: "eVault",
    subtitle: "Blockchain-Based Secure Data Storage",
    description:
      "Designed and developed a decentralized blockchain application for immutable, tamper-proof data storage. Conducted in-depth research on distributed ledger protocols (DLP), consensus mechanisms, and smart contract architecture. Led a 4-member team through the full prototype lifecycle — from system design and research to implementation and presentation. Earned the Best Paper Award at RISEM-2022.",
    tech: ["Blockchain", "Smart Contracts", "DLP", "Consensus Mechanisms", "Decentralized Systems"],
    award: "Best Paper Award — RISEM-2022",
    github: "#",
    live: "#",
  },
  {
    title: "DSA Video Series",
    subtitle: "Educational Content Production",
    description:
      "Conceptualized and produced a comprehensive educational video series covering core Data Structures & Algorithms topics to aid peer learning. Managed end-to-end production — scripting, screen recording, graphic design, and post-production editing using Adobe Photoshop and professional video tools. Simplified complex algorithmic topics for student audiences.",
    tech: ["DSA", "Java", "Adobe Photoshop", "Video Editing", "Graphic Design", "Content Strategy"],
    award: null,
    github: "#",
    live: "#",
  },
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
              className={`flex flex-col ${idx % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} gap-8 md:gap-16 items-center group`}
            >
              {/* Project Visual */}
              <div className="w-full md:w-3/5 aspect-video" data-interactive="true">
                {project.title === "eVault" ? (
                  <BlockchainGraph />
                ) : project.title === "DSA Video Series" ? (
                  <DSABarChart />
                ) : (
                  <div className="w-full h-full backdrop-blur-md bg-white/5 border border-white/10 relative overflow-hidden transition-all duration-500 group-hover:border-primary/50 rounded-lg">
                    <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8">
                      <span className="font-mono text-4xl font-bold text-primary/40 group-hover:text-primary/60 transition-colors">
                        {project.title.slice(0, 2).toUpperCase()}
                      </span>
                      <span className="font-mono text-sm text-muted-foreground group-hover:text-primary transition-colors text-center">
                        {project.subtitle}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Project Info */}
              <div
                className={`w-full md:w-2/5 flex flex-col ${idx % 2 === 1 ? "md:items-start text-left" : "md:items-end md:text-right"}`}
              >
                <h3 className="text-2xl md:text-3xl font-bold mb-1 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="font-mono text-sm text-primary mb-4">{project.subtitle}</p>

                {project.award && (
                  <div className="flex items-center gap-2 mb-4 text-yellow-400 font-mono text-xs">
                    <Award size={14} />
                    <span>{project.award}</span>
                  </div>
                )}

                <div className="backdrop-blur-md bg-white/10 border border-white/20 p-6 mb-6 z-10 shadow-xl relative rounded-lg">
                  <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                </div>

                <div
                  className={`flex flex-wrap gap-3 mb-6 ${idx % 2 === 1 ? "justify-start" : "md:justify-end"}`}
                >
                  {project.tech.map((t) => (
                    <span key={t} className="font-mono text-xs text-primary">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    className="text-foreground hover:text-primary transition-colors"
                    data-interactive="true"
                    data-testid={`link-github-${idx}`}
                  >
                    <Github size={24} />
                  </a>
                  <a
                    href={project.live}
                    className="text-foreground hover:text-primary transition-colors"
                    data-interactive="true"
                    data-testid={`link-live-${idx}`}
                  >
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
