import { MarketTicker } from "@/types/market";
import axios from "axios";

const BASE_URL = "https://data-api.binance.vision/api/v3";

export const getMarkets = async (): Promise<MarketTicker[]> => {
  const response = await axios.get(`${BASE_URL}/ticker/24hr`);

  const markets: MarketTicker[] = response.data
    .filter((item: MarketTicker) => item.symbol.endsWith("USDT"))
    .slice(0, 10);

  return markets;
};

export const getKlines = async (symbol: string) => {
  const response = await axios.get(`${BASE_URL}/klines`, {
    params: {
      symbol,
      interval: "1m",
      limit: 30,
    },
  });
  return response.data.map((k: any) => ({
    time: k[0],
    open: Number(k[1]),
    high: Number(k[2]),
    low: Number(k[3]),
    close: Number(k[4]),
  }));
};
