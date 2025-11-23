import { useState } from "react"
import Contador from "./components/Contador"
import Controles from "./components/Controles"
import Props from "./components/Props"
import ImputTexto from "./components/ImputTexto"
import Formulario from "./components/Formulario"
import MensajeCondicional from "./components/MensajeCondicional"
import Session from "./components/Session"
import MensajeConsola from "./components/MensajeConsola"
import ContadorEffect from "./components/ContadorEffect"
import ConsumoApi from "./components/ConsumoApi"

function App() {

  const [contador, setContador] = useState(0) 

  const nombre = "Miguel" 
  const apellidos = "Martinez"

  return (
    <>
      <Props nombre={nombre} apellidos={apellidos}/>
      <hr/>
      <Contador contador={contador}/>
      <Controles setContador={setContador}/>
       <hr/>
       <ImputTexto/>
       <hr/>
       <Formulario/>
       <hr/>
       <MensajeCondicional/>
       <hr/>
       <Session/>
       <hr/>
       <MensajeConsola/>
       <hr/>
       <ContadorEffect/>
        <hr/>
        <ConsumoApi/>
    </>
  )
}

export default App
