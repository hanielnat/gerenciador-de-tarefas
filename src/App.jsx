import './App.css'
import { PainelTarefas2 } from "./components/PainelTarefas2"

const titleString = "Gerênciador de Tarefas"

function App() {
  return (
    <div className="App">
      <header className="App-header">{titleString}</header>
      {/* <PainelTarefas /> */}
      <PainelTarefas2 />
    </div>
  )
}

export default App
