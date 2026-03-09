"use client"
import Link from "next/link"
import FavoriteButton from "./FavoriteButton"
import { motion } from "framer-motion"
import { MarketTicker } from "@/types/market"

interface Props {
  market: MarketTicker
}

export default function MarketCard({ market }: Props) {
  const price = Number(market.lastPrice)
  const change = Number(market.priceChangePercent)
  const high = Number(market.highPrice)
  const low = Number(market.lowPrice)
  const volume = Number(market.volume)

  const isPositive = change >= 0

  return (
    <motion.div 
      whileHover={{ y: -5, x: 2 }}
      className="group relative bg-black border border-red-900/20 p-5 rounded-xl transition-all hover:border-red-600 hover:shadow-[0_0_25px_rgba(220,38,38,0.1)] overflow-hidden"
    >
      <div className="absolute left-0 top-0 w-1 h-0 bg-red-600 transition-all duration-300 group-hover:h-full" />

      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-red-950/20 flex items-center justify-center border border-red-900/40 text-red-500 font-black text-xl italic shadow-inner">
            {market.symbol.slice(0, 1)}
          </div>

          <div>
            <h3 className="text-white font-black text-lg tracking-tighter uppercase italic group-hover:text-red-500 transition-colors">
              {market.symbol}
            </h3>
            <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest">
              Live Feed // v0.1
            </p>
          </div>
        </div>

        <div className="flex gap-2 items-center">
          <FavoriteButton symbol={market.symbol} />
        </div>
      </div>

      <div className="flex justify-between items-end mb-6">
        <div>
          <div className="text-2xl font-mono font-bold text-white tracking-tighter">
            ${price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
          <div className={`text-xs font-black flex items-center gap-1 mt-1 ${
            isPositive ? "text-emerald-500" : "text-red-500"
          }`}>
            {isPositive ? "▲" : "▼"} {Math.abs(change).toFixed(2)}%
          </div>
        </div>

        <Link
          href={`/market/${market.symbol}`}
          className="bg-white text-black hover:bg-red-600 hover:text-white px-4 py-2 rounded-lg text-xs font-black uppercase tracking-tighter transition-all shadow-[4px_4px_0px_#450a0a] active:shadow-none active:translate-x-1 active:translate-y-1"
        >
          View Details
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-4 border-t border-red-900/20 text-[10px] uppercase tracking-tighter font-bold">
        <div className="p-2 bg-red-950/10 rounded border border-red-900/10">
          <span className="text-slate-500 block mb-1">High (24h)</span>
          <div className="text-white font-mono text-sm">
            ${high.toLocaleString()}
          </div>
        </div>

        <div className="p-2 bg-red-950/10 rounded border border-red-900/10">
          <span className="text-slate-500 block mb-1">Low (24h)</span>
          <div className="text-white font-mono text-sm">
            ${low.toLocaleString()}
          </div>
        </div>

        <div className="p-2 bg-red-950/10 rounded border border-red-900/10">
          <span className="text-slate-500 block mb-1">Vol 24h</span>
          <div className="text-white font-mono text-sm italic">
            {volume > 1000000 ? (volume / 1000000).toFixed(1) + 'M' : volume.toLocaleString()}
          </div>
        </div>
      </div>
    </motion.div>
  )
}