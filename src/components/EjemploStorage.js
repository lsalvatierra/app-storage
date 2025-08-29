import { useEffect, useState } from "react";

export default function EjemploStorage() {

    const [nombre, setNombre] = useState('')
    const [contador, setContador] = useState(0)

    useEffect(() => {
        localStorage.setItem('nombre', nombre)
    }, [nombre])

    useEffect(() => {
        sessionStorage.setItem('contador', contador)
    }, [contador])

    useEffect(() => {
        const nombreGuardado = localStorage.getItem('nombre')
        const contadorGuardado = localStorage.getItem('contador')
        if(nombreGuardado) setNombre(nombreGuardado)
        if(contadorGuardado) setContador(Number(contadorGuardado))
    }, [])

    return (
        <div>
            <h1>Hola {nombre ? nombre : 'Visitante'}</h1>
            <div>
                <label>Ingresa tu nombre: </label>
                <input type="text" 
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)} />
            </div>
            <hr />
            <div>
                <b>Contador de clics: {contador}</b>
                <button
                    onClick={() => setContador(contador+1)}
                >Incrementar</button>
            </div>
        </div>
    )

}