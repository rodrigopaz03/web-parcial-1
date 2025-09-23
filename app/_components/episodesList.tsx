import EpisodeCard from './episodeCard'
import UserEpisodesList from './userEpisodesList'

export interface Character {
  id: number
  name: string
  image: string
}

export interface Episode {
  id: number
  name: string
  episode: string
  air_date: string
  date: string
  characters: Character[]
}

type ApiEpisode = {
  id: number
  name: string
  episode: string
  air_date: string
  characters: string[]
}

type ApiCharacter = {
  id: number
  name: string
  image: string
}

export default async function EpisodesList() {
  const response = await fetch('https://rickandmortyapi.com/api/episode', {
    cache: 'no-store',
  })
  const data = await response.json()
  const data2: ApiEpisode[] = data.results

  const episodes: Episode[] = await Promise.all(
    data2.map(async (episode) => {
      const characters: Character[] = await Promise.all(
        episode.characters.slice(0, 5).map(async (url) => {
          const res = await fetch(url, { cache: 'no-store' })
          const char: ApiCharacter = await res.json()
          return { id: char.id, name: char.name, image: char.image }
        })
      )

      return {
        id: episode.id,
        name: episode.name,
        episode: episode.episode,
        air_date: episode.air_date,
        date: episode.air_date,
        characters,
      }
    })
  )

  return (
    <div className="space-y-10">
      <section>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {episodes.map((ep) => (
            <EpisodeCard key={ep.id} {...ep} />
          ))}
        </div>
      </section>

      <section>
        <UserEpisodesList />
      </section>
    </div>
  )
}
