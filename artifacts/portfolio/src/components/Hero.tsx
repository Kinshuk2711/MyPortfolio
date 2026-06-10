import { motion, useMotionValue, useSpring } from "framer-motion";
import { Download } from "lucide-react";
import { ParticleField } from "./ParticleField";
import { useRef, useState } from "react";

export function Hero() {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springConfig = { damping: 20, stiffness: 300 };
  const rotateXSpring = useSpring(rotateX, springConfig);
  const rotateYSpring = useSpring(rotateY, springConfig);
  const heroRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;

    const rect = heroRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate rotation based on distance from center
    const rotX = ((y - centerY) / centerY) * -8; // ±8° on X axis
    const rotY = ((x - centerX) / centerX) * 12; // ±12° on Y axis

    rotateX.set(rotX);
    rotateY.set(rotY);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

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
      transition: { type: "spring" as const, stiffness: 100, damping: 10 },
    },
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-32 pt-24 md:pt-0 relative overflow-hidden"
    >
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[128px] pointer-events-none" />

      <ParticleField />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="z-10 max-w-4xl"
      >
        {/* Open to Work Pill */}
        <motion.div
          variants={itemVariants}
          className="mb-8 flex justify-center md:justify-start"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 backdrop-blur-md bg-green-500/10 border border-green-500/20 rounded-full">
            <div className="relative">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
            </div>
            <span className="font-mono text-green-400 text-sm uppercase tracking-wider font-semibold">
              OPEN TO WORK
            </span>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="mb-4">
          <span className="font-mono text-primary text-lg tracking-wider">
            HELLO_WORLD — I'M
          </span>
        </motion.div>

        <motion.div
          style={{
            rotateX: rotateXSpring,
            rotateY: rotateYSpring,
            perspective: 1000,
          }}
          className="mb-6 will-change-transform"
        >
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
          >
            Kinshuk <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">
              Srivastava
            </span>
          </motion.h1>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-2xl leading-relaxed"
        >
          Software Developer — Java, DSA, Blockchain & Full-Stack
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg text-muted-foreground/70 mb-12 max-w-2xl leading-relaxed"
        >
          CS professional from Gurugram building systems that solve real problems — from decentralized data vaults to ML-powered pipelines.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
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
          <a
            href="/Kinshuk_Srivastava_Resume.pdf"
            download="Kinshuk_Srivastava_Resume.pdf"
            data-testid="button-download-resume"
            className="px-8 py-4 bg-transparent border border-foreground/30 text-foreground/70 font-semibold rounded-none tracking-wide uppercase hover:border-primary hover:text-primary transition-colors flex items-center gap-2"
            data-interactive="true"
          >
            <Download size={16} />
            Resume
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
