'use client'

import { useEffect, useState } from 'react'
import EpisodeCard from './episodeCard'
import type { Episode, Character } from './episodesList'

type Saved = {
  id: string
  title: string
  characters: string 
  createdAt: string
}

export default function UserEpisodesList() {
  const [episodes, setEpisodes] = useState<Episode[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const raw: Saved[] = JSON.parse(localStorage.getItem('episodes') || '[]')
        // Para cada entrega, buscamos los 5 personajes de una (endpoint permite array)
        const mapped = await Promise.all(
          raw.map(async (e, idx) => {
            const ids = e.characters.split('-').map((n) => Number(n.trim()))
            const url = `https://rickandmortyapi.com/api/character/${ids.join(',')}`
            const res = await fetch(url, { cache: 'no-store' })
            const data = await res.json()
            const chars: Character[] = (Array.isArray(data) ? data : [data]).map((c: any) => ({
              id: c.id,
              name: c.name,
              image: c.image,
            }))
            // Armamos un Episode compatible con EpisodeCard
            const ep: Episode = {
              id: Number(e.id) || Number(idx + 10_000), // evitar colisión con API
              name: e.title,
              episode: '', // no aplica en entregas del form
              characters: chars,
              date: new Date(e.createdAt).toLocaleDateString(),
              air_date: null as any,
            }
            return ep
          })
        )
        setEpisodes(mapped)
      } catch (_) {
        setEpisodes([])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="h-48 animate-pulse rounded-xl border border-zinc-200 bg-zinc-100"
          />
        ))}
      </div>
    )
  }

  if (!episodes.length) {
    return (
      <p className="text-sm text-zinc-500">
        Aún no tienes entregas guardadas. Crea una en el formulario.
      </p>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {episodes.map((ep) => (
        <EpisodeCard key={ep.id} {...ep} />
      ))}
    </div>
  )
}
