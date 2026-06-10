import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { useState, useEffect } from "react";
import NotFound from "@/pages/not-found";

import { CustomCursor } from "@/components/CustomCursor";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { AnimatedGradientBackground } from "@/components/AnimatedGradientBackground";
import { SectionIndicator } from "@/components/SectionIndicator";
import { BackToTopButton } from "@/components/BackToTopButton";
import { PageLoader } from "@/components/PageLoader";
import { Skills } from "@/components/Skills";
import { CursorTrail } from "@/components/CursorTrail";

const queryClient = new QueryClient();

function Portfolio() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navLinks = [
    { href: "#about", label: "01. About" },
    { href: "#skills", label: "02. Skills" },
    { href: "#projects", label: "03. Work" },
    { href: "#experience", label: "04. Experience" },
    { href: "#contact", label: "05. Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = totalScroll / windowHeight;
      setScrollProgress(scroll);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    // Smooth scroll to section
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      <PageLoader />

      <AnimatedGradientBackground />

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-0.5 z-[60] pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-violet-500 via-purple-500 to-blue-500 shadow-lg shadow-violet-500/50"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Noise Texture Overlay */}
      <div className="fixed inset-0 z-[55] pointer-events-none mix-blend-overlay opacity-[0.035]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="noise">
              <feTurbulence baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/>
              <feColorMatrix type="saturate" values="0"/>
            </filter>
          </defs>
          <rect width="100%" height="100%" filter="url(#noise)"/>
        </svg>
      </div>

      <CustomCursor />
      <CursorTrail />

      <SectionIndicator />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 backdrop-blur-xl bg-background/10 border-b border-border/20">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="font-mono text-primary font-bold text-xl tracking-tighter">
            KS://DEV
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 font-mono text-sm">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-primary transition-colors"
                data-interactive="true"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-interactive="true"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-full max-w-sm backdrop-blur-xl bg-background/90 border-l border-border/20 z-50 md:hidden"
            >
              <div className="flex flex-col h-full pt-24 px-6">
                {/* Navigation Links */}
                <div className="space-y-6">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.3 }}
                      className="block font-mono text-lg text-foreground hover:text-primary transition-colors py-2"
                      data-interactive="true"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </div>

                {/* Download Resume */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navLinks.length * 0.1 + 0.2, duration: 0.3 }}
                  className="mt-12"
                >
                  <a
                    href="#"
                    className="inline-flex items-center gap-3 px-6 py-3 backdrop-blur-sm bg-primary/10 border border-primary/20 rounded-lg font-mono text-primary hover:bg-primary/20 transition-all duration-300"
                    data-interactive="true"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Download size={18} />
                    Download Resume
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <footer className="py-8 text-center text-sm font-mono text-muted-foreground border-t border-border/20">
        <p>© {new Date().getFullYear()} Kinshuk Srivastava. Built with React, Tailwind & Framer Motion. Engineered for impact.</p>
      </footer>

      <BackToTopButton />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Portfolio} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
