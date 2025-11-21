import { useState } from "react"

import styles from "./TarefaItem.module.css"

export const TarefaItem = (props) => {
    const [_, setFoiFeita] = useState(props.tarefa.foiFeita)

    const handleChange = () => {
        setFoiFeita((prevValue) => {
            return props.tarefa.foiFeita = !prevValue
        })
    }

    return <>
        <span id={styles.texto}>{props.tarefa.texto}</span>
        <input id={styles.foiFeita} type="checkbox" checked={props.tarefa.foiFeita} onChange={() => handleChange()} />
        <button id={styles.removerTarefa} onClick={() => props.removerTarefaCb(props.index)}>X</button>
    </>
}