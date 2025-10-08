"use client";

import { motion } from "motion/react";

interface SkeletonProps {
  className?: string;
  children?: React.ReactNode;
}

export function Skeleton({ className = "", children }: SkeletonProps) {
  return (
    <motion.div
      className={`bg-gray-800 rounded ${className}`}
      animate={{
        background: [
          "linear-gradient(90deg, #374151 0%, #4B5563 50%, #374151 100%)",
          "linear-gradient(90deg, #374151 0%, #6B7280 50%, #374151 100%)",
          "linear-gradient(90deg, #374151 0%, #4B5563 50%, #374151 100%)",
        ],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}

export function ImageSkeleton({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Skeleton className="absolute inset-0" />
    </div>
  );
}
