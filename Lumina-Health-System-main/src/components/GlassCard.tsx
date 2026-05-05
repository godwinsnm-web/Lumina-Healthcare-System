import { motion } from 'motion/react';
import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hoverScale?: boolean;
  key?: React.Key;
}

export function GlassCard({ children, className = '', delay = 0, hoverScale = false }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileHover={hoverScale ? { scale: 1.02 } : {}}
      className={`bg-white/50 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.04)] rounded-2xl ${className}`}
    >
      {children}
    </motion.div>
  );
}
