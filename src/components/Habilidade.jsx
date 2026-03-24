function Habilidade({pokemon,move }){
    if (!move){
        return null
    }
    return(
        <>
            <div className="rounded-2xl shadow-md p-6   mt-5 mb-5 bg-gray-50">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-3xl font-semibold ">Habilidade: </h1>
                    <span className="text-xl font-semibold text-gray-800 uppercase ml-2 text-center"> {move?.name}</span>
                </div>
                
                    <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex justify-between">
                            <span> Tipo de Dano:
                                <span className="font-medium text-gray-800 text-lg"> {move?.damage_class.name}</span>
                            </span>
                        </div>
                    </div>
                    
                    <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Poder:
                            <span className="font-medium text-lg text-gray-800"> {move?.power}</span>
                        </span>
                    </div>

                    <div  className="flex justify-between">
                        <span className="text-sm text-gray-600" >Pontos de Poder:
                            <span className="font-medium text-gray-800 text-lg"> {move?.pp} pontos</span>
                        
                        </span>
                    </div>
                
            </div>
        </>
    )
}

export default Habilidade;