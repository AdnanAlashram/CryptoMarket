"use client"

import { useParams } from "next/navigation"
import { useTickerSocket } from "@/hooks/useTickerSocket"
import ConnectionStatus from "@/components/ConnectionStatus"
import PriceChart from "@/components/PriceChart"
import { motion } from "framer-motion"

export default function MarketDetailsPage() {
  const params = useParams()
  const symbol = params.symbol as string

  const { data, status } = useTickerSocket(symbol)

  if (!data) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center space-y-4">
        <ConnectionStatus status={status} />
        <div className="text-red-600 font-mono animate-pulse tracking-widest uppercase">
          Initializing Stream...
        </div>
      </div>
    )
  }

  const price = Number(data.c)
  const change = Number(data.P)
  const high = Number(data.h)
  const low = Number(data.l)
  const volume = Number(data.v)
  const time = new Date(data.E).toLocaleTimeString()

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden bg-red-950/10 border border-red-900/30 p-8 rounded-2xl backdrop-blur-md transition-all hover:border-red-600/50"
        >
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-50" />
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex items-center gap-4 mb-4">
                 <h1 className="text-5xl font-black italic tracking-tighter uppercase">{symbol}</h1>
                 <ConnectionStatus status={status} />
              </div>
              <div className="text-6xl font-mono font-bold text-white tracking-tighter drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                ${price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-12 border-l border-red-900/30 pl-8">
              <div>
                <p className="text-red-500/60 text-[10px] uppercase font-black tracking-[0.2em] mb-2 text-shadow-sm">24h Change</p>
                <span className={`text-2xl font-black italic ${change >= 0 ? "text-emerald-500" : "text-red-500"}`}>
                  {change >= 0 ? "▲" : "▼"} {Math.abs(change).toFixed(2)}%
                </span>
              </div>
              <div>
                <p className="text-red-500/60 text-[10px] uppercase font-black tracking-[0.2em] mb-2">Sync Time</p>
                <span className="text-2xl font-mono font-bold text-slate-300">{time}</span>
              </div>
            </div>
          </div>
        </motion.div>
  
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-2 bg-neutral-900/30 p-6 rounded-2xl border border-red-900/20 h-[500px] shadow-2xl relative"
          >
            <div className="absolute top-4 left-6 flex items-center gap-2">
                <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                <span className="text-[10px] font-bold uppercase text-red-500/60 tracking-widest font-mono">Real-time Klines</span>
            </div>
            <PriceChart symbol={symbol} />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="bg-neutral-900/40 p-8 rounded-2xl border border-red-900/20 shadow-xl">
              <h3 className="text-red-600 text-[10px] font-black uppercase tracking-[0.3em] mb-8 border-b border-red-900/30 pb-4">
                Market Metrics // Static
              </h3>
              <div className="space-y-6">
                <StatRow label="24h High" value={`$${high.toLocaleString()}`} color="text-white" />
                <StatRow label="24h Low" value={`$${low.toLocaleString()}`} color="text-white" />
                <StatRow label="Volume" value={volume.toLocaleString()} color="text-red-500" />
                <StatRow label="Avg Price" value={`$${price.toLocaleString()}`} color="text-white" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
  
  function StatRow({ label, value, color = "text-white" }: any) {
    return (
      <div className="flex justify-between items-center border-b border-red-900/10 pb-4 group">
        <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest transition-colors group-hover:text-red-500">
          {label}
        </span>
        <span className={`font-mono font-bold text-lg ${color} tracking-tighter`}>
          {value}
        </span>
      </div>
    )
  }
}