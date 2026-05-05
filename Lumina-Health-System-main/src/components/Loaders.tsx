import { motion, AnimatePresence } from 'motion/react';

export function HeartbeatLoader() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center h-full min-h-[300px]"
    >
      <motion.svg
        width="150"
        height="80"
        viewBox="0 0 150 80"
        className="overflow-visible"
      >
        {/* Shadow line for depth */}
        <path
          d="M0 40 H40 L50 15 L65 65 L75 40 H150"
          fill="transparent"
          stroke="rgba(16, 185, 129, 0.2)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="blur-[2px]"
        />
        {/* Main animated line */}
        <motion.path
          d="M0 40 H40 L50 15 L65 65 L75 40 H150"
          fill="transparent"
          stroke="#10B981"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: 0.2 }
          }}
        />
      </motion.svg>
      <p className="text-indigo-600/80 font-display font-medium mt-6 tracking-wide animate-pulse">
        LUMINATING HEALTHCARE...
      </p>
    </motion.div>
  );
}

export function AnimatedCheck() {
  return (
    <motion.div 
      className="bg-emerald-100 rounded-full p-1"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <motion.svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <motion.path
          d="M20 6L9 17l-5-5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
        />
      </motion.svg>
    </motion.div>
  );
}
