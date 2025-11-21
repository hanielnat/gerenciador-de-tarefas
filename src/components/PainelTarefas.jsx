import { useState } from "react"

export const PainelTarefas = () => {
    const [tarefas, setTarefas] = useState([])
    const [tarefasFiltradas, setTarefasFiltradas] = useState(tarefas)
    const [tarefaTexto, setTarefaTexto] = useState("")

    const tipoFiltro = {
        TODAS: -1,
        PENDENTES: 0,
        CONCLUIDAS: 1
    }

    const handleChange = (event) =>
        setTarefaTexto(event.target.value)

    const removerTarefa = (indexTarefa) => {
        const restantes = tarefas.filter((_, idx) => idx !== indexTarefa)
        setTarefas(restantes)
        setTarefasFiltradas(restantes)
    }

    const filtrarTarefas = (tipoDeFiltro) => {
        let filtradas = []

        if (tipoDeFiltro === tipoFiltro.CONCLUIDAS) {
            filtradas = tarefas.filter((tarefa) => tarefa.foiFeita === true)
            return filtradas

        } else if (tipoDeFiltro === tipoFiltro.PENDENTES) {
            filtradas = tarefas.filter((tarefa) => tarefa.foiFeita === false)
            return filtradas
        }

        return tarefas
    }

    const TarefaItem = (props) => {
        const [tarefaTexto] = useState(props.tarefa.texto)
        const [tarefaChecked, setTarefaChecked] = useState(props.tarefa.foiFeita)

        const handleChange = (event) => {
            setTarefaChecked((prevValue) => {
                return props.tarefa.foiFeita = !prevValue
            })
        }

        return <>
            <div>{tarefaTexto}</div>
            <input type="checkbox" checked={tarefaChecked} onChange={handleChange} />
            <button onClick={() => removerTarefa(props.index)}>X</button>
        </>
    }

    const criarListItemTarefa = (tarefa, idx) =>
        <li key={idx}><TarefaItem index={idx} tarefa={tarefa} /></li>

    const tarefasListItems = tarefasFiltradas.map(criarListItemTarefa)

    return <>
        <button onClick={() => {
            setTarefasFiltradas(filtrarTarefas(tipoFiltro.TODAS))
        }}>Todas</button>

        <button onClick={() => {
            setTarefasFiltradas(filtrarTarefas(tipoFiltro.CONCLUIDAS))
        }}>Concluídas</button>

        <button onClick={() => {
            setTarefasFiltradas(filtrarTarefas(tipoFiltro.PENDENTES))
        }}>Pendentes</button>

        <ul>{tarefasListItems}</ul>
        <input type="text" value={tarefaTexto} onChange={handleChange}></input>
        <button onClick={() => {
            const novaTarefa = { texto: tarefaTexto, foiFeita: false }
            setTarefas(tarefas.concat(novaTarefa))
            setTarefasFiltradas(tarefasFiltradas.concat(novaTarefa))
        }}>Add</button>
    </>
}