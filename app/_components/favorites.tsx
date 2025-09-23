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
    const onChanged = () => load()
    window.addEventListener('favorites:changed', onChanged)
    return () => window.removeEventListener('favorites:changed', onChanged)
  }, [])

  const removeFavorite = (id: number) => {
    const updated = favorites.filter((fav) => fav.id !== id)
    setFavorites(updated)
    localStorage.setItem('favorites', JSON.stringify(updated))
    toast.info('Eliminado de favoritos')
    window.dispatchEvent(new Event('favorites:changed'))
  }

  if (!favorites.length) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-4 text-sm text-zinc-500">
        Aún no tienes favoritos.
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white">
      <div className="divide-y">
        {favorites.map((fav) => (
          <div key={fav.id} className="flex items-center justify-between gap-4 p-3">
            <div>
              <div className="font-medium">{fav.name}</div>
              <div className="text-xs text-zinc-500">{fav.date}</div>
            </div>
            <button
              onClick={() => removeFavorite(fav.id)}
              className="rounded-lg bg-red-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-600"
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
