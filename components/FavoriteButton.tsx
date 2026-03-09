"use client"

import { useFavorites } from "@/hooks/useFavorites"

interface Props {
  symbol: string
}

export default function FavoriteButton({ symbol }: Props) {
  const { favorites, toggleFavorite } = useFavorites()

  const isFavorite = favorites.includes(symbol)

  return (
    <button
      onClick={() => toggleFavorite(symbol)}
      className="text-xl"
    >
      {isFavorite ? "⭐" : "☆"}
    </button>
  )
}