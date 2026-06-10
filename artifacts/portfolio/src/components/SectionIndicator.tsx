import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' }
];

export function SectionIndicator() {
  const [activeSection, setActiveSection] = useState('hero');
  const [showIndicator, setShowIndicator] = useState(false);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      // Show indicator after scrolling past hero
      setShowIndicator(scrollY > windowHeight * 0.5);

      // Determine active section
      const sectionElements = sections.map(section => ({
        id: section.id,
        element: document.getElementById(section.id),
        label: section.label
      }));

      for (const section of sectionElements) {
        if (section.element) {
          const rect = section.element.getBoundingClientRect();
          if (rect.top <= windowHeight * 0.5 && rect.bottom >= windowHeight * 0.5) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!showIndicator) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3"
    >
      {sections.slice(1).map((section, index) => ( // Skip hero section
        <div key={section.id} className="relative flex items-center justify-end">
          {/* Hover label */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{
              opacity: hoveredSection === section.id ? 1 : 0,
              x: hoveredSection === section.id ? 0 : 10
            }}
            className="mr-3 px-2 py-1 bg-background/80 backdrop-blur-sm border border-border/50 rounded text-xs font-mono text-foreground whitespace-nowrap"
          >
            {section.label}
          </motion.div>

          {/* Dot */}
          <button
            onMouseEnter={() => setHoveredSection(section.id)}
            onMouseLeave={() => setHoveredSection(null)}
            onClick={() => {
              const element = document.getElementById(section.id);
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="relative w-3 h-3 rounded-full transition-all duration-300 hover:scale-125"
          >
            {/* Outer glow ring */}
            <motion.div
              className={`absolute inset-0 rounded-full ${
                activeSection === section.id
                  ? 'bg-violet-500 shadow-lg shadow-violet-500/50 scale-150'
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
              animate={{
                scale: activeSection === section.id ? [1, 1.2, 1] : 1,
              }}
              transition={{
                duration: 2,
                repeat: activeSection === section.id ? Infinity : 0,
                ease: "easeInOut"
              }}
            />
            {/* Inner dot */}
            <div
              className={`absolute inset-1 rounded-full ${
                activeSection === section.id
                  ? 'bg-violet-400'
                  : 'bg-muted-foreground/50'
              }`}
            />
          </button>
        </div>
      ))}
    </motion.div>
  );
}