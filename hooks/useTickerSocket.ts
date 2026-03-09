"use client"

import { useEffect, useState } from "react"
import { createTickerSocket } from "@/services/binanceSocket"
import { BinanceTickerResponse } from "@/types/market"

export const useTickerSocket = (symbol: string) => {
  const [data, setData] = useState<BinanceTickerResponse | null>(null)
  const [status, setStatus] = useState("connecting")

  useEffect(() => {
    const disconnect = createTickerSocket(
      symbol,
      (message) => {
        setData(message)
      },
      (connectionStatus) => {
        setStatus(connectionStatus)
      }
    )

    return () => disconnect()
  }, [symbol])

  return { data, status }
}