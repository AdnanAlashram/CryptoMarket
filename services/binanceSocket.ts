export const createTickerSocket = (
    symbol: string,
    onMessage: (data: any) => void,
    onStatusChange: (status: string) => void
  ) => {
    let socket: WebSocket | null = null
  
    const connect = () => {
      onStatusChange("connecting")
  
      socket = new WebSocket(
        `wss://stream.binance.com:443/ws/${symbol.toLowerCase()}@ticker`
      )
  
      socket.onopen = () => {
        onStatusChange("connected")
      }
  
      socket.onmessage = (event) => {
        const data = JSON.parse(event.data)
        onMessage(data)
      }
  
      socket.onclose = () => {
        onStatusChange("disconnected")
        setTimeout(connect, 3000)
      }
  
      socket.onerror = () => {
        socket?.close()
      }
    }
  
    connect()
  
    return () => {
      socket?.close()
    }
  }