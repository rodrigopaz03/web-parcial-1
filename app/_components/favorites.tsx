'use client'
import { useEffect, useState } from 'react'
import { Episode } from './episodesList'
import { toast } from 'sonner'

export default function Favorites() {
  const [favorites, setFavorites] = useState<Episode[]>([])

  const load = () => {
    const stored: Episode[] = JSON.parse(localStorage.getItem('favorites') || '[]')
    setFavorites(stored)
  }

  useEffect(() => {
    load()
    const handler = () => load()
    window.addEventListener('favorites:changed', handler)
    return () => window.removeEventListener('favorites:changed', handler)
  }, [])

  const removeFavorite = (id: number) => {
    const updated = favorites.filter((f) => f.id !== id)
    setFavorites(updated)
    localStorage.setItem('favorites', JSON.stringify(updated))
    window.dispatchEvent(new Event('favorites:changed'))
    toast.info('Eliminado de favoritos')
  }

  if (!favorites.length) {
    return <p className="text-sm text-gray-500">Aún no tienes favoritos.</p>
  }

  return (
    <div className="border rounded">
      {favorites.map((fav) => (
        <div key={fav.id} className="flex items-center justify-between p-2 border-b last:border-b-0">
          <div>
            <p className="font-medium">{fav.name}</p>
            <p className="text-xs text-gray-500">{fav.date}</p>
          </div>
          <button
            onClick={() => removeFavorite(fav.id)}
            className="text-sm px-2 py-1 rounded bg-red-500 text-white hover:bg-red-600"
          >
            Eliminar
          </button>
        </div>
      ))}
    </div>
  )
}
