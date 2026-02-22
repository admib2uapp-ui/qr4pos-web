import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function LiveUserCounter() {
  const [count, setCount] = useState(12450);

  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly increment by 1-5 users every 3-8 seconds
      setCount((prev) => prev + Math.floor(Math.random() * 5) + 1);
    }, Math.random() * 5000 + 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#66CC33] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#66CC33]"></span>
      </span>
      <div className="flex flex-col leading-none">
        <span className="text-[10px] text-white/50 uppercase tracking-wider font-bold">Active Merchants</span>
        <motion.span 
          key={count}
          initial={{ y: 5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-xs font-mono font-bold text-white"
        >
          {count.toLocaleString()}
        </motion.span>
      </div>
    </div>
  );
}
