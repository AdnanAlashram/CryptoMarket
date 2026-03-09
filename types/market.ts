export interface MarketTicker {
  symbol: string
  priceChange: string
  priceChangePercent: string
  weightedAvgPrice: string
  prevClosePrice: string
  lastPrice: string
  lastQty: string
  bidPrice: string
  bidQty: string
  askPrice: string
  askQty: string
  openPrice: string
  highPrice: string
  lowPrice: string
  volume: string
  quoteVolume: string
  openTime: number
  closeTime: number
  firstId: number
  lastId: number
  count: number
}
  
  export interface BinanceTickerResponse {
    s: string        // symbol
    c: string        // last price
    P: string        // price change %
    h: string        // high price
    l: string        // low price
    v: string        // volume
    E: number        // event time
  }
  
  export interface Kline {
    time: number
    open: number
    high: number
    low: number
    close: number
  }