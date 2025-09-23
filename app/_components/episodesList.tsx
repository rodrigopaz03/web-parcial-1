import EpisodeCard from './episodeCard'
import UserEpisodesList from './userEpisodesList'

export interface Character {
  id: number
  name: string
  image: string
}

export interface Episode {
  air_date: string
  id: number
  name: string
  episode: string
  characters: Character[]
  date: string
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
  const data2: ApiEpisode[] = data.results as ApiEpisode[]

  const episodes: Episode[] = await Promise.all(
    data2.map(async (episode: ApiEpisode) => {
      const characters: Character[] = await Promise.all(
        episode.characters
          .slice(0, 5) 
          .map(async (characterUrl: string) => {
            const dataChar = await fetch(characterUrl, { cache: 'no-store' })
            const char: ApiCharacter = await dataChar.json()
            return {
              id: char.id,
              name: char.name,
              image: char.image,
            }
          })
      )

      return {
        id: episode.id,
        name: episode.name,
        episode: episode.episode,
        characters,
        date: episode.air_date,
        air_date: episode.air_date,
      }
    })
  )

  return (
    <div className="space-y-10">
    
      <section>
        <h2 className="mb-4 text-xl font-bold">Episodios (API)</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {episodes.map((episode: Episode) => (
            <EpisodeCard key={episode.id} {...episode} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">Tus entregas</h2>
        <UserEpisodesList />
      </section>
    </div>
  )
}
