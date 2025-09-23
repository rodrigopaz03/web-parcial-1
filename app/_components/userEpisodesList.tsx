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

type ApiCharacter = {
  id: number
  name: string
  image: string
}

export default function UserEpisodesList() {
  const [episodes, setEpisodes] = useState<Episode[]>([])

  const load = async () => {
    const raw: Saved[] = JSON.parse(localStorage.getItem('episodes') || '[]')

    const mapped: Episode[] = await Promise.all(
      raw.map(async (e, idx) => {
        const ids = e.characters.split('-').join(',')

        const res = await fetch(
          `https://rickandmortyapi.com/api/character/${ids}`,
          { cache: 'no-store' }
        )
        const data: ApiCharacter | ApiCharacter[] = await res.json()
        const arr: ApiCharacter[] = Array.isArray(data) ? data : [data]

        const chars: Character[] = arr.map((c: ApiCharacter) => ({
          id: c.id,
          name: c.name,
          image: c.image,
        }))

        return {
          id: Number(e.id) || idx + 10000,
          name: e.title,
          episode: '',
          characters: chars,
          date: new Date(e.createdAt).toLocaleDateString(),
          air_date: '',
        }
      })
    )

    setEpisodes(mapped)
  }

  useEffect(() => {
    load()
    const onChanged = () => load()
    window.addEventListener('episodes:changed', onChanged)
    return () => window.removeEventListener('episodes:changed', onChanged)
  }, [])

  if (!episodes.length) return null

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {episodes.map((ep) => <EpisodeCard key={ep.id} {...ep} />)}
    </div>
  )
}
