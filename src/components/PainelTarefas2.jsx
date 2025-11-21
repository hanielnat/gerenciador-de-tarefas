import { useRef, useState } from "react"
import { TarefaItem } from "./TarefaItem"

import styles from "./PainelTarefas.module.css"

export const TipoFiltro = {
    TODAS: -1,
    PENDENTES: 0,
    CONCLUIDAS: 1
}

export const PainelTarefas2 = () => {
    const [tarefas, setTarefas] = useState([])
    const [tarefasFiltradas, setTarefasFiltradas] = useState(tarefas)
    const refTexto = useRef("")

    const filtrarTarefas = (filtro) => {
        let filtradas = []

        if (filtro === TipoFiltro.CONCLUIDAS) {
            filtradas = tarefas.filter((tarefa) => tarefa.foiFeita === true)
            return filtradas

        } else if (filtro === TipoFiltro.PENDENTES) {
            filtradas = tarefas.filter((tarefa) => tarefa.foiFeita === false)
            return filtradas
        }

        return tarefas
    }

    const filtrarTarefasOnClick = (filtro) => {
        setTarefasFiltradas(filtrarTarefas(filtro))
    }

    const addTarefa = () => {
        const novaTarefa = { texto: refTexto.current.value, foiFeita: false }
        setTarefas(tarefas.concat(novaTarefa))
        setTarefasFiltradas(tarefasFiltradas.concat(novaTarefa))
    }

    const removerTarefa = (indexTarefa) => {
        const restantes = tarefas.filter((_, idx) => idx !== indexTarefa)
        setTarefas(restantes)
        setTarefasFiltradas(restantes)
    }

    const tarefasListItems = tarefasFiltradas.map((tarefa, idx) =>
        <li id={styles.tarefaItem} key={idx}>
            <TarefaItem id={styles.tarefaItem} index={idx} tarefa={tarefa} removerTarefaCb={removerTarefa} />
        </li>)

    return <>
        <button id={styles.botaoFiltroTodas} onClick={() => filtrarTarefasOnClick(TipoFiltro.TODAS)}>Todas</button>
        <button id={styles.botaoFiltroConcluidas} onClick={() => filtrarTarefasOnClick(TipoFiltro.CONCLUIDAS)}>Concluídas</button>
        <button id={styles.botaoFiltroPendentes} onClick={() => filtrarTarefasOnClick(TipoFiltro.PENDENTES)}>Pendentes</button>

        <ul id={styles.listaTarefas}>{tarefasListItems}</ul>

        <input id={styles.entradaTarefa} type="text" ref={refTexto} />
        <button id={styles.botaoAddTarefa} onClick={() => addTarefa()}>Add</button>
    </>
}