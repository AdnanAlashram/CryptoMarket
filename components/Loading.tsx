"use client"
import { motion } from "framer-motion";

export default function Loading() {
  const coins = ["$", "€", "£", "¥", "BTC", "ETH"];
  return (
    <div className="flex flex-col items-center justify-center h-screen w-full bg-black overflow-hidden">
      <div className="relative w-48 h-48 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-2 border-dashed border-red-900/30 rounded-full"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            boxShadow: [
              "0 0 20px rgba(239,68,68,0.3)",
              "0 0 50px rgba(239,68,68,0.6)",
              "0 0 20px rgba(239,68,68,0.3)"
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="relative z-10 w-20 h-20 bg-red-600 rounded-2xl flex items-center justify-center border border-red-400 shadow-2xl shadow-red-500/50"
        >
          <svg viewBox="0 0 24 24" className="w-10 h-10 text-white fill-current">
            <path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" />
          </svg>
        </motion.div>

        {coins.map((coin, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5],
              x: [Math.cos((i * 60 * Math.PI) / 180) * 150, 0],
              y: [Math.sin((i * 60 * Math.PI) / 180) * 150, 0],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeIn"
            }}
            className="absolute text-2xl font-bold text-red-500/40 font-mono"
          >
            {coin}
          </motion.div>
        ))}

        {[1, 2, 3].map((ring) => (
          <motion.div
            key={ring}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 0.4, 0], scale: [0.8, 1.5, 2] }}
            transition={{ duration: 2, repeat: Infinity, delay: ring * 0.6 }}
            className="absolute inset-0 border border-red-500/20 rounded-full"
          />
        ))}
      </div>

      <div className="mt-12 text-center">
        <motion.h2
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-white font-black text-xl tracking-[0.3em] uppercase"
        >
          Loading Data...
        </motion.h2>
       
      </div>

      <div className="w-64 h-1 bg-gray-900 mt-6 rounded-full overflow-hidden border border-red-900/20">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full bg-gradient-to-r from-transparent via-red-600 to-transparent"
        />
      </div>
    </div>
  )
}