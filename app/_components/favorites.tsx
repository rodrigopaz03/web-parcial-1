'use client'
import { useEffect, useState } from 'react'
import { Episode } from './episodesList'
import { toast } from 'sonner'



export default function Favorites() {
  const [favorites, setFavorites] = useState<Episode[]>([])

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('favorites') || '[]')
    setFavorites(stored)
  }, [])

  const removeFavorite = (id: number) => {
    const updated = favorites.filter((fav) => fav.id !== id)
    setFavorites(updated)
    localStorage.setItem('favorites', JSON.stringify(updated))
    toast.info('Eliminado de favoritos')
  }

  return (
    <div className="border border-black">
      <div className="space-y-2 p-4">
        {favorites.map((fav) => (
          <div
            key={fav.id}
            className="flex items-center justify-between border p-2 rounded"
          >
            <h2 className="text-lg">{fav.name}</h2>
            <button
              onClick={() => removeFavorite(fav.id)}
              className="px-2 py-1 bg-red-500"
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
