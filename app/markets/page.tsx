"use client"

import { useMarkets } from "@/hooks/useMarkets"
import MarketCard from "@/components/MarketCard"
import Loading from "@/components/Loading"
import { motion } from "framer-motion"
import { MarketTicker } from "@/types/market"

export default function MarketsPage() {
  const { data, isLoading, error } = useMarkets()

  if (isLoading) return <Loading />
  if (error) return (
    <div className="h-screen flex items-center justify-center bg-black text-red-500 font-mono">
      [!] Error synchronization failed
    </div>
  )

  return (
    <main className="min-h-screen bg-black text-white p-6 md:p-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-900/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-900/5 blur-[100px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto">
        <header className="mb-12 border-l-4 border-red-600 pl-6">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl font-black tracking-tighter uppercase italic"
          >
            Crypto<span className="text-red-600">Market</span>
          </motion.h1>
          <p className="text-gray-500 font-mono mt-2 uppercase tracking-widest text-xs">
            Live Market Feed // 24h Summary
          </p>
        </header>

        <motion.div 
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {data?.map((market: MarketTicker) => (
            <MarketCard
              key={market.symbol}
           market={market}
            />
          ))}
        </motion.div>
      </div>
    </main>
  )
}