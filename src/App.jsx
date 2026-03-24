import axios from "axios";
import { useRef, useState } from "react"
import Habilidade from "./components/Habilidade";
import Caracteristicas from "./components/Caracteristicas";
import imagem from './assets/image.png'

function App() {
  const inputRef = useRef()
  const [infoPokemon, setInfoPokemon] = useState();
  const [moves, setMoves] = useState();
  const [caracte, setCaracteristicas] = useState();

  async function buscaPokemon(){
    //Pokemon
    const pokemon = inputRef.current.value;
    const url = `https://pokeapi.co/api/v2/pokemon/${pokemon}/`;
    const pokemonInfo = await axios.get(url);
    const data = pokemonInfo.data;
    setInfoPokemon(data);
    const id = data.id;
    console.log(data)

//HABILIDADES
    const urlMoves = `https://pokeapi.co/api/v2/move/${id}/`
    const move = await axios.get(urlMoves);
    const dados = move.data
    setMoves(dados)
    //console.log(dados)


// dados do pokemon  
    const urlCarac = `https://pokeapi.co/api/v2/pokemon-species/${id}/`
    const carac = await axios.get(urlCarac);
    const dadosCarac = carac.data
    setCaracteristicas(dadosCarac)
    //console.log(dadosCarac)

//
    
  }

  return (
    
    <>
    
      <div className="flex flex-col items-center justify-center max-w-5xl m-auto mt-3 mb-3 border  border-t-0 rounded-2xl font-family">
        <div className="bg-red-700 w-full rounded-t-2xl p-2">
          <img src={imagem} alt="" className="w-20  m-auto "/>
        </div>
        <h1 className="text-4xl font-bold mt-5">Procure seu pokemon</h1>
        <input type="text" ref={inputRef} className="border w-80 py-1 px-5 m-5 rounded-2xl"/>
        <button onClick={buscaPokemon} className="border rounded-full py-2 px-5 bg-red-700 text-white hover:bg-red-800  cursor-pointer mb-5 ">Pesquisar</button>
        <Caracteristicas carac={caracte} pokemon={infoPokemon}/>
        <Habilidade pokemon={infoPokemon} move= {moves}/>
      </div>

    </>
  )
}

export default App
