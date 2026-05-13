import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { CustomCursor } from "@/components/CustomCursor";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";

const queryClient = new QueryClient();

function Portfolio() {
  return (
    <div className="w-full min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      <CustomCursor />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-40 p-6 mix-blend-difference">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="font-mono text-primary font-bold text-xl tracking-tighter">
            DEV://CORE
          </div>
          <div className="hidden md:flex gap-8 font-mono text-sm">
            <a href="#about" className="hover:text-primary transition-colors" data-interactive="true">01. About</a>
            <a href="#projects" className="hover:text-primary transition-colors" data-interactive="true">02. Work</a>
            <a href="#experience" className="hover:text-primary transition-colors" data-interactive="true">03. Experience</a>
            <a href="#contact" className="hover:text-primary transition-colors" data-interactive="true">04. Contact</a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <footer className="py-8 text-center text-sm font-mono text-muted-foreground">
        <p>Built with React, Tailwind & Framer Motion. Engineered for impact.</p>
      </footer>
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
