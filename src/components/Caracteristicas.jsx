function Caracteristicas({carac,pokemon}){
    if(!carac && !pokemon){
        return null
    }
    return(
        <div className="flex flex-col items-center ">
            <h2 className="text-3xl uppercase font-bold mt-5 ">{pokemon?.name} #{pokemon?.id}</h2>
            <img src={pokemon?.sprites.front_default} alt={pokemon?.name}  className="w-70 mb-6"/>
            <div className="flex gap-5 ">

            
            <p className="py-2 px-4  bg-red-500 text-white shadow-md rounded-md">Tipo: {pokemon?.types.map((tipo, i)=>(
                <span key={i}>{tipo.type.name}</span>
            ))}</p>
            <span className="bg-gray-700 py-2 px-4 text-white shadow-md rounded-md">Geração: {carac?.generation.name}</span>
            <span className="bg-green-500 py-2 px-4 text-white shadow-md rounded-md">Habitat:  {carac?.habitat.name}</span>
            <span className="bg-yellow-400 py-2 px-4 shadow-md rounded-md">Taxa de Captura: {carac?.capture_rate}%</span>
            </div>
        </div>
    )
    
}

export default Caracteristicas