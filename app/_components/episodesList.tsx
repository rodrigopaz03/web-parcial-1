import EpisodeCard from "./episodeCard";

export interface Episode{
    air_date: any;
    id: number,
    name: string,
    episode: string,
    characters: Character[],
    date: string
}

export interface Character {
    id:       number;
    name:     string;
    image:    string;
}


export default async function EpisodesList() {

    
    const response = await fetch("https://rickandmortyapi.com/api/episode");
    const data = await response.json();
    const data2 = data["results"];
    console.log(data2);

    const episodes: Episode[] = await Promise.all(
        data2.map(async (episode: any) => {
            const characters: Character[] = await Promise.all(
                episode.characters.map(async (character: string) => {
                    const dataChar = await fetch(character);
                    const char = await dataChar.json();
                    return {
                        id: char.id,
                        name: char.name,
                        image: char.image
                    };
                })
            );
            return {
                id: episode.id,
                name: episode.name,
                episode: episode.episode,
                characters: characters,
                date: episode.air_date
            };
        })
    );

    
    return (
        
        <div className="space-y-4 grid grid-cols-1 border border-black-800">

                   {episodes.map((episode: Episode) => (
                    <EpisodeCard key={episode.id} {...episode} />
                   ))}

         </div>
            
            

          );
          
}