"use client"

import { useQuery } from "@tanstack/react-query"
import { getMarkets } from "@/services/binanceRest"

export const useMarkets = () => {
  return useQuery({
    queryKey: ["markets"],
    queryFn: getMarkets,
  })
}