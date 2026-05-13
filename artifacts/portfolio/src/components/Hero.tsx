import { motion } from "framer-motion";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 10 },
    },
  };

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-32 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[128px] pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="z-10 max-w-4xl"
      >
        <motion.div variants={itemVariants} className="mb-4">
          <span className="font-mono text-primary text-lg tracking-wider">
            HELLO_WORLD
          </span>
        </motion.div>
        
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
        >
          I engineer <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">
            electric
          </span>{" "}
          experiences.
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl leading-relaxed"
        >
          Full Stack Developer & Designer crafting bold, high-performance interfaces that refuse to be ignored.
        </motion.p>

        <motion.div variants={itemVariants} className="flex gap-6">
          <a
            href="#projects"
            data-testid="link-projects"
            className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-none tracking-wide uppercase hover:bg-primary/90 transition-colors"
            data-interactive="true"
          >
            See My Work
          </a>
          <a
            href="#contact"
            data-testid="link-contact"
            className="px-8 py-4 bg-transparent border border-primary text-primary font-semibold rounded-none tracking-wide uppercase hover:bg-primary/10 transition-colors"
            data-interactive="true"
          >
            Get In Touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
