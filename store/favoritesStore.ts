import { create } from "zustand"

interface FavoritesState {
  favorites: string[]
  toggleFavorite: (symbol: string) => void
  loadFavorites: () => void
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: [],

  toggleFavorite: (symbol) => {
    const current = get().favorites
    let updated

    if (current.includes(symbol)) {
      updated = current.filter((s) => s !== symbol)
    } else {
      updated = [...current, symbol]
    }

    localStorage.setItem("favorites", JSON.stringify(updated))

    set({ favorites: updated })
  },

  loadFavorites: () => {
    const stored = localStorage.getItem("favorites")
    if (stored) {
      set({ favorites: JSON.parse(stored) })
    }
  },
}))