import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const data = [
  { label: "Arrays", value: 85, color: "from-blue-500 to-blue-600" },
  { label: "Linked Lists", value: 78, color: "from-green-500 to-green-600" },
  { label: "Stacks", value: 92, color: "from-purple-500 to-purple-600" },
  { label: "Queues", value: 88, color: "from-pink-500 to-pink-600" },
  { label: "Trees", value: 76, color: "from-yellow-500 to-yellow-600" },
  { label: "Graphs", value: 69, color: "from-red-500 to-red-600" },
  { label: "Sorting", value: 94, color: "from-indigo-500 to-indigo-600" },
  { label: "Searching", value: 87, color: "from-teal-500 to-teal-600" },
];

export function DSABarChart() {
  const [animatedBars, setAnimatedBars] = useState<number[]>([]);

  useEffect(() => {
    // Animate bars sequentially
    const timer = setTimeout(() => {
      data.forEach((_, index) => {
        setTimeout(() => {
          setAnimatedBars(prev => [...prev, index]);
        }, index * 150);
      });
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full aspect-video backdrop-blur-md bg-white/5 border border-white/10 rounded-lg overflow-hidden p-6">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Grid lines */}
        {[20, 40, 60, 80, 100].map(value => (
          <g key={value}>
            <line
              x1="15"
              y1={100 - value}
              x2="85"
              y2={100 - value}
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="0.2"
              strokeDasharray="0.5,0.5"
            />
            <text
              x="12"
              y={100 - value + 0.5}
              fill="rgba(255,255,255,0.5)"
              fontSize="2"
              textAnchor="end"
              dominantBaseline="middle"
            >
              {value}%
            </text>
          </g>
        ))}

        {/* Bars */}
        {data.map((item, index) => {
          const barWidth = 5;
          const barSpacing = 8;
          const startX = 18 + index * barSpacing;
          const barHeight = (item.value / 100) * 60;
          const startY = 90 - barHeight;

          return (
            <motion.rect
              key={item.label}
              x={startX}
              y={90}
              width={barWidth}
              height={0}
              fill={`url(#gradient-${index})`}
              initial={{ height: 0, y: 90 }}
              animate={{
                height: animatedBars.includes(index) ? barHeight : 0,
                y: animatedBars.includes(index) ? startY : 90
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                ease: "easeOut"
              }}
            />
          );
        })}

        {/* Gradients */}
        <defs>
          {data.map((item, index) => (
            <linearGradient key={`gradient-${index}`} id={`gradient-${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={`var(--tw-gradient-from-${item.color.split(' ')[0].split('-')[1]})`} />
              <stop offset="100%" stopColor={`var(--tw-gradient-to-${item.color.split(' ')[1].split('-')[1]})`} />
            </linearGradient>
          ))}
        </defs>

        {/* O(n) complexity line */}
        <motion.path
          d="M 15 90 Q 35 70 50 50 T 85 30"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="0.8"
          strokeDasharray="1,1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{
            pathLength: animatedBars.length === data.length ? 1 : 0,
            opacity: animatedBars.length === data.length ? 0.7 : 0
          }}
          transition={{ duration: 1.5, delay: 1.5 }}
        />

        {/* O(n) label */}
        <motion.text
          x="50"
          y="25"
          fill="#f59e0b"
          fontSize="3"
          textAnchor="middle"
          initial={{ opacity: 0 }}
          animate={{ opacity: animatedBars.length === data.length ? 1 : 0 }}
          transition={{ delay: 2 }}
        >
          O(n)
        </motion.text>
      </svg>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: animatedBars.length === data.length ? 1 : 0 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-2 left-2 right-2 flex flex-wrap gap-1 text-xs"
      >
        {data.slice(0, 4).map((item, index) => (
          <div key={item.label} className="flex items-center gap-1">
            <div className={`w-2 h-2 bg-gradient-to-b ${item.color} rounded`} />
            <span className="text-muted-foreground text-[10px]">{item.label}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}