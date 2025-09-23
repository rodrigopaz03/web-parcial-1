'use client'

import Image from 'next/image'
import { Episode } from './episodesList'
import { toast } from 'sonner'

export default function EpisodeCard(episode: Episode) {
  const addToFavorites = () => {
    const stored: Episode[] = JSON.parse(localStorage.getItem('favorites') || '[]')
    const exists = stored.some((item) => item.id === episode.id)

    if (exists) {
      toast.info('Ya esta en favoritos')
      return
    }

    stored.push(episode)
    localStorage.setItem('favorites', JSON.stringify(stored))
    window.dispatchEvent(new Event('favorites:changed'))
    toast.success('Añadido a favoritos')
  }

  return (
    <div className="border rounded p-4">
      <div className="flex justify-between mb-2">
        <div>
          <h3 className="font-semibold">{episode.name}</h3>
          <p className="text-sm text-gray-500">{episode.date}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
        {episode.characters.map((c) => (
          <div key={c.id} className="border rounded overflow-hidden">
            <Image
              src={c.image}
              alt={c.name}
              width={300}
              height={300}
              className="w-full aspect-square object-cover"
            />
            <div className="text-center text-xs p-1">{c.name}</div>
          </div>
        ))}
      </div>

      <div className="flex justify-end mt-3">
        <button
          onClick={addToFavorites}
          className="text-sm border rounded px-3 py-1 hover:bg-gray-50"
        >
          Añadir a favoritos
        </button>
      </div>
    </div>
  )
}
