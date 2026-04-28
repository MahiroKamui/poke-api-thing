import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/')({ component: App })

type Pokemon = {
  name: string,
  url: string
}

function App() {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([])
  useEffect(() => {
    async function getData() {
      const data = await fetch('https://pokeapi.co/api/v2/pokemon?limit=200')
      const response = await data.json()
      setPokemonList(response.results)
    }
    getData()
  },[])
  console.log(pokemonList)
  
  
  return (
    <div className="flex flex-col items-center px-4 pb-8 pt-14">
      {pokemonList.map(e => (
      <div className='flex flex-col items-center bg-neutral-600 mb-1 max-w-40'>
        <a className='flex flex-col items-center w-40' href={`https://www.pokemon.com/us/pokedex/${e.name}`} target='_blank'>
          {e.name}
        </a>
      </div>
      ))}
    </div>
  )
}
