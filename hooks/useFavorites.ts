"use client"

import { useEffect } from "react"
import { useFavoritesStore } from "@/store/favoritesStore"

export const useFavorites = () => {
  const { favorites, toggleFavorite, loadFavorites } = useFavoritesStore()

  useEffect(() => {
    loadFavorites()
  }, [])

  return { favorites, toggleFavorite }
}