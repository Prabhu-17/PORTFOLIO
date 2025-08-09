"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          return 100
        }
        return prev + 2
      })
    }, 50)

    return () => clearInterval(timer)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-black flex items-center justify-center z-50"
    >
      <div className="text-center space-y-8">
        {/* Glitch Logo */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <h1 className="text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            PRABHU DEV
          </h1>
          <motion.div
            animate={{
              opacity: [0, 1, 0],
              x: [-2, 2, -2],
            }}
            transition={{
              duration: 0.2,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
            }}
            className="absolute inset-0 text-6xl font-bold text-red-500 mix-blend-multiply"
          >
            PRABHU DEV
          </motion.div>
        </motion.div>

        {/* Loading Bar */}
        <div className="w-80 h-1 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full"
          />
        </div>

        {/* Loading Text */}
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          className="text-cyan-400 font-mono text-sm"
        >
          INITIALIZING NEURAL NETWORK... {progress}%
        </motion.div>

        {/* Scanning Lines */}
        <div className="relative w-80 h-20 border border-cyan-400/30 rounded">
          <motion.div
            animate={{ y: [0, 60, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="absolute inset-x-0 h-0.5 bg-cyan-400 shadow-lg shadow-cyan-400/50"
          />
        </div>
      </div>
    </motion.div>
  )
}
