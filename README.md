# Tech Stack

The project was built using:

* Next.js
* React
* TypeScript
* TailwindCSS
* React Query
* Axios
* Recharts
* Zustand
* Framer Motion


# Setup & Run

npm install

npm run dev

# Application Structure

The project is structured in a simple modular way.

src/

app/
  markets/

  market/
    [symbol]/

components/
 
hooks/
 
services/
 
types/
 

# Real-Time Data

Market prices are updated in real time using **Binance WebSocket streams**.

The details page subscribes to:

This stream provides:

* last price
* 24h change
* high / low
* volume

# State Management

* **React Query** is used to fetch REST API data.
* **Zustand** is used for small global state like favorites.
* **React hooks** handle local component state.

# Error Handling

* Loading state while fetching markets
* WebSocket connection status indicator
* UI fallback if live data is not yet available


# Extra Features

* Price chart on the market details page
* Favorite markets
* Animated UI using **Framer Motion**


