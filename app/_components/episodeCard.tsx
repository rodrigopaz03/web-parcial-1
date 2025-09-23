'use client'
import React from 'react'
import Image from 'next/image'
import { Episode } from './episodesList'
import { toast } from 'sonner'

const EpisodeCard = (episode: Episode) => {
  const addToFavorites = () => {
    const existing = JSON.parse(localStorage.getItem('favorites') || '[]')
    const exists = existing.some((item: Episode) => item.id === episode.id)
    if (!exists) {
      existing.push(episode)
      localStorage.setItem('favorites', JSON.stringify(existing))
      toast.success('Añadido a favoritos')
      window.dispatchEvent(new Event('favorites:changed'))
    } else {
      toast.info('Ya está en favoritos')
    }
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold leading-tight">{episode.name}</h3>
          <p className="text-sm text-zinc-500">{episode.date}</p>
        </div>
        {episode.episode && (
          <span className="rounded-full border px-3 py-1 text-xs font-medium text-zinc-700">
            {episode.episode}
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {episode.characters.map((character) => (
          <div
            key={character.id}
            className="overflow-hidden rounded-lg border border-zinc-200"
          >
            <Image
              src={character.image}
              alt={character.name}
              width={400}
              height={400}
              className="aspect-square w-full object-cover"
            />
            <div className="p-2 text-center text-sm font-medium">{character.name}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-end">
        <button
          onClick={addToFavorites}
          className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium hover:bg-zinc-50 active:scale-[0.99]"
        >
          Añadir a favoritos
        </button>
      </div>
    </div>
  )
}

export default EpisodeCard
