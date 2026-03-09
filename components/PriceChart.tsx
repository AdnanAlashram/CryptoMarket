"use client"

import { useEffect, useState } from "react"
import { getKlines } from "@/services/binanceRest"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

interface Props {
  symbol: string
}

export default function PriceChart({ symbol }: Props) {
  const [data, setData] = useState<any[]>([])

  useEffect(() => {
    getKlines(symbol).then(setData)
  }, [symbol])

  return (
    <div className="w-full h-80">

      <h2 className="text-xl mb-4">Price Chart</h2>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="time" hide />
          <YAxis domain={["auto", "auto"]} />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="close"
            stroke="#3b82f6"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>

    </div>
  )
}