import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Node {
  id: number;
  x: number;
  y: number;
  connections: number[];
}

const nodes: Node[] = [
  { id: 0, x: 50, y: 30, connections: [1, 3, 4] },
  { id: 1, x: 25, y: 50, connections: [0, 2, 5] },
  { id: 2, x: 75, y: 50, connections: [1, 3, 6] },
  { id: 3, x: 50, y: 70, connections: [0, 2, 7] },
  { id: 4, x: 15, y: 20, connections: [0, 5] },
  { id: 5, x: 10, y: 70, connections: [1, 4, 8] },
  { id: 6, x: 85, y: 30, connections: [2, 7] },
  { id: 7, x: 90, y: 70, connections: [3, 6, 8] },
  { id: 8, x: 50, y: 90, connections: [5, 7] },
];

export function BlockchainGraph() {
  const [animatedNodes, setAnimatedNodes] = useState<number[]>([]);

  useEffect(() => {
    // Animate nodes sequentially
    const timer = setTimeout(() => {
      nodes.forEach((_, index) => {
        setTimeout(() => {
          setAnimatedNodes(prev => [...prev, index]);
        }, index * 200);
      });
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full aspect-video backdrop-blur-md bg-white/5 border border-white/10 rounded-lg overflow-hidden">
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        style={{ filter: 'drop-shadow(0 0 10px rgba(139, 92, 246, 0.3))' }}
      >
        {/* Connections */}
        {nodes.map((node, nodeIndex) =>
          node.connections.map(connectionId => {
            const targetNode = nodes[connectionId];
            const isAnimated = animatedNodes.includes(nodeIndex) && animatedNodes.includes(connectionId);

            return (
              <motion.line
                key={`${node.id}-${connectionId}`}
                x1={node.x}
                y1={node.y}
                x2={targetNode.x}
                y2={targetNode.y}
                stroke="#8b5cf6"
                strokeWidth="0.5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{
                  pathLength: isAnimated ? 1 : 0,
                  opacity: isAnimated ? 0.6 : 0
                }}
                transition={{ duration: 0.8, delay: Math.min(nodeIndex, connectionId) * 0.1 }}
              />
            );
          })
        )}

        {/* Nodes */}
        {nodes.map((node, index) => (
          <motion.circle
            key={node.id}
            cx={node.x}
            cy={node.y}
            r="1.5"
            fill="#8b5cf6"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: animatedNodes.includes(index) ? [0, 1.2, 1] : 0,
              opacity: animatedNodes.includes(index) ? 1 : 0
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.2,
              scale: { type: "spring", stiffness: 200, damping: 10 }
            }}
          >
            {/* Pulsing glow */}
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="3"
              fill="none"
              stroke="#8b5cf6"
              strokeWidth="0.5"
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: animatedNodes.includes(index) ? [0, 2, 0] : 0,
                opacity: animatedNodes.includes(index) ? [0, 0.3, 0] : 0
              }}
              transition={{
                duration: 2,
                delay: index * 0.2 + 0.5,
                repeat: Infinity,
                repeatDelay: 3
              }}
            />
          </motion.circle>
        ))}
      </svg>

      {/* Center blockchain icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="w-16 h-16 backdrop-blur-sm bg-violet-500/10 border border-violet-500/20 rounded-full flex items-center justify-center">
          <div className="w-8 h-8 bg-violet-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xs">Ξ</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}