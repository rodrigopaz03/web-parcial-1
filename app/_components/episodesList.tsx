import EpisodeCard from './episodeCard'
import UserEpisodesList from './userEpisodesList'

export interface Episode {
  air_date: any
  id: number
  name: string
  episode: string
  characters: Character[]
  date: string
}

export interface Character {
  id: number
  name: string
  image: string
}

export default async function EpisodesList() {
  const response = await fetch('https://rickandmortyapi.com/api/episode', {
    cache: 'no-store',
  })
  const data = await response.json()
  const data2 = data['results']

  const episodes: Episode[] = await Promise.all(
    data2.map(async (episode: any) => {
      const characters: Character[] = await Promise.all(
        episode.characters.map(async (character: string) => {
          const dataChar = await fetch(character, { cache: 'no-store' })
          const char = await dataChar.json()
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
      {/* Sección API */}
      <section>
        <h2 className="mb-4 text-xl font-bold">Episodios (API)</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {episodes.map((episode: Episode) => (
            <EpisodeCard key={episode.id} {...episode} />
          ))}
        </div>
      </section>

      {/* Sección entregas del form */}
      <section>
        <h2 className="mb-4 text-xl font-bold">Tus entregas</h2>
        <UserEpisodesList />
      </section>
    </div>
  )
}
