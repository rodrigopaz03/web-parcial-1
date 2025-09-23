'use client'
import React from 'react'
import Image from "next/image";
import { Episode } from './episodesList'
import { toast } from 'sonner'



//rafc
const EpisodeCard = (episode: Episode) => {

    const addToFavorites = () => {
    const existing = JSON.parse(localStorage.getItem('favorites') || '[]')

    const exists = existing.some((item: Episode) => item.id === episode.id)
    if (!exists) {
      existing.push(episode)
      localStorage.setItem('favorites', JSON.stringify(existing))
    toast.success('Añadido a favoritos')

    }
  }

   return (
    <div className="border border-black">
      <h1 className="font-bold">{episode.name} </h1>
      <h2 className="font-bold">{episode.date} </h2>

    <div className="grid grid-cols-4">{episode.characters.map((character) => (
        <div key={character.id}>
          <h3 className="font-bold">{character.name}</h3>
          
        <Image
              src={character.image}
              alt={character.name}
              width={200}
              height={200}
            ></Image>

        </div>
      ))}</div>


      <button
        onClick={addToFavorites}
        className="border border-black"
      >
        Add to favorites
      </button>
    </div>
  )
}

export default EpisodeCard
